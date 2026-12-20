'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';
import { JOURNEY_CHAPTERS } from './journey-hud';
import { soundEngine } from '@/lib/sound-effects';

interface JourneySceneProps {
	currentChapterIndex: number;
	onChapterChange: (index: number) => void;
	onSelectChapter: (index: number) => void;
	isDrawerOpen: boolean;
	targetChapterIndex: number | null;
	onWarpUpdate?: (warpFactor: number, velocity: number) => void;
}

// ── Milestone Sector Coordinates in 3D Space (The Career Trajectory) ───────
export const TRAJECTORY_WAYPOINTS: [number, number, number][] = [
	[0, 0, 0],          // 01 Education: Knowledge Core
	[14, 4, -32],       // 02 Skills: Capability Constellation Sector
	[-12, 6, -68],      // 03 Projects: Autonomous Holographic Portals
	[15, -2, -104],     // 04 Experience: Aerospace Telemetry Station (India Space Lab)
	[-14, 5, -140],     // 05 Achievements: Crystalline Milestone Spire
	[11, 4, -176],      // 06 Certifications: Quantum Credential Vault
	[0, 8, -212],       // 07 Future: Infinite Ascension Light Horizon
	[0, 2, -248],       // 08 Contact: Deep Space Transmission Array
];

// Tech constellation stars for Chapter 2
const SKILL_STARS = [
	{ name: 'Python', pos: [11.5, 5.5, -31], color: 0x07cff5 },
	{ name: 'PyTorch', pos: [13.2, 6.8, -33], color: 0xfbbf24 },
	{ name: 'Machine Learning', pos: [14.8, 5.2, -30], color: 0x07cff5 },
	{ name: 'Deep Learning', pos: [16.2, 6.5, -34], color: 0x8b5cf6 },
	{ name: 'SQL & DB', pos: [12.0, 2.5, -32], color: 0x14b8a6 },
	{ name: 'FastAPI', pos: [14.0, 2.2, -31], color: 0x14b8a6 },
	{ name: 'React & Next', pos: [16.0, 3.2, -33], color: 0x07cff5 },
	{ name: 'Robotics & ROS', pos: [14.5, 4.0, -36], color: 0xfbbf24 },
];

