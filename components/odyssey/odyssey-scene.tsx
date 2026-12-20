'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';
import { ODYSSEY_MILESTONES } from './types';
import { createTrajectoryCurve } from './trajectory';

interface OdysseySceneProps {
	progress: number;
	onProgressChange: (newProgress: number) => void;
	targetProgress: number;
	isOpening: boolean;
}

export function OdysseyScene({
	progress,
	onProgressChange,
	targetProgress,
	isOpening,
}: OdysseySceneProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const shouldReduceMotion = useReducedMotion();

	const stateRef = useRef({
		progress,
		targetProgress,
		mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
		velocity: 0,
		isOpening,
	});

	// Synchronize targetProgress without re-running Three.js init
	useEffect(() => {
		stateRef.current.targetProgress = targetProgress;
	}, [targetProgress]);

	useEffect(() => {
		stateRef.current.isOpening = isOpening;
	}, [isOpening]);

	useEffect(() => {
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container) return;

		// ── Scene, Camera & WebGL Renderer ───────────────────────────────────
		const scene = new THREE.Scene();
		// Dynamic atmospheric fog (smoothly transitions across chapters)
		const initialFogColor = new THREE.Color(0x060912);
		scene.fog = new THREE.FogExp2(initialFogColor.getHex(), 0.011);

		const camera = new THREE.PerspectiveCamera(
			50,
			container.clientWidth / container.clientHeight,
			0.1,
			360
		);

		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({
				canvas,
				alpha: true,
				antialias: true,
				powerPreference: 'high-performance',
			});
			renderer.setSize(container.clientWidth, container.clientHeight);
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
		} catch (e) {
			console.warn('WebGL context creation failed for OdysseyScene:', e);
			return;
		}

		// ── Refined Studio & Trajectory Lighting ─────────────────────────────
		const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
		scene.add(ambientLight);

		const keyLight = new THREE.DirectionalLight(0xe0f2fe, 0.95);
		keyLight.position.set(6, 12, 10);
		scene.add(keyLight);

		// Dynamic Chapter Rim Lights
		const rimCyan = new THREE.PointLight(0x07cff5, 2.5, 30);
		rimCyan.position.set(-3.5, 1.5, -2);
		scene.add(rimCyan);

		const rimViolet = new THREE.PointLight(0x8b5cf6, 2.0, 30);
		rimViolet.position.set(3.5, 2, -3);
		scene.add(rimViolet);

		// ── Spline Flight Trajectory Curve ────────────────────────────────────
		const trajectoryCurve = createTrajectoryCurve();

		// Fine, restrained, elegant path line connecting career chapters
		const pathGeo = new THREE.TubeGeometry(trajectoryCurve, 260, 0.010, 8, false);
		const pathMat = new THREE.MeshBasicMaterial({
			color: 0x38bdf8,
			transparent: true,
			opacity: 0.38,
		});
		const pathMesh = new THREE.Mesh(pathGeo, pathMat);
		scene.add(pathMesh);

		// Live traveling progress beacon (small, understated visitor coordinate)
		const beaconGroup = new THREE.Group();
		const beaconGeo = new THREE.SphereGeometry(0.065, 16, 16);
		const beaconMat = new THREE.MeshBasicMaterial({
			color: 0xffffff,
			transparent: true,
			opacity: 0.9,
		});
		const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
		beaconGroup.add(beaconMesh);
		scene.add(beaconGroup);

		// ── Real Photograph of Krish Paul (Personal Identity Anchor) ────────
		const textureLoader = new THREE.TextureLoader();

		const createHeroSubject = (position: [number, number, number], scale = 1.0) => {
			const group = new THREE.Group();
			group.position.set(...position);

			const photoWidth = 2.7 * scale;
			const photoHeight = 3.6 * scale;

			// Clean matte architectural backplate (no rotating torus or orbital rings)
			const backplateGeo = new THREE.PlaneGeometry(photoWidth + 0.08, photoHeight + 0.08);
			const backplateMat = new THREE.MeshBasicMaterial({
				color: 0x050c18,
				transparent: true,
				opacity: 0.65,
			});
			const backplate = new THREE.Mesh(backplateGeo, backplateMat);
			backplate.position.set(0, 0, -0.015);
			group.add(backplate);

			const borderGeo = new THREE.BoxGeometry(photoWidth + 0.04, photoHeight + 0.04, 0.01);
			const borderMat = new THREE.MeshBasicMaterial({
				color: 0x38bdf8,
				wireframe: true,
				transparent: true,
				opacity: 0.22,
			});
			const borderMesh = new THREE.Mesh(borderGeo, borderMat);
			borderMesh.position.set(0, 0, -0.01);
			group.add(borderMesh);

			let photoMaterial: THREE.MeshBasicMaterial | null = null;

			// Load real photo of Krish Paul with SRGB color space for natural face, clothing & skin tones
			textureLoader.load(
				'/profile-pic.jpeg',
				(texture) => {
					texture.colorSpace = THREE.SRGBColorSpace;
					texture.minFilter = THREE.LinearFilter;
					texture.magFilter = THREE.LinearFilter;
					texture.generateMipmaps = true;

					const photoGeo = new THREE.PlaneGeometry(photoWidth, photoHeight);
					photoMaterial = new THREE.MeshBasicMaterial({
						map: texture,
						transparent: true,
						opacity: 0.98,
					});
					const photoMesh = new THREE.Mesh(photoGeo, photoMaterial);
					photoMesh.position.set(0, 0, 0);
					group.add(photoMesh);
				},
				undefined,
				() => {
					// Fallback to krish-odyssey.jpg
					textureLoader.load('/images/krish-odyssey.jpg', (fallbackTex) => {
						fallbackTex.colorSpace = THREE.SRGBColorSpace;
						const photoGeo = new THREE.PlaneGeometry(photoWidth, photoHeight);
						photoMaterial = new THREE.MeshBasicMaterial({
							map: fallbackTex,
							transparent: true,
							opacity: 0.98,
						});
						const photoMesh = new THREE.Mesh(photoGeo, photoMaterial);
						group.add(photoMesh);
					});
				}
			);

			return { group, backplate, getMaterial: () => photoMaterial };
		};

		// 1. Opening Hero Subject: Positioned right in view [1.75, 0.35, 0.0] prominent in opening scene
		const openingHero = createHeroSubject([1.75, 0.35, 0.0], 1.05);
		scene.add(openingHero.group);

		// 2. Horizon Hero Subject at Milestone 06 [0, 6.2, -242]
		const horizonHero = createHeroSubject([0, 6.2, -242], 0.9);
		scene.add(horizonHero.group);

		// ── CHAPTER 01: EDUCATION ARCHITECTURAL ENVIRONMENT ──────────────────
		const eduGroup = new THREE.Group();
		eduGroup.position.set(0, 0, -28);

		// Academic Knowledge Octahedron
		const octaGeo = new THREE.OctahedronGeometry(1.3, 0);
		const octaMat = new THREE.MeshStandardMaterial({
			color: 0x07cff5,
			wireframe: true,
			emissive: 0x07cff5,
			emissiveIntensity: 0.4,
		});
		const octaMesh = new THREE.Mesh(octaGeo, octaMat);
		eduGroup.add(octaMesh);

		// Elegant architectural structural columns (no orbital rings)
		for (const xOff of [-2.4, 2.4]) {
			const colGeo = new THREE.BoxGeometry(0.08, 3.8, 0.08);
			const colMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.3 });
			const col = new THREE.Mesh(colGeo, colMat);
			col.position.set(xOff, 0, 0);
			eduGroup.add(col);
		}

		// Architectural Floor Grid
		const gridHelper = new THREE.GridHelper(16, 16, 0x07cff5, 0x1e293b);
		gridHelper.position.y = -2.6;
		eduGroup.add(gridHelper);

		scene.add(eduGroup);

		// ── CHAPTER 02: SKILLS KNOWLEDGE CONSTELLATION ───────────────────────
		const skillsGroup = new THREE.Group();
		skillsGroup.position.set(12, 3, -64);

		// Central knowledge core
		const skillCoreGeo = new THREE.IcosahedronGeometry(1.2, 1);
		const skillCoreMat = new THREE.MeshStandardMaterial({
			color: 0x14b8a6,
			wireframe: true,
			emissive: 0x14b8a6,
			emissiveIntensity: 0.45,
		});
		const skillCore = new THREE.Mesh(skillCoreGeo, skillCoreMat);
		skillsGroup.add(skillCore);

		// Constellation Nodes & Dynamic Connecting Lines
		const skillNodes: THREE.Mesh[] = [];
		const nodePositions: THREE.Vector3[] = [];
		const starGeo = new THREE.SphereGeometry(0.14, 12, 12);

		const nodeCount = 14;
		for (let i = 0; i < nodeCount; i++) {
			const theta = (i / nodeCount) * Math.PI * 2;
			const radius = 2.4 + (i % 3) * 0.8;
			const yOffset = Math.sin(theta * 3) * 1.2;
			const pos = new THREE.Vector3(
				Math.cos(theta) * radius,
				yOffset,
				Math.sin(theta) * radius
			);
			nodePositions.push(pos);

			const nodeMat = new THREE.MeshBasicMaterial({
				color: i % 3 === 0 ? 0x07cff5 : i % 3 === 1 ? 0x14b8a6 : 0x38bdf8,
			});
			const nodeMesh = new THREE.Mesh(starGeo, nodeMat);
			nodeMesh.position.copy(pos);
			skillsGroup.add(nodeMesh);
			skillNodes.push(nodeMesh);
		}

		// Constellation Network Lines
		const linePositions: number[] = [];
		for (let i = 0; i < nodeCount; i++) {
			linePositions.push(0, 0, 0);
			linePositions.push(nodePositions[i].x, nodePositions[i].y, nodePositions[i].z);

			const nextIdx = (i + 1) % nodeCount;
			linePositions.push(nodePositions[i].x, nodePositions[i].y, nodePositions[i].z);
			linePositions.push(nodePositions[nextIdx].x, nodePositions[nextIdx].y, nodePositions[nextIdx].z);
		}

		const constellationLineGeo = new THREE.BufferGeometry();
		constellationLineGeo.setAttribute(
			'position',
			new THREE.Float32BufferAttribute(linePositions, 3)
		);
		const constellationLineMat = new THREE.LineBasicMaterial({
			color: 0x14b8a6,
			transparent: true,
			opacity: 0.28,
		});
		const constellationLines = new THREE.LineSegments(constellationLineGeo, constellationLineMat);
		skillsGroup.add(constellationLines);

		scene.add(skillsGroup);

		// ── CHAPTER 03: PROJECTS ENGINEERING WORKSPACE ───────────────────────
		const projectsGroup = new THREE.Group();
		projectsGroup.position.set(-10, 4, -104);

		// Portal 1: QUANTAI (Financial AI & RL Trading)
		const quantGroup = new THREE.Group();
		quantGroup.position.set(-2.4, 0, 0);

		const quantPortalGeo = new THREE.BoxGeometry(2.4, 3.2, 0.05);
		const quantPortalMat = new THREE.MeshStandardMaterial({
			color: 0x07cff5,
			wireframe: true,
			emissive: 0x07cff5,
			emissiveIntensity: 0.4,
		});
		const quantPortal = new THREE.Mesh(quantPortalGeo, quantPortalMat);
		quantGroup.add(quantPortal);

		// 3D Candlestick Bars (Financial AI time-series engineering)
		for (let b = -3; b <= 3; b++) {
			const barHeight = 0.5 + Math.abs(b) * 0.25 + (b % 2 === 0 ? 0.3 : 0);
			const barGeo = new THREE.BoxGeometry(0.12, barHeight, 0.12);
			const barMat = new THREE.MeshBasicMaterial({
				color: b >= 0 ? 0x10b981 : 0x06b6d4,
				transparent: true,
				opacity: 0.8,
			});
			const bar = new THREE.Mesh(barGeo, barMat);
			bar.position.set(b * 0.24, (barHeight / 2) - 0.7, 0.3);
			quantGroup.add(bar);
		}
		projectsGroup.add(quantGroup);

		// Portal 2: PREDICTIFY (Placement ML Platform)
		const predGroup = new THREE.Group();
		predGroup.position.set(2.4, 0, 0);

		const predPortalGeo = new THREE.BoxGeometry(2.4, 3.2, 0.05);
		const predPortalMat = new THREE.MeshStandardMaterial({
			color: 0x8b5cf6,
			wireframe: true,
			emissive: 0x8b5cf6,
			emissiveIntensity: 0.4,
		});
		const predPortal = new THREE.Mesh(predPortalGeo, predPortalMat);
		predGroup.add(predPortal);

		// Clean digital data plane brackets (no radar rings)
		for (let p = 0; p < 3; p++) {
			const planeGeo = new THREE.BoxGeometry(1.6 - p * 0.3, 0.04, 0.04);
			const planeMat = new THREE.MeshBasicMaterial({
				color: 0xa855f7,
				transparent: true,
				opacity: 0.5 - p * 0.1,
			});
			const plane = new THREE.Mesh(planeGeo, planeMat);
			plane.position.set(0, -0.6 + p * 0.5, 0.2);
			predGroup.add(plane);
		}
		projectsGroup.add(predGroup);

		scene.add(projectsGroup);

		// ── CHAPTER 04: EXPERIENCE PROFESSIONAL ENVIRONMENT ──────────────────
		const expGroup = new THREE.Group();
		expGroup.position.set(12, -1, -144);

		// Aerospace Timeline Pillar (India Space Lab)
		const pillarGeo = new THREE.CylinderGeometry(0.35, 0.35, 3.2, 16);
		const pillarMat = new THREE.MeshStandardMaterial({
			color: 0x0f172a,
			metalness: 0.8,
			roughness: 0.2,
		});
		const pillar = new THREE.Mesh(pillarGeo, pillarMat);
		expGroup.add(pillar);

		// Restrained architectural datum crossbars (no satellite gimbal or wave rings)
		const barHGeo = new THREE.BoxGeometry(2.8, 0.04, 0.04);
		const barHMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 });
		const barH = new THREE.Mesh(barHGeo, barHMat);
		barH.position.set(0, 0.8, 0);
		expGroup.add(barH);

		const barH2 = new THREE.Mesh(barHGeo, barHMat);
		barH2.position.set(0, -0.8, 0);
		barH2.rotation.y = Math.PI / 4;
		expGroup.add(barH2);

		scene.add(expGroup);

		// ── CHAPTER 05: ACHIEVEMENTS CRYSTALLINE BENCHMARKS ──────────────────
		const achGroup = new THREE.Group();
		achGroup.position.set(-12, 3, -184);

		// Central Crystalline Spire
		const spireGeo = new THREE.ConeGeometry(0.9, 3.4, 4);
		const spireMat = new THREE.MeshStandardMaterial({
			color: 0xfbbf24,
			emissive: 0xfbbf24,
			emissiveIntensity: 0.45,
			wireframe: true,
		});
		const spire = new THREE.Mesh(spireGeo, spireMat);
		achGroup.add(spire);

		// Vertical Benchmark Light Column
		const beamGeo = new THREE.CylinderGeometry(0.02, 0.02, 18, 8);
		const beamMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.5 });
		const beam = new THREE.Mesh(beamGeo, beamMat);
		beam.position.y = 8;
		achGroup.add(beam);

		// 4 Floating Certification Milestone Markers (sleek octahedrons, no torus rings)
		for (let c = 0; c < 4; c++) {
			const certGeo = new THREE.OctahedronGeometry(0.22, 0);
			const certMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, wireframe: true, transparent: true, opacity: 0.65 });
			const certMesh = new THREE.Mesh(certGeo, certMat);
			const angle = (c / 4) * Math.PI * 2;
			certMesh.position.set(Math.cos(angle) * 2.2, 0.8 + (c % 2) * 0.5, Math.sin(angle) * 2.2);
			achGroup.add(certMesh);
		}

		scene.add(achGroup);

		// ── CHAPTER 06: THE OPEN HORIZON GATEWAY ─────────────────────────────
		const futureGroup = new THREE.Group();
		futureGroup.position.set(0, 6, -228);

		// Minimalist horizon frame pillars (no circular torus gateway ring)
		const horizonColGeo = new THREE.BoxGeometry(0.1, 4.6, 0.1);
		const horizonColMat = new THREE.MeshBasicMaterial({
			color: 0x07cff5,
			transparent: true,
			opacity: 0.5,
		});
		const colL = new THREE.Mesh(horizonColGeo, horizonColMat);
		colL.position.set(-2.8, 0, 0);
		futureGroup.add(colL);

		const colR = new THREE.Mesh(horizonColGeo, horizonColMat);
		colR.position.set(2.8, 0, 0);
		futureGroup.add(colR);

		const horizonTopGeo = new THREE.BoxGeometry(5.7, 0.08, 0.08);
		const horizonTop = new THREE.Mesh(horizonTopGeo, horizonColMat);
		horizonTop.position.set(0, 2.3, 0);
		futureGroup.add(horizonTop);

		// Light Bridge extending toward the open horizon
		const lightPathGeo = new THREE.CylinderGeometry(0.04, 0.5, 36, 16);
		const lightPathMat = new THREE.MeshBasicMaterial({
			color: 0x07cff5,
			transparent: true,
			opacity: 0.35,
		});
		const lightPath = new THREE.Mesh(lightPathGeo, lightPathMat);
		lightPath.rotation.x = Math.PI / 2;
		lightPath.position.z = -18;
		futureGroup.add(lightPath);

		scene.add(futureGroup);

		// ── Milestone Raycast Targets ────────────────────────────────────────
		const milestoneTargets: THREE.Object3D[] = [];
		const chapterRoots = [eduGroup, skillsGroup, projectsGroup, expGroup, achGroup, futureGroup];

		chapterRoots.forEach((grp, idx) => {
			const hitGeo = new THREE.SphereGeometry(3.0, 12, 12);
			const hitMat = new THREE.MeshBasicMaterial({ visible: false });
			const hitMesh = new THREE.Mesh(hitGeo, hitMat);
			hitMesh.userData = { milestoneId: idx + 1 };
			grp.add(hitMesh);
			milestoneTargets.push(hitMesh);
		});

		// ── Subtle Atmospheric Dust Particles ────────────────────────────────
		const particleCount = shouldReduceMotion ? 120 : 380;
		const particleGeo = new THREE.BufferGeometry();
		const particlePositions = new Float32Array(particleCount * 3);

		for (let i = 0; i < particleCount; i++) {
			particlePositions[i * 3] = (Math.random() - 0.5) * 60;
			particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 35;
			particlePositions[i * 3 + 2] = -Math.random() * 260 + 10;
		}

		particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
		const particleMat = new THREE.PointsMaterial({
			size: 0.08,
			color: 0xa5f3fc,
			transparent: true,
			opacity: 0.38,
		});
		const particleSystem = new THREE.Points(particleGeo, particleMat);
		scene.add(particleSystem);

		// ── Mouse Coordinates ────────────────────────────────────────────────
		const handleMouseMove = (e: MouseEvent) => {
			const normX = (e.clientX / window.innerWidth) * 2 - 1;
			const normY = -(e.clientY / window.innerHeight) * 2 + 1;
			stateRef.current.mouse.targetX = normX;
			stateRef.current.mouse.targetY = normY;
		};

		window.addEventListener('mousemove', handleMouseMove);

		// ── Scroll & Touch Listeners with Magnetic Milestone Snapping ────────
		let wheelAccumulator = 0;
		let lastWheelTime = 0;

		const handleWheel = (e: WheelEvent) => {
			e.preventDefault();
			const now = Date.now();
			if (now - lastWheelTime < 320) return;

			wheelAccumulator += e.deltaY;

			if (Math.abs(wheelAccumulator) >= 16) {
				const dir = Math.sign(wheelAccumulator);
				const current = stateRef.current.targetProgress;
				const maxProgress = ODYSSEY_MILESTONES.length; // 6
				const next = Math.max(0, Math.min(maxProgress, Math.round(current) + dir));

				if (next !== current) {
					stateRef.current.targetProgress = next;
					onProgressChange(next);
					lastWheelTime = now;
				}
				wheelAccumulator = 0;
			}
		};

		let touchStartY = 0;
		let lastTouchTime = 0;
		const handleTouchStart = (e: TouchEvent) => {
			touchStartY = e.touches[0].clientY;
		};

		const handleTouchEnd = (e: TouchEvent) => {
			const diff = touchStartY - e.changedTouches[0].clientY;
			const now = Date.now();
			if (now - lastTouchTime < 320) return;

			if (Math.abs(diff) >= 28) {
				const dir = Math.sign(diff);
				const current = stateRef.current.targetProgress;
				const maxProgress = ODYSSEY_MILESTONES.length;
				const next = Math.max(0, Math.min(maxProgress, Math.round(current) + dir));

				if (next !== current) {
					stateRef.current.targetProgress = next;
					onProgressChange(next);
					lastTouchTime = now;
				}
			}
		};

		const handleKeyDown = (e: KeyboardEvent) => {
			if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
			const maxProgress = ODYSSEY_MILESTONES.length;

			if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
				e.preventDefault();
				const next = Math.min(maxProgress, Math.round(stateRef.current.targetProgress) + 1);
				stateRef.current.targetProgress = next;
				onProgressChange(next);
			} else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
				e.preventDefault();
				const prev = Math.max(0, Math.round(stateRef.current.targetProgress) - 1);
				stateRef.current.targetProgress = prev;
				onProgressChange(prev);
			}
		};

		const raycaster = new THREE.Raycaster();
		const mouseVec = new THREE.Vector2();

		const handleClick = (e: MouseEvent) => {
			const rect = canvas.getBoundingClientRect();
			mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
			mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

			raycaster.setFromCamera(mouseVec, camera);
			const intersects = raycaster.intersectObjects(milestoneTargets);

			if (intersects.length > 0) {
				const milestoneId = intersects[0].object.userData.milestoneId;
				if (typeof milestoneId === 'number') {
					stateRef.current.targetProgress = milestoneId;
					onProgressChange(milestoneId);
				}
			}
		};

		window.addEventListener('wheel', handleWheel, { passive: false });
		window.addEventListener('touchstart', handleTouchStart, { passive: true });
		window.addEventListener('touchend', handleTouchEnd, { passive: true });
		window.addEventListener('keydown', handleKeyDown);
		canvas.addEventListener('click', handleClick);

		const handleResize = () => {
			if (!container || !renderer) return;
			camera.aspect = container.clientWidth / container.clientHeight;
			camera.updateProjectionMatrix();
			renderer.setSize(container.clientWidth, container.clientHeight);
		};

		window.addEventListener('resize', handleResize);

		// ── Dynamic Environment Lighting & Fog Transitions ───────────────────
		// Colors matching the evolving narrative of Krish's journey
		const chapterFogColors = [
			new THREE.Color(0x060912), // 0: Opening — Dark cinematic personal
			new THREE.Color(0x070d18), // 1: Education — Structured slate
			new THREE.Color(0x05131a), // 2: Skills — Deep teal data constellation
			new THREE.Color(0x0c0a1b), // 3: Projects — Indigo/violet engineering workspace
			new THREE.Color(0x08101a), // 4: Experience — Professional aerospace slate
			new THREE.Color(0x120e06), // 5: Achievements — Subtle warm amber
			new THREE.Color(0x081524), // 6: Future — Expansive horizon cyan
		];

		// ── Animation Loop: Damped Camera Rig, Banking & Look-Ahead ──────────
		let animId = 0;
		const clock = new THREE.Clock();
		let lastProg = progress;

		const animate = () => {
			animId = requestAnimationFrame(animate);
			const delta = clock.getDelta();
			const elapsed = clock.getElapsedTime();

			// Damped mouse parallax
			stateRef.current.mouse.x += (stateRef.current.mouse.targetX - stateRef.current.mouse.x) * 0.05;
			stateRef.current.mouse.y += (stateRef.current.mouse.targetY - stateRef.current.mouse.y) * 0.05;

			// Smooth spring progress with magnetic milestone snapping
			const prevProg = stateRef.current.progress;
			const targetProg = stateRef.current.targetProgress;
			const dist = targetProg - prevProg;
			
			const snapDamping = Math.abs(dist) < 0.22 ? 0.06 : 0.085;
			stateRef.current.progress += dist * snapDamping;

			const currentProg = stateRef.current.progress;
			const velocity = Math.abs(currentProg - lastProg) / (delta || 0.016);
			lastProg = currentProg;
			stateRef.current.velocity = velocity;

			// Evolve Fog & Lighting smoothly based on chapter progress
			const floorIdx = Math.max(0, Math.min(5, Math.floor(currentProg)));
			const ceilIdx = Math.min(6, floorIdx + 1);
			const blend = currentProg - floorIdx;
			const targetFogCol = new THREE.Color().lerpColors(chapterFogColors[floorIdx], chapterFogColors[ceilIdx], blend);
			if (scene.fog) {
				(scene.fog as THREE.FogExp2).color.lerp(targetFogCol, 0.05);
			}

			// Map progress (0 to 6) to normalized spline parameter (0.0 to 1.0)
			const maxProg = ODYSSEY_MILESTONES.length;
			const normT = Math.max(0, Math.min(0.999, currentProg / maxProg));

			// Sample camera path on the trajectory
			const camPoint = trajectoryCurve.getPointAt(normT);
			const tangent = trajectoryCurve.getTangentAt(normT);

			// Look-ahead point further along the spline for cinematic forward flight
			const lookAheadDist = 0.045;
			const lookNormT = Math.min(0.999, normT + lookAheadDist);
			const lookPoint = trajectoryCurve.getPointAt(lookNormT);

			// Subtle temporary FOV expansion during fast scroll
			const baseFov = 50;
			const targetFov = shouldReduceMotion ? baseFov : baseFov + Math.min(1, velocity * 0.8) * 8;
			if (Math.abs(camera.fov - targetFov) > 0.1) {
				camera.fov += (targetFov - camera.fov) * 0.1;
				camera.updateProjectionMatrix();
			}

			// Camera elevation & trail distance
			const camElevation = 1.4;
			const camTrail = 6.2;

			// Position camera along trajectory with subtle mouse parallax
			camera.position.x = camPoint.x * 0.85 + stateRef.current.mouse.x * 0.5;
			camera.position.y = camPoint.y + camElevation + stateRef.current.mouse.y * 0.35;
			camera.position.z = camPoint.z + camTrail;

			// Point camera at look-ahead point
			const targetLookX = lookPoint.x + stateRef.current.mouse.x * 0.35;
			const targetLookY = lookPoint.y + stateRef.current.mouse.y * 0.2;
			const targetLookZ = lookPoint.z;

			camera.lookAt(targetLookX, targetLookY, targetLookZ);

			// Camera banking (subtle roll into curves)
			if (!shouldReduceMotion) {
				const rollAngle = -tangent.x * 0.32;
				camera.rotation.z += (rollAngle - camera.rotation.z) * 0.07;
			}

			// Update live energy beacon along the trajectory
			beaconGroup.position.copy(camPoint);

			// Personal Photograph Placement & Dynamics:
			// In opening (currentProg <= 0.45): Anchored prominently in view at [1.75, 0.35, 0.0]
			// In subsequent chapters: Transition gracefully into ambient background frustum
			if (currentProg <= 0.45) {
				openingHero.group.position.set(1.75, 0.35, 0.0);
				openingHero.group.scale.setScalar(1.05);
				const mat = openingHero.getMaterial();
				if (mat) mat.opacity = 0.98;
			} else {
				// Keep Krish's portrait as an ambient personal visual anchor in the environment
				const targetBgX = camPoint.x + 3.6;
				const targetBgY = camPoint.y + 1.8;
				const targetBgZ = camPoint.z - 11.0;
				openingHero.group.position.x += (targetBgX - openingHero.group.position.x) * 0.08;
				openingHero.group.position.y += (targetBgY - openingHero.group.position.y) * 0.08;
				openingHero.group.position.z += (targetBgZ - openingHero.group.position.z) * 0.08;
				openingHero.group.scale.setScalar(0.55);
				const mat = openingHero.getMaterial();
				if (mat) mat.opacity = 0.38;
			}

			if (!shouldReduceMotion) {
				// Subtle mouse parallax only (no artificial bobbing movement)
				openingHero.group.rotation.y = stateRef.current.mouse.x * 0.05;
				openingHero.group.rotation.x = -stateRef.current.mouse.y * 0.03;

				// Horizon Hero Subject at milestone 6
				horizonHero.group.rotation.y = stateRef.current.mouse.x * 0.04;

				// Chapter 01: Structured architectural octahedron slow drift
				octaMesh.rotation.y += delta * 0.2;

				// Chapter 02: Skills constellation rotation & node floating
				skillsGroup.rotation.y = Math.sin(elapsed * 0.25) * 0.1;
				skillCore.rotation.x += delta * 0.2;
				skillNodes.forEach((node, idx) => {
					node.position.y = nodePositions[idx].y + Math.sin(elapsed * 1.2 + idx) * 0.05;
				});

				// Chapter 03: Projects portals subtle floating
				quantGroup.position.y = Math.sin(elapsed * 1.0) * 0.05;
				predGroup.position.y = Math.cos(elapsed * 1.0) * 0.05;

				// Chapter 05: Achievements spire subtle rotation
				spire.rotation.y += delta * 0.2;

				// Atmospheric dust drift
				particleSystem.rotation.y = elapsed * 0.003;
			}

			renderer.render(scene, camera);
		};

		animate();

		// ── Cleanup ──────────────────────────────────────────────────────────
		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('wheel', handleWheel);
			window.removeEventListener('touchstart', handleTouchStart);
			window.removeEventListener('touchend', handleTouchEnd);
			window.removeEventListener('keydown', handleKeyDown);
			canvas.removeEventListener('click', handleClick);
			window.removeEventListener('resize', handleResize);
			cancelAnimationFrame(animId);
			renderer.dispose();
			pathGeo.dispose();
			pathMat.dispose();
			particleGeo.dispose();
			particleMat.dispose();
		};
	}, [shouldReduceMotion, onProgressChange]);

	return (
		<div ref={containerRef} className="fixed inset-0 w-full h-full select-none cursor-grab active:cursor-grabbing">
			<canvas ref={canvasRef} className="w-full h-full block" />
		</div>
	);
}
