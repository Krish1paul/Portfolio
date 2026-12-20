'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface KineticHeadingProps {
	text: string;
	className?: string;
	driftDirection?: 'left' | 'right';
	driftAmount?: number;
}

export function KineticHeading({
	text,
	className = '',
	driftDirection = 'left',
	driftAmount = 16,
}: KineticHeadingProps) {
	const shouldReduceMotion = useReducedMotion();
	const containerRef = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ['start 0.95', 'end 0.15'],
	});

	const sign = driftDirection === 'left' ? -1 : 1;
	const x = useTransform(
		scrollYProgress,
		[0, 1],
		shouldReduceMotion ? [0, 0] : [sign * -driftAmount, sign * driftAmount]
	);
	const scale = useTransform(
		scrollYProgress,
		[0, 0.5, 1],
		shouldReduceMotion ? [1, 1, 1] : [0.975, 1, 0.99]
	);

	const words = text.split(' ');

	if (shouldReduceMotion) {
		return (
			<div ref={containerRef}>
				<h2 className={className}>{text}</h2>
			</div>
		);
	}

	return (
		<div ref={containerRef} className="overflow-hidden py-1">
			<motion.h2
				style={{ x, scale }}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, amount: 0.2 }}
				variants={{
					hidden: {},
					visible: {
						transition: {
							staggerChildren: 0.065,
						},
					},
				}}
				className={`${className} will-change-transform origin-left`}
			>
				{words.map((word, idx) => (
					<span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top mr-[0.24em] last:mr-0">
						<motion.span
							variants={{
								hidden: { y: '112%', rotate: 1.4, opacity: 0.12 },
								visible: {
									y: '0%',
									rotate: 0,
									opacity: 1,
									transition: {
										duration: 0.92,
										ease: [0.16, 1, 0.3, 1],
									},
								},
							}}
							className="inline-block will-change-transform origin-bottom-left"
						>
							{word}
						</motion.span>
					</span>
				))}
			</motion.h2>
		</div>
	);
}

export default KineticHeading;
