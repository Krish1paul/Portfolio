'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ODYSSEY_MILESTONES } from './types';

interface CinematicHUDProps {
	progress: number; // 0 to 6
	onSelectMilestone: (index: number) => void;
	isOpening: boolean;
}

export function CinematicHUD({
	progress,
	onSelectMilestone,
	isOpening,
}: CinematicHUDProps) {
	const currentIdx = Math.max(0, Math.min(ODYSSEY_MILESTONES.length - 1, Math.round(progress) - 1));
	const currentMilestone = ODYSSEY_MILESTONES[currentIdx] || ODYSSEY_MILESTONES[0];

	const totalMilestones = ODYSSEY_MILESTONES.length;
	const progressPercent = Math.round(Math.min(100, Math.max(0, (progress / totalMilestones) * 100)));

	return (
		<div className="fixed inset-0 pointer-events-none z-30 flex flex-col justify-between p-4 sm:p-6 select-none">
			{/* Top Refined Chapter Indicator (Subordinate to portfolio content) */}
			<div className="pt-16 sm:pt-20 flex justify-between items-center max-w-7xl mx-auto w-full px-2 sm:px-6">
				{!isOpening && (
					<motion.div
						key={currentMilestone.id}
						initial={{ opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3 }}
						className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#060A14]/75 border border-white/[0.08] backdrop-blur-md shadow-md"
					>
						<span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
						<div className="flex items-center gap-2">
							<span className="font-mono text-xs font-semibold text-cyan-300">
								0{currentMilestone.id}
							</span>
							<span className="text-xs font-medium text-white">
								{currentMilestone.title}
							</span>
							<span className="text-xs text-slate-400 hidden sm:inline">
								— {currentMilestone.subtitle}
							</span>
						</div>
					</motion.div>
				)}

				{!isOpening && (
					<div className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-[#060A14]/75 border border-white/[0.08] backdrop-blur-md font-mono text-[11px] text-slate-400">
						<span>Progress: {progressPercent}%</span>
					</div>
				)}
			</div>

			{/* Minimal Persistent Bottom Timeline (01 ─── 02 ─── 03 ─── 04 ─── 05 ─── 06) */}
			<div className="max-w-md mx-auto w-full pb-2">
				<div className="pointer-events-auto p-2 sm:p-2.5 rounded-2xl bg-[#060A14]/80 border border-white/[0.08] backdrop-blur-xl shadow-xl flex flex-col gap-2">
					{/* Progress connector line with milestone nodes */}
					<div className="relative flex items-center justify-between px-3 py-1">
						{/* Background guide line */}
						<div className="absolute inset-x-4 h-[1.5px] bg-white/[0.08]" />

						{/* Active progress fill */}
						<div
							className="absolute left-4 h-[1.5px] bg-cyan-400/80 transition-all duration-300"
							style={{
								width: `${Math.min(100, Math.max(0, ((progress - 1) / (totalMilestones - 1)) * 100))}%`,
							}}
						/>

						{/* Milestone buttons */}
						{ODYSSEY_MILESTONES.map((m) => {
							const isPassed = progress >= m.id - 0.25;
							const isCurrent = Math.round(progress) === m.id;

							return (
								<button
									key={m.id}
									type="button"
									onClick={() => onSelectMilestone(m.id)}
									title={`0${m.id} ${m.title} — ${m.subtitle}`}
									className={`relative z-10 flex flex-col items-center gap-1 group transition-all duration-150 cursor-pointer ${
										isCurrent ? 'scale-105' : 'hover:scale-105'
									}`}
								>
									<span
										className={`w-3 h-3 rounded-full flex items-center justify-center transition-all ${
											isCurrent
												? 'bg-cyan-400 ring-2 ring-cyan-400/30'
												: isPassed
												? 'bg-cyan-500/70'
												: 'bg-[#0A101D] border border-white/[0.2] group-hover:border-cyan-400'
										}`}
									>
										{isCurrent && <span className="w-1 h-1 rounded-full bg-[#060A14]" />}
									</span>
									<span
										className={`font-mono text-[10px] tracking-tight transition-colors ${
											isCurrent
												? 'text-cyan-300 font-bold'
												: isPassed
												? 'text-slate-300'
												: 'text-slate-500 group-hover:text-slate-300'
										}`}
									>
										0{m.id}
									</span>
								</button>
							);
						})}
					</div>

					{/* Navigation stepping bar */}
					<div className="flex items-center justify-between pt-1 border-t border-white/[0.05] px-1 font-mono text-[10px] text-slate-400">
						<button
							type="button"
							disabled={progress <= 1}
							onClick={() => onSelectMilestone(Math.max(1, Math.round(progress) - 1))}
							className="inline-flex items-center gap-1 hover:text-cyan-300 disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
						>
							<ChevronLeft className="w-3 h-3" />
							<span>PREV</span>
						</button>

						<span className="text-slate-300 font-medium">
							{progress <= 0.65 ? 'Origin' : `0${currentMilestone.id} ${currentMilestone.title}`}
						</span>

						<button
							type="button"
							disabled={progress >= totalMilestones}
							onClick={() => onSelectMilestone(Math.min(totalMilestones, Math.round(progress) + 1))}
							className="inline-flex items-center gap-1 hover:text-cyan-300 disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
						>
							<span>NEXT</span>
							<ChevronRight className="w-3 h-3" />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
