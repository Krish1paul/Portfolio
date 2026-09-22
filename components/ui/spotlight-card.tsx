'use client';

import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SpotlightCardProps extends HTMLMotionProps<'div'> {
	children: React.ReactNode;
	className?: string;
	spotlightColor?: string;
	glowColor?: 'green' | 'cyan' | 'teal';
	enableTilt?: boolean;
	tape?: boolean;
	hudBrackets?: boolean;
}

export function SpotlightCard({
	children,
	className,
	glowColor = 'green',
	hudBrackets = false,
	style,
	...props
}: SpotlightCardProps) {
	const shouldReduceMotion = useReducedMotion();

	const glowHover =
		glowColor === 'cyan'
			? 'hover:border-cyan-500/40 hover:shadow-[0_0_25px_-3px_rgba(6,182,212,0.2)]'
			: glowColor === 'teal'
			? 'hover:border-teal-500/40 hover:shadow-[0_0_25px_-3px_rgba(20,184,166,0.2)]'
			: 'hover:border-emerald-500/40 hover:shadow-[0_0_25px_-3px_rgba(16,185,129,0.2)]';

	return (
		<motion.div
			whileHover={
				shouldReduceMotion
					? undefined
					: {
							y: -3,
							transition: { duration: 0.2, ease: 'easeOut' },
					  }
			}
			className={cn(
				'relative rounded-xl border border-white/[0.08] bg-[#0F141F]/90 backdrop-blur-md text-foreground transition-all duration-300 shadow-lg group overflow-hidden',
				glowHover,
				hudBrackets && 'corner-brackets',
				className
			)}
			style={style}
			{...props}
		>
			{/* Top subtle highlight rim */}
			<div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

			<div className="relative z-10 h-full flex flex-col">{children}</div>
		</motion.div>
	);
}
