'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';

interface CinematicStageProps {
	progress: number; // Continuous 0.0 to 13.0
}

interface StageKeyframe {
	scale: number;
	rotY: number; // Simulated 3D turning angle in degrees
	rotZ: number; // Subtle tilt in degrees
	xShift: number; // Horizontal shift in vw (keeps face clear of text)
	yShift: number; // Vertical shift in vh
	glowShiftX: number; // Parallax shift of rear backlight
	shadowSide: 'left' | 'right' | 'center';
}

// 14 Discrete Keyframe moments mapped across the 14 sequential story steps [0 .. 13]
// Smoothly swings from frontal (0) -> left turn (-8.5deg) -> swings through center -> right turn (+8.5deg) -> returns to balanced frontal (0deg)
const STAGE_KEYFRAMES: StageKeyframe[] = [
	// 0: Opening — Neutral frontal pose, balanced
	{ scale: 1.0, rotY: 0, rotZ: 0, xShift: 0, yShift: 0, glowShiftX: 0, shadowSide: 'center' },
	// 1: Education Part A — Begins turning slightly left
	{ scale: 1.04, rotY: -5.0, rotZ: -0.5, xShift: 7.5, yShift: 0.5, glowShiftX: 12, shadowSide: 'left' },
	// 2: Education Part B — Reaches peak leftward turn
	{ scale: 1.07, rotY: -8.5, rotZ: -0.9, xShift: 9.5, yShift: 1.0, glowShiftX: 18, shadowSide: 'left' },
	// 3: Skills Part A — Easing back towards center
	{ scale: 1.09, rotY: -4.0, rotZ: -0.4, xShift: 10.5, yShift: 1.4, glowShiftX: 8, shadowSide: 'left' },
	// 4: Skills Part B — Crossing neutral center towards right
	{ scale: 1.11, rotY: 2.0, rotZ: 0.25, xShift: 11.5, yShift: 1.8, glowShiftX: -4, shadowSide: 'right' },
	// 5: Skills Part C — Turning towards the right
	{ scale: 1.13, rotY: 6.5, rotZ: 0.7, xShift: 12.0, yShift: 2.0, glowShiftX: -14, shadowSide: 'right' },
	// 6: Projects Part A (QUANTAI) — Peak rightward 3D turn, cinematic medium shot
	{ scale: 1.16, rotY: 8.5, rotZ: 0.9, xShift: 13.0, yShift: 2.3, glowShiftX: -18, shadowSide: 'right' },
	// 7: Projects Part B (PREDICTIFY) — Easing back from right
	{ scale: 1.15, rotY: 5.0, rotZ: 0.5, xShift: 12.5, yShift: 2.0, glowShiftX: -10, shadowSide: 'right' },
	// 8: Experience Part A (India Space Lab) — Passing through neutral center
	{ scale: 1.13, rotY: 0, rotZ: 0, xShift: 11.5, yShift: 1.8, glowShiftX: 0, shadowSide: 'center' },
	// 9: Experience Part B (IEEE) — Gentle leftward turn
	{ scale: 1.11, rotY: -4.5, rotZ: -0.5, xShift: 11.0, yShift: 1.5, glowShiftX: 10, shadowSide: 'left' },
	// 10: Certifications Part A (IBM) — Returning towards center
	{ scale: 1.09, rotY: -2.0, rotZ: -0.2, xShift: 9.5, yShift: 1.2, glowShiftX: 5, shadowSide: 'left' },
	// 11: Certifications Part B (SQL & Java) — Balanced gentle poise
	{ scale: 1.07, rotY: 1.5, rotZ: 0.2, xShift: 8.5, yShift: 0.8, glowShiftX: -3, shadowSide: 'right' },
	// 12: Future Part A (Horizon) — Centering
	{ scale: 1.04, rotY: 0, rotZ: 0, xShift: 4.5, yShift: 0.4, glowShiftX: 0, shadowSide: 'center' },
	// 13: Future Part B (Let's Connect) — Settled in balanced frontal composition
	{ scale: 1.02, rotY: 0, rotZ: 0, xShift: 0, yShift: 0, glowShiftX: 0, shadowSide: 'center' },
];

