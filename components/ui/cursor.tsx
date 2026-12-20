'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export function CustomCursor() {
	const pathname = usePathname();
	const is3D = Boolean(pathname?.startsWith('/3d'));
	const shouldReduceMotion = useReducedMotion();
	const [isVisible, setIsVisible] = useState(false);
	const [isTouch, setIsTouch] = useState(false);
	const [isHovered, setIsHovered] = useState(false);

	// Mouse positions
	const mouseX = useMotionValue(-100);
	const mouseY = useMotionValue(-100);

	// Velocity tracking for trail swoosh
	const [angle, setAngle] = useState(0);
	const lastPos = useRef({ x: -100, y: -100, time: 0 });

	// Smooth staged trailing springs for soft cyan swooshing trail
	const t1X = useSpring(mouseX, { damping: 28, stiffness: 350, mass: 0.2 });
	const t1Y = useSpring(mouseY, { damping: 28, stiffness: 350, mass: 0.2 });

	const t2X = useSpring(mouseX, { damping: 24, stiffness: 250, mass: 0.35 });
	const t2Y = useSpring(mouseY, { damping: 24, stiffness: 250, mass: 0.35 });

	const t3X = useSpring(mouseX, { damping: 20, stiffness: 170, mass: 0.5 });
	const t3Y = useSpring(mouseY, { damping: 20, stiffness: 170, mass: 0.5 });

	useEffect(() => {
		if (is3D) return;

		// Strict check for touch or coarse pointer devices
		if (
			typeof window !== 'undefined' &&
			window.matchMedia('(hover: none) or (pointer: coarse)').matches
		) {
			setIsTouch(true);
			return;
		}

		const moveCursor = (e: MouseEvent) => {
			const cx = e.clientX;
			const cy = e.clientY;
			mouseX.set(cx);
			mouseY.set(cy);
			if (!isVisible) setIsVisible(true);

			const dx = cx - lastPos.current.x;
			const dy = cy - lastPos.current.y;
			if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
				setAngle(Math.atan2(dy, dx) * (180 / Math.PI));
			}

			lastPos.current = { x: cx, y: cy, time: performance.now() };
		};

		const handlePointerOver = (e: PointerEvent) => {
			const target = e.target as HTMLElement;
			const interactive = target.closest(
				'a, button, [role="button"], input, textarea, select, label, [tabindex]:not([tabindex="-1"])'
			);
			setIsHovered(!!interactive);
		};

		const handleMouseLeave = () => setIsVisible(false);
		const handleMouseEnter = () => setIsVisible(true);

		window.addEventListener('mousemove', moveCursor, { passive: true });
		document.addEventListener('pointerover', handlePointerOver, { passive: true });
		document.addEventListener('mouseleave', handleMouseLeave);
		document.addEventListener('mouseenter', handleMouseEnter);

		return () => {
			window.removeEventListener('mousemove', moveCursor);
			document.removeEventListener('pointerover', handlePointerOver);
			document.removeEventListener('mouseleave', handleMouseLeave);
			document.removeEventListener('mouseenter', handleMouseEnter);
		};
	}, [is3D, mouseX, mouseY, isVisible]);

	// Never render in 3D mode, on touch devices, or for users with reduced motion preferences
	if (is3D || isTouch || shouldReduceMotion) return null;

	return (
		<div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
			{/* Trail Point 3 (Farthest back, softest fade) */}
			<motion.div
				className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
				style={{
					x: t3X,
					y: t3Y,
					width: isHovered ? 12 : 7,
					height: isHovered ? 12 : 7,
					opacity: isVisible ? (isHovered ? 0.35 : 0.2) : 0,
					background: 'radial-gradient(circle, rgba(7, 207, 245, 0.6) 0%, transparent 80%)',
					filter: 'blur(2px)',
				}}
				transition={{ duration: 0.05 }}
			/>

			{/* Trail Point 2 (Middle swoosh trail) */}
			<motion.div
				className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
				style={{
					x: t2X,
					y: t2Y,
					width: isHovered ? 10 : 6,
					height: isHovered ? 10 : 6,
					opacity: isVisible ? (isHovered ? 0.6 : 0.45) : 0,
					background: 'rgba(7, 207, 245, 0.55)',
					boxShadow: '0 0 8px rgba(7, 207, 245, 0.4)',
				}}
				transition={{ duration: 0.05 }}
			/>

			{/* Trail Point 1 (Near follow) */}
			<motion.div
				className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
				style={{
					x: t1X,
					y: t1Y,
					width: isHovered ? 8 : 5,
					height: isHovered ? 8 : 5,
					opacity: isVisible ? (isHovered ? 0.85 : 0.7) : 0,
					background: 'rgba(7, 207, 245, 0.85)',
					boxShadow: '0 0 10px rgba(7, 207, 245, 0.6)',
				}}
				transition={{ duration: 0.05 }}
			/>

			{/* Lead Cursor Point (Exact crisp cyan dot) */}
			<motion.div
				className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
				style={{
					x: mouseX,
					y: mouseY,
					width: isHovered ? 8 : 5,
					height: isHovered ? 8 : 5,
					opacity: isVisible ? 1 : 0,
					background: '#07CFF5',
					boxShadow: '0 0 6px #07CFF5, 0 0 12px rgba(7, 207, 245, 0.8)',
				}}
				transition={{ duration: 0.05 }}
			/>
		</div>
	);
}
