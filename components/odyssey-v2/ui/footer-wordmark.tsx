'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

export function FooterWordmark() {
	const containerRef = useRef<HTMLDivElement>(null);
	const lettersRef = useRef<(SVGTextElement | null)[]>([]);

	const word = 'KRISH PAUL';

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mediaQuery.matches) return;

		const letters = lettersRef.current.filter(Boolean) as SVGTextElement[];
		if (letters.length === 0) return;

		// Initial state: hidden below baseline with overflow mask
		letters.forEach((letter) => {
			gsap.set(letter, {
				y: 280,
				opacity: 0,
				transformOrigin: '50% 50%',
			});
		});

		// Random staggered slide-up entrance inspired directly by noth.in's hx()
		const shuffled = [...letters].sort(() => Math.random() - 0.5);

		const trigger = ScrollTrigger.create({
			trigger: container,
			start: 'top 92%',
			once: true,
			onEnter: () => {
				gsap.to(shuffled, {
					y: 0,
					opacity: 1,
					duration: 1.2,
					ease: 'power4.inOut',
					stagger: 0.04,
				});
			},
		});

		// Interactive squish and elastic bounce on hover for each letter (noth.in signature)
		const handlers: { letter: SVGTextElement; onEnter: () => void }[] = [];

		letters.forEach((letter) => {
			let isAnimating = false;
			const onEnter = () => {
				if (isAnimating) return;
				isAnimating = true;

				gsap.timeline({
					onComplete: () => {
						isAnimating = false;
					},
				})
					.to(letter, {
						scale: 0.15,
						duration: 0.35,
						ease: 'power2.inOut',
					})
					.to(letter, {
						scale: 1,
						duration: 1.8,
						ease: 'elastic.out(1, 0.65)',
					});
			};

			letter.addEventListener('mouseenter', onEnter);
			handlers.push({ letter, onEnter });
		});

		return () => {
			trigger.kill();
			handlers.forEach(({ letter, onEnter }) => {
				letter.removeEventListener('mouseenter', onEnter);
				gsap.killTweensOf(letter);
			});
		};
	}, []);

	// Render oversized responsive SVG with individual letter glyphs
	// Total width 1440, height 280
	return (
		<div
			ref={containerRef}
			className="w-full overflow-hidden select-none cursor-pointer pt-12 pb-4"
		>
			<svg
				viewBox="0 0 1440 250"
				className="w-full h-auto block overflow-visible"
				aria-label="KRISH PAUL"
				role="img"
			>
				<defs>
					<clipPath id="footer-wordmark-clip">
						<rect x="0" y="-50" width="1440" height="350" />
					</clipPath>
				</defs>
				<g clipPath="url(#footer-wordmark-clip)">
					{word.split('').map((char, idx) => {
						// Approximate proportional X positions across 1440 width
						// K R I S H   P A U L (10 chars including space)
						const charPositions = [
							50,   // K
							185,  // R
							320,  // I
							410,  // S
							530,  // H
							680,  // space
							790,  // P
							920,  // A
							1065, // U
							1210, // L
						];

						if (char === ' ') return null;

						return (
							<text
								key={idx}
								ref={(el) => {
									lettersRef.current[idx] = el;
								}}
								x={charPositions[idx]}
								y="200"
								textAnchor="middle"
								className="fill-white font-display font-black hover:fill-cyan-400 transition-colors duration-300"
								style={{
									fontSize: '220px',
									fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
									fontWeight: 900,
									letterSpacing: '-0.05em',
									cursor: 'pointer',
								}}
							>
								{char}
							</text>
						);
					})}
				</g>
			</svg>
		</div>
	);
}

export default FooterWordmark;