function interpolateTransform(prog: number, isMobile: boolean) {
	const clamped = Math.max(0, Math.min(STAGE_KEYFRAMES.length - 1, prog));
	const idx = Math.floor(clamped);
	const nextIdx = Math.min(STAGE_KEYFRAMES.length - 1, idx + 1);
	const fraction = clamped - idx;

	// Smooth cubic Hermite interpolation
	const t = fraction * fraction * (3 - 2 * fraction);

	const curr = STAGE_KEYFRAMES[idx];
	const next = STAGE_KEYFRAMES[nextIdx];

	const scale = curr.scale + (next.scale - curr.scale) * t;
	let rotY = curr.rotY + (next.rotY - curr.rotY) * t;
	let rotZ = curr.rotZ + (next.rotZ - curr.rotZ) * t;
	let xShift = curr.xShift + (next.xShift - curr.xShift) * t;
	let yShift = curr.yShift + (next.yShift - curr.yShift) * t;
	const glowShiftX = curr.glowShiftX + (next.glowShiftX - curr.glowShiftX) * t;

	// Calculate foreshortening compression based on horizontal turn angle
	const rad = Math.abs(rotY) * (Math.PI / 180);
	const scaleX = Math.cos(rad) * 0.98 + 0.02;

	// Mobile restraints: Keep centered with dampened rotation
	if (isMobile) {
		xShift = 0;
		rotY = rotY * 0.45;
		rotZ = rotZ * 0.4;
		yShift = yShift * 0.5;
	}

	return { scale, rotY, rotZ, scaleX, xShift, yShift, glowShiftX };
}