export function JourneyScene({
	currentChapterIndex,
	onChapterChange,
	onSelectChapter,
	isDrawerOpen,
	targetChapterIndex,
	onWarpUpdate,
}: JourneySceneProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const shouldReduceMotion = useReducedMotion();

	const stateRef = useRef({
		currentChapter: currentChapterIndex,
		targetChapter: targetChapterIndex,
		scrollProgress: currentChapterIndex,
		targetProgress: currentChapterIndex,
		isDrawerOpen,
		mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
		warpFactor: 0,
		velocity: 0,
		lastReportedChapter: currentChapterIndex,
	});

	// Keep stateRef in sync with props without re-initializing WebGL
	useEffect(() => {
		stateRef.current.currentChapter = currentChapterIndex;
		stateRef.current.isDrawerOpen = isDrawerOpen;
	}, [currentChapterIndex, isDrawerOpen]);

	useEffect(() => {
		if (targetChapterIndex !== null) {
			stateRef.current.targetProgress = targetChapterIndex;
		}
	}, [targetChapterIndex]);

	useEffect(() => {
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container) return;

		// ── Scene, Camera & Renderer ─────────────────────────────────────────
		const scene = new THREE.Scene();
		scene.fog = new THREE.FogExp2(0x040814, 0.015);

		const camera = new THREE.PerspectiveCamera(
			50,
			container.clientWidth / container.clientHeight,
			0.1,
			350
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
			console.warn('WebGL context creation failed for JourneyScene:', e);
			return;
		}

		// ── Lighting ──────────────────────────────────────────────────────────
		const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
		scene.add(ambientLight);

		const dirLight = new THREE.DirectionalLight(0xa5f3fc, 0.85);
		dirLight.position.set(15, 25, 10);
		scene.add(dirLight);

		// Dynamic waypoint point lights
		const pointCyan = new THREE.PointLight(0x07cff5, 3.5, 45);
		scene.add(pointCyan);

		const pointViolet = new THREE.PointLight(0x8b5cf6, 2.8, 45);
		scene.add(pointViolet);

		// ── Flight Trajectory Spline ──────────────────────────────────────────
		const curvePoints = TRAJECTORY_WAYPOINTS.map(
			(p) => new THREE.Vector3(p[0], p[1] - 1.2, p[2])
		);
		const trajectoryCurve = new THREE.CatmullRomCurve3(curvePoints, false, 'centripetal', 0.5);

		// Inner glowing laser core
		const coreGeo = new THREE.TubeGeometry(trajectoryCurve, 160, 0.05, 8, false);
		const coreMat = new THREE.MeshBasicMaterial({
			color: 0x07cff5,
			transparent: true,
			opacity: 0.8,
		});
		const coreMesh = new THREE.Mesh(coreGeo, coreMat);
		scene.add(coreMesh);

		// Outer translucent energy conduit tube
		const outerGeo = new THREE.TubeGeometry(trajectoryCurve, 160, 0.18, 8, false);
		const outerMat = new THREE.MeshBasicMaterial({
			color: 0x8b5cf6,
			transparent: true,
			opacity: 0.25,
			wireframe: true,
		});
		const outerMesh = new THREE.Mesh(outerGeo, outerMat);
		scene.add(outerMesh);

		// Trajectory telemetry pulses (light pulses traveling along the curve)
		const pulseCount = 14;
		const pulseMeshes: THREE.Mesh[] = [];
		const pulseGeo = new THREE.SphereGeometry(0.18, 12, 12);
		const pulseMat = new THREE.MeshBasicMaterial({
			color: 0xffffff,
			transparent: true,
			opacity: 0.9,
		});

		for (let i = 0; i < pulseCount; i++) {
			const pMesh = new THREE.Mesh(pulseGeo, pulseMat);
			scene.add(pMesh);
			pulseMeshes.push(pMesh);
		}

		// ── Live Trajectory Spacecraft Beacon ("YOU ARE HERE") ─────────────────
		const shipGroup = new THREE.Group();
		
		// Futuristic delta-wing probe body
		const shipBodyGeo = new THREE.ConeGeometry(0.35, 1.2, 4);
		const shipBodyMat = new THREE.MeshStandardMaterial({
			color: 0x060a14,
			roughness: 0.2,
			metalness: 0.9,
			emissive: 0x07cff5,
			emissiveIntensity: 0.4,
		});
		const shipBody = new THREE.Mesh(shipBodyGeo, shipBodyMat);
		shipBody.rotation.x = Math.PI / 2;
		shipGroup.add(shipBody);

		// Glowing thruster plume
		const thrusterGeo = new THREE.CylinderGeometry(0.08, 0.25, 0.6, 8);
		const thrusterMat = new THREE.MeshBasicMaterial({
			color: 0x07cff5,
			transparent: true,
			opacity: 0.85,
		});
		const thruster = new THREE.Mesh(thrusterGeo, thrusterMat);
		thruster.rotation.x = Math.PI / 2;
		thruster.position.z = 0.8;
		shipGroup.add(thruster);

		// Halo ring around the ship
		const shipHaloGeo = new THREE.TorusGeometry(0.65, 0.02, 16, 32);
		const shipHaloMat = new THREE.MeshBasicMaterial({
			color: 0x8b5cf6,
			transparent: true,
			opacity: 0.7,
		});
		const shipHalo = new THREE.Mesh(shipHaloGeo, shipHaloMat);
		shipGroup.add(shipHalo);

		scene.add(shipGroup);

		// ── Starfield Constellation with Hyperspace Streaks ───────────────────
		const starCount = shouldReduceMotion ? 350 : 950;
		const starGeo = new THREE.BufferGeometry();
		const starPositions = new Float32Array(starCount * 3);
		const starColors = new Float32Array(starCount * 3);
		const baseZOffsets = new Float32Array(starCount);

		const starPalette = [
			new THREE.Color(0x07cff5),
			new THREE.Color(0x8b5cf6),
			new THREE.Color(0x14b8a6),
			new THREE.Color(0xffffff),
			new THREE.Color(0x93c5fd),
		];

		for (let i = 0; i < starCount; i++) {
			starPositions[i * 3] = (Math.random() - 0.5) * 180;
			starPositions[i * 3 + 1] = (Math.random() - 0.5) * 90;
			starPositions[i * 3 + 2] = -Math.random() * 280 + 30;
			baseZOffsets[i] = starPositions[i * 3 + 2];

			const col = starPalette[Math.floor(Math.random() * starPalette.length)];
			starColors[i * 3] = col.r;
			starColors[i * 3 + 1] = col.g;
			starColors[i * 3 + 2] = col.b;
		}

		starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
		starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

		const starMat = new THREE.PointsMaterial({
			size: 0.14,
			vertexColors: true,
			transparent: true,
			opacity: 0.8,
			blending: THREE.AdditiveBlending,
		});

		const stars = new THREE.Points(starGeo, starMat);
		scene.add(stars);

		// ── Distant Background Constellation Lines ───────────────────────────
		const constelLinesGeo = new THREE.BufferGeometry();
		const constelLinePositions: number[] = [];
		for (let i = 0; i < 40; i++) {
			const idxA = Math.floor(Math.random() * (starCount - 1));
			const idxB = Math.floor(Math.random() * (starCount - 1));
			const dist = Math.hypot(
				starPositions[idxA * 3] - starPositions[idxB * 3],
				starPositions[idxA * 3 + 1] - starPositions[idxB * 3 + 1],
				starPositions[idxA * 3 + 2] - starPositions[idxB * 3 + 2]
			);
			if (dist > 5 && dist < 35) {
				constelLinePositions.push(
					starPositions[idxA * 3], starPositions[idxA * 3 + 1], starPositions[idxA * 3 + 2],
					starPositions[idxB * 3], starPositions[idxB * 3 + 1], starPositions[idxB * 3 + 2]
				);
			}
		}
		constelLinesGeo.setAttribute('position', new THREE.Float32BufferAttribute(constelLinePositions, 3));
		const constelMat = new THREE.LineBasicMaterial({
			color: 0x07cff5,
			transparent: true,
			opacity: 0.18,
		});
		const constelLines = new THREE.LineSegments(constelLinesGeo, constelMat);
		scene.add(constelLines);

		// ── Infinite Sci-Fi Grid Floor ───────────────────────────────────────
		const gridHelper = new THREE.GridHelper(300, 60, 0x07cff5, 0x0e172a);
		gridHelper.position.set(0, -7, -120);
		scene.add(gridHelper);

		// ── Dynamic Connector Tether (Trajectory Node ➔ Floating Card) ──────
		const tetherGeo = new THREE.BufferGeometry();
		const tetherPos = new Float32Array(6); // 2 points x 3 coords
		tetherGeo.setAttribute('position', new THREE.BufferAttribute(tetherPos, 3));
		const tetherMat = new THREE.LineBasicMaterial({
			color: 0x07cff5,
			transparent: true,
			opacity: 0.65,
			blending: THREE.AdditiveBlending,
		});
		const tetherLine = new THREE.Line(tetherGeo, tetherMat);
		scene.add(tetherLine);

		// ── Interactive Milestone Sector Monuments ───────────────────────────
		const chapterObjects: THREE.Group[] = [];
		const raycastTargets: THREE.Object3D[] = [];

		TRAJECTORY_WAYPOINTS.forEach((pos, idx) => {
			const group = new THREE.Group();
			group.position.set(pos[0], pos[1], pos[2]);
			group.userData = { chapterIndex: idx };

			// Milestone orbital ground beacon rings
			const ringGeo = new THREE.RingGeometry(1.8, 1.88, 36);
			const ringMat = new THREE.MeshBasicMaterial({
				color: idx % 2 === 0 ? 0x07cff5 : 0x8b5cf6,
				side: THREE.DoubleSide,
				transparent: true,
				opacity: 0.55,
			});
			const groundRing = new THREE.Mesh(ringGeo, ringMat);
			groundRing.rotation.x = Math.PI / 2;
			groundRing.position.y = -2.8;
			group.add(groundRing);

			// Milestone Waypoint Gate Frame (Spacecraft Navigation Arch)
			const archGeo = new THREE.TorusGeometry(2.4, 0.03, 16, 48, Math.PI);
			const archMat = new THREE.MeshBasicMaterial({
				color: 0x07cff5,
				transparent: true,
				opacity: 0.45,
			});
			const arch = new THREE.Mesh(archGeo, archMat);
			arch.position.y = -0.4;
			group.add(arch);

			// ── Chapter-Specific Sci-Fi Structures ───────────────────────────
			if (idx === 0) {
				// CHAPTER 1: EDUCATION — Knowledge Core Monolith
				const baseGeo = new THREE.CylinderGeometry(1.2, 1.5, 0.4, 6);
				const baseMat = new THREE.MeshStandardMaterial({ color: 0x0c1220, roughness: 0.3, metalness: 0.8 });
				const base = new THREE.Mesh(baseGeo, baseMat);
				base.position.y = -1.2;
				group.add(base);

				const coreGeo = new THREE.OctahedronGeometry(1.3, 0);
				const coreMat = new THREE.MeshStandardMaterial({
					color: 0x07cff5,
					wireframe: true,
					emissive: 0x07cff5,
					emissiveIntensity: 0.7,
				});
				const core = new THREE.Mesh(coreGeo, coreMat);
				group.add(core);

				const ring1Geo = new THREE.TorusGeometry(1.9, 0.02, 16, 64);
				const ring1Mat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.7 });
				const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
				ring1.rotation.x = Math.PI / 3;
				group.add(ring1);
			} else if (idx === 1) {
				// CHAPTER 2: SKILLS — Interactive 3D Constellation of Technologies
				const constellationGroup = new THREE.Group();
				
				// Central celestial anchor
				const anchorGeo = new THREE.IcosahedronGeometry(0.8, 1);
				const anchorMat = new THREE.MeshStandardMaterial({
					color: 0x14b8a6,
					wireframe: true,
					emissive: 0x14b8a6,
					emissiveIntensity: 0.6,
				});
				const anchor = new THREE.Mesh(anchorGeo, anchorMat);
				constellationGroup.add(anchor);

				// Constellation star spheres and lines
				const starGeo = new THREE.SphereGeometry(0.2, 16, 16);
				const starPositionsVec: THREE.Vector3[] = [];

				SKILL_STARS.forEach((s) => {
					// Relative offset around Chapter 2
					const relX = s.pos[0] - pos[0];
					const relY = s.pos[1] - pos[1];
					const relZ = s.pos[2] - pos[2];
					const v = new THREE.Vector3(relX, relY, relZ);
					starPositionsVec.push(v);

					const starMeshMat = new THREE.MeshBasicMaterial({ color: s.color });
					const sMesh = new THREE.Mesh(starGeo, starMeshMat);
					sMesh.position.copy(v);
					constellationGroup.add(sMesh);

					// Small orbit ring around skill star
					const miniRingGeo = new THREE.RingGeometry(0.32, 0.35, 16);
					const miniRingMat = new THREE.MeshBasicMaterial({ color: s.color, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
					const miniRing = new THREE.Mesh(miniRingGeo, miniRingMat);
					miniRing.position.copy(v);
					miniRing.rotation.x = Math.PI / 2;
					constellationGroup.add(miniRing);
				});

				// Connect skill stars with constellation lines
				const linesPos: number[] = [];
				for (let i = 0; i < starPositionsVec.length - 1; i++) {
					const pA = starPositionsVec[i];
					const pB = starPositionsVec[i + 1];
					linesPos.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
				}
				// Cross links to form constellation mesh
				if (starPositionsVec.length >= 6) {
					linesPos.push(
						starPositionsVec[0].x, starPositionsVec[0].y, starPositionsVec[0].z,
						starPositionsVec[3].x, starPositionsVec[3].y, starPositionsVec[3].z,
						starPositionsVec[1].x, starPositionsVec[1].y, starPositionsVec[1].z,
						starPositionsVec[5].x, starPositionsVec[5].y, starPositionsVec[5].z
					);
				}

				const constelLinesGeo = new THREE.BufferGeometry();
				constelLinesGeo.setAttribute('position', new THREE.Float32BufferAttribute(linesPos, 3));
				const constelLineMat = new THREE.LineBasicMaterial({
					color: 0x07cff5,
					transparent: true,
					opacity: 0.6,
					blending: THREE.AdditiveBlending,
				});
				const linesMesh = new THREE.LineSegments(constelLinesGeo, constelLineMat);
				constellationGroup.add(linesMesh);

				group.add(constellationGroup);
			} else if (idx === 2) {
				// CHAPTER 3: PROJECTS — Autonomous Holographic Portals (QUANTAI & Predictify)
				const portal1Geo = new THREE.BoxGeometry(2.0, 2.8, 0.08);
				const portalMat1 = new THREE.MeshStandardMaterial({
					color: 0x07cff5,
					wireframe: true,
					emissive: 0x07cff5,
					emissiveIntensity: 0.5,
					transparent: true,
					opacity: 0.8,
				});
				const portal1 = new THREE.Mesh(portal1Geo, portalMat1);
				portal1.position.set(-1.4, 0, 0);
				portal1.rotation.y = 0.3;
				group.add(portal1);

				const portal2Geo = new THREE.BoxGeometry(2.0, 2.8, 0.08);
				const portalMat2 = new THREE.MeshStandardMaterial({
					color: 0x8b5cf6,
					wireframe: true,
					emissive: 0x8b5cf6,
					emissiveIntensity: 0.5,
					transparent: true,
					opacity: 0.8,
				});
				const portal2 = new THREE.Mesh(portal2Geo, portalMat2);
				portal2.position.set(1.4, 0, 0);
				portal2.rotation.y = -0.3;
				group.add(portal2);

				// Holographic quantum data bars
				for (let b = 0; b < 6; b++) {
					const barGeo = new THREE.BoxGeometry(0.12, 0.4 + (b % 3) * 0.4, 0.12);
					const barMat = new THREE.MeshBasicMaterial({ color: b % 2 === 0 ? 0x07cff5 : 0xfbbf24 });
					const bar = new THREE.Mesh(barGeo, barMat);
					bar.position.set(-0.8 + b * 0.32, -1.8, 0);
					group.add(bar);
				}
			} else if (idx === 3) {
				// CHAPTER 4: EXPERIENCE — Aerospace Telemetry Station (India Space Lab)
				const bodyGeo = new THREE.CylinderGeometry(0.6, 0.6, 2.6, 16);
				const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0c1220, metalness: 0.95, roughness: 0.15 });
				const body = new THREE.Mesh(bodyGeo, bodyMat);
				group.add(body);

				// Rotating solar array wings
				const panelGeo = new THREE.BoxGeometry(4.2, 0.9, 0.05);
				const panelMat = new THREE.MeshStandardMaterial({
					color: 0x07cff5,
					emissive: 0x07cff5,
					emissiveIntensity: 0.4,
					wireframe: true,
				});
				const panel = new THREE.Mesh(panelGeo, panelMat);
				group.add(panel);

				const gimbalGeo = new THREE.TorusGeometry(1.8, 0.025, 16, 64);
				const gimbalMat = new THREE.MeshBasicMaterial({ color: 0x14b8a6, transparent: true, opacity: 0.7 });
				const gimbal = new THREE.Mesh(gimbalGeo, gimbalMat);
				gimbal.rotation.x = Math.PI / 4;
				group.add(gimbal);
			} else if (idx === 4) {
				// CHAPTER 5: ACHIEVEMENTS — Crystalline Milestone Spire
				const spireGeo = new THREE.ConeGeometry(1.1, 3.6, 4);
				const spireMat = new THREE.MeshStandardMaterial({
					color: 0xfbbf24,
					emissive: 0xfbbf24,
					emissiveIntensity: 0.6,
					wireframe: true,
				});
				const spire = new THREE.Mesh(spireGeo, spireMat);
				group.add(spire);

				// Vertical laser beacon shooting into deep space
				const laserGeo = new THREE.CylinderGeometry(0.04, 0.04, 18, 8);
				const laserMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.75 });
				const laser = new THREE.Mesh(laserGeo, laserMat);
				laser.position.y = 8;
				group.add(laser);

				const auraGeo = new THREE.TorusGeometry(1.6, 0.02, 16, 32);
				const auraMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.6 });
				const aura = new THREE.Mesh(auraGeo, auraMat);
				aura.rotation.x = Math.PI / 2;
				group.add(aura);
			} else if (idx === 5) {
				// CHAPTER 6: CERTIFICATIONS — Quantum Credential Vault
				const vaultGeo = new THREE.DodecahedronGeometry(1.3, 0);
				const vaultMat = new THREE.MeshStandardMaterial({
					color: 0x8b5cf6,
					emissive: 0x8b5cf6,
					emissiveIntensity: 0.6,
					wireframe: true,
				});
				const vault = new THREE.Mesh(vaultGeo, vaultMat);
				group.add(vault);

				const ringAGeo = new THREE.TorusGeometry(2.1, 0.02, 16, 64);
				const ringAMat = new THREE.MeshBasicMaterial({ color: 0x07cff5, transparent: true, opacity: 0.6 });
				const ringA = new THREE.Mesh(ringAGeo, ringAMat);
				ringA.rotation.y = Math.PI / 3;
				group.add(ringA);
			} else if (idx === 6) {
				// CHAPTER 7: FUTURE — Infinite Ascension Light Horizon
				const gateGeo = new THREE.TorusGeometry(2.4, 0.05, 16, 80);
				const gateMat = new THREE.MeshStandardMaterial({
					color: 0x07cff5,
					emissive: 0x07cff5,
					emissiveIntensity: 0.85,
				});
				const gate = new THREE.Mesh(gateGeo, gateMat);
				group.add(gate);

				// Forward ascension light bridge
				const beamGeo = new THREE.CylinderGeometry(0.06, 0.8, 22, 16);
				const beamMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.6 });
				const beam = new THREE.Mesh(beamGeo, beamMat);
				beam.rotation.x = Math.PI / 2;
				beam.position.z = -11;
				group.add(beam);
			} else {
				// CHAPTER 8: CONTACT — Deep Space Transmission Array
				const dishGeo = new THREE.SphereGeometry(1.8, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
				const dishMat = new THREE.MeshStandardMaterial({
					color: 0x07cff5,
					wireframe: true,
					emissive: 0x07cff5,
					emissiveIntensity: 0.7,
					side: THREE.DoubleSide,
				});
				const dish = new THREE.Mesh(dishGeo, dishMat);
				dish.rotation.x = -Math.PI / 3;
				group.add(dish);

				const waveGeo = new THREE.TorusGeometry(2.6, 0.025, 16, 64);
				const waveMat = new THREE.MeshBasicMaterial({ color: 0x14b8a6, transparent: true, opacity: 0.65 });
				const wave = new THREE.Mesh(waveGeo, waveMat);
				wave.rotation.x = -Math.PI / 3;
				group.add(wave);
			}

			// Invisible hit mesh for raycaster clicks
			const hitGeo = new THREE.SphereGeometry(3.0, 16, 16);
			const hitMat = new THREE.MeshBasicMaterial({ visible: false });
			const hitMesh = new THREE.Mesh(hitGeo, hitMat);
			hitMesh.userData = { chapterIndex: idx };
			group.add(hitMesh);
			raycastTargets.push(hitMesh);

			scene.add(group);
			chapterObjects.push(group);
		});

		// ── Mouse & Touch Parallax Tracking ──────────────────────────────────
		const handleMouseMove = (e: MouseEvent) => {
			const normX = (e.clientX / window.innerWidth) * 2 - 1;
			const normY = -(e.clientY / window.innerHeight) * 2 + 1;
			stateRef.current.mouse.targetX = normX;
			stateRef.current.mouse.targetY = normY;
		};

		window.addEventListener('mousemove', handleMouseMove);

		// ── Scroll & Touch Listeners with Magnetic Snapping ──────────────────
		let wheelAccumulator = 0;
		let lastWheelTime = 0;

		const handleWheel = (e: WheelEvent) => {
			const target = e.target as HTMLElement;
			const scrollable = target ? (target.closest('[data-scrollable="true"]') as HTMLElement | null) : null;

			if (scrollable) {
				const { scrollTop, scrollHeight, clientHeight } = scrollable;
				const isDown = e.deltaY > 0;
				const atBottom = scrollTop + clientHeight >= scrollHeight - 6;
				const atTop = scrollTop <= 6;

				// Allow internal scroll inside the chapter details card
				if (isDown && !atBottom) return;
				if (!isDown && !atTop) return;
			}

			e.preventDefault();

			const now = Date.now();
			const timeDelta = now - lastWheelTime;
			if (timeDelta < 380) {
				return;
			}

			wheelAccumulator += e.deltaY;

			if (Math.abs(wheelAccumulator) >= 18) {
				const dir = Math.sign(wheelAccumulator);
				const current = Math.round(stateRef.current.targetProgress);
				const next = Math.max(0, Math.min(JOURNEY_CHAPTERS.length - 1, current + dir));

				if (next !== current) {
					stateRef.current.targetProgress = next;
					onChapterChange(next);
					lastWheelTime = now;
				}
				wheelAccumulator = 0;
			}
		};

		// Mobile touch swipe
		let touchStartY = 0;
		let lastTouchTime = 0;
		const handleTouchStart = (e: TouchEvent) => {
			touchStartY = e.touches[0].clientY;
		};

		const handleTouchEnd = (e: TouchEvent) => {
			const touchEndY = e.changedTouches[0].clientY;
			const diff = touchStartY - touchEndY;
			const now = Date.now();
			if (now - lastTouchTime < 380) return;

			if (Math.abs(diff) >= 30) {
				const dir = Math.sign(diff);
				const current = Math.round(stateRef.current.targetProgress);
				const next = Math.max(0, Math.min(JOURNEY_CHAPTERS.length - 1, current + dir));

				if (next !== current) {
					stateRef.current.targetProgress = next;
					onChapterChange(next);
					lastTouchTime = now;
				}
			}
		};

		// Keyboard controls
		const handleKeyDown = (e: KeyboardEvent) => {
			if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
			if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
				e.preventDefault();
				const next = Math.min(JOURNEY_CHAPTERS.length - 1, Math.round(stateRef.current.targetProgress) + 1);
				stateRef.current.targetProgress = next;
				onChapterChange(next);
			} else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
				e.preventDefault();
				const prev = Math.max(0, Math.round(stateRef.current.targetProgress) - 1);
				stateRef.current.targetProgress = prev;
				onChapterChange(prev);
			}
		};

		// Raycaster clicks
		const raycaster = new THREE.Raycaster();
		const mouseVec = new THREE.Vector2();

		const handleClick = (e: MouseEvent) => {
			const rect = canvas.getBoundingClientRect();
			mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
			mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

			raycaster.setFromCamera(mouseVec, camera);
			const intersects = raycaster.intersectObjects(raycastTargets);

			if (intersects.length > 0) {
				const targetIdx = intersects[0].object.userData.chapterIndex;
				if (typeof targetIdx === 'number') {
					stateRef.current.targetProgress = targetIdx;
					onChapterChange(targetIdx);
					onSelectChapter(targetIdx);
				}
			}
		};

		window.addEventListener('wheel', handleWheel, { passive: false });
		window.addEventListener('touchstart', handleTouchStart, { passive: true });
		window.addEventListener('touchend', handleTouchEnd, { passive: true });
		window.addEventListener('keydown', handleKeyDown);
		canvas.addEventListener('click', handleClick);

		// ── Resize Listener ──────────────────────────────────────────────────
		const handleResize = () => {
			if (!container || !renderer) return;
			camera.aspect = container.clientWidth / container.clientHeight;
			camera.updateProjectionMatrix();
			renderer.setSize(container.clientWidth, container.clientHeight);
		};

		window.addEventListener('resize', handleResize);

		// ── Animation Loop: Spacecraft Flight & Banking ───────────────────────
		let animId = 0;
		const clock = new THREE.Clock();
		let lastProg = currentChapterIndex;

		const animate = () => {
			animId = requestAnimationFrame(animate);
			const delta = clock.getDelta();
			const elapsed = clock.getElapsedTime();

			// Mouse parallax lerp
			stateRef.current.mouse.x += (stateRef.current.mouse.targetX - stateRef.current.mouse.x) * 0.05;
			stateRef.current.mouse.y += (stateRef.current.mouse.targetY - stateRef.current.mouse.y) * 0.05;

			// Smooth progress interpolation
			const prevScroll = stateRef.current.scrollProgress;
			const targetProg = stateRef.current.targetProgress;
			
			// Magnetic braking near milestone waypoints
			const distToTarget = targetProg - prevScroll;
			const snapStrength = Math.abs(distToTarget) < 0.25 ? 0.055 : 0.085;
			stateRef.current.scrollProgress += distToTarget * snapStrength;

			const currentProg = stateRef.current.scrollProgress;
			const progressVelocity = Math.abs(currentProg - lastProg) / (delta || 0.016);
			lastProg = currentProg;

			// Warp factor calculation based on speed
			const warpFactor = Math.min(1, Math.max(0, (progressVelocity - 0.2) / 2.2));
			stateRef.current.warpFactor = warpFactor;
			stateRef.current.velocity = progressVelocity;

			// Notify HUD of warp telemetry
			if (onWarpUpdate) {
				onWarpUpdate(warpFactor, progressVelocity);
			}

			// Modulate procedural audio synth
			soundEngine.setWarpSpeed(warpFactor);

			// Check if we docked at a new milestone chapter
			const roundedProg = Math.round(currentProg);
			if (
				Math.abs(currentProg - roundedProg) < 0.05 &&
				stateRef.current.lastReportedChapter !== roundedProg
			) {
				stateRef.current.lastReportedChapter = roundedProg;
				soundEngine.playWaypointChime();
			}

			// Map progress to normalized 0..1 curve point
			const totalWaypoints = TRAJECTORY_WAYPOINTS.length;
			const normT = Math.max(0, Math.min(0.999, currentProg / (totalWaypoints - 1)));

			// Spacecraft camera sample along spline
			const camPoint = trajectoryCurve.getPointAt(normT);
			const tangent = trajectoryCurve.getTangentAt(normT);

			// Look-ahead point further along the spline for authentic forward flight
			const lookAheadDist = 0.045;
			const lookNormT = Math.min(0.999, normT + lookAheadDist);
			const lookPoint = trajectoryCurve.getPointAt(lookNormT);

			// Dynamic FOV during warp acceleration
			const baseFov = 50;
			const targetFov = shouldReduceMotion ? baseFov : baseFov + warpFactor * 14;
			if (Math.abs(camera.fov - targetFov) > 0.1) {
				camera.fov += (targetFov - camera.fov) * 0.1;
				camera.updateProjectionMatrix();
			}

			// Desktop side offset when details panel is visible
			const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
			const sideOffset = (stateRef.current.isDrawerOpen && isDesktop) ? -2.4 : 0;

			// Camera positioning with banking roll and look-ahead
			const camElevation = 1.8;
			const camTrailZ = 7.0;

			// Subtle high-speed camera vibration during hyperspace
			const shakeX = (Math.random() - 0.5) * warpFactor * 0.05;
			const shakeY = (Math.random() - 0.5) * warpFactor * 0.05;

			camera.position.x = camPoint.x * 0.85 + sideOffset + stateRef.current.mouse.x * 0.6 + shakeX;
			camera.position.y = camPoint.y + camElevation + stateRef.current.mouse.y * 0.4 + shakeY;
			camera.position.z = camPoint.z + camTrailZ;

			// LookAt point with forward anticipation and mouse pitch/yaw
			const targetLookX = lookPoint.x + sideOffset * 0.4 + stateRef.current.mouse.x * 0.4;
			const targetLookY = lookPoint.y + stateRef.current.mouse.y * 0.2;
			const targetLookZ = lookPoint.z;

			camera.lookAt(targetLookX, targetLookY, targetLookZ);

			// Camera Banking (Roll into the curve)
			if (!shouldReduceMotion) {
				const rollAngle = -tangent.x * 0.42; // Rolls smoothly when turning horizontally
				camera.rotation.z += (rollAngle - camera.rotation.z) * 0.08;
			}

			// Position spacecraft beacon on the trajectory
			shipGroup.position.copy(camPoint);
			shipGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), tangent);
			thruster.scale.set(1 + warpFactor * 1.5, 1 + warpFactor * 1.5, 1 + warpFactor * 2.5);

			// Dynamic lights follow the spacecraft
			pointCyan.position.set(camPoint.x + 4, camPoint.y + 3, camPoint.z);
			pointViolet.position.set(camPoint.x - 4, camPoint.y + 2, camPoint.z - 3);

			// Animate trajectory pulses along the spline
			pulseMeshes.forEach((pMesh, idx) => {
				const pulseT = (elapsed * 0.12 + idx / pulseCount) % 1;
				const pulsePos = trajectoryCurve.getPointAt(pulseT);
				pMesh.position.copy(pulsePos);
				const pScale = 0.8 + Math.sin(elapsed * 4 + idx) * 0.3;
				pMesh.scale.set(pScale, pScale, pScale);
			});

			// Update Connector Tether to the active milestone
			const activeMilestone = TRAJECTORY_WAYPOINTS[roundedProg] || TRAJECTORY_WAYPOINTS[0];
			const tetherPositions = tetherLine.geometry.attributes.position.array as Float32Array;
			// Point A: Waypoint monument
			tetherPositions[0] = activeMilestone[0];
			tetherPositions[1] = activeMilestone[1];
			tetherPositions[2] = activeMilestone[2];
			// Point B: Floating panel position in 3D space
			tetherPositions[3] = camPoint.x + (isDesktop ? 3.6 : 0);
			tetherPositions[4] = camPoint.y + 0.8;
			tetherPositions[5] = camPoint.z - 2.5;
			tetherLine.geometry.attributes.position.needsUpdate = true;

			// Hyperspace star streaks during high warp speed
			if (!shouldReduceMotion) {
				const positions = starGeo.attributes.position.array as Float32Array;
				for (let i = 0; i < starCount; i++) {
					// Pull stars toward camera or stretch them into streaks
					const zIdx = i * 3 + 2;
					if (warpFactor > 0.1) {
						positions[zIdx] += warpFactor * 1.8;
						if (positions[zIdx] > camera.position.z + 10) {
							positions[zIdx] = camera.position.z - 250;
						}
					}
				}
				starGeo.attributes.position.needsUpdate = true;
			}

			// Rotate chapter monuments gently
			if (!shouldReduceMotion) {
				chapterObjects.forEach((obj, i) => {
					obj.rotation.y += delta * 0.35 * (i % 2 === 0 ? 1 : -1);
					const isTarget = roundedProg === i;
					const targetScale = isTarget ? 1.18 : 0.92;
					obj.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.06);
				});

				// Slow background cosmos drift
				stars.rotation.y = elapsed * 0.006;
				constelLines.rotation.y = elapsed * 0.006;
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
			starGeo.dispose();
			starMat.dispose();
			gridHelper.dispose();
			coreGeo.dispose();
			coreMat.dispose();
			outerGeo.dispose();
			outerMat.dispose();
			pulseGeo.dispose();
			pulseMat.dispose();
			tetherGeo.dispose();
			tetherMat.dispose();
		};
	}, [shouldReduceMotion, onChapterChange, onSelectChapter, onWarpUpdate]);

	return (
		<div ref={containerRef} className="fixed inset-0 w-full h-full select-none cursor-grab active:cursor-grabbing">
			<canvas ref={canvasRef} className="w-full h-full block" />
		</div>
	);
}
