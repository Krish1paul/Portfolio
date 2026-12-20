'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

export default function HeroScene() {
	const containerRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const shouldReduceMotion = useReducedMotion();

	useEffect(() => {
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container) return;

		// ── WebGL Context Loss Handler ──────────────────────────────────────
		const onContextLost = (e: Event) => {
			e.preventDefault();
		};
		canvas.addEventListener('webglcontextlost', onContextLost, false);

		// ── Three.js Scene, Camera & Renderer ────────────────────────────────
		const scene = new THREE.Scene();
		scene.fog = new THREE.FogExp2('#060A12', 0.08);

		const initWidth = container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 800);
		const initHeight = container.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 600);

		const camera = new THREE.PerspectiveCamera(
			45,
			initWidth / (initHeight || 1),
			0.1,
			100
		);
		camera.position.set(0, 0, 6.2);

		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({
				canvas,
				alpha: true,
				antialias: true,
				powerPreference: 'high-performance',
			});
			renderer.setSize(initWidth, initHeight);
			renderer.setPixelRatio(Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5));
		} catch (e) {
			console.warn('WebGL context creation failed for HeroScene, skipping 3D background:', e);
			canvas.removeEventListener('webglcontextlost', onContextLost);
			return;
		}

		// ── Lights ───────────────────────────────────────────────────────────
		const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
		scene.add(ambientLight);

		const cyanPoint = new THREE.PointLight(0x07cff5, 2.2, 20);
		cyanPoint.position.set(3, 3, 3);
		scene.add(cyanPoint);

		const violetPoint = new THREE.PointLight(0x8b5cf6, 1.8, 20);
		violetPoint.position.set(-3, -2, 2);
		scene.add(violetPoint);

		// ── Central Data Core Group ──────────────────────────────────────────
		const coreGroup = new THREE.Group();
		scene.add(coreGroup);

		// 1. Inner Glowing Core
		const innerCoreGeo = new THREE.SphereGeometry(0.7, 32, 32);
		const innerCoreMat = new THREE.MeshBasicMaterial({
			color: 0x07cff5,
			transparent: true,
			opacity: 0.25,
			blending: THREE.AdditiveBlending,
		});
		const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
		coreGroup.add(innerCore);

		// 2. Translucent Wireframe Icosahedron (Data Core)
		const wireframeGeo = new THREE.IcosahedronGeometry(1.25, 2);
		const wireframeMat = new THREE.MeshStandardMaterial({
			color: 0x07cff5,
			wireframe: true,
			emissive: 0x07cff5,
			emissiveIntensity: 0.5,
			roughness: 0.2,
			metalness: 0.9,
			transparent: true,
			opacity: 0.65,
		});
		const wireframeMesh = new THREE.Mesh(wireframeGeo, wireframeMat);
		coreGroup.add(wireframeMesh);

		// 3. Inner Secondary Octahedron
		const octaGeo = new THREE.OctahedronGeometry(0.95, 0);
		const octaMat = new THREE.MeshBasicMaterial({
			color: 0x8b5cf6,
			wireframe: true,
			transparent: true,
			opacity: 0.45,
		});
		const octaMesh = new THREE.Mesh(octaGeo, octaMat);
		coreGroup.add(octaMesh);

		// ── Concentric Orbit Rings ───────────────────────────────────────────
		// Ring 1 - Cyan Outer Ring
		const ring1Group = new THREE.Group();
		const ring1Geo = new THREE.TorusGeometry(2.6, 0.012, 16, 100);
		const ring1Mat = new THREE.MeshBasicMaterial({
			color: 0x07cff5,
			transparent: true,
			opacity: 0.45,
		});
		const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
		ring1.rotation.x = Math.PI / 3;
		ring1Group.add(ring1);

		// Satellite node on Ring 1
		const sat1Geo = new THREE.SphereGeometry(0.06, 16, 16);
		const sat1Mat = new THREE.MeshBasicMaterial({ color: 0x07cff5 });
		const sat1 = new THREE.Mesh(sat1Geo, sat1Mat);
		sat1.position.set(2.6, 0, 0);
		ring1Group.add(sat1);
		coreGroup.add(ring1Group);

		// Ring 2 - Violet Middle Ring
		const ring2Group = new THREE.Group();
		const ring2Geo = new THREE.TorusGeometry(2.1, 0.01, 16, 100);
		const ring2Mat = new THREE.MeshBasicMaterial({
			color: 0x8b5cf6,
			transparent: true,
			opacity: 0.4,
		});
		const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
		ring2.rotation.x = -Math.PI / 4;
		ring2.rotation.y = Math.PI / 6;
		ring2Group.add(ring2);

		const sat2Geo = new THREE.SphereGeometry(0.05, 16, 16);
		const sat2Mat = new THREE.MeshBasicMaterial({ color: 0xa78bfa });
		const sat2 = new THREE.Mesh(sat2Geo, sat2Mat);
		sat2.position.set(0, 2.1, 0);
		ring2Group.add(sat2);
		coreGroup.add(ring2Group);

		// Ring 3 - Teal Inner Ring
		const ring3Group = new THREE.Group();
		const ring3Geo = new THREE.TorusGeometry(1.65, 0.009, 16, 100);
		const ring3Mat = new THREE.MeshBasicMaterial({
			color: 0x14b8a6,
			transparent: true,
			opacity: 0.35,
		});
		const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
		ring3.rotation.x = Math.PI / 5;
		ring3.rotation.y = -Math.PI / 3;
		ring3Group.add(ring3);
		coreGroup.add(ring3Group);

		// ── Floating Data Particles Cloud ────────────────────────────────────
		const particleCount = shouldReduceMotion ? 60 : 160;
		const particleGeo = new THREE.BufferGeometry();
		const positions = new Float32Array(particleCount * 3);
		const colors = new Float32Array(particleCount * 3);

		const palette = [
			new THREE.Color(0x07cff5),
			new THREE.Color(0x8b5cf6),
			new THREE.Color(0x14b8a6),
		];

		for (let i = 0; i < particleCount; i++) {
			const r = 2.4 + Math.random() * 4.8;
			const theta = Math.random() * Math.PI * 2;
			const phi = Math.acos(Math.random() * 2 - 1);

			positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
			positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
			positions[i * 3 + 2] = r * Math.cos(phi);

			const c = palette[Math.floor(Math.random() * palette.length)];
			colors[i * 3] = c.r;
			colors[i * 3 + 1] = c.g;
			colors[i * 3 + 2] = c.b;
		}

		particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
		particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

		const particleMat = new THREE.PointsMaterial({
			size: 0.055,
			vertexColors: true,
			transparent: true,
			opacity: 0.8,
			blending: THREE.AdditiveBlending,
			depthWrite: false,
		});

		const particles = new THREE.Points(particleGeo, particleMat);
		coreGroup.add(particles);

		// ── Distant Horizon Grid Plane ───────────────────────────────────────
		const gridHelper = new THREE.GridHelper(36, 36, 0x07cff5, 0x131b2e);
		gridHelper.position.set(0, -3.2, -1);
		scene.add(gridHelper);

		// ── Mouse Movement Tracking for Smooth Parallax ──────────────────────
		let targetCameraX = 0;
		let targetCameraY = 0;

		const handleMouseMove = (e: MouseEvent) => {
			if (shouldReduceMotion) return;
			const nx = (e.clientX / window.innerWidth) * 2 - 1;
			const ny = -(e.clientY / window.innerHeight) * 2 + 1;
			targetCameraX = nx * 0.5;
			targetCameraY = ny * 0.35;
		};

		window.addEventListener('mousemove', handleMouseMove, { passive: true });

		// ── Resize Listener ──────────────────────────────────────────────────
		const handleResize = () => {
			if (!container || !renderer) return;
			const w = container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 800);
			const h = container.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 600);
			camera.aspect = w / (h || 1);
			camera.updateProjectionMatrix();
			renderer.setSize(w, h);
		};

		window.addEventListener('resize', handleResize);

		// ── Animation Loop ───────────────────────────────────────────────────
		let animId = 0;
		let clock = new THREE.Clock();
		let isRunning = true;

		const animate = () => {
			if (!isRunning) return;
			animId = requestAnimationFrame(animate);

			// Safely verify WebGL context is alive before issuing draw calls
			if (!renderer || renderer.getContext().isContextLost()) return;

			const delta = clock.getDelta();
			const elapsed = clock.getElapsedTime();

			if (!shouldReduceMotion) {
				// Gentle floating & rotation
				wireframeMesh.rotation.y += delta * 0.14;
				wireframeMesh.rotation.x += delta * 0.07;
				octaMesh.rotation.y -= delta * 0.1;
				octaMesh.rotation.z += delta * 0.04;

				// Slow pulse of inner core
				const pulse = 0.85 + Math.sin(elapsed * 2) * 0.15;
				innerCore.scale.set(pulse, pulse, pulse);

				// Orbiting rings rotation
				ring1Group.rotation.z += delta * 0.12;
				ring1Group.rotation.x += delta * 0.05;

				ring2Group.rotation.y += delta * 0.09;
				ring2Group.rotation.z -= delta * 0.04;

				ring3Group.rotation.x -= delta * 0.07;
				ring3Group.rotation.y += delta * 0.08;

				// Particle cloud rotation
				particles.rotation.y += delta * 0.035;

				// Grid moving horizon
				gridHelper.position.z = (elapsed * 0.25) % 2;

				// Smooth Camera Parallax
				camera.position.x += (targetCameraX - camera.position.x) * 0.04;
				camera.position.y += (targetCameraY - camera.position.y) * 0.04;
				camera.lookAt(0, 0, 0);
			}

			try {
				renderer.render(scene, camera);
			} catch (renderErr) {
				console.warn('HeroScene render warning:', renderErr);
			}
		};

		animate();

		return () => {
			isRunning = false;
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('resize', handleResize);
			canvas.removeEventListener('webglcontextlost', onContextLost);
			if (animId) cancelAnimationFrame(animId);

			if (renderer) {
				try {
					renderer.dispose();
				} catch (err) {
					console.warn('HeroScene renderer cleanup warning:', err);
				}
			}

			[
				innerCoreGeo,
				innerCoreMat,
				wireframeGeo,
				wireframeMat,
				octaGeo,
				octaMat,
				ring1Geo,
				ring1Mat,
				ring2Geo,
				ring2Mat,
				ring3Geo,
				ring3Mat,
				particleGeo,
				particleMat,
				gridHelper,
			].forEach((item) => {
				try {
					item?.dispose();
				} catch {}
			});
		};
	}, [shouldReduceMotion]);

	return (
		<div ref={containerRef} className="w-full h-full pointer-events-none absolute inset-0 select-none">
			<canvas ref={canvasRef} className="w-full h-full block" />
		</div>
	);
}
