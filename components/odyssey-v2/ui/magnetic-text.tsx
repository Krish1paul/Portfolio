'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface MagneticTextProps {
	text: string;
	className?: string;
	radius?: number;
	force?: number;
	as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

export function MagneticText({
	text,
	className = '',
	radius = 180,
	force = 220,
	as: Component = 'span',
}: MagneticTextProps) {
	const containerRef = useRef<HTMLElement>(null);
	const spansRef = useRef<(HTMLSpanElement | null)[]>([]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		// Respect prefers-reduced-motion
		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mediaQuery.matches) return;

		const spans = spansRef.current.filter(Boolean) as HTMLSpanElement[];
		if (spans.length === 0) return;

		const onMouseMove = (e: MouseEvent) => {
			const mouseX = e.clientX;
			const mouseY = e.clientY;

			spans.forEach((span) => {
				const rect = span.getBoundingClientRect();
				const centerX = rect.left + rect.width / 2;
				const centerY = rect.top + rect.height / 2;

				const dx = mouseX - centerX;
				const dy = mouseY - centerY;
				const dist = Math.sqrt(dx * dx + dy * dy);

				if (dist < radius) {
					const angle = Math.atan2(centerY - mouseY, centerX - mouseX);
					const strength = Math.pow((radius - dist) / radius, 1.3) * force;
					const targetX = -Math.cos(angle) * strength;
					const targetY = -Math.sin(angle) * strength;

					gsap.to(span, {
						x: targetX,
						y: targetY,
						duration: 0.45,
						ease: 'power2.out',
						overwrite: 'auto',
					});
				} else {
					gsap.to(span, {
						x: 0,
						y: 0,
						duration: 1.4,
						ease: 'elastic.out(1, 0.4)',
						overwrite: 'auto',
					});
				}
			});
		};

		const onMouseLeave = () => {
			spans.forEach((span) => {
				gsap.to(span, {
					x: 0,
					y: 0,
					duration: 1.4,
					ease: 'elastic.out(1, 0.4)',
					overwrite: 'auto',
				});
			});
		};

		window.addEventListener('mousemove', onMouseMove, { passive: true });
		container.addEventListener('mouseleave', onMouseLeave);

		return () => {
			window.removeEventListener('mousemove', onMouseMove);
			container.removeEventListener('mouseleave', onMouseLeave);
			spans.forEach((s) => gsap.killTweensOf(s));
		};
	}, [radius, force]);

	// Split words and letters while maintaining whitespace
	const words = text.split(' ');

	return (
		<Component
			ref={containerRef as any}
			className={`inline-block select-none cursor-default ${className}`}
		>
			<span className="sr-only">{text}</span>
			<span aria-hidden="true" className="inline">
				{words.map((word, wordIdx) => (
					<span key={wordIdx} className="inline-block whitespace-nowrap">
						{word.split('').map((char, charIdx) => {
							const globalIdx = words.slice(0, wordIdx).join(' ').length + (wordIdx > 0 ? 1 : 0) + charIdx;
							return (
								<span
									key={charIdx}
									ref={(el) => {
										spansRef.current[globalIdx] = el;
									}}
									data-magnetic-char
									data-hoverme="true"
									className="inline-block will-change-transform transform-gpu pointer-events-none"
								>
									{char}
								</span>
							);
						})}
						{wordIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
					</span>
				))}
			</span>
		</Component>
	);
}

export default MagneticText;
