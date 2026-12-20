'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Compass } from 'lucide-react';

interface CinematicOpeningProps {
	progress: number;
	onBegin: () => void;
}

export function CinematicOpening({ progress, onBegin }: CinematicOpeningProps) {
	// Fade out opening typography cleanly as user scrolls forward
	const opacity = Math.max(0, 1 - progress * 2.2);
	const translateY = progress * -60;

	if (opacity <= 0.01) return null;

	return (
		<div
			style={{ opacity, transform: `translate3d(0, ${translateY}px, 0)` }}
			className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 sm:p-10 lg:p-16 transition-opacity duration-300"
		>
			{/* Top Badge */}
			<div className="pt-16 sm:pt-20 max-w-7xl mx-auto w-full flex justify-start">
				<motion.div
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.15 }}
					className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-cyan-300 font-mono text-[11px] tracking-wider backdrop-blur-md"
				>
					<Compass className="w-3.5 h-3.5 text-cyan-400" />
					<span>ODYSSEY // CINEMATIC CAREER TRAJECTORY</span>
				</motion.div>
			</div>

			{/* Main Title & Personal Narrative (Left Column) */}
			<div className="max-w-7xl mx-auto w-full my-auto py-8">
				<div className="max-w-xl text-left space-y-6 pointer-events-auto">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, delay: 0.25 }}
						className="space-y-2"
					>
						<h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-none uppercase">
							KRISH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300">PAUL</span>
						</h1>
						<p className="font-mono text-xs sm:text-sm text-cyan-400 tracking-widest font-semibold uppercase">
							CSE • DATA SCIENCE
						</p>
					</motion.div>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.4 }}
						className="text-sm sm:text-base text-slate-300 max-w-md font-light leading-relaxed"
					>
						&ldquo;Building systems at the intersection of data, intelligence and technology.&rdquo;
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 15 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.55 }}
						className="flex flex-wrap gap-2 text-xs font-mono text-slate-300 pt-1"
					>
						<span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm">
							Manipal Univ. Jaipur
						</span>
						<span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm">
							AI / ML & RL Trading
						</span>
						<span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm">
							Autonomous Systems
						</span>
					</motion.div>

					{/* Action Controls */}
					<motion.div
						initial={{ opacity: 0, y: 15 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.7 }}
						className="pt-2 flex flex-col items-start gap-2.5"
					>
						<button
							type="button"
							onClick={onBegin}
							className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-semibold text-[#060A14] bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300 hover:from-cyan-300 hover:to-amber-200 transition-all shadow-[0_0_24px_rgba(7,207,245,0.25)] hover:scale-105 active:scale-95 cursor-pointer"
						>
							<span>BEGIN JOURNEY</span>
							<ArrowDown className="w-3.5 h-3.5" />
						</button>
						<p className="font-mono text-[11px] text-slate-400 flex items-center gap-1.5">
							<span>Scroll or swipe to travel through career chapters</span>
						</p>
					</motion.div>
				</div>
			</div>

			<div className="h-6" />
		</div>
	);
}
