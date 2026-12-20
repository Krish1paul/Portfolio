'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ArrowDown, Sparkles, ChevronRight, Play } from 'lucide-react';

interface JourneyIntroProps {
	onStart: () => void;
	visible: boolean;
}

export function JourneyIntro({ onStart, visible }: JourneyIntroProps) {
	// Auto-start on scroll down
	useEffect(() => {
		if (!visible) return;
		const handleWheel = (e: WheelEvent) => {
			if (e.deltaY > 15) {
				onStart();
			}
		};
		window.addEventListener('wheel', handleWheel, { passive: true });
		return () => window.removeEventListener('wheel', handleWheel);
	}, [visible, onStart]);
	return (
		<AnimatePresence>
			{visible && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0, scale: 1.05 }}
					transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
					className="fixed inset-0 z-30 flex items-center justify-center pointer-events-auto bg-[#060A12]/80 backdrop-blur-md px-4"
				>
					<div className="max-w-2xl text-center space-y-6">
						{/* Eyebrow */}
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2, duration: 0.5 }}
							className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-mono text-xs shadow-[0_0_16px_rgba(7,207,245,0.2)]"
						>
							<Sparkles className="w-3.5 h-3.5 text-cyan-400" />
							<span>BEYOND — 3D STORY PORTFOLIO</span>
						</motion.div>

						{/* Name */}
						<motion.h1
							initial={{ opacity: 0, y: 15 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3, duration: 0.6 }}
							className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-none"
						>
							Krish <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">Paul</span>
						</motion.h1>

						{/* Tagline */}
						<motion.p
							initial={{ opacity: 0, y: 15 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.4, duration: 0.6 }}
							className="text-lg sm:text-2xl text-slate-300 font-medium tracking-wide"
						>
							&ldquo;Beyond — From Learning to Building&rdquo;
						</motion.p>

						{/* Sub-description */}
						<motion.p
							initial={{ opacity: 0, y: 15 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.5, duration: 0.6 }}
							className="text-sm sm:text-base text-slate-400 max-w-lg mx-auto leading-relaxed"
						>
							Travel through an interactive 3D timeline tracing academic foundations, machine learning toolkits, autonomous engineering projects, and future horizons.
						</motion.p>

						{/* Start Journey Button */}
						<motion.div
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: 0.6, duration: 0.5 }}
							className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
						>
							<button
								type="button"
								onClick={onStart}
								className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-mono text-sm font-bold text-[#060A12] bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-[0_0_28px_rgba(7,207,245,0.4)] hover:scale-105 active:scale-95"
							>
								<Play className="w-4 h-4 fill-[#060A12]" />
								<span>ENTER BEYOND</span>
								<ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
							</button>
						</motion.div>

						{/* Hint */}
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.8, duration: 0.8 }}
							className="pt-6 font-mono text-xs text-slate-500 flex items-center justify-center gap-2"
						>
							<ArrowDown className="w-3.5 h-3.5 animate-bounce text-cyan-400" />
							<span>Scroll down or click Enter Beyond to begin · Navigate through chapters</span>
						</motion.div>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
