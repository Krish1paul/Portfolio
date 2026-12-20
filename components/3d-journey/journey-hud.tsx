'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
	ChevronLeft,
	ChevronRight,
	Maximize2,
	Volume2,
	VolumeX,
	GraduationCap,
	Cpu,
	Code2,
	Briefcase,
	Award,
	ShieldCheck,
	Sparkles,
	Radio,
	Navigation,
} from 'lucide-react';
import { soundEngine } from '@/lib/sound-effects';
import { TRAJECTORY_WAYPOINTS } from './journey-scene';

export interface Chapter {
	id: number;
	key: string;
	title: string;
	label: string;
	sectorCode: string;
	icon: React.ComponentType<{ className?: string }>;
	summary: string;
}

export const JOURNEY_CHAPTERS: Chapter[] = [
	{
		id: 1,
		key: 'education',
		title: 'EDUCATION',
		label: 'Academic Foundations',
		sectorCode: 'SECTOR-01 // ACADEMIA',
		icon: GraduationCap,
		summary: 'B.Tech CSE (Data Science) @ Manipal Univ Jaipur · 7.43 CGPA',
	},
	{
		id: 2,
		key: 'skills',
		title: 'SKILLS',
		label: 'Capability Constellation',
		sectorCode: 'SECTOR-02 // NEURAL & CODE',
		icon: Cpu,
		summary: 'Machine Learning, Python, PyTorch, SQL, Statistics & Systems',
	},
	{
		id: 3,
		key: 'projects',
		title: 'PROJECTS',
		label: 'Autonomous Portals',
		sectorCode: 'SECTOR-03 // DEPLOYED SYSTEMS',
		icon: Code2,
		summary: 'QUANTAI (RL Trading Engine) & Predictify (Career AI)',
	},
	{
		id: 4,
		key: 'experience',
		title: 'EXPERIENCE',
		label: 'Aerospace Telemetry',
		sectorCode: 'SECTOR-04 // ORBITAL & RESEARCH',
		icon: Briefcase,
		summary: 'India Space Lab (Summer Intern) & IEEE Sensors Council Lead',
	},
	{
		id: 5,
		key: 'achievements',
		title: 'ACHIEVEMENTS',
		label: 'Milestones & Honors',
		sectorCode: 'SECTOR-05 // QUANT BENCHMARKS',
		icon: Award,
		summary: '+9.35% Trading Alpha, 88% Placement Accuracy, Academic Standing',
	},
	{
		id: 6,
		key: 'certifications',
		title: 'CERTIFICATIONS',
		label: 'Credential Vault',
		sectorCode: 'SECTOR-06 // VERIFIED VAULT',
		icon: ShieldCheck,
		summary: 'IBM Data Science, Relational SQL, Tools & NPTEL Java',
	},
	{
		id: 7,
		key: 'future',
		title: 'FUTURE',
		label: 'Infinite Horizon',
		sectorCode: 'SECTOR-07 // HORIZON ASCENSION',
		icon: Sparkles,
		summary: 'Autonomous AI architectures, neural forecasting & scalable ML',
	},
	{
		id: 8,
		key: 'contact',
		title: 'CONTACT',
		label: 'Deep-Space Telemetry',
		sectorCode: 'SECTOR-08 // COMM BEACON',
		icon: Radio,
		summary: 'Connect via Email, LinkedIn, GitHub, WhatsApp & Phone',
	},
];

interface JourneyHUDProps {
	currentChapterIndex: number;
	progress: number;
	onSelectChapter: (index: number) => void;
	onOpenDrawer: () => void;
	isDrawerOpen: boolean;
	warpFactor?: number;
	velocity?: number;
}

