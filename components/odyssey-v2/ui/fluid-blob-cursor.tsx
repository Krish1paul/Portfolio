'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { pointerBus, PointerSnapshot } from './pointer-bus';

export function FluidBlobCursor() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const [enabled, setEnabled] = useState(false);

	useEffect(() => {
		if (typeof window === 'undefined') return;

		// Disable on touch/coarse pointer devices and when reduced motion is preferred
		const isTouch = window.matchMedia('(hover: none) or (pointer: coarse)').matches;
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (isTouch || reduceMotion) return;

		setEnabled(true);
	}, []);

	useEffect(() => {
		if (!enabled) return;
		const canvas = canvasRef.current;
		if (!canvas) return;

		// GPU Stable-Fluids (2D Navier-Stokes) parameters calibrated against noth.in
		const SETTINGS = {
			simResolution: 160,
			dyeResolution: 384,
			velocityDissipation: 0.962,
			dyeDissipationActive: 0.954,
			dyeDissipationIdle: 0.92, // Smooth inward contour contraction when pointer stops
			pressureIterations: 18,
			curlStrength: 28.0, // Real vorticity confinement for curling wakes & plumes
			baseSplatRadius: 0.00038, // Refined, restrained editorial liquid scale (~24-36px)
			splatForce: 6200,
			contourLow: 0.28, // Crisp, silky anti-aliased surface-tension edge
			contourHigh: 0.35,
		};

		let renderer: THREE.WebGLRenderer | null = null;
		let disposed = false;

		const onContextLost = (e: Event) => {
			e.preventDefault();
		};
		canvas.addEventListener('webglcontextlost', onContextLost, false);

		try {
			renderer = new THREE.WebGLRenderer({
				canvas,
				antialias: false,
				alpha: true,
				premultipliedAlpha: true,
				powerPreference: 'high-performance',
			});
			// Limit DPR for silky 60fps across full viewport
			renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
			renderer.setClearColor(0, 0);
			renderer.autoClear = false;
		} catch (err) {
			// Graceful fallback if WebGL is unavailable: native cursor remains active
			console.warn('WebGL unavailable for FluidBlobCursor, falling back to native cursor:', err);
			canvas.removeEventListener('webglcontextlost', onContextLost);
			return;
		}

		const quadScene = new THREE.Scene();
		const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
		const quadGeo = new THREE.PlaneGeometry(2, 2);

		const createRT = (w: number, h: number, filter: THREE.MagnificationTextureFilter) => {
			return new THREE.WebGLRenderTarget(w, h, {
				minFilter: filter,
				magFilter: filter,
				format: THREE.RGBAFormat,
				type: THREE.HalfFloatType,
				depthBuffer: false,
				stencilBuffer: false,
			});
		};

		const createDoubleFBO = (w: number, h: number, filter: THREE.MagnificationTextureFilter) => {
			let read = createRT(w, h, filter);
			let write = createRT(w, h, filter);
			return {
				get read() {
					return read;
				},
				get write() {
					return write;
				},
				swap() {
					const tmp = read;
					read = write;
					write = tmp;
				},
				dispose() {
					read.dispose();
					write.dispose();
				},
			};
		};

		const getGridDims = (baseRes: number) => {
			const aspect = Math.max(0.5, window.innerWidth / Math.max(1, window.innerHeight));
			if (aspect >= 1) {
				return { w: Math.round(baseRes * aspect), h: baseRes };
			}
			return { w: baseRes, h: Math.round(baseRes / aspect) };
		};

		const simDims = getGridDims(SETTINGS.simResolution);
		const dyeDims = getGridDims(SETTINGS.dyeResolution);

		const velocity = createDoubleFBO(simDims.w, simDims.h, THREE.LinearFilter);
		const dye = createDoubleFBO(dyeDims.w, dyeDims.h, THREE.LinearFilter);
		const pressure = createDoubleFBO(simDims.w, simDims.h, THREE.NearestFilter);
		const divergenceRT = createRT(simDims.w, simDims.h, THREE.NearestFilter);
		const curlRT = createRT(simDims.w, simDims.h, THREE.NearestFilter);

		const simTexelSize = new THREE.Vector2(1 / simDims.w, 1 / simDims.h);
		const dyeTexelSize = new THREE.Vector2(1 / dyeDims.w, 1 / dyeDims.h);

		// ── Stable-Fluids GLSL Shaders ──
		const baseVert = `
			varying vec2 vUv;
			void main() {
				vUv = uv;
				gl_Position = vec4(position, 1.0);
			}
		`;

		const splatFrag = `
			precision highp float;
			uniform sampler2D uTarget;
			uniform float uAspectRatio;
			uniform vec2 uPoint;
			uniform vec3 uColor;
			uniform float uRadius;
			varying vec2 vUv;
			void main() {
				vec2 p = vUv - uPoint;
				p.x *= uAspectRatio;
				vec3 splat = exp(-dot(p, p) / uRadius) * uColor;
				vec3 base = texture2D(uTarget, vUv).xyz;
				gl_FragColor = vec4(base + splat, 1.0);
			}
		`;

		const advectionFrag = `
			precision highp float;
			uniform sampler2D uVelocity;
			uniform sampler2D uSource;
			uniform vec2 uTexelSize;
			uniform float uDt;
			uniform float uDissipation;
			varying vec2 vUv;
			vec4 bilerp(sampler2D sam, vec2 uv, vec2 tsize) {
				vec2 st = uv / tsize - 0.5;
				vec2 iuv = floor(st);
				vec2 fuv = fract(st);
				vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
				vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
				vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
				vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
				return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
			}
			void main() {
				vec2 coord = vUv - uDt * texture2D(uVelocity, vUv).xy * uTexelSize;
				vec4 result = uDissipation * bilerp(uSource, coord, uTexelSize);
				gl_FragColor = result;
			}
		`;

		const curlFrag = `
			precision highp float;
			uniform sampler2D uVelocity;
			uniform vec2 uTexelSize;
			varying vec2 vUv;
			void main() {
				float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).y;
				float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).y;
				float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).x;
				float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).x;
				float vorticity = R - L - T + B;
				gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
			}
		`;

		const vorticityFrag = `
			precision highp float;
			uniform sampler2D uVelocity;
			uniform sampler2D uCurl;
			uniform vec2 uTexelSize;
			uniform float uCurlStrength;
			uniform float uDt;
			varying vec2 vUv;
			void main() {
				float L = texture2D(uCurl, vUv - vec2(uTexelSize.x, 0.0)).x;
				float R = texture2D(uCurl, vUv + vec2(uTexelSize.x, 0.0)).x;
				float T = texture2D(uCurl, vUv + vec2(0.0, uTexelSize.y)).x;
				float B = texture2D(uCurl, vUv - vec2(0.0, uTexelSize.y)).x;
				float C = texture2D(uCurl, vUv).x;
				vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
				float len = length(force) + 0.0001;
				force = force / len * uCurlStrength * C;
				vec2 vel = texture2D(uVelocity, vUv).xy;
				vel += force * uDt;
				gl_FragColor = vec4(vel, 0.0, 1.0);
			}
		`;

		const divergenceFrag = `
			precision highp float;
			uniform sampler2D uVelocity;
			uniform vec2 uTexelSize;
			varying vec2 vUv;
			void main() {
				float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).x;
				float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).x;
				float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).y;
				float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).y;
				float div = 0.5 * (R - L + T - B);
				gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
			}
		`;

		const pressureFrag = `
			precision highp float;
			uniform sampler2D uPressure;
			uniform sampler2D uDivergence;
			uniform vec2 uTexelSize;
			varying vec2 vUv;
			void main() {
				float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
				float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
				float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
				float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
				float C = texture2D(uDivergence, vUv).x;
				float p = (L + R + B + T - C) * 0.25;
				gl_FragColor = vec4(p, 0.0, 0.0, 1.0);
			}
		`;

		const gradientSubFrag = `
			precision highp float;
			uniform sampler2D uPressure;
			uniform sampler2D uVelocity;
			uniform vec2 uTexelSize;
			varying vec2 vUv;
			void main() {
				float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
				float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
				float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
				float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
				vec2 vel = texture2D(uVelocity, vUv).xy;
				vel -= vec2(R - L, T - B) * 0.5;
				gl_FragColor = vec4(vel, 0.0, 1.0);
			}
		`;

		// ── Continuous Liquid Surface Display Shader ──
		// Renders a crisp, anti-aliased surface-tension liquid silhouette with
		// subtle physical height-gradient sheen, compatible with mix-blend-difference
		// across both #F2F2F2 light and #000000 dark editorial sections.
		const displayFrag = `
			precision highp float;
			uniform sampler2D uDye;
			uniform vec2 uTexelSize;
			uniform float uContourLow;
			uniform float uContourHigh;
			uniform vec4 uWordmarkRect; // (left, bottom, right, top) in screen UV; (-1s when off-screen)
			varying vec2 vUv;

			void main() {
				float dC = texture2D(uDye, vUv).r;

				// Crisp anti-aliased surface-tension threshold (zero blurry halo)
				float mask = smoothstep(uContourLow, uContourHigh, dC);
				if (mask < 0.004) {
					gl_FragColor = vec4(0.0);
					return;
				}

				// Soft exclusion inside KRISH PAUL wordmark rect so general fluid never overlaps metallic reveal
				if (uWordmarkRect.z > uWordmarkRect.x && uWordmarkRect.w > uWordmarkRect.y) {
					float feather = 0.014;
					float inX = smoothstep(uWordmarkRect.x - feather, uWordmarkRect.x + feather, vUv.x)
					          * (1.0 - smoothstep(uWordmarkRect.z - feather, uWordmarkRect.z + feather, vUv.x));
					float inY = smoothstep(uWordmarkRect.y - feather, uWordmarkRect.y + feather, vUv.y)
					          * (1.0 - smoothstep(uWordmarkRect.w - feather, uWordmarkRect.w + feather, vUv.y));
					mask *= (1.0 - inX * inY);
					if (mask < 0.004) {
						gl_FragColor = vec4(0.0);
						return;
					}
				}

				// Derive continuous liquid surface normal from density heightfield gradient
				vec2 eps = uTexelSize * 2.0;
				float dL = texture2D(uDye, vUv - vec2(eps.x, 0.0)).r;
				float dR = texture2D(uDye, vUv + vec2(eps.x, 0.0)).r;
				float dB = texture2D(uDye, vUv - vec2(0.0, eps.y)).r;
				float dT = texture2D(uDye, vUv + vec2(0.0, eps.y)).r;

				vec3 N = normalize(vec3((dL - dR) * 2.6, (dB - dT) * 2.6, 0.85));
				vec3 L = normalize(vec3(-0.35, 0.65, 0.85));
				vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));

				float ndotl = clamp(dot(N, L), 0.0, 1.0);
				float rimSpec = pow(clamp(dot(N, H), 0.0, 1.0), 18.0);
				float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 2.0);

				// Subtle monochrome liquid body with physical contour depth
				// Under mix-blend-difference: ~0.92 inverts #F2F2F2 to crisp editorial charcoal/ink
				// and inverts #000000 to soft silver-ivory liquid mercury.
				float bodyTone = 0.88 + ndotl * 0.07 - fresnel * 0.14 + rimSpec * 0.09;
				bodyTone = clamp(bodyTone, 0.68, 0.98);

				float alpha = mask * 0.94;
				gl_FragColor = vec4(vec3(bodyTone) * alpha, alpha);
			}
		`;

		const makeMat = (frag: string, uniforms: Record<string, THREE.IUniform>) => {
			return new THREE.ShaderMaterial({
				vertexShader: baseVert,
				fragmentShader: frag,
				uniforms,
				depthTest: false,
				depthWrite: false,
			});
		};

		const splatMat = makeMat(splatFrag, {
			uTarget: { value: null },
			uAspectRatio: { value: 1 },
			uPoint: { value: new THREE.Vector2() },
			uColor: { value: new THREE.Vector3() },
			uRadius: { value: SETTINGS.baseSplatRadius },
		});

		const advectionMat = makeMat(advectionFrag, {
			uVelocity: { value: null },
			uSource: { value: null },
			uTexelSize: { value: simTexelSize },
			uDt: { value: 0.016 },
			uDissipation: { value: SETTINGS.velocityDissipation },
		});

		const curlMat = makeMat(curlFrag, {
			uVelocity: { value: null },
			uTexelSize: { value: simTexelSize },
		});

		const vorticityMat = makeMat(vorticityFrag, {
			uVelocity: { value: null },
			uCurl: { value: null },
			uTexelSize: { value: simTexelSize },
			uCurlStrength: { value: SETTINGS.curlStrength },
			uDt: { value: 0.016 },
		});

		const divergenceMat = makeMat(divergenceFrag, {
			uVelocity: { value: null },
			uTexelSize: { value: simTexelSize },
		});

		const pressureMat = makeMat(pressureFrag, {
			uPressure: { value: null },
			uDivergence: { value: null },
			uTexelSize: { value: simTexelSize },
		});

		const gradientSubMat = makeMat(gradientSubFrag, {
			uPressure: { value: null },
			uVelocity: { value: null },
			uTexelSize: { value: simTexelSize },
		});

		const displayMat = makeMat(displayFrag, {
			uDye: { value: dye.read.texture },
			uTexelSize: { value: dyeTexelSize },
			uContourLow: { value: SETTINGS.contourLow },
			uContourHigh: { value: SETTINGS.contourHigh },
			uWordmarkRect: { value: new THREE.Vector4(-1, -1, -1, -1) },
		});

		const quadMesh = new THREE.Mesh(quadGeo, displayMat);
		quadScene.add(quadMesh);

		const renderPass = (mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) => {
			if (!renderer) return;
			quadMesh.material = mat;
			renderer.setRenderTarget(target);
			renderer.render(quadScene, quadCamera);
		};

		const onResize = () => {
			if (!renderer || disposed) return;
			renderer.setSize(window.innerWidth, window.innerHeight, false);
		};
		onResize();
		window.addEventListener('resize', onResize, { passive: true });

		// ── Pointer Inertia & Fluid Injection State ──
		const smoothPos = { x: 0.5, y: 0.5, initialized: false };
		const prevPos = { x: 0.5, y: 0.5 };
		let lastInjectTime = 0;
		let hasActiveFluid = false;

		const unsubscribe = pointerBus.subscribe({
			onPointerMove: (p: PointerSnapshot) => {
				const nx = p.x / Math.max(1, window.innerWidth);
				const ny = 1 - p.y / Math.max(1, window.innerHeight);
				if (!smoothPos.initialized) {
					smoothPos.x = nx;
					smoothPos.y = ny;
					prevPos.x = nx;
					prevPos.y = ny;
					smoothPos.initialized = true;
				}
				if (!p.overWordmark && !p.overWorkCard) {
					lastInjectTime = performance.now();
					hasActiveFluid = true;
				}
			},
			onFrame: (now: number, dt: number, p: PointerSnapshot) => {
				if (disposed || !renderer || renderer.getContext().isContextLost()) {
					return false;
				}

				if (!hasActiveFluid) return false;

				const w = Math.max(1, window.innerWidth);
				const h = Math.max(1, window.innerHeight);
				const aspect = w / h;

				const targetX = p.x / w;
				const targetY = 1 - p.y / h;

				// Smooth pointer interpolation with subtle organic inertia
				const lerpRate = 1 - Math.exp(-22 * dt);
				smoothPos.x += (targetX - smoothPos.x) * lerpRate;
				smoothPos.y += (targetY - smoothPos.y) * lerpRate;

				const dx = smoothPos.x - prevPos.x;
				const dy = smoothPos.y - prevPos.y;
				const dist = Math.hypot(dx, dy);

				// Avoid artificial straight-line bridge across the entire viewport on sudden pointer teleports
				if (dist > 0.28) {
					prevPos.x = smoothPos.x;
					prevPos.y = smoothPos.y;
				}

				const idleMs = now - p.lastMoveTime;
				const canInject = p.insideWindow && !p.overWordmark && !p.overWorkCard && idleMs < 140;

				try {
					// 1. Sub-stepped continuous pointer injection along actual movement path
					const effDx = smoothPos.x - prevPos.x;
					const effDy = smoothPos.y - prevPos.y;
					const effDist = Math.hypot(effDx, effDy);

					if (canInject && effDist > 0.0002) {
						// Context-aware restraint over dense prose vs interactive controls
						const radiusMult = p.overText ? 0.72 : p.overInteractive ? 1.1 : 1.0;
						const radius = SETTINGS.baseSplatRadius * radiusMult;

						// Dense sub-stepping keeps fast sweeps continuous (never separated circles)
						const steps = Math.min(12, Math.max(1, Math.ceil(effDist / 0.007)));
						const stepForceX = (effDx * SETTINGS.splatForce) / Math.sqrt(steps);
						const stepForceY = (effDy * SETTINGS.splatForce) / Math.sqrt(steps);

						for (let i = 1; i <= steps; i++) {
							const t = i / steps;
							const px = prevPos.x + effDx * t;
							const py = prevPos.y + effDy * t;

							splatMat.uniforms.uTarget.value = velocity.read.texture;
							splatMat.uniforms.uAspectRatio.value = aspect;
							splatMat.uniforms.uPoint.value.set(px, py);
							splatMat.uniforms.uColor.value.set(stepForceX, stepForceY, 0);
							splatMat.uniforms.uRadius.value = radius * 1.15;
							renderPass(splatMat, velocity.write);
							velocity.swap();

							splatMat.uniforms.uTarget.value = dye.read.texture;
							splatMat.uniforms.uColor.value.set(0.58, 0.58, 0.58);
							splatMat.uniforms.uRadius.value = radius;
							renderPass(splatMat, dye.write);
							dye.swap();
						}
						lastInjectTime = now;
					}

					prevPos.x = smoothPos.x;
					prevPos.y = smoothPos.y;

					// 2. Vorticity Confinement (creates curling eddies & organic boundary deformation)
					curlMat.uniforms.uVelocity.value = velocity.read.texture;
					renderPass(curlMat, curlRT);

					vorticityMat.uniforms.uVelocity.value = velocity.read.texture;
					vorticityMat.uniforms.uCurl.value = curlRT.texture;
					vorticityMat.uniforms.uDt.value = dt;
					renderPass(vorticityMat, velocity.write);
					velocity.swap();

					// 3. Semi-Lagrangian Advection (Velocity + Scalar Density)
					advectionMat.uniforms.uVelocity.value = velocity.read.texture;
					advectionMat.uniforms.uSource.value = velocity.read.texture;
					advectionMat.uniforms.uTexelSize.value = simTexelSize;
					advectionMat.uniforms.uDt.value = dt;
					advectionMat.uniforms.uDissipation.value = SETTINGS.velocityDissipation;
					renderPass(advectionMat, velocity.write);
					velocity.swap();

					const sinceInject = now - lastInjectTime;
					advectionMat.uniforms.uVelocity.value = velocity.read.texture;
					advectionMat.uniforms.uSource.value = dye.read.texture;
					advectionMat.uniforms.uTexelSize.value = dyeTexelSize;
					advectionMat.uniforms.uDt.value = dt;
					advectionMat.uniforms.uDissipation.value =
						sinceInject < 180 ? SETTINGS.dyeDissipationActive : SETTINGS.dyeDissipationIdle;
					renderPass(advectionMat, dye.write);
					dye.swap();

					// 4. Divergence
					divergenceMat.uniforms.uVelocity.value = velocity.read.texture;
					renderPass(divergenceMat, divergenceRT);

					// 5. Pressure Poisson Solver (incompressible splash plumes & continuous merging)
					renderer.setRenderTarget(pressure.read);
					renderer.clear();
					pressureMat.uniforms.uDivergence.value = divergenceRT.texture;
					for (let i = 0; i < SETTINGS.pressureIterations; i++) {
						pressureMat.uniforms.uPressure.value = pressure.read.texture;
						renderPass(pressureMat, pressure.write);
						pressure.swap();
					}

					// 6. Subtract Pressure Gradient
					gradientSubMat.uniforms.uPressure.value = pressure.read.texture;
					gradientSubMat.uniforms.uVelocity.value = velocity.read.texture;
					renderPass(gradientSubMat, velocity.write);
					velocity.swap();

					// 7. Render Continuous Surface-Shaded Liquid Contour (with wordmark exclusion zone)
					const wordmarkEl = document.querySelector('[data-fluid-wordmark]');
					if (wordmarkEl) {
						const wr = wordmarkEl.getBoundingClientRect();
						if (wr.bottom > 0 && wr.top < h) {
							displayMat.uniforms.uWordmarkRect.value.set(
								wr.left / w,
								1 - wr.bottom / h,
								wr.right / w,
								1 - wr.top / h
							);
						} else {
							displayMat.uniforms.uWordmarkRect.value.set(-1, -1, -1, -1);
						}
					}
					displayMat.uniforms.uDye.value = dye.read.texture;
					renderer.setRenderTarget(null);
					renderer.clear();
					renderPass(displayMat, null);

					// Sleep cleanly to 0% GPU once fluid has contracted and dissipated completely
					if (sinceInject > 2100) {
						renderer.setRenderTarget(null);
						renderer.clear();
						hasActiveFluid = false;
						return false;
					}
				} catch (simErr) {
					console.warn('FluidBlobCursor simulation warning:', simErr);
					return false;
				}

				return true;
			},
		});

		return () => {
			disposed = true;
			unsubscribe();
			window.removeEventListener('resize', onResize);
			canvas.removeEventListener('webglcontextlost', onContextLost);

			try {
				velocity.dispose();
				dye.dispose();
				pressure.dispose();
				divergenceRT.dispose();
				curlRT.dispose();
				quadGeo.dispose();
				[
					splatMat,
					advectionMat,
					curlMat,
					vorticityMat,
					divergenceMat,
					pressureMat,
					gradientSubMat,
					displayMat,
				].forEach((m) => m.dispose());
				renderer?.dispose();
			} catch {}
		};
	}, [enabled]);

	if (!enabled) return null;

	return (
		<canvas
			ref={canvasRef}
			aria-hidden="true"
			className="fixed inset-0 w-full h-full pointer-events-none z-[9990] mix-blend-difference"
		/>
	);
}

export default FluidBlobCursor;
