'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface WorkCursorProps {
	targetSelector?: string;
	label?: string;
}

export function WorkCursor({ targetSelector = '[data-work-card]', label = 'EXPLORE' }: WorkCursorProps) {
	const cursorRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const cursor = cursorRef.current;
		if (!cursor) return;

		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mediaQuery.matches) return;

		// Set initial state
		gsap.set(cursor, {
			position: 'fixed',
			xPercent: -50,
			yPercent: -50,
			left: 0,
			top: 0,
			scale: 0,
			autoAlpha: 0,
			pointerEvents: 'none',
			zIndex: 9999,
		});

		const pos = { tx: 0, ty: 0, cx: 0, cy: 0, active: false, raf: 0 };
		const LERP = 0.12;

		const loop = () => {
			pos.cx += (pos.tx - pos.cx) * LERP;
			pos.cy += (pos.ty - pos.cy) * LERP;
			gsap.set(cursor, { x: pos.cx, y: pos.cy });

			if (pos.active || Math.abs(pos.cx - pos.tx) > 0.05 || Math.abs(pos.cy - pos.ty) > 0.05) {
				pos.raf = requestAnimationFrame(loop);
			} else {
				pos.raf = 0;
			}
		};

		const onMouseMove = (e: MouseEvent) => {
			pos.tx = e.clientX;
			pos.ty = e.clientY;

			// Check if cursor is over target element
			const target = (e.target as HTMLElement)?.closest(targetSelector);
			if (target) {
				if (!pos.active) {
					pos.active = true;
					pos.cx = pos.tx;
					pos.cy = pos.ty;
					gsap.set(cursor, { x: pos.cx, y: pos.cy });
					gsap.to(cursor, {
						scale: 1,
						autoAlpha: 1,
						duration: 0.5,
						ease: 'back.out(2)',
						overwrite: 'auto',
					});
				}
				if (!pos.raf) pos.raf = requestAnimationFrame(loop);
			} else {
				if (pos.active) {
					pos.active = false;
					gsap.to(cursor, {
						scale: 0,
						autoAlpha: 0,
						duration: 0.3,
						ease: 'power3.in',
						overwrite: 'auto',
					});
				}
			}
		};

		window.addEventListener('mousemove', onMouseMove, { passive: true });

		return () => {
			window.removeEventListener('mousemove', onMouseMove);
			if (pos.raf) cancelAnimationFrame(pos.raf);
		};
	}, [targetSelector]);

	return (
		<div
			ref={cursorRef}
			className="fixed top-0 left-0 hidden md:flex items-center gap-2.5 px-4 py-2 rounded-full bg-white text-black font-mono-meta text-[11px] font-bold tracking-widest uppercase shadow-2xl border border-black/20 select-none will-change-transform"
			style={{ transform: 'translate(-50%, -50%) scale(0)' }}
		>
			<span>{label}</span>
			<svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
				<path d="M8.60254 0.353516L13.1188 4.86981L8.60254 9.3861" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
				<line y1="4.87" x2="13.1188" y2="4.87" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
			</svg>
		</div>
	);
}