export function JourneyHUD({
	currentChapterIndex,
	progress,
	onSelectChapter,
	onOpenDrawer,
	isDrawerOpen,
	warpFactor = 0,
	velocity = 0,
}: JourneyHUDProps) {
	const current = JOURNEY_CHAPTERS[currentChapterIndex] || JOURNEY_CHAPTERS[0];
	const Icon = current.icon;
	const [isMuted, setIsMuted] = useState(true);

	useEffect(() => {
		setIsMuted(soundEngine.getMuted());
	}, []);

	const handleToggleAudio = () => {
		const muted = soundEngine.toggleMute();
		setIsMuted(muted);
	};

	const coords = TRAJECTORY_WAYPOINTS[currentChapterIndex] || [0, 0, 0];
	const progressPercent = Math.round(progress * 100);

	// Flight regime indicator
	const isWarp = warpFactor > 0.15;
	const isDocked = velocity < 0.2;

	return (
		<div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-3 sm:p-5 select-none">
			{/* ── Top Bar: Spacecraft HUD & Audio Telemetry ────────────────────── */}
			<div className="pt-16 sm:pt-20 flex items-start justify-between gap-3 max-w-7xl mx-auto w-full">
				{/* Chapter Counter & Sector Badge */}
				<motion.div
					key={current.id}
					initial={{ opacity: 0, x: -15 }}
					animate={{ opacity: 1, x: 0 }}
					className="pointer-events-auto flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#060A14]/85 border border-cyan-500/30 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.7)]"
				>
					<div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/35 text-cyan-300 flex items-center justify-center shrink-0">
						<Icon className="w-4 h-4" />
					</div>
					<div>
						<div className="flex items-center gap-2">
							<span className="font-mono text-[10px] text-cyan-400 font-bold tracking-widest uppercase">
								{current.sectorCode}
							</span>
							<span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
						</div>
						<div className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5">
							<span>0{current.id} {current.title}</span>
							<span className="text-slate-400 font-normal hidden sm:inline">— {current.label}</span>
						</div>
					</div>
				</motion.div>

				{/* Flight Telemetry Status & Audio Controller */}
				<div className="flex items-center gap-2">
					{/* Live Spacecraft Regime Telemetry */}
					<div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#060A14]/85 border border-cyan-500/25 backdrop-blur-xl font-mono text-[10px] text-slate-300">
						<Navigation className="w-3 h-3 text-cyan-400" />
						<span>POS: [{coords[0]}, {coords[1]}, {coords[2]}]</span>
						<span className="text-slate-600">|</span>
						<span className={`font-bold ${isWarp ? 'text-amber-400 animate-pulse' : isDocked ? 'text-teal-400' : 'text-cyan-300'}`}>
							{isWarp ? '⚡ WARP SPEED' : isDocked ? '● DOCKED' : '▲ CRUISING'}
						</span>
					</div>

					{/* Optional Audio Synthesizer Control */}
					<button
						type="button"
						onClick={handleToggleAudio}
						className={`pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[11px] font-semibold border backdrop-blur-xl transition-all shadow-[0_0_12px_rgba(0,0,0,0.5)] ${
							!isMuted
								? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_16px_rgba(7,207,245,0.25)]'
								: 'bg-[#060A14]/85 border-white/[0.12] text-slate-400 hover:text-slate-200 hover:border-cyan-500/40'
						}`}
						title={isMuted ? 'Enable Sci-Fi Flight Audio (Synthesizer)' : 'Mute Audio'}
					>
						{!isMuted ? (
							<>
								<Volume2 className="w-3.5 h-3.5 text-cyan-400" />
								<span>AUDIO ON</span>
							</>
						) : (
							<>
								<VolumeX className="w-3.5 h-3.5 text-slate-400" />
								<span>AUDIO OFF</span>
							</>
						)}
					</button>

					{/* Quick Inspect Button when drawer is tucked */}
					{!isDrawerOpen && (
						<motion.button
							type="button"
							onClick={onOpenDrawer}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-semibold text-cyan-300 bg-cyan-950/70 border border-cyan-500/35 hover:bg-cyan-500/20 shadow-[0_0_16px_rgba(7,207,245,0.2)] backdrop-blur-xl transition-all"
						>
							<Maximize2 className="w-3 h-3" />
							<span>Inspect Chapter</span>
						</motion.button>
					)}
				</div>
			</div>

			{/* ── Bottom Bar: Persistent Timeline & Waypoint Jumper ─────────────── */}
			<div className="max-w-4xl mx-auto w-full space-y-2.5 pb-2">
				{/* Progress trajectory line with nodes */}
				<div className="relative flex items-center justify-between px-3">
					<div className="absolute inset-x-3 h-[2px] bg-white/[0.1]" />
					<div
						className="absolute left-3 h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-violet-500 transition-all duration-300"
						style={{ width: `${Math.min(100, Math.max(0, (currentChapterIndex / (JOURNEY_CHAPTERS.length - 1)) * 100))}%` }}
					/>

					{JOURNEY_CHAPTERS.map((chap, idx) => {
						const isPassed = idx <= currentChapterIndex;
						const isCurrent = idx === currentChapterIndex;
						return (
							<button
								key={chap.id}
								type="button"
								onClick={() => onSelectChapter(idx)}
								aria-label={`Jump to ${chap.title}`}
								className={`pointer-events-auto relative z-10 w-4 h-4 rounded-full transition-all duration-300 flex items-center justify-center ${
									isCurrent
										? 'scale-125 bg-cyan-400 shadow-[0_0_14px_#07CFF5]'
										: isPassed
										? 'bg-cyan-500/80 shadow-[0_0_8px_rgba(7,207,245,0.4)]'
										: 'bg-[#060A14] border border-white/[0.2] hover:border-cyan-400'
								}`}
							>
								{isCurrent && <div className="w-1.5 h-1.5 rounded-full bg-[#060A14]" />}
							</button>
						);
					})}
				</div>

				{/* Floating Bottom Navigation Pill with Telemetry */}
				<div className="pointer-events-auto flex items-center justify-between gap-2 p-1.5 rounded-2xl bg-[#060A14]/90 border border-cyan-500/25 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.7)] overflow-x-auto">
					{/* Previous Waypoint Button */}
					<button
						type="button"
						disabled={currentChapterIndex === 0}
						onClick={() => onSelectChapter(Math.max(0, currentChapterIndex - 1))}
						className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.05] disabled:opacity-30 disabled:pointer-events-none transition-all shrink-0"
						aria-label="Previous Waypoint"
					>
						<ChevronLeft className="w-4 h-4" />
					</button>

					{/* Chapter Quick Jumper Tabs */}
					<div className="flex items-center gap-1 overflow-x-auto py-0.5 scrollbar-none">
						{JOURNEY_CHAPTERS.map((chap, idx) => {
							const active = idx === currentChapterIndex;
							return (
								<button
									key={chap.id}
									type="button"
									onClick={() => onSelectChapter(idx)}
									className={`px-3 py-1.5 rounded-xl font-mono text-[11px] whitespace-nowrap transition-all duration-200 shrink-0 ${
										active
											? 'text-cyan-300 font-bold bg-cyan-500/20 border border-cyan-500/40 shadow-[0_0_12px_rgba(7,207,245,0.25)]'
											: 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
									}`}
								>
									<span>0{chap.id} {chap.title}</span>
								</button>
							);
						})}
					</div>

					{/* Trajectory Percentage Badge */}
					<div className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-lg bg-cyan-950/50 border border-cyan-500/25 font-mono text-[10px] text-cyan-400 shrink-0">
						<span>{progressPercent}% FLIGHT</span>
					</div>

					{/* Next Waypoint Button */}
					<button
						type="button"
						disabled={currentChapterIndex === JOURNEY_CHAPTERS.length - 1}
						onClick={() => onSelectChapter(Math.min(JOURNEY_CHAPTERS.length - 1, currentChapterIndex + 1))}
						className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.05] disabled:opacity-30 disabled:pointer-events-none transition-all shrink-0"
						aria-label="Next Waypoint"
					>
						<ChevronRight className="w-4 h-4" />
					</button>
				</div>
			</div>
		</div>
	);
}
