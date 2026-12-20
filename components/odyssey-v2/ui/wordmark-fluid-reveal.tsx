'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { pointerBus, PointerSnapshot } from './pointer-bus';

interface WordmarkFluidRevealProps {
	className?: string;
}

export function WordmarkFluidReveal({ className = '' }: WordmarkFluidRevealProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const baseCanvasRef = useRef<HTMLCanvasElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [isInteractive, setIsInteractive] = useState(false);

	useEffect(() => {
		const container = containerRef.current;
		const canvas = canvasRef.current;
		if (!container || !canvas) return;

		// Helper to draw Layer 1 crisp flat black KRISH PAUL onto baseCanvas
		const drawBaseWordmark = () => {
			const baseCanvas = baseCanvasRef.current;
			if (!baseCanvas) return;
			const baseCtx = baseCanvas.getContext('2d');
			if (!baseCtx) return;
			baseCtx.clearRect(0, 0, 1440, 260);
			baseCtx.fillStyle = '#000000';
			baseCtx.textAlign = 'center';
			baseCtx.textBaseline = 'middle';
			baseCtx.font = "800 220px 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";
			if ('letterSpacing' in baseCtx) {
				baseCtx.letterSpacing = '-0.05em';
			}
			baseCtx.fillText('KRISH PAUL', 720, 130);
		};

		// Accessibility: Respect prefers-reduced-motion — always draw crisp static base wordmark, skip WebGL fluid loop
		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mediaQuery.matches) {
			drawBaseWordmark();
			if (typeof document !== 'undefined' && 'fonts' in document) {
				document.fonts.ready.then(drawBaseWordmark);
			}
			return;
		}

		// Fluid simulation parameters tuned for an organic liquid brush over inflated metallic chrome
		const SETTINGS = {
			simResolution: 128,
			dyeResolution: 256,
			velocityDissipation: 0.96,
			dyeDissipation: 0.972, // Gradually dissolves cleanly when pointer stops or leaves
			pressureIterations: 16,
			curlStrength: 22.0, // Organic swirling irregular fluid boundary
			splatRadius: 0.058,
			splatForce: 6200,
			revealSize: 3.8,
			edgeSoftness: 0.22,
			edgeWidth: 0.16,
		};

		let renderer: THREE.WebGLRenderer | null = null;
		let disposed = false;
		let isInViewport = true;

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
			renderer.setPixelRatio(Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2));
			renderer.setClearColor(0, 0);
			renderer.autoClear = false;
			setIsInteractive(true);
		} catch (err) {
			console.warn('WebGL initialization failed for metallic wordmark reveal:', err);
			canvas.removeEventListener('webglcontextlost', onContextLost);
			return;
		}

		const quadScene = new THREE.Scene();
		const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
		const quadGeo = new THREE.PlaneGeometry(2, 2);

		const createRT = (width: number, height: number, filter: THREE.MagnificationTextureFilter) => {
			return new THREE.WebGLRenderTarget(width, height, {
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
					const temp = read;
					read = write;
					write = temp;
				},
				dispose() {
					read.dispose();
					write.dispose();
				},
			};
		};

		const simW = SETTINGS.simResolution;
		const simH = Math.round(SETTINGS.simResolution * 0.35);
		const dyeW = SETTINGS.dyeResolution;
		const dyeH = Math.round(SETTINGS.dyeResolution * 0.35);

		const velocity = createDoubleFBO(simW, simH, THREE.LinearFilter);
		const dye = createDoubleFBO(dyeW, dyeH, THREE.LinearFilter);
		const pressure = createDoubleFBO(simW, simH, THREE.NearestFilter);
		const divergenceRT = createRT(simW, simH, THREE.NearestFilter);
		const curlRT = createRT(simW, simH, THREE.NearestFilter);

		const simTexelSize = new THREE.Vector2(1 / simW, 1 / simH);
		const dyeTexelSize = new THREE.Vector2(1 / dyeW, 1 / dyeH);

		// ── Shaders ──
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

		// ── Inflated Metallic Silver / Chrome Balloon Reveal Shader ──
		const revealFrag = `
			precision highp float;
			uniform sampler2D uRevealTexture;
			uniform sampler2D uHeightMap;
			uniform sampler2D uDye;
			uniform sampler2D uVelocity;
			uniform float uRevealSize;
			uniform float uEdgeSoftness;
			uniform float uEdgeWidth;
			uniform vec2 uMouse;
			uniform float uTime;
			varying vec2 vUv;

			float hash21(vec2 p) {
				return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
			}

			float noise(vec2 p) {
				vec2 i = floor(p);
				vec2 f = fract(p);
				vec2 u = f * f * (3.0 - 2.0 * f);
				return mix(
					mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
					mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
					u.y
				);
			}

			// Realistic monochrome chrome studio environment with softboxes & dark horizon band
			vec3 chromeStudioEnv(vec3 R) {
				float y = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
				float x = R.x;

				// High-contrast dark studio horizon dip + bright overhead softbox ceiling
				vec3 darkFloor = vec3(0.07, 0.075, 0.09);
				vec3 midMetal  = vec3(0.46, 0.48, 0.52);
				vec3 brightSky = vec3(0.95, 0.96, 0.98);

				vec3 env = mix(darkFloor, midMetal, smoothstep(0.08, 0.44, y));
				// Crisp dark horizon reflection line characteristic of inflated chrome balloons
				float horizonDip = smoothstep(0.42, 0.49, y) * (1.0 - smoothstep(0.49, 0.55, y));
				env = mix(env, vec3(0.04, 0.045, 0.055), horizonDip * 0.88);
				// Upper studio softbox reflection
				env = mix(env, brightSky, smoothstep(0.54, 0.86, y));

				// Studio light strips along X
				float stripA = smoothstep(0.76, 0.95, sin(x * 3.8 + y * 1.6));
				float stripB = smoothstep(0.84, 0.97, cos(x * 6.2 - y * 2.8));
				env += vec3(0.52) * stripA + vec3(0.36) * stripB;
				return env;
			}

			void main() {
				vec4 baseColor = texture2D(uRevealTexture, vUv);

				// Strictly isolate effect to KRISH PAUL glyph pixels
				if (baseColor.a < 0.02) {
					gl_FragColor = vec4(0.0);
					return;
				}

				float dye = texture2D(uDye, vUv).r;
				vec2 vel = texture2D(uVelocity, vUv).xy;

				// Organic irregular fluid mask (subtle noise warp on boundary avoids circular edges)
				float edgeNoise = (noise(vUv * vec2(18.0, 6.0) + uTime * 0.25) - 0.5) * 0.08;
				float raw = dye * uRevealSize + edgeNoise * step(0.01, dye);
				float mask = smoothstep(uEdgeSoftness, uEdgeSoftness + uEdgeWidth, raw);
				mask = clamp(mask, 0.0, 1.0);

				if (mask < 0.004) {
					gl_FragColor = vec4(0.0);
					return;
				}

				// Soft liquid meniscus highlight along reveal edge
				float meniscus = smoothstep(uEdgeSoftness - 0.02, uEdgeSoftness + uEdgeWidth * 0.45, raw)
				               * (1.0 - smoothstep(uEdgeSoftness + uEdgeWidth * 0.45, uEdgeSoftness + uEdgeWidth * 1.15, raw));

				// Sample true 3D inflated pillow heightmap derived from KRISH PAUL letterforms
				vec2 eps = vec2(2.4 / 1440.0, 2.4 / 260.0);
				vec2 refractUv = vUv - vel * 0.00016;
				float hC = texture2D(uHeightMap, refractUv).r;
				float hL = texture2D(uHeightMap, refractUv - vec2(eps.x, 0.0)).r;
				float hR = texture2D(uHeightMap, refractUv + vec2(eps.x, 0.0)).r;
				float hB = texture2D(uHeightMap, refractUv - vec2(0.0, eps.y)).r;
				float hT = texture2D(uHeightMap, refractUv + vec2(0.0, eps.y)).r;

				// Subtle foil micro-creases near letter curves for realistic balloon-like metallic surface
				float microFoil = (noise(refractUv * vec2(95.0, 36.0)) - 0.5) * 0.10 * (1.0 - hC * 0.6);
				vec2 fluidRipple = clamp(vel * 0.0032, vec2(-0.3), vec2(0.3));

				vec3 N = normalize(vec3(
					(hL - hR) * 4.2 + fluidRipple.x + microFoil,
					(hB - hT) * 4.2 + fluidRipple.y + microFoil * 0.6,
					0.46
				));

				// Dynamic studio key-light tracking pointer position
				vec2 mouseDelta = vUv - uMouse;
				mouseDelta.x *= (1440.0 / 260.0);
				float dist = length(mouseDelta);

				vec3 L = normalize(vec3((uMouse.x - vUv.x) * 3.0, (uMouse.y - vUv.y) * 1.7 + 0.6, 0.95));
				vec3 V = vec3(0.0, 0.0, 1.0);
				vec3 H = normalize(L + V);
				vec3 R = reflect(-V, N);

				float ndotl = clamp(dot(N, L), 0.0, 1.0);
				float ndoth = clamp(dot(N, H), 0.0, 1.0);
				float ndotv = clamp(dot(N, V), 0.0, 1.0);
				float fresnel = pow(1.0 - ndotv, 2.5);

				// Studio metallic silver/chrome reflection + dimensional shading
				vec3 env = chromeStudioEnv(R);
				vec3 silverBase = mix(env * 0.92, env * baseColor.rgb * 1.18, 0.42);

				// Subtle cool-silver / warm-pearl metallic micro-dispersion (restrained monochrome editorial)
				vec3 subtleMetalTint = mix(vec3(0.95, 0.97, 1.0), vec3(1.0, 0.98, 0.96), smoothstep(-0.6, 0.6, N.x));
				vec3 col = silverBase * subtleMetalTint;

				// Crisp specular studio highlights & soft inflated sheen
				float sharpSpec = pow(ndoth, 48.0);
				float broadSpec = pow(ndoth, 9.0);
				col += vec3(0.98, 0.99, 1.0) * sharpSpec * 1.15;
				col += vec3(0.72, 0.75, 0.80) * broadSpec * 0.28 * (0.4 + 0.6 * ndotl);

				// Bright silver-chrome Fresnel rim light giving inflated 3D volume
				col += vec3(0.88, 0.91, 0.96) * fresnel * 0.62;

				// Subtle cursor specular glint & liquid meniscus edge
				float cursorGlint = exp(-dist * 13.0) * 0.35;
				col += vec3(1.0) * cursorGlint + vec3(0.92, 0.94, 0.98) * meniscus * 0.38;

				// Dimensional inner ambient occlusion along glyph edges so letters stay crisp & readable
				float edgeAO = 0.72 + 0.28 * smoothstep(0.0, 0.38, hC);
				col *= edgeAO;

				// Pre-multiplied alpha composite strictly confined to KRISH PAUL glyphs
				float alpha = baseColor.a * mask;
				gl_FragColor = vec4(col * alpha, alpha);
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
			uRadius: { value: SETTINGS.splatRadius },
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

		// ── Offscreen Canvases: Pixel-Aligned Reflection Map + 3D Inflatable Heightmap ──
		const texCanvas = document.createElement('canvas');
		texCanvas.width = 1440;
		texCanvas.height = 260;
		const texCtx = texCanvas.getContext('2d', { willReadFrequently: true });

		const heightCanvas = document.createElement('canvas');
		heightCanvas.width = 1440;
		heightCanvas.height = 260;
		const heightCtx = heightCanvas.getContext('2d');

		const blurScratch = document.createElement('canvas');
		blurScratch.width = 1440;
		blurScratch.height = 260;
		const blurCtx = blurScratch.getContext('2d');

		const revealTexture = new THREE.CanvasTexture(texCanvas);
		revealTexture.minFilter = THREE.LinearFilter;
		revealTexture.magFilter = THREE.LinearFilter;
		revealTexture.generateMipmaps = false;

		const heightTexture = new THREE.CanvasTexture(heightCanvas);
		heightTexture.minFilter = THREE.LinearFilter;
		heightTexture.magFilter = THREE.LinearFilter;
		heightTexture.generateMipmaps = false;

		const drawCanvases = () => {
			if (!baseCanvasRef.current || !texCtx || !heightCtx || !blurCtx || disposed) return;
			const baseCanvas = baseCanvasRef.current;
			const baseCtx = baseCanvas.getContext('2d');
			if (!baseCtx) return;

			// 1. Layer 1 Base: Crisp flat black KRISH PAUL in exact Plus Jakarta Sans font
			baseCtx.clearRect(0, 0, 1440, 260);
			baseCtx.fillStyle = '#000000';
			baseCtx.textAlign = 'center';
			baseCtx.textBaseline = 'middle';
			baseCtx.font = "800 220px 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";
			if ('letterSpacing' in baseCtx) {
				baseCtx.letterSpacing = '-0.05em';
			}
			baseCtx.fillText('KRISH PAUL', 720, 130);

			// 2. Pixel-aligned chrome reflection texture strictly inside glyph alpha
			texCtx.clearRect(0, 0, 1440, 260);
			texCtx.drawImage(baseCanvas, 0, 0);

			texCtx.globalCompositeOperation = 'source-in';
			const grad = texCtx.createLinearGradient(0, 20, 0, 240);
			grad.addColorStop(0.00, '#FFFFFF');
			grad.addColorStop(0.12, '#F1F5F9');
			grad.addColorStop(0.28, '#CBD5E1');
			grad.addColorStop(0.45, '#475569');
			grad.addColorStop(0.50, '#0F172A');
			grad.addColorStop(0.54, '#E2E8F0');
			grad.addColorStop(0.76, '#94A3B8');
			grad.addColorStop(0.92, '#334155');
			grad.addColorStop(1.00, '#E2E8F0');
			texCtx.fillStyle = grad;
			texCtx.fillRect(0, 0, 1440, 260);
			texCtx.globalCompositeOperation = 'source-over';
			revealTexture.needsUpdate = true;

			// 3. Multi-scale Gaussian Pillow Heightmap for inflated 3D balloon normals
			heightCtx.clearRect(0, 0, 1440, 260);
			heightCtx.fillStyle = '#000000';
			heightCtx.fillRect(0, 0, 1440, 260);

			const blurRadii = [2, 6, 13, 24];
			const blurWeights = [0.20, 0.28, 0.28, 0.24];

			for (let i = 0; i < blurRadii.length; i++) {
				blurCtx.clearRect(0, 0, 1440, 260);
				blurCtx.save();
				blurCtx.fillStyle = '#FFFFFF';
				blurCtx.textAlign = 'center';
				blurCtx.textBaseline = 'middle';
				blurCtx.font = "800 220px 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";
				if ('letterSpacing' in blurCtx) {
					blurCtx.letterSpacing = '-0.05em';
				}
				if ('filter' in blurCtx) {
					blurCtx.filter = `blur(${blurRadii[i]}px)`;
				}
				blurCtx.fillText('KRISH PAUL', 720, 130);
				blurCtx.restore();

				heightCtx.save();
				heightCtx.globalCompositeOperation = 'lighter';
				heightCtx.globalAlpha = blurWeights[i];
				heightCtx.drawImage(blurScratch, 0, 0);
				heightCtx.restore();
			}

			heightCtx.globalCompositeOperation = 'destination-in';
			heightCtx.drawImage(baseCanvas, 0, 0);
			heightCtx.globalCompositeOperation = 'source-over';
			heightTexture.needsUpdate = true;
		};

		const revealMat = makeMat(revealFrag, {
			uRevealTexture: { value: revealTexture },
			uHeightMap: { value: heightTexture },
			uDye: { value: dye.read.texture },
			uVelocity: { value: velocity.read.texture },
			uRevealSize: { value: SETTINGS.revealSize },
			uEdgeSoftness: { value: SETTINGS.edgeSoftness },
			uEdgeWidth: { value: SETTINGS.edgeWidth },
			uMouse: { value: new THREE.Vector2(0.5, 0.5) },
			uTime: { value: 0 },
		});

		const quadMesh = new THREE.Mesh(quadGeo, revealMat);
		quadScene.add(quadMesh);

		const renderPass = (mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) => {
			if (!renderer) return;
			quadMesh.material = mat;
			renderer.setRenderTarget(target);
			renderer.render(quadScene, quadCamera);
		};

		// ── Shared PointerBus Coordination (zero duplicate listeners or competing RAF loops) ──
		const targetMouse = { x: 0.5, y: 0.5 };
		const smoothMouse = { x: 0.5, y: 0.5 };
		const prevSmooth = { x: 0.5, y: 0.5 };
		let isPointerOverWordmark = false;
		let isSimulationAwake = false;
		let lastActivityTime = 0;

		// Pause GPU work when off-screen
		const io = new IntersectionObserver(
			(entries) => {
				isInViewport = entries[0]?.isIntersecting ?? true;
				if (!isInViewport) {
					isSimulationAwake = false;
				}
			},
			{ threshold: 0.01 }
		);
		io.observe(container);

		drawCanvases();

		if (typeof document !== 'undefined' && 'fonts' in document) {
			const updateTexture = () => {
				if (!disposed) drawCanvases();
			};
			document.fonts.ready.then(updateTexture);
			try {
				document.fonts.load("800 220px 'Plus Jakarta Sans'").then(updateTexture);
			} catch {}
			setTimeout(updateTexture, 150);
			setTimeout(updateTexture, 450);
		}

		// Responsive resize
		const onResize = () => {
			if (!renderer || !canvas || disposed) return;
			const rect = container.getBoundingClientRect();
			const width = Math.max(1, Math.round(rect.width));
			const height = Math.max(1, Math.round(rect.height));
			renderer.setSize(width, height, false);
		};

		onResize();
		const resizeObserver = new ResizeObserver(onResize);
		resizeObserver.observe(container);

		// ── Demand-Driven Fluid Simulation subscribed to shared pointerBus ──
		const unsubscribeBus = pointerBus.subscribe({
			onPointerMove: (p: PointerSnapshot) => {
				const rect = container.getBoundingClientRect();
				if (rect.width <= 0 || rect.height <= 0) return;

				const padY = 24;
				const inside =
					p.insideWindow &&
					p.x >= rect.left &&
					p.x <= rect.right &&
					p.y >= rect.top - padY &&
					p.y <= rect.bottom + padY;

				if (inside) {
					const nx = Math.max(0, Math.min(1, (p.x - rect.left) / rect.width));
					const ny = Math.max(0, Math.min(1, 1 - (p.y - rect.top) / rect.height));

					if (!isPointerOverWordmark) {
						smoothMouse.x = nx;
						smoothMouse.y = ny;
						prevSmooth.x = nx;
						prevSmooth.y = ny;
						isPointerOverWordmark = true;
					}

					targetMouse.x = nx;
					targetMouse.y = ny;
					lastActivityTime = performance.now();
					isSimulationAwake = true;
				} else {
					isPointerOverWordmark = false;
				}
			},
			onFrame: (now: number, _dt: number, p: PointerSnapshot) => {
				if (disposed || !renderer || !isInViewport || !isSimulationAwake || renderer.getContext().isContextLost()) {
					return false;
				}

				if (!p.insideWindow) {
					isPointerOverWordmark = false;
				}

				const idleMs = now - lastActivityTime;

				// Smooth pointer inertia (subtle organic lag)
				const lerpFactor = 0.26;
				smoothMouse.x += (targetMouse.x - smoothMouse.x) * lerpFactor;
				smoothMouse.y += (targetMouse.y - smoothMouse.y) * lerpFactor;

				const dx = smoothMouse.x - prevSmooth.x;
				const dy = smoothMouse.y - prevSmooth.y;
				const dist = Math.hypot(dx, dy);

				const rect = container.getBoundingClientRect();
				const aspect = rect.width / (rect.height || 1);

				try {
					// 1. Sub-stepped fluid splats along cursor path (zero gaps at fast speeds)
					if (isPointerOverWordmark && dist > 0.00025) {
						const steps = Math.min(10, Math.max(1, Math.ceil(dist / 0.018)));
						for (let i = 1; i <= steps; i++) {
							const t = i / steps;
							const px = prevSmooth.x + dx * t;
							const py = prevSmooth.y + dy * t;

							splatMat.uniforms.uTarget.value = velocity.read.texture;
							splatMat.uniforms.uAspectRatio.value = aspect;
							splatMat.uniforms.uPoint.value.set(px, py);
							splatMat.uniforms.uColor.value.set(dx * SETTINGS.splatForce, dy * SETTINGS.splatForce, 0);
							splatMat.uniforms.uRadius.value = SETTINGS.splatRadius;
							renderPass(splatMat, velocity.write);
							velocity.swap();

							splatMat.uniforms.uTarget.value = dye.read.texture;
							splatMat.uniforms.uColor.value.set(1.0, 1.0, 1.0);
							splatMat.uniforms.uRadius.value = SETTINGS.splatRadius;
							renderPass(splatMat, dye.write);
							dye.swap();
						}
						lastActivityTime = now;
					}

					prevSmooth.x = smoothMouse.x;
					prevSmooth.y = smoothMouse.y;

					// 2. Vorticity Confinement
					curlMat.uniforms.uVelocity.value = velocity.read.texture;
					renderPass(curlMat, curlRT);

					vorticityMat.uniforms.uVelocity.value = velocity.read.texture;
					vorticityMat.uniforms.uCurl.value = curlRT.texture;
					renderPass(vorticityMat, velocity.write);
					velocity.swap();

					// 3. Advection + Natural Dissipation
					advectionMat.uniforms.uVelocity.value = velocity.read.texture;
					advectionMat.uniforms.uSource.value = velocity.read.texture;
					advectionMat.uniforms.uTexelSize.value = simTexelSize;
					advectionMat.uniforms.uDissipation.value = SETTINGS.velocityDissipation;
					renderPass(advectionMat, velocity.write);
					velocity.swap();

					advectionMat.uniforms.uVelocity.value = velocity.read.texture;
					advectionMat.uniforms.uSource.value = dye.read.texture;
					advectionMat.uniforms.uTexelSize.value = dyeTexelSize;
					advectionMat.uniforms.uDissipation.value =
						isPointerOverWordmark && idleMs < 350 ? SETTINGS.dyeDissipation : 0.955;
					renderPass(advectionMat, dye.write);
					dye.swap();

					// 4. Divergence
					divergenceMat.uniforms.uVelocity.value = velocity.read.texture;
					renderPass(divergenceMat, divergenceRT);

					// 5. Pressure Poisson Solver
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

					// 7. Composite Inflated Metallic Silver/Chrome Wordmark
					revealMat.uniforms.uDye.value = dye.read.texture;
					revealMat.uniforms.uVelocity.value = velocity.read.texture;
					revealMat.uniforms.uRevealTexture.value = revealTexture;
					revealMat.uniforms.uHeightMap.value = heightTexture;
					revealMat.uniforms.uMouse.value.set(smoothMouse.x, smoothMouse.y);
					revealMat.uniforms.uTime.value = now * 0.001;
					renderer.setRenderTarget(null);
					renderer.clear();
					renderPass(revealMat, null);
				} catch (simErr) {
					console.warn('WordmarkFluidReveal simulation warning:', simErr);
				}

				// Sleep cleanly once fluid has fully dissolved back to base black wordmark
				if (!isPointerOverWordmark && idleMs > 2800) {
					renderer.setRenderTarget(null);
					renderer.clear();
					isSimulationAwake = false;
					return false;
				}

				return true;
			},
		});

		return () => {
			disposed = true;
			unsubscribeBus();
			canvas.removeEventListener('webglcontextlost', onContextLost);
			io.disconnect();
			resizeObserver.disconnect();

			try {
				velocity?.dispose();
				dye?.dispose();
				pressure?.dispose();
				divergenceRT?.dispose();
				curlRT?.dispose();
				revealTexture?.dispose();
				heightTexture?.dispose();
				quadGeo?.dispose();
				[
					splatMat,
					advectionMat,
					curlMat,
					vorticityMat,
					divergenceMat,
					pressureMat,
					gradientSubMat,
					revealMat,
				].forEach((m) => {
					try {
						m?.dispose();
					} catch {}
				});
				if (renderer) renderer.dispose();
			} catch {}
		};
	}, []);

	return (
		<div
			ref={containerRef}
			data-fluid-wordmark
			className={`relative w-full select-none ${className}`}
			style={{ touchAction: 'pan-y' }}
		>
			{/* Accessible Semantic Heading */}
			<h1 className="sr-only">KRISH PAUL</h1>

			{/* Layer 1 — Base Wordmark: Flat, crisp monochrome black */}
			<div className="w-full">
				<canvas
					ref={baseCanvasRef}
					width={1440}
					height={260}
					className="w-full h-auto block pointer-events-none"
					aria-label="KRISH PAUL"
					role="img"
				/>
			</div>

			{/* Layer 2 — Inflated Metallic Chrome Wordmark revealed through organic fluid mask */}
			<canvas
				ref={canvasRef}
				className={`absolute inset-0 w-full h-full pointer-events-none z-10 block transition-opacity duration-300 ${
					isInteractive ? 'opacity-100' : 'opacity-0'
				}`}
				aria-hidden="true"
			/>
		</div>
	);
}

export default WordmarkFluidReveal;