export function CinematicStage({ progress }: CinematicStageProps) {
	const shouldReduceMotion = useReducedMotion();
	const [mouse, setMouse] = useState({ x: 0, y: 0 });
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const checkMobile = () => setIsMobile(window.innerWidth < 768);
		checkMobile();
		window.addEventListener('resize', checkMobile);
		return () => window.removeEventListener('resize', checkMobile);
	}, []);

	useEffect(() => {
		if (shouldReduceMotion) return;

		const handleMouseMove = (e: MouseEvent) => {
			const normX = (e.clientX / window.innerWidth) * 2 - 1;
			const normY = (e.clientY / window.innerHeight) * 2 - 1;
			setMouse({ x: normX, y: normY });
		};

		window.addEventListener('mousemove', handleMouseMove, { passive: true });
		return () => window.removeEventListener('mousemove', handleMouseMove);
	}, [shouldReduceMotion]);

	const { scale, rotY, rotZ, scaleX, xShift, yShift, glowShiftX } = interpolateTransform(
		progress,
		isMobile
	);

	// Mouse parallax
	const subjectParallaxX = shouldReduceMotion ? 0 : mouse.x * 10;
	const subjectParallaxY = shouldReduceMotion ? 0 : mouse.y * 6;
	const bgParallaxX = shouldReduceMotion ? 0 : -mouse.x * 6;
	const bgParallaxY = shouldReduceMotion ? 0 : -mouse.y * 4;

	const effectiveScale = shouldReduceMotion ? 1.0 : scale;
	const effectiveRotY = shouldReduceMotion ? 0 : rotY;
	const effectiveRotZ = shouldReduceMotion ? 0 : rotZ;
	const effectiveScaleX = shouldReduceMotion ? 1.0 : scaleX;

	// Calculate simulated 3D dynamic shading based on rotation angle:
	// When turning left (rotY < 0), receding left side gains subtle depth falloff, right side catches warm rim.
	// When turning right (rotY > 0), receding right side gains depth falloff, left side catches highlight.
	const absRot = Math.abs(effectiveRotY);
	const shadowIntensity = Math.min(0.28, (absRot / 9.0) * 0.28);
	const rimIntensity = Math.min(0.20, (absRot / 9.0) * 0.20);

	let shadingGradient = 'none';
	if (effectiveRotY < -0.5) {
		// Turning left
		shadingGradient = `linear-gradient(to right, rgba(16, 6, 7, ${shadowIntensity}) 0%, rgba(16, 6, 7, 0) 45%, rgba(216, 90, 100, ${rimIntensity}) 100%)`;
	} else if (effectiveRotY > 0.5) {
		// Turning right
		shadingGradient = `linear-gradient(to left, rgba(16, 6, 7, ${shadowIntensity}) 0%, rgba(16, 6, 7, 0) 45%, rgba(216, 90, 100, ${rimIntensity}) 100%)`;
	}

	return (
		<div
			className="fixed inset-0 w-full h-full overflow-hidden select-none pointer-events-none z-0 bg-[#100607]"
			style={{ perspective: '1200px' }}
		>
			{/* ── Layer 1: Cinematic Dark Burgundy Background ─────────────────── */}
			<div
				className="absolute -inset-10 transition-all duration-700 ease-out"
				style={{
					background:
						'radial-gradient(ellipse at 50% 50%, #26080d 0%, #170609 52%, #100607 100%)',
					transform: `translate3d(${bgParallaxX}px, ${bgParallaxY}px, 0)`,
				}}
			/>

			{/* ── Layer 2: Diffused Crimson Rear Backlight (Shifts opposite to rotation for 2.5D depth) ── */}
			<div
				className="absolute inset-0 transition-opacity duration-700 ease-out pointer-events-none"
				style={{
					background: `radial-gradient(circle at calc(50% + ${xShift * 0.6}vw + ${glowShiftX}px) 46%, rgba(117, 21, 37, 0.45) 0%, rgba(38, 8, 13, 0.32) 42%, transparent 70%)`,
				}}
			/>

			{/* ── Layer 3: Warm Lantern Rim Accent (Reflecting restaurant warm light softly) ── */}
			<div
				className="absolute top-0 right-1/4 w-1/2 h-full pointer-events-none opacity-40"
				style={{
					background:
						'radial-gradient(ellipse at 65% 35%, rgba(216, 90, 100, 0.16) 0%, transparent 60%)',
				}}
			/>

			{/* ── Layer 4: Simulated 3D Centered Waist-Up Portrait ──────────────── */}
			<div
				className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-500 ease-out pt-10 sm:pt-14"
				style={{
					transform: `translate3d(calc(${xShift}vw + ${subjectParallaxX}px), calc(${yShift}vh + ${subjectParallaxY}px), 0) scale(${effectiveScale}) rotateY(${effectiveRotY}deg) rotateZ(${effectiveRotZ}deg) scaleX(${effectiveScaleX})`,
					transformOrigin: '50% 50%',
					transformStyle: 'preserve-3d',
					willChange: 'transform',
				}}
			>
				<div
					className="relative h-[58vh] sm:h-[64vh] md:h-[68vh] lg:h-[72vh] max-h-[720px] w-auto aspect-[225/388]"
					style={{
						filter:
							'drop-shadow(0 25px 50px rgba(0,0,0,0.92)) drop-shadow(0 0 40px rgba(117,21,37,0.35)) drop-shadow(0 4px 12px rgba(0,0,0,0.7))',
					}}
				>
					{/* The Clean Isolated Waist-Up Portrait */}
					<Image
						src="/images/krish-waist-up.webp"
						alt="Krish Paul — Centered Waist-Up Cinematic Portrait"
						fill
						priority
						sizes="(max-width: 768px) 80vw, (max-width: 1200px) 50vw, 40vw"
						className="object-contain object-bottom pointer-events-none"
					/>

					{/* ── Layer 4B: Dynamic 3D Directional Shading Overlay (Simulates turning volume) ── */}
					{shadingGradient !== 'none' && (
						<div
							className="absolute inset-0 pointer-events-none mix-blend-multiply transition-opacity duration-300"
							style={{
								background: shadingGradient,
								WebkitMaskImage: 'url(/images/krish-waist-up.webp)',
								WebkitMaskSize: 'contain',
								WebkitMaskRepeat: 'no-repeat',
								WebkitMaskPosition: 'bottom',
								maskImage: 'url(/images/krish-waist-up.webp)',
								maskSize: 'contain',
								maskRepeat: 'no-repeat',
								maskPosition: 'bottom',
							}}
						/>
					)}
				</div>
			</div>

			{/* ── Layer 5: Ambient Restrained Vignette ─────────────────────────── */}
			<div
				className="absolute inset-0 pointer-events-none"
				style={{
					background:
						'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(16, 6, 7, 0.88) 100%)',
				}}
			/>

			{/* ── Layer 6: Subtle Cinematic Texture ───────────────────────────── */}
			<div
				className="absolute inset-0 pointer-events-none opacity-[0.022]"
				style={{
					backgroundImage:
						'radial-gradient(#f4e6cf 1px, transparent 1px), radial-gradient(#f4e6cf 1px, transparent 1px)',
					backgroundSize: '28px 28px',
					backgroundPosition: '0 0, 14px 14px',
				}}
			/>
		</div>
	);
}
