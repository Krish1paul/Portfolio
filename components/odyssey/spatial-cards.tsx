'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
	GraduationCap,
	Cpu,
	Code2,
	ExternalLink,
	Github,
	Mail,
	Linkedin,
	FileText,
	Award,
	TrendingUp,
	ShieldCheck,
	Compass,
	Briefcase,
	Layers,
	Database,
	Activity,
	Sparkles,
	ArrowRight,
} from 'lucide-react';
import { education, skills, projects, experiences, certificates, achievements, futureGoals, siteConfig } from '@/lib/constants';

interface SpatialCardsProps {
	progress: number;
	onSelectMilestone: (id: number) => void;
}

export function SpatialCards({ progress, onSelectMilestone }: SpatialCardsProps) {
	// Active chapter: 1 = Education, 2 = Skills, 3 = Projects, 4 = Experience, 5 = Achievements, 6 = Future
	// Thresholds around integer values
	const activeChapter = Math.round(progress);
	const isNearMilestone = Math.abs(progress - activeChapter) < 0.45 && activeChapter >= 1 && activeChapter <= 6;

	// State for chapter 2 (Skills filtering)
	const [selectedSkillCategory, setSelectedSkillCategory] = useState<'all' | 'ai' | 'languages' | 'tools'>('all');

	// State for chapter 3 (Projects toggle)
	const [activeProjectTab, setActiveProjectTab] = useState<'quantai' | 'predictify'>('quantai');

	if (!isNearMilestone) return null;

	return (
		<div className="fixed inset-0 pointer-events-none z-20 flex items-center justify-center p-4 md:p-8">
			<AnimatePresence mode="wait">
				{/* ── CHAPTER 01: EDUCATION ────────────────────────────────────────── */}
				{activeChapter === 1 && (
					<motion.div
						key="chapter-1"
						initial={{ opacity: 0, y: 30, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -25, scale: 0.96 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-2xl w-full bg-[#080d1a]/85 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-[0_0_50px_rgba(7,207,245,0.12)] text-slate-100"
					>
						<div className="flex items-center justify-between border-b border-cyan-500/20 pb-4 mb-6">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
									<GraduationCap className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[11px] font-mono tracking-widest text-cyan-400 uppercase">
										MILESTONE 01 • ACADEMIA
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										{education[0].institution}
									</h2>
								</div>
							</div>
							<div className="text-right">
								<div className="text-xs font-mono text-cyan-400/80">CGPA</div>
								<div className="text-lg md:text-xl font-bold text-white font-mono">{education[0].gpa} / 10.0</div>
							</div>
						</div>

						<div className="space-y-4">
							<div className="flex flex-wrap items-center justify-between gap-2 text-sm">
								<div className="text-slate-300 font-medium">
									{education[0].degree} — <span className="text-cyan-400">{education[0].field}</span>
								</div>
								<div className="text-xs font-mono text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/50">
									2023 — 2027 (Class of 2027)
								</div>
							</div>

							<div>
								<div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
									<Layers className="w-3.5 h-3.5 text-cyan-400" />
									Key Coursework & Foundations
								</div>
								<div className="flex flex-wrap gap-2">
									{education[0].achievements.slice(0, 10).map((course, i) => (
										<span
											key={i}
											className="text-xs px-2.5 py-1 rounded-lg bg-cyan-950/40 border border-cyan-500/25 text-cyan-200/90 font-mono"
										>
											{course}
										</span>
									))}
								</div>
							</div>

							<div className="pt-2 flex items-center justify-between border-t border-slate-800/80 text-xs text-slate-400">
								<span>Location: {education[0].location}</span>
								<button
									onClick={() => onSelectMilestone(2)}
									className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-mono transition-colors"
								>
									Next: Skills Constellation <ArrowRight className="w-3.5 h-3.5" />
								</button>
							</div>
						</div>
					</motion.div>
				)}

				{/* ── CHAPTER 02: SKILLS CONSTELLATION ────────────────────────────── */}
				{/* ── CHAPTER 02: SKILLS KNOWLEDGE CONSTELLATION ────────────────── */}
				{activeChapter === 2 && (
					<motion.div
						key="chapter-2"
						initial={{ opacity: 0, y: 30, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -25, scale: 0.96 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-4xl w-full bg-[#051119]/80 backdrop-blur-2xl border border-teal-500/20 rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] text-slate-100"
					>
						{/* Constellation Header */}
						<div className="flex flex-wrap items-center justify-between border-b border-teal-500/15 pb-4 mb-6 gap-3">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-300">
									<Cpu className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[10px] font-mono tracking-widest text-teal-400 uppercase">
										MILESTONE 02 • KNOWLEDGE CONSTELLATION
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										Connected Capabilities & Systems
									</h2>
								</div>
							</div>

							<div className="text-xs font-mono text-slate-400 hidden sm:block">
								Organized by domain & architectural relationship
							</div>
						</div>

						{/* Spacious Connected Skill Clusters */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-h-[380px] overflow-y-auto pr-1.5">
							{/* Cluster 1: Machine Learning & Intelligence */}
							<div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-teal-500/30 transition-all space-y-3">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 rounded-full bg-teal-400" />
										<h3 className="text-sm font-semibold text-white tracking-tight">
											AI & Data Intelligence
										</h3>
									</div>
									<span className="text-[10px] font-mono text-teal-400/80">Inference & Modeling</span>
								</div>
								<div className="flex flex-wrap gap-2 pt-1">
									{['Machine Learning', 'Data Analysis', 'Statistics & Probability', 'Linear Regression', 'PCA'].map((name) => (
										<span
											key={name}
											className="px-3 py-1.5 rounded-xl text-xs font-mono bg-teal-950/40 border border-teal-500/25 text-teal-200 hover:border-teal-400/60 transition-colors"
										>
											{name}
										</span>
									))}
								</div>
							</div>

							{/* Cluster 2: Languages & Systems */}
							<div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-sky-500/30 transition-all space-y-3">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 rounded-full bg-sky-400" />
										<h3 className="text-sm font-semibold text-white tracking-tight">
											Languages & Systems
										</h3>
									</div>
									<span className="text-[10px] font-mono text-sky-400/80">Core Programming</span>
								</div>
								<div className="flex flex-wrap gap-2 pt-1">
									{['Python', 'SQL', 'C++', 'C', 'JavaScript', 'Java'].map((name) => (
										<span
											key={name}
											className="px-3 py-1.5 rounded-xl text-xs font-mono bg-sky-950/40 border border-sky-500/25 text-sky-200 hover:border-sky-400/60 transition-colors"
										>
											{name}
										</span>
									))}
								</div>
							</div>

							{/* Cluster 3: Frameworks & Deep Learning Workflows */}
							<div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-violet-500/30 transition-all space-y-3">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 rounded-full bg-violet-400" />
										<h3 className="text-sm font-semibold text-white tracking-tight">
											Frameworks & Computational Tooling
										</h3>
									</div>
									<span className="text-[10px] font-mono text-violet-400/80">Deep Learning</span>
								</div>
								<div className="flex flex-wrap gap-2 pt-1">
									{['PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib', 'FastAPI'].map((name) => (
										<span
											key={name}
											className="px-3 py-1.5 rounded-xl text-xs font-mono bg-violet-950/40 border border-violet-500/25 text-violet-200 hover:border-violet-400/60 transition-colors"
										>
											{name}
										</span>
									))}
								</div>
							</div>

							{/* Cluster 4: Infrastructure & Data Architecture */}
							<div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-cyan-500/30 transition-all space-y-3">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 rounded-full bg-cyan-400" />
										<h3 className="text-sm font-semibold text-white tracking-tight">
											Data Platforms & Infrastructure
										</h3>
									</div>
									<span className="text-[10px] font-mono text-cyan-400/80">Persistence & DevOps</span>
								</div>
								<div className="flex flex-wrap gap-2 pt-1">
									{['Relational DBMS', 'Cloud Computing', 'Computer Networks', 'Jupyter Notebook', 'VS Code', 'MATLAB'].map((name) => (
										<span
											key={name}
											className="px-3 py-1.5 rounded-xl text-xs font-mono bg-cyan-950/40 border border-cyan-500/25 text-cyan-200 hover:border-cyan-400/60 transition-colors"
										>
											{name}
										</span>
									))}
								</div>
							</div>
						</div>

						{/* Constellation Footer */}
						<div className="pt-5 mt-5 flex items-center justify-between border-t border-teal-500/15 text-xs text-slate-400">
							<span className="font-mono text-slate-400 text-[11px]">
								Connected nodes in 3D reflect these architectural relationships
							</span>
							<button
								onClick={() => onSelectMilestone(3)}
								className="flex items-center gap-1.5 text-teal-300 hover:text-teal-200 font-mono transition-colors"
							>
								Next: Engineering Projects <ArrowRight className="w-3.5 h-3.5" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── CHAPTER 03: PROJECTS (MOST IMPORTANT CHAPTER) ───────────────── */}
				{activeChapter === 3 && (
					<motion.div
						key="chapter-3"
						initial={{ opacity: 0, y: 30, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -25, scale: 0.96 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-3xl w-full bg-[#0a081a]/90 backdrop-blur-xl border border-violet-500/35 rounded-2xl p-6 md:p-8 shadow-[0_0_60px_rgba(139,92,246,0.15)] text-slate-100"
					>
						{/* Header with Project Selector Tabs */}
						<div className="flex flex-wrap items-center justify-between border-b border-violet-500/20 pb-4 mb-5 gap-3">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
									<Code2 className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[11px] font-mono tracking-widest text-violet-400 uppercase">
										MILESTONE 03 • SYSTEMS & ENGINEERING
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										Core Engineering Portals
									</h2>
								</div>
							</div>

							<div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
								<button
									onClick={() => setActiveProjectTab('quantai')}
									className={`text-xs px-3 py-1.5 rounded-lg font-mono transition-all flex items-center gap-1.5 ${
										activeProjectTab === 'quantai'
											? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
											: 'text-slate-400 hover:text-slate-200'
									}`}
								>
									<TrendingUp className="w-3.5 h-3.5" />
									QUANTAI (+9.35% Alpha)
								</button>
								<button
									onClick={() => setActiveProjectTab('predictify')}
									className={`text-xs px-3 py-1.5 rounded-lg font-mono transition-all flex items-center gap-1.5 ${
										activeProjectTab === 'predictify'
											? 'bg-violet-500/20 text-violet-300 border border-violet-500/40 shadow-sm'
											: 'text-slate-400 hover:text-slate-200'
									}`}
								>
									<ShieldCheck className="w-3.5 h-3.5" />
									Predictify (88% Accuracy)
								</button>
							</div>
						</div>

						{/* Project Tab 1: QUANTAI */}
						{activeProjectTab === 'quantai' && (
							<div className="space-y-4">
								<div className="flex items-start justify-between">
									<div>
										<h3 className="text-lg font-bold text-white flex items-center gap-2">
											QUANTAI
											<span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300">
												Autonomous AI Trading Agents
											</span>
										</h3>
										<p className="text-xs text-slate-300 mt-2 leading-relaxed">
											Autonomous AI agents for financial markets featuring an end-to-end deep learning + reinforcement learning trading architecture. Integrates a Bidirectional LSTM with attention for market direction prediction, a PPO RL agent generating +9.35% alpha in Gymnasium across 100k timesteps, 22 technical/macro indicators, and an 8-page FastAPI + React analytics dashboard.
										</p>
									</div>
								</div>

								{/* Metrics Bar */}
								<div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-2">
									<div className="p-2.5 rounded-xl bg-slate-900/60 border border-cyan-500/20">
										<div className="text-[10px] font-mono text-cyan-400/80 uppercase">Measured Alpha</div>
										<div className="text-base font-bold text-cyan-300 font-mono">+9.35%</div>
										<div className="text-[10px] text-slate-400">vs Buy & Hold (353d)</div>
									</div>
									<div className="p-2.5 rounded-xl bg-slate-900/60 border border-cyan-500/20">
										<div className="text-[10px] font-mono text-cyan-400/80 uppercase">RL Timesteps</div>
										<div className="text-base font-bold text-white font-mono">100,000</div>
										<div className="text-[10px] text-slate-400">Gymnasium PPO Agent</div>
									</div>
									<div className="p-2.5 rounded-xl bg-slate-900/60 border border-cyan-500/20">
										<div className="text-[10px] font-mono text-cyan-400/80 uppercase">Feature Pipeline</div>
										<div className="text-base font-bold text-white font-mono">22 Indicators</div>
										<div className="text-[10px] text-slate-400">Technical + Macro</div>
									</div>
									<div className="p-2.5 rounded-xl bg-slate-900/60 border border-cyan-500/20">
										<div className="text-[10px] font-mono text-cyan-400/80 uppercase">Deep Learning</div>
										<div className="text-base font-bold text-white font-mono">Bi-LSTM</div>
										<div className="text-[10px] text-slate-400">With Attention</div>
									</div>
								</div>

								{/* Tags */}
								<div className="flex flex-wrap gap-1.5">
									{['Python', 'PyTorch', 'Stable-Baselines3', 'Gymnasium', 'FastAPI', 'React', 'yfinance'].map((tag, i) => (
										<span
											key={i}
											className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-800/90 text-cyan-200/90 border border-slate-700"
										>
											{tag}
										</span>
									))}
								</div>

								{/* Action Buttons */}
								<div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
									<a
										href={projects[0].repo || 'https://github.com/Krish1paul/QUANTAI'}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-medium text-xs transition-colors shadow-lg shadow-cyan-500/20"
									>
										<Github className="w-3.5 h-3.5" />
										Inspect GitHub Repository
									</a>
									<button
										onClick={() => onSelectMilestone(4)}
										className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-mono transition-colors"
									>
										Next: Experience <ArrowRight className="w-3.5 h-3.5" />
									</button>
								</div>
							</div>
						)}

						{/* Project Tab 2: PREDICTIFY */}
						{activeProjectTab === 'predictify' && (
							<div className="space-y-4">
								<div className="flex items-start justify-between">
									<div>
										<h3 className="text-lg font-bold text-white flex items-center gap-2">
											Predictify
											<span className="text-xs font-mono px-2 py-0.5 rounded-full bg-violet-950 border border-violet-500/40 text-violet-300">
												Placement AI Platform
											</span>
										</h3>
										<p className="text-xs text-slate-300 mt-2 leading-relaxed">
											Full-stack AI-powered placement prediction and career readiness platform. Features a Random Forest ML pipeline achieving 88% accuracy and 0.91 ROC-AUC, a 30-question adaptive assessment engine, a rule-based recommendation engine across 6 skill dimensions, and a React frontend with radar charts, PlacementAI chatbot, and admin Recharts visualizations.
										</p>
									</div>
								</div>

								{/* Metrics Bar */}
								<div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-2">
									<div className="p-2.5 rounded-xl bg-slate-900/60 border border-violet-500/20">
										<div className="text-[10px] font-mono text-violet-400/80 uppercase">ML Accuracy</div>
										<div className="text-base font-bold text-violet-300 font-mono">88.0%</div>
										<div className="text-[10px] text-slate-400">Random Forest</div>
									</div>
									<div className="p-2.5 rounded-xl bg-slate-900/60 border border-violet-500/20">
										<div className="text-[10px] font-mono text-violet-400/80 uppercase">ROC-AUC</div>
										<div className="text-base font-bold text-white font-mono">0.91</div>
										<div className="text-[10px] text-slate-400">215 Student Profiles</div>
									</div>
									<div className="p-2.5 rounded-xl bg-slate-900/60 border border-violet-500/20">
										<div className="text-[10px] font-mono text-violet-400/80 uppercase">Assessment</div>
										<div className="text-base font-bold text-white font-mono">30 Questions</div>
										<div className="text-[10px] text-slate-400">Adaptive Engine</div>
									</div>
									<div className="p-2.5 rounded-xl bg-slate-900/60 border border-violet-500/20">
										<div className="text-[10px] font-mono text-violet-400/80 uppercase">Visualization</div>
										<div className="text-base font-bold text-white font-mono">Recharts</div>
										<div className="text-[10px] text-slate-400">6-Skill Radar</div>
									</div>
								</div>

								{/* Tags */}
								<div className="flex flex-wrap gap-1.5">
									{['Python', 'Flask', 'scikit-learn', 'Random Forest', 'React', 'Framer Motion', 'Recharts'].map((tag, i) => (
										<span
											key={i}
											className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-800/90 text-violet-200/90 border border-slate-700"
										>
											{tag}
										</span>
									))}
								</div>

								{/* Action Buttons */}
								<div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
									<a
										href={projects[1].repo || 'https://github.com/Krish1paul/Predictify'}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium text-xs transition-colors shadow-lg shadow-violet-600/20"
									>
										<Github className="w-3.5 h-3.5" />
										Inspect GitHub Repository
									</a>
									<button
										onClick={() => onSelectMilestone(4)}
										className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-mono transition-colors"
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
						initial={{ opacity: 0, y: 30, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -25, scale: 0.96 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-3xl w-full bg-[#08101a]/90 backdrop-blur-xl border border-sky-500/30 rounded-2xl p-6 md:p-8 shadow-[0_0_50px_rgba(14,165,233,0.12)] text-slate-100"
					>
						<div className="flex items-center justify-between border-b border-sky-500/20 pb-4 mb-5">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
									<Briefcase className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[11px] font-mono tracking-widest text-sky-400 uppercase">
										MILESTONE 04 • PROFESSIONAL TRAJECTORY
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										Professional Experience
									</h2>
								</div>
							</div>
						</div>

						<div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
							{/* Station 1: India Space Lab */}
							<div className="p-4 rounded-xl bg-slate-900/70 border border-sky-500/25 relative pl-5">
								<div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-sky-400 to-cyan-500 rounded-l-xl" />
								<div className="flex flex-wrap items-center justify-between gap-1 mb-1">
									<h3 className="text-base font-bold text-white">
										{experiences[0].title} — <span className="text-sky-400">{experiences[0].company}</span>
									</h3>
									<span className="text-xs font-mono text-sky-300 bg-sky-950/60 px-2.5 py-0.5 rounded-full border border-sky-500/30">
										{experiences[0].startDate} – {experiences[0].endDate}
									</span>
								</div>
								<p className="text-xs text-slate-300 leading-relaxed mb-3">
									{experiences[0].description[0]}
								</p>
								<div className="flex flex-wrap gap-1.5">
									{experiences[0].technologies.slice(0, 6).map((tech, i) => (
										<span
											key={i}
											className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-sky-200 border border-slate-700/60"
										>
											{tech}
										</span>
									))}
								</div>
							</div>

							{/* Station 2: IEEE Sensors Council */}
							<div className="p-4 rounded-xl bg-slate-900/70 border border-slate-700/60 relative pl-5">
								<div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-violet-400 to-indigo-500 rounded-l-xl" />
								<div className="flex flex-wrap items-center justify-between gap-1 mb-1">
									<h3 className="text-base font-bold text-white">
										{experiences[1].title} — <span className="text-violet-400">{experiences[1].company}</span>
									</h3>
									<span className="text-xs font-mono text-violet-300 bg-violet-950/60 px-2.5 py-0.5 rounded-full border border-violet-500/30">
										{experiences[1].startDate} – {experiences[1].endDate}
									</span>
								</div>
								<p className="text-xs text-slate-300 leading-relaxed mb-3">
									{experiences[1].description[0]}
								</p>
								<div className="flex flex-wrap gap-1.5">
									{experiences[1].technologies.map((tech, i) => (
										<span
											key={i}
											className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-violet-200 border border-slate-700/60"
										>
											{tech}
										</span>
									))}
								</div>
							</div>
						</div>

						<div className="pt-4 flex items-center justify-between border-t border-slate-800/80 text-xs text-slate-400">
							<span className="font-mono text-slate-400">Validated timeline milestones</span>
							<button
								onClick={() => onSelectMilestone(5)}
								className="flex items-center gap-1.5 text-sky-400 hover:text-sky-300 font-mono transition-colors"
							>
								Next: Achievements & Certifications <ArrowRight className="w-3.5 h-3.5" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── CHAPTER 05: ACHIEVEMENTS & CERTIFICATES ──────────────────────── */}
				{activeChapter === 5 && (
					<motion.div
						key="chapter-5"
						initial={{ opacity: 0, y: 30, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -25, scale: 0.96 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-3xl w-full bg-[#120e06]/90 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-[0_0_50px_rgba(245,158,11,0.12)] text-slate-100"
					>
						<div className="flex items-center justify-between border-b border-amber-500/20 pb-4 mb-5">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
									<Award className="w-5 h-5" />
								</div>
								<div>
									<div className="text-[11px] font-mono tracking-widest text-amber-400 uppercase">
										MILESTONE 05 • VALIDATED BENCHMARKS
									</div>
									<h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
										Achievements & Certifications
									</h2>
								</div>
							</div>
						</div>

						{/* Metric Highlights */}
						<div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
							{achievements.slice(0, 3).map((item, i) => (
								<div
									key={i}
									className="p-3 rounded-xl bg-slate-900/60 border border-amber-500/25"
								>
									<div className="text-[10px] font-mono text-amber-400 uppercase">{item.metric}</div>
									<div className="text-xs font-semibold text-white mt-1 line-clamp-1">{item.title}</div>
									<div className="text-[10px] text-slate-400 mt-1 line-clamp-2">{item.description}</div>
								</div>
							))}
						</div>

						{/* Formal Certifications */}
						<div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
							<FileText className="w-3.5 h-3.5 text-amber-400" />
							Industry Certifications (IBM & NPTEL)
						</div>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[160px] overflow-y-auto pr-1">
							{certificates.map((cert, i) => (
								<div
									key={i}
									className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between"
								>
									<div>
										<div className="text-xs font-medium text-slate-200">{cert.title}</div>
										<div className="text-[10px] font-mono text-amber-400/90">{cert.issuer}</div>
									</div>
									<div className="text-[10px] font-mono text-slate-400">{cert.date}</div>
								</div>
							))}
						</div>

						<div className="pt-4 mt-3 flex items-center justify-between border-t border-slate-800/80 text-xs text-slate-400">
							<span className="font-mono text-slate-400">Demonstrated competency</span>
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
						initial={{ opacity: 0, y: 30, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -25, scale: 0.96 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-2xl w-full bg-[#081524]/90 backdrop-blur-xl border border-cyan-500/35 rounded-2xl p-6 md:p-8 shadow-[0_0_60px_rgba(7,207,245,0.18)] text-slate-100 text-center"
					>
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono mb-4">
							<Sparkles className="w-3.5 h-3.5" />
							MILESTONE 06 • THE HORIZON
						</div>

						<h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
							THE JOURNEY CONTINUES.
						</h2>
						<p className="text-base text-cyan-300 font-medium mb-3">
							"Let's build what's next."
						</p>
						<p className="text-xs md:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed mb-6">
							Focused on autonomous intelligence, quantitative reinforcement learning, and resilient data architectures. Open to high-impact engineering opportunities, research collaborations, and internships.
						</p>

						{/* Direct Contact Links from Constants */}
						<div className="flex flex-wrap items-center justify-center gap-3 mb-6">
							<a
								href={siteConfig.links.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-medium text-xs transition-colors shadow-lg shadow-cyan-500/20"
							>
								<Linkedin className="w-4 h-4" />
								LinkedIn Profile
							</a>
							<a
								href={siteConfig.links.email}
								className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs border border-slate-700 transition-colors"
							>
								<Mail className="w-4 h-4" />
								Send Email
							</a>
							<a
								href={siteConfig.links.cv}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs border border-slate-700 transition-colors"
							>
								<FileText className="w-4 h-4" />
								Download Resume
							</a>
						</div>

						<div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
							<button
								onClick={() => onSelectMilestone(0)}
								className="text-cyan-400 hover:text-cyan-300 transition-colors"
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
