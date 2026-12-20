'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface MagneticBadgeProps {
	children: React.ReactNode;
	className?: string;
	influenceRadius?: number;
	maxDistance?: number;
	rotationForce?: number;
	scaleOnHover?: number;
}

export function MagneticBadge({
	children,
	className = '',
	influenceRadius = 240,
	maxDistance = 60,
	rotationForce = 15,
	scaleOnHover = 1.1,
}: MagneticBadgeProps) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mediaQuery.matches) return;

		const onMouseMove = (e: MouseEvent) => {
			const rect = el.getBoundingClientRect();
			const centerX = rect.left + rect.width / 2;
			const centerY = rect.top + rect.height / 2;

			const dx = e.clientX - centerX;
			const dy = e.clientY - centerY;
			const dist = Math.sqrt(dx * dx + dy * dy);

			if (dist < influenceRadius) {
				const factor = Math.pow((influenceRadius - dist) / influenceRadius, 1.4);
				const targetX = (dx / dist) * factor * maxDistance;
				const targetY = (dy / dist) * factor * maxDistance;
				const angle = Math.atan2(dy, dx);
				const rot = Math.cos(angle) * factor * rotationForce;

				gsap.to(el, {
					x: targetX,
					y: targetY,
					rotation: rot,
					scale: 1 + factor * (scaleOnHover - 1),
					duration: 0.35,
					ease: 'power3.out',
					overwrite: 'auto',
				});
			} else {
				gsap.to(el, {
					x: 0,
					y: 0,
					rotation: 0,
					scale: 1,
					duration: 1.2,
					ease: 'elastic.out(1, 0.4)',
					overwrite: 'auto',
				});
			}
		};

		const onMouseLeave = () => {
			gsap.to(el, {
				x: 0,
				y: 0,
				rotation: 0,
				scale: 1,
				duration: 1.2,
				ease: 'elastic.out(1, 0.4)',
				overwrite: 'auto',
			});
		};

		window.addEventListener('mousemove', onMouseMove, { passive: true });
		window.addEventListener('mouseleave', onMouseLeave);

		return () => {
			window.removeEventListener('mousemove', onMouseMove);
			window.removeEventListener('mouseleave', onMouseLeave);
			gsap.killTweensOf(el);
		};
	}, [influenceRadius, maxDistance, rotationForce, scaleOnHover]);

	return (
		<div ref={ref} className={`inline-block will-change-transform transform-gpu ${className}`}>
			{children}
		</div>
	);
}

export default MagneticBadge;
