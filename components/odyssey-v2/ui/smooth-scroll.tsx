'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollProps {
	children: React.ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
	useEffect(() => {
		// Respect prefers-reduced-motion
		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mediaQuery.matches) {
			return;
		}

		// Initialize Lenis with noth.in's exact duration and exponential easing
		const lenis = new Lenis({
			duration: 1.2,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			orientation: 'vertical',
			gestureOrientation: 'vertical',
			smoothWheel: true,
			touchMultiplier: 2,
		});

		if (typeof window !== 'undefined') {
			(window as any).lenis = lenis;
		}

		// Sync Lenis scroll with GSAP ScrollTrigger
		lenis.on('scroll', () => {
			ScrollTrigger.update();
		});

		const tickerCallback = (time: number) => {
			lenis.raf(time * 1000);
		};

		gsap.ticker.add(tickerCallback);
		gsap.ticker.lagSmoothing(0);

		return () => {
			if (typeof window !== 'undefined') {
				delete (window as any).lenis;
			}
			gsap.ticker.remove(tickerCallback);
			lenis.destroy();
		};
	}, []);

	return <>{children}</>;
}

export default SmoothScroll;
