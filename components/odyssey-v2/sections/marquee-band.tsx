'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function MarqueeBand() {
	const shouldReduceMotion = useReducedMotion();
	const text = 'BUILD · LEARN · CREATE · SOLVE · EXPLORE · IMPACT · ';

	return (
		<motion.div
			initial={shouldReduceMotion ? {} : { opacity: 0 }}
			whileInView={{ opacity: 1 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
			aria-hidden="true"
			className="w-full bg-[#000000] text-white py-12 sm:py-20 overflow-hidden border-y border-white/10 select-none"
		>
			<div className="flex whitespace-nowrap will-change-transform">
				<div className={`flex ${shouldReduceMotion ? '' : 'animate-marquee-loop'}`}>
					<span className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white/90 px-4">
						{text}
					</span>
					<span className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white/90 px-4">
						{text}
					</span>
				</div>
				<div className={`flex ${shouldReduceMotion ? '' : 'animate-marquee-loop'}`} aria-hidden="true">
					<span className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white/90 px-4">
						{text}
					</span>
					<span className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white/90 px-4">
						{text}
					</span>
				</div>
			</div>
		</motion.div>
	);
}

export default MarqueeBand;
