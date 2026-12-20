'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
	GraduationCap,
	Cpu,
	Code2,
	Github,
	Mail,
	Linkedin,
	FileText,
	Award,
	TrendingUp,
	ShieldCheck,
	Briefcase,
	Layers,
	Sparkles,
	ArrowRight,
} from 'lucide-react';
import {
	education,
	skills,
	projects,
	experiences,
	certificates,
	achievements,
	siteConfig,
} from '@/lib/constants';

interface CinematicCardsProps {
	progress: number;
	onSelectMilestone: (id: number) => void;
}

export function CinematicCards({ progress, onSelectMilestone }: CinematicCardsProps) {
	const activeChapter = Math.round(progress);
	const isNearMilestone = Math.abs(progress - activeChapter) < 0.45 && activeChapter >= 1 && activeChapter <= 6;

	// Projects tab toggle
	const [activeProjectTab, setActiveProjectTab] = useState<'quantai' | 'predictify'>('quantai');

	if (!isNearMilestone) return null;

	return (
		<div className="fixed inset-0 pointer-events-none z-20 flex items-center justify-start p-4 sm:p-8 lg:p-14 max-w-7xl mx-auto w-full">
			<AnimatePresence mode="wait">
				{/* ── CHAPTER 01: EDUCATION ────────────────────────────────────────── */}
				{activeChapter === 1 && (
					<motion.div
						key="chapter-1"
						initial={{ opacity: 0, x: -30 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-xl w-full bg-[#060a14]/80 backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] text-slate-100"
					>
						<div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
									<GraduationCap className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
										01 // ACADEMIC FOUNDATIONS
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										{education[0].institution}
									</h2>
								</div>
							</div>
							<div className="text-right">
								<div className="text-[10px] font-mono text-cyan-400/80">CGPA</div>
								<div className="text-lg md:text-xl font-bold text-white font-mono">{education[0].gpa} / 10.0</div>
							</div>
						</div>

						<div className="space-y-4">
							<div className="flex flex-wrap items-center justify-between gap-2 text-sm">
								<div className="text-slate-200 font-medium">
									{education[0].degree} — <span className="text-cyan-300">{education[0].field}</span>
								</div>
								<div className="text-xs font-mono text-slate-400 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/[0.08]">
									2023 — 2027 (Class of 2027)
								</div>
							</div>

							<div>
								<div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
									<Layers className="w-3.5 h-3.5 text-cyan-400" />
									Core Coursework & Foundations
								</div>
								<div className="flex flex-wrap gap-2">
									{education[0].achievements.slice(0, 9).map((course, i) => (
										<span
											key={i}
											className="text-xs px-2.5 py-1 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-cyan-200 font-mono"
										>
											{course}
										</span>
									))}
								</div>
							</div>

							<div className="pt-3 flex items-center justify-between border-t border-white/[0.06] text-xs text-slate-400">
								<span>Location: {education[0].location}</span>
								<button
									onClick={() => onSelectMilestone(2)}
									className="flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 font-mono transition-colors"
								>
									Next: Skills Constellation <ArrowRight className="w-3.5 h-3.5" />
								</button>
							</div>
						</div>
					</motion.div>
				)}

				{/* ── CHAPTER 02: SKILLS CONSTELLATION ────────────────────────────── */}
				{activeChapter === 2 && (
					<motion.div
						key="chapter-2"
						initial={{ opacity: 0, x: -30 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-xl w-full bg-[#051017]/80 backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] text-slate-100"
					>
						<div className="flex flex-wrap items-center justify-between border-b border-teal-500/15 pb-4 mb-5 gap-3">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-300">
									<Cpu className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[10px] font-mono tracking-widest text-teal-400 uppercase">
										02 // KNOWLEDGE CONSTELLATION
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										Capabilities & Technical Systems
									</h2>
								</div>
							</div>
						</div>

						{/* Spacious Connected Skill Clusters */}
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[360px] overflow-y-auto pr-1">
							{/* AI & Data Intelligence */}
							<div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-2">
								<div className="flex items-center gap-1.5">
									<span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
									<h3 className="text-xs font-semibold text-white tracking-tight">AI & Data Intelligence</h3>
								</div>
								<div className="flex flex-wrap gap-1.5">
									{['Machine Learning', 'Data Analysis', 'Statistics & Probability', 'Linear Regression', 'PCA'].map((name) => (
										<span
											key={name}
											className="px-2.5 py-1 rounded-lg text-xs font-mono bg-teal-950/40 border border-teal-500/20 text-teal-200"
										>
											{name}
										</span>
									))}
								</div>
							</div>

							{/* Languages & Systems */}
							<div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-2">
								<div className="flex items-center gap-1.5">
									<span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
									<h3 className="text-xs font-semibold text-white tracking-tight">Languages & Systems</h3>
								</div>
								<div className="flex flex-wrap gap-1.5">
									{['Python', 'SQL', 'C++', 'C', 'JavaScript', 'Java'].map((name) => (
										<span
											key={name}
											className="px-2.5 py-1 rounded-lg text-xs font-mono bg-sky-950/40 border border-sky-500/20 text-sky-200"
										>
											{name}
										</span>
									))}
								</div>
							</div>

							{/* Frameworks */}
							<div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-2">
								<div className="flex items-center gap-1.5">
									<span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
									<h3 className="text-xs font-semibold text-white tracking-tight">Frameworks & Tools</h3>
								</div>
								<div className="flex flex-wrap gap-1.5">
									{['PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib', 'FastAPI'].map((name) => (
										<span
											key={name}
											className="px-2.5 py-1 rounded-lg text-xs font-mono bg-violet-950/40 border border-violet-500/20 text-violet-200"
										>
											{name}
										</span>
									))}
								</div>
							</div>

							{/* Platforms */}
							<div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-2">
								<div className="flex items-center gap-1.5">
									<span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
									<h3 className="text-xs font-semibold text-white tracking-tight">Data Platforms</h3>
								</div>
								<div className="flex flex-wrap gap-1.5">
									{['Relational DBMS', 'Cloud Computing', 'Computer Networks', 'Jupyter', 'VS Code', 'MATLAB'].map((name) => (
										<span
											key={name}
											className="px-2.5 py-1 rounded-lg text-xs font-mono bg-cyan-950/40 border border-cyan-500/20 text-cyan-200"
										>
											{name}
										</span>
									))}
								</div>
							</div>
						</div>

						<div className="pt-4 mt-4 flex items-center justify-between border-t border-white/[0.06] text-xs text-slate-400">
							<span className="font-mono text-[11px]">Connected architectural domains</span>
							<button
								onClick={() => onSelectMilestone(3)}
								className="flex items-center gap-1.5 text-teal-300 hover:text-teal-200 font-mono transition-colors"
							>
								Next: Engineering Projects <ArrowRight className="w-3.5 h-3.5" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── CHAPTER 03: PROJECTS ─────────────────────────────────────────── */}
				{activeChapter === 3 && (
					<motion.div
						key="chapter-3"
						initial={{ opacity: 0, x: -30 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-xl w-full bg-[#080718]/85 backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] text-slate-100"
					>
						<div className="flex flex-wrap items-center justify-between border-b border-white/[0.08] pb-4 mb-5 gap-3">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-300">
									<Code2 className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[10px] font-mono tracking-widest text-violet-400 uppercase">
										03 // CORE ENGINEERING
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										Autonomous AI & Systems Architectures
									</h2>
								</div>
							</div>

							<div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/[0.06]">
								<button
									onClick={() => setActiveProjectTab('quantai')}
									className={`text-xs px-2.5 py-1 rounded-lg font-mono transition-all flex items-center gap-1.5 ${
										activeProjectTab === 'quantai'
											? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
											: 'text-slate-400 hover:text-slate-200'
									}`}
								>
									<TrendingUp className="w-3 h-3" />
									QUANTAI
								</button>
								<button
									onClick={() => setActiveProjectTab('predictify')}
									className={`text-xs px-2.5 py-1 rounded-lg font-mono transition-all flex items-center gap-1.5 ${
										activeProjectTab === 'predictify'
											? 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
											: 'text-slate-400 hover:text-slate-200'
									}`}
								>
									<ShieldCheck className="w-3 h-3" />
									Predictify
								</button>
							</div>
						</div>

						{activeProjectTab === 'quantai' ? (
							<div className="space-y-4">
								<div>
									<h3 className="text-base font-bold text-white flex items-center gap-2">
										QUANTAI
										<span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300">
											RL Trading Platform
										</span>
									</h3>
									<p className="text-xs text-slate-300 mt-2 leading-relaxed">
										{projects[0].description}
									</p>
								</div>

								{/* Metrics Bar */}
								<div className="grid grid-cols-3 gap-2 py-1">
									<div className="p-2.5 rounded-xl bg-white/[0.02] border border-cyan-500/20">
										<div className="text-[10px] font-mono text-cyan-400">Alpha</div>
										<div className="text-sm font-bold text-cyan-300 font-mono">+9.35%</div>
									</div>
									<div className="p-2.5 rounded-xl bg-white/[0.02] border border-cyan-500/20">
										<div className="text-[10px] font-mono text-cyan-400">PPO Steps</div>
										<div className="text-sm font-bold text-white font-mono">100k</div>
									</div>
									<div className="p-2.5 rounded-xl bg-white/[0.02] border border-cyan-500/20">
										<div className="text-[10px] font-mono text-cyan-400">Features</div>
										<div className="text-sm font-bold text-white font-mono">22 Macro</div>
									</div>
								</div>

								<div className="pt-2 flex items-center justify-between border-t border-white/[0.06]">
									<a
										href={projects[0].repo || 'https://github.com/Krish1paul/QUANTAI'}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-medium text-xs transition-colors"
									>
										<Github className="w-3.5 h-3.5" />
										GitHub Repo
									</a>
									<button
										onClick={() => onSelectMilestone(4)}
										className="flex items-center gap-1.5 text-xs text-violet-300 hover:text-violet-200 font-mono transition-colors"
									>
										Next: Experience <ArrowRight className="w-3.5 h-3.5" />
									</button>
								</div>
							</div>
						) : (
							<div className="space-y-4">
								<div>
									<h3 className="text-base font-bold text-white flex items-center gap-2">
										Predictify
										<span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-950 border border-violet-500/30 text-violet-300">
											Placement AI Platform
										</span>
									</h3>
									<p className="text-xs text-slate-300 mt-2 leading-relaxed">
										{projects[1].description}
									</p>
								</div>

								{/* Metrics Bar */}
								<div className="grid grid-cols-3 gap-2 py-1">
									<div className="p-2.5 rounded-xl bg-white/[0.02] border border-violet-500/20">
										<div className="text-[10px] font-mono text-violet-400">Accuracy</div>
										<div className="text-sm font-bold text-violet-300 font-mono">88.0%</div>
									</div>
									<div className="p-2.5 rounded-xl bg-white/[0.02] border border-violet-500/20">
										<div className="text-[10px] font-mono text-violet-400">ROC-AUC</div>
										<div className="text-sm font-bold text-white font-mono">0.91</div>
									</div>
									<div className="p-2.5 rounded-xl bg-white/[0.02] border border-violet-500/20">
										<div className="text-[10px] font-mono text-violet-400">Profiles</div>
										<div className="text-sm font-bold text-white font-mono">215 Dataset</div>
									</div>
								</div>

								<div className="pt-2 flex items-center justify-between border-t border-white/[0.06]">
									<a
										href={projects[1].repo || 'https://github.com/Krish1paul/Predictify'}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium text-xs transition-colors"
									>
										<Github className="w-3.5 h-3.5" />
										GitHub Repo
									</a>
									<button
										onClick={() => onSelectMilestone(4)}
										className="flex items-center gap-1.5 text-xs text-violet-300 hover:text-violet-200 font-mono transition-colors"
									>
										Next: Experience <ArrowRight className="w-3.5 h-3.5" />
									</button>
								</div>
							</div>
						)}
					</motion.div>
				)}

				{/* ── CHAPTER 04: EXPERIENCE ───────────────────────────────────────── */}
				{activeChapter === 4 && (
					<motion.div
						key="chapter-4"
						initial={{ opacity: 0, x: -30 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-xl w-full bg-[#070e17]/85 backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] text-slate-100"
					>
						<div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-400">
									<Briefcase className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[10px] font-mono tracking-widest text-sky-400 uppercase">
										04 // PROFESSIONAL TRAJECTORY
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										Professional Experience
									</h2>
								</div>
							</div>
						</div>

						<div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
							{/* Station 1: India Space Lab */}
							<div className="p-3.5 rounded-xl bg-white/[0.02] border border-sky-500/20 relative pl-4">
								<div className="flex flex-wrap items-center justify-between gap-1 mb-1">
									<h3 className="text-sm font-bold text-white">
										{experiences[0].title} — <span className="text-sky-300">{experiences[0].company}</span>
									</h3>
									<span className="text-[10px] font-mono text-sky-300 bg-sky-950/60 px-2 py-0.5 rounded-full border border-sky-500/30">
										{experiences[0].startDate} – {experiences[0].endDate}
									</span>
								</div>
								<p className="text-xs text-slate-300 leading-relaxed mb-2">
									{experiences[0].description[0]}
								</p>
								<div className="flex flex-wrap gap-1.5">
									{experiences[0].technologies.slice(0, 5).map((tech, i) => (
										<span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-sky-200 border border-white/[0.06]">
											{tech}
										</span>
									))}
								</div>
							</div>

							{/* Station 2: IEEE Sensors Council */}
							<div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] relative pl-4">
								<div className="flex flex-wrap items-center justify-between gap-1 mb-1">
									<h3 className="text-sm font-bold text-white">
										{experiences[1].title} — <span className="text-violet-300">{experiences[1].company}</span>
									</h3>
									<span className="text-[10px] font-mono text-violet-300 bg-violet-950/60 px-2 py-0.5 rounded-full border border-violet-500/30">
										{experiences[1].startDate} – {experiences[1].endDate}
									</span>
								</div>
								<p className="text-xs text-slate-300 leading-relaxed mb-2">
									{experiences[1].description[0]}
								</p>
								<div className="flex flex-wrap gap-1.5">
									{experiences[1].technologies.map((tech, i) => (
										<span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-violet-200 border border-white/[0.06]">
											{tech}
										</span>
									))}
								</div>
							</div>
						</div>

						<div className="pt-3 flex items-center justify-between border-t border-white/[0.06] text-xs text-slate-400">
							<span className="font-mono text-[11px]">Applied engineering leadership</span>
							<button
								onClick={() => onSelectMilestone(5)}
								className="flex items-center gap-1.5 text-sky-300 hover:text-sky-200 font-mono transition-colors"
							>
								Next: Achievements <ArrowRight className="w-3.5 h-3.5" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── CHAPTER 05: ACHIEVEMENTS & CERTIFICATES ──────────────────────── */}
				{activeChapter === 5 && (
					<motion.div
						key="chapter-5"
						initial={{ opacity: 0, x: -30 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-xl w-full bg-[#0d0a05]/85 backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] text-slate-100"
					>
						<div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
									<Award className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[10px] font-mono tracking-widest text-amber-400 uppercase">
										05 // VALIDATED BENCHMARKS
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										Achievements & Certifications
									</h2>
								</div>
							</div>
						</div>

						{/* Metric Highlights */}
						<div className="grid grid-cols-3 gap-2 mb-4">
							{achievements.slice(0, 3).map((item, i) => (
								<div key={i} className="p-2.5 rounded-xl bg-white/[0.02] border border-amber-500/20">
									<div className="text-[10px] font-mono text-amber-400">{item.metric}</div>
									<div className="text-xs font-semibold text-white mt-0.5 line-clamp-1">{item.title}</div>
								</div>
							))}
						</div>

						{/* Industry Certifications */}
						<div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
							<FileText className="w-3.5 h-3.5 text-amber-400" />
							Industry Certifications (IBM & NPTEL)
						</div>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[170px] overflow-y-auto pr-1">
							{certificates.map((cert, i) => (
								<div key={i} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
									<div>
										<div className="text-xs font-medium text-slate-200 line-clamp-1">{cert.title}</div>
										<div className="text-[10px] font-mono text-amber-400/90">{cert.issuer}</div>
									</div>
									<div className="text-[10px] font-mono text-slate-400 shrink-0 ml-2">{cert.date}</div>
								</div>
							))}
						</div>

						<div className="pt-3 mt-3 flex items-center justify-between border-t border-white/[0.06] text-xs text-slate-400">
							<span className="font-mono text-[11px]">Demonstrated competency</span>
							<button
								onClick={() => onSelectMilestone(6)}
								className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-mono transition-colors"
							>
								Next: The Open Horizon <ArrowRight className="w-3.5 h-3.5" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── CHAPTER 06: THE FUTURE & CONTACT HORIZON ────────────────────── */}
				{activeChapter === 6 && (
					<motion.div
						key="chapter-6"
						initial={{ opacity: 0, x: -30 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-xl w-full bg-[#06101d]/85 backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] text-slate-100"
					>
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
							<Sparkles className="w-3.5 h-3.5" />
							06 // THE HORIZON
						</div>

						<h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
							THE JOURNEY CONTINUES.
						</h2>
						<p className="text-base text-cyan-300 font-medium mb-2">
							&ldquo;Let&apos;s build what&apos;s next.&rdquo;
						</p>
						<p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-6">
							Focused on autonomous intelligence, quantitative reinforcement learning, and resilient data architectures. Open to high-impact engineering opportunities, research collaborations, and internships.
						</p>

						<div className="flex flex-wrap gap-2.5 mb-6">
							<a
								href={siteConfig.links.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-medium text-xs transition-colors"
							>
								<Linkedin className="w-4 h-4" />
								LinkedIn Profile
							</a>
							<a
								href={siteConfig.links.email}
								className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/[0.08] transition-colors"
							>
								<Mail className="w-4 h-4" />
								Send Email
							</a>
							<a
								href={siteConfig.links.cv}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white font-medium text-xs border border-white/[0.08] transition-colors"
							>
								<FileText className="w-4 h-4" />
								Resume PDF
							</a>
						</div>

						<div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400 font-mono">
							<button
								onClick={() => onSelectMilestone(0)}
								className="text-cyan-300 hover:text-cyan-200 transition-colors"
							>
								↺ Return to Opening
							</button>
							<span>Krish Paul · B.Tech CSE (Data Science)</span>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
