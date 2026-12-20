'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ODYSSEY_MILESTONES } from './types';

interface EditorialHUDProps {
	progress: number; // 0.0 to 13.0
	onSelectStep: (step: number) => void;
	isOpening: boolean;
}

// Maps each chapter ID (1 to 6) to its starting step in the 14-step sequence [0 .. 13]
const CHAPTER_START_STEPS: Record<number, number> = {
	1: 1, // Education starts at step 1
	2: 3, // Skills starts at step 3
	3: 6, // Projects starts at step 6
	4: 8, // Experience starts at step 8
	5: 10, // Certifications starts at step 10
	6: 12, // Future starts at step 12
};

export function getActiveChapter(prog: number): number {
	if (prog < 1) return 0;
	if (prog < 3) return 1;
	if (prog < 6) return 2;
	if (prog < 8) return 3;
	if (prog < 10) return 4;
	if (prog < 12) return 5;
	return 6;
}

export function EditorialHUD({
	progress,
	onSelectStep,
	isOpening,
}: EditorialHUDProps) {
	const currentChapterId = getActiveChapter(progress);
	const currentMilestone =
		ODYSSEY_MILESTONES.find((m) => m.id === currentChapterId) || ODYSSEY_MILESTONES[0];

	const totalSteps = 13;
	const progressPercent = Math.round(Math.min(100, Math.max(0, (progress / totalSteps) * 100)));

	return (
		<div className="fixed inset-0 pointer-events-none z-30 flex flex-col justify-between p-4 sm:p-6 select-none">
			{/* Top Understated Chapter Indicator */}
			<div className="pt-16 sm:pt-20 flex justify-between items-center max-w-7xl mx-auto w-full px-2 sm:px-6">
				{!isOpening && currentChapterId > 0 ? (
					<motion.div
						key={currentMilestone.id}
						initial={{ opacity: 0, y: -6 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3 }}
						className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#100607]/85 border border-[#26080D] backdrop-blur-md shadow-md"
					>
						<span className="w-1.5 h-1.5 rounded-full bg-[#D85A64]" />
						<div className="flex items-center gap-2">
							<span className="font-mono text-xs font-semibold text-[#D85A64]">
								0{currentMilestone.id}
							</span>
							<span className="text-xs font-medium text-[#F4E6CF]">
								{currentMilestone.title}
							</span>
						</div>
					</motion.div>
				) : (
					<div />
				)}

				{!isOpening && (
					<div className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-[#100607]/85 border border-[#26080D] backdrop-blur-md font-mono text-[11px] text-[#A99898]">
						<span>{progressPercent}% Trajectory</span>
					</div>
				)}
			</div>

			{/* Minimal Editorial Bottom Timeline (01 ─── 02 ─── 03 ─── 04 ─── 05 ─── 06) */}
			<div className="max-w-md mx-auto w-full pb-3">
				<div className="pointer-events-auto p-2 sm:p-2.5 rounded-2xl bg-[#100607]/85 border border-[#26080D] backdrop-blur-xl shadow-2xl flex flex-col gap-2">
					{/* Progress connector line with milestone nodes */}
					<div className="relative flex items-center justify-between px-3 py-1">
						{/* Background guide line */}
						<div className="absolute inset-x-4 h-[1.5px] bg-[#26080D]" />

						{/* Active crimson progress fill */}
						<div
							className="absolute left-4 h-[1.5px] bg-[#D85A64] transition-all duration-300"
							style={{
								width: `${Math.min(100, Math.max(0, (progress / totalSteps) * 100))}%`,
							}}
						/>

						{/* Milestone buttons (01 to 06) */}
						{ODYSSEY_MILESTONES.map((m) => {
							const startStep = CHAPTER_START_STEPS[m.id] ?? m.id;
							const isPassed = progress >= startStep - 0.35;
							const isCurrent = currentChapterId === m.id;

							return (
								<button
									key={m.id}
									type="button"
									onClick={() => onSelectStep(startStep)}
									title={`0${m.id} — ${m.title}`}
									className={`relative z-10 flex flex-col items-center gap-1 group transition-all duration-150 cursor-pointer ${
										isCurrent ? 'scale-105' : 'hover:scale-105'
									}`}
								>
									<span
										className={`w-3 h-3 rounded-full flex items-center justify-center transition-all ${
											isCurrent
												? 'bg-[#F4E6CF] ring-2 ring-[#D85A64]/50'
												: isPassed
												? 'bg-[#D85A64]'
												: 'bg-[#1a080b] border border-[#26080D] group-hover:border-[#D85A64]'
										}`}
									>
										{isCurrent && <span className="w-1 h-1 rounded-full bg-[#100607]" />}
									</span>
									<span
										className={`font-mono text-[10px] tracking-tight transition-colors ${
											isCurrent
												? 'text-[#F4E6CF] font-bold'
												: isPassed
												? 'text-[#D0C1B8]'
												: 'text-[#A99898]/70 group-hover:text-[#D0C1B8]'
										}`}
									>
										0{m.id}
									</span>
								</button>
							);
						})}
					</div>

					{/* Step navigation controls */}
					<div className="flex items-center justify-between pt-1 border-t border-[#26080D] px-1 font-mono text-[10px] text-[#A99898]">
						<button
							type="button"
							disabled={progress <= 0.2}
							onClick={() => onSelectStep(Math.max(0, Math.round(progress) - 1))}
							className="inline-flex items-center gap-1 hover:text-[#F4E6CF] disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
						>
							<ChevronLeft className="w-3 h-3" />
							<span>PREV</span>
						</button>

						<span className="text-[#D0C1B8] font-medium">
							{progress <= 0.5 ? 'Origin' : `0${currentMilestone.id} ${currentMilestone.title}`}
						</span>

						<button
							type="button"
							disabled={progress >= totalSteps - 0.2}
							onClick={() => onSelectStep(Math.min(totalSteps, Math.round(progress) + 1))}
							className="inline-flex items-center gap-1 hover:text-[#F4E6CF] disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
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
