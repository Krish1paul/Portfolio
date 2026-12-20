'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
	education,
	skills,
	projects,
	experiences,
	certificates,
	siteConfig,
} from '@/lib/constants';

interface EditorialNarrativeProps {
	progress: number; // Continuous 0.0 to 13.0
	onSelectStep: (step: number) => void;
	onBegin: () => void;
}

export function EditorialNarrative({
	progress,
	onSelectStep,
	onBegin,
}: EditorialNarrativeProps) {
	// Current active story step (0 .. 13)
	const activeStep = Math.max(0, Math.min(13, Math.round(progress)));

	return (
		<div className="fixed inset-0 pointer-events-none z-20 flex items-center justify-start p-6 sm:p-12 lg:p-20 max-w-7xl mx-auto w-full">
			<AnimatePresence mode="wait">
				{/* ── STEP 0: OPENING // PERSONAL INTRODUCTION ──────────────────── */}
				{activeStep === 0 && (
					<motion.div
						key="step-0"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-6 select-none"
					>
						<div className="space-y-2">
							<div className="text-xs sm:text-sm font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
								CSE • DATA SCIENCE
							</div>
							<h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F4E6CF] tracking-tight leading-none uppercase">
								KRISH <span className="font-editorial italic font-normal text-[#F4E6CF]">PAUL</span>
							</h1>
						</div>

						<p className="text-base sm:text-lg text-[#D0C1B8] font-light leading-relaxed max-w-md">
							Building at the intersection of data, intelligence and technology.
						</p>

						<div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#A99898] pt-1">
							<span>Manipal Univ. Jaipur</span>
							<span className="text-[#D85A64]">·</span>
							<span>Class of 2027</span>
							<span className="text-[#D85A64]">·</span>
							<span>Autonomous AI & ML Systems</span>
						</div>

						<div className="pt-4 flex flex-col items-start gap-2">
							<button
								type="button"
								onClick={onBegin}
								className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full font-mono text-xs font-semibold text-[#100607] bg-[#F4E6CF] hover:bg-white transition-all shadow-[0_0_20px_rgba(244,230,207,0.2)] hover:scale-105 active:scale-95 cursor-pointer"
							>
								<span>BEGIN JOURNEY</span>
								<ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
							</button>
							<span className="font-mono text-[11px] text-[#A99898]">
								Scroll to reveal each chapter sequentially
							</span>
						</div>
					</motion.div>
				)}

				{/* ── STEP 1: EDUCATION (Part A: Academic Foundation) ────────────── */}
				{activeStep === 1 && (
					<motion.div
						key="step-1"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							01 — EDUCATION // ACADEMIC FOUNDATION
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							The <span className="font-editorial italic font-normal text-[#F4E6CF]">foundation.</span>
						</h2>

						<p className="text-sm sm:text-base text-[#D0C1B8] font-light leading-relaxed">
							Building a rigorous foundation in computer science, machine learning, and intelligent systems.
						</p>

						<div className="pt-2 space-y-1.5 border-l-2 border-[#D85A64] pl-4">
							<div className="text-xl sm:text-2xl font-semibold text-[#F4E6CF]">
								{education[0].institution}
							</div>
							<div className="text-sm sm:text-base text-[#D0C1B8]">
								{education[0].degree} — <span className="text-[#F4E6CF] font-medium">{education[0].field}</span>
							</div>
							<div className="text-xs font-mono text-[#A99898] pt-1">
								Graduating Class of 2027 · Jaipur, India
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(2)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>CONTINUE: ACADEMIC RIGOR</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 2: EDUCATION (Part B: Academic Rigor & Coursework) ─────── */}
				{activeStep === 2 && (
					<motion.div
						key="step-2"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							01 — EDUCATION // PERFORMANCE & RIGOR
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							<span className="font-editorial italic font-normal text-[#F4E6CF]">{education[0].gpa}</span> CGPA Benchmark.
						</h2>

						<p className="text-sm sm:text-base text-[#D0C1B8] font-light leading-relaxed">
							Demonstrated consistency across core computer science and mathematical engineering coursework.
						</p>

						<div className="pt-2 space-y-2 border-l-2 border-[#D85A64]/40 pl-4">
							<div className="text-[11px] font-mono uppercase tracking-wider text-[#A99898]">
								Core Subject Competencies
							</div>
							<div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs sm:text-sm font-mono text-[#D0C1B8]">
								{education[0].achievements.slice(0, 8).map((course, i) => (
									<span key={i} className="hover:text-[#F4E6CF] transition-colors">
										{course}
										{i < 7 && <span className="text-[#D85A64]/60 ml-3">/</span>}
									</span>
								))}
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(3)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>NEXT CHAPTER: 02 — SKILLS</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 3: SKILLS (Part A: AI & Data Intelligence) ─────────────── */}
				{activeStep === 3 && (
					<motion.div
						key="step-3"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							02 — SKILLS // CORE INTELLIGENCE
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							Turning data into <span className="font-editorial italic font-normal text-[#F4E6CF]">insight.</span>
						</h2>

						<p className="text-sm sm:text-base text-[#D0C1B8] font-light leading-relaxed">
							Mathematical formulation, statistical learning, and autonomous decision architectures.
						</p>

						<div className="pt-2 space-y-2 border-l-2 border-[#D85A64] pl-4">
							<div className="text-[11px] font-mono uppercase tracking-wider text-[#A99898]">
								AI & Data Competencies
							</div>
							<div className="text-sm sm:text-base font-mono text-[#F4E6CF] flex flex-wrap gap-x-3 gap-y-1.5">
								{['Machine Learning', 'Data Analysis', 'Statistics & Probability', 'Linear Regression', 'PCA', 'Predictive Modeling'].map((item, i, arr) => (
									<span key={item}>
										{item}
										{i < arr.length - 1 && <span className="text-[#D85A64]/60 ml-3">·</span>}
									</span>
								))}
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(4)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>NEXT: LANGUAGES & SYSTEMS</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 4: SKILLS (Part B: Languages & Systems) ─────────────────── */}
				{activeStep === 4 && (
					<motion.div
						key="step-4"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							02 — SKILLS // COMPUTATIONAL SYSTEMS
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							<span className="font-editorial italic font-normal text-[#F4E6CF]">Languages</span> & Systems.
						</h2>

						<p className="text-sm sm:text-base text-[#D0C1B8] font-light leading-relaxed">
							Low-level computational efficiency combined with high-level algorithmic reasoning.
						</p>

						<div className="pt-2 space-y-2 border-l-2 border-[#D85A64]/40 pl-4">
							<div className="text-[11px] font-mono uppercase tracking-wider text-[#A99898]">
								Programming Languages
							</div>
							<div className="text-base sm:text-lg font-mono text-[#F4E6CF] flex flex-wrap gap-x-4 gap-y-2 font-medium">
								{['Python', 'SQL', 'C++', 'C', 'JavaScript', 'Java'].map((item, i, arr) => (
									<span key={item}>
										{item}
										{i < arr.length - 1 && <span className="text-[#D85A64]/60 ml-4">·</span>}
									</span>
								))}
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(5)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>NEXT: FRAMEWORKS & TOOLCHAIN</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 5: SKILLS (Part C: Frameworks & Platforms) ─────────────── */}
				{activeStep === 5 && (
					<motion.div
						key="step-5"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							02 — SKILLS // ENGINEERING TOOLCHAIN
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							Modern <span className="font-editorial italic font-normal text-[#F4E6CF]">stack.</span>
						</h2>

						<p className="text-sm sm:text-base text-[#D0C1B8] font-light leading-relaxed">
							End-to-end tooling from research neural networks to high-throughput production services.
						</p>

						<div className="pt-2 space-y-2 border-l-2 border-[#D85A64] pl-4">
							<div className="text-[11px] font-mono uppercase tracking-wider text-[#A99898]">
								Frameworks & Infrastructure
							</div>
							<div className="text-sm sm:text-base font-mono text-[#D0C1B8] flex flex-wrap gap-x-3 gap-y-1.5">
								{['PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy', 'FastAPI', 'Matplotlib', 'Relational DBMS', 'Cloud Computing'].map((item, i, arr) => (
									<span key={item}>
										<span className="text-[#F4E6CF]">{item}</span>
										{i < arr.length - 1 && <span className="text-[#D85A64]/60 ml-3">·</span>}
									</span>
								))}
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(6)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>NEXT CHAPTER: 03 — PROJECTS</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 6: PROJECTS (Part A: QUANTAI) ───────────────────────────── */}
				{activeStep === 6 && (
					<motion.div
						key="step-6"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							03 — FEATURED PROJECT // 01
						</div>

						<div>
							<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none uppercase">
								<span className="font-editorial italic font-normal text-[#F4E6CF]">QUANTAI</span>
							</h2>
							<div className="text-sm sm:text-base text-[#D0C1B8] font-medium pt-1">
								Autonomous AI Agents for Financial Markets
							</div>
						</div>

						<div className="border-l-2 border-[#D85A64] pl-4 space-y-2">
							<div className="text-sm font-mono text-[#D85A64] font-bold">
								+9.35% Alpha in Gymnasium across 100k timesteps
							</div>
							<p className="text-xs sm:text-sm text-[#D0C1B8] leading-relaxed">
								End-to-end deep learning + reinforcement learning trading architecture. Integrates a Bidirectional LSTM with attention for market direction prediction and an 8-page FastAPI + React analytics dashboard.
							</p>
							<div className="text-[11px] font-mono text-[#A99898]">
								Bi-LSTM · PPO · Stable-Baselines3 · FastAPI · React · Python
							</div>
						</div>

						<div className="pt-2 flex items-center gap-6">
							<a
								href={projects[0]?.repo || projects[0]?.link || siteConfig.links.github}
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#F4E6CF] hover:text-white transition-colors"
							>
								<span>EXPLORE QUANTAI ON GITHUB</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</a>
							<button
								type="button"
								onClick={() => onSelectStep(7)}
								className="font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								Next Project →
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 7: PROJECTS (Part B: PREDICTIFY) ────────────────────────── */}
				{activeStep === 7 && (
					<motion.div
						key="step-7"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							03 — FEATURED PROJECT // 02
						</div>

						<div>
							<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none uppercase">
								<span className="font-editorial italic font-normal text-[#F4E6CF]">PREDICTIFY</span>
							</h2>
							<div className="text-sm sm:text-base text-[#D0C1B8] font-medium pt-1">
								Financial Intelligence & Predictive ML Analytics
							</div>
						</div>

						<div className="border-l-2 border-[#D85A64]/40 pl-4 space-y-2">
							<div className="text-sm font-mono text-[#F4E6CF] font-bold">
								88% Accuracy · 0.91 ROC-AUC Placement Analytics
							</div>
							<p className="text-xs sm:text-sm text-[#D0C1B8] leading-relaxed">
								Full-stack AI placement prediction and career readiness engine. Features a 30-question adaptive assessment engine, Random Forest classification, and interactive Streamlit analytics.
							</p>
							<div className="text-[11px] font-mono text-[#A99898]">
								Prophet · Scikit-Learn · Random Forest · Streamlit · Python
							</div>
						</div>

						<div className="pt-2 flex items-center gap-6">
							<a
								href={projects[1]?.repo || projects[1]?.link || siteConfig.links.github}
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#F4E6CF] hover:text-white transition-colors"
							>
								<span>VIEW PREDICTIFY ON GITHUB</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</a>
							<button
								type="button"
								onClick={() => onSelectStep(8)}
								className="font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								Next Chapter →
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 8: EXPERIENCE (Part A: India Space Lab) ─────────────────── */}
				{activeStep === 8 && (
					<motion.div
						key="step-8"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							04 — EXPERIENCE // AEROSPACE ENGINEERING
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							<span className="font-editorial italic font-normal text-[#F4E6CF]">India Space Lab</span>
						</h2>

						<div className="border-l-2 border-[#D85A64] pl-4 space-y-2">
							<div className="flex flex-wrap items-baseline justify-between gap-2">
								<span className="text-sm font-mono text-[#D85A64] font-semibold">
									Summer Intern — Autonomous Systems & Aerospace
								</span>
								<span className="text-xs font-mono text-[#A99898]">
									May 2026 – June 2026
								</span>
							</div>
							<p className="text-xs sm:text-sm text-[#D0C1B8] leading-relaxed">
								Researched drone technology, CanSat/CubeSat architectures, model rocketry, and PID controller tuning with SimScale aerodynamics modeling.
							</p>
							<div className="text-[11px] font-mono text-[#A99898]">
								Drone Tech · CanSat · CubeSat · Rocketry · PID Tuning · SimScale
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(9)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>CONTINUE: TECHNICAL LEADERSHIP</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 9: EXPERIENCE (Part B: IEEE Sensors Council) ────────────── */}
				{activeStep === 9 && (
					<motion.div
						key="step-9"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							04 — EXPERIENCE // TECHNICAL LEADERSHIP
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							<span className="font-editorial italic font-normal text-[#F4E6CF]">IEEE Sensors Council</span>
						</h2>

						<div className="border-l-2 border-[#D85A64]/40 pl-4 space-y-2">
							<div className="flex flex-wrap items-baseline justify-between gap-2">
								<span className="text-sm font-mono text-[#F4E6CF] font-semibold">
									Lead Media Strategy
								</span>
								<span className="text-xs font-mono text-[#A99898]">
									July 2024 – March 2025
								</span>
							</div>
							<p className="text-xs sm:text-sm text-[#D0C1B8] leading-relaxed">
								Spearheaded media outreach, technical publication strategy, and executive digital design for institutional workshops, hackathons, and sensor symposiums.
							</p>
							<div className="text-[11px] font-mono text-[#A99898]">
								Technical Media Direction · Strategic Communications · Symposium Leadership
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(10)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>NEXT CHAPTER: 05 — CERTIFICATIONS</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 10: CERTIFICATIONS (Part A: IBM Data Science) ───────────── */}
				{activeStep === 10 && (
					<motion.div
						key="step-10"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							05 — CERTIFICATIONS // METHODOLOGIES
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							Progress, <span className="font-editorial italic font-normal text-[#F4E6CF]">made tangible.</span>
						</h2>

						<p className="text-sm sm:text-base text-[#D0C1B8] font-light leading-relaxed">
							Industry certifications verifying rigorous data science methodology and computational tooling.
						</p>

						<div className="pt-2 space-y-3 border-l-2 border-[#D85A64] pl-4">
							<div className="space-y-0.5">
								<div className="text-base sm:text-lg font-semibold text-[#F4E6CF]">
									IBM Data Science Methodology
								</div>
								<div className="text-xs font-mono text-[#D85A64]">
									Issued by IBM · 2025 · CRISP-DM & Analytical Frameworks
								</div>
							</div>
							<div className="space-y-0.5">
								<div className="text-base sm:text-lg font-semibold text-[#F4E6CF]">
									IBM Tools for Data Science
								</div>
								<div className="text-xs font-mono text-[#D85A64]">
									Issued by IBM · 2025 · Jupyter, Git, RStudio & Cloud Environments
								</div>
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(11)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>CONTINUE: DATABASES & PROGRAMMING</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 11: CERTIFICATIONS (Part B: SQL & Java) ─────────────────── */}
				{activeStep === 11 && (
					<motion.div
						key="step-11"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							05 — CERTIFICATIONS // DATABASES & SYSTEMS
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							<span className="font-editorial italic font-normal text-[#F4E6CF]">Databases</span> & Core Systems.
						</h2>

						<p className="text-sm sm:text-base text-[#D0C1B8] font-light leading-relaxed">
							Verified competency in relational database architectures and object-oriented software engineering.
						</p>

						<div className="pt-2 space-y-3 border-l-2 border-[#D85A64]/40 pl-4">
							<div className="space-y-0.5">
								<div className="text-base sm:text-lg font-semibold text-[#F4E6CF]">
									IBM Database and SQL with Python
								</div>
								<div className="text-xs font-mono text-[#D85A64]">
									Issued by IBM · 2025 · Relational Schemas & Query Optimization
								</div>
							</div>
							<div className="space-y-0.5">
								<div className="text-base sm:text-lg font-semibold text-[#F4E6CF]">
									Programming in Java
								</div>
								<div className="text-xs font-mono text-[#D85A64]">
									Issued by NPTEL · 2024 · OOP, Collections & Multithreading
								</div>
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(12)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>NEXT CHAPTER: 06 — FUTURE</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 12: FUTURE (Part A: Horizon Vision) ─────────────────────── */}
				{activeStep === 12 && (
					<motion.div
						key="step-12"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							06 — FUTURE // HORIZON
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							Still <span className="font-editorial italic font-normal text-[#F4E6CF]">becoming.</span>
						</h2>

						<p className="text-base sm:text-lg text-[#D0C1B8] font-light leading-relaxed">
							&ldquo;The next chapter is still being written.&rdquo;
						</p>

						<div className="border-l-2 border-[#D85A64] pl-4 space-y-2">
							<p className="text-xs sm:text-sm text-[#D0C1B8] leading-relaxed">
								Focused on autonomous intelligence, quantitative reinforcement learning, and resilient data architectures. Open to high-impact engineering opportunities, research collaborations, and internships.
							</p>
							<div className="text-xs font-mono text-[#A99898]">
								Krish Paul · B.Tech CSE (Data Science) · Manipal University Jaipur
							</div>
						</div>

						<div className="pt-2">
							<button
								type="button"
								onClick={() => onSelectStep(13)}
								className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#D85A64] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								<span>LET&apos;S CONNECT →</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</button>
						</div>
					</motion.div>
				)}

				{/* ── STEP 13: FUTURE (Part B: Let's Connect) ──────────────────────── */}
				{activeStep === 13 && (
					<motion.div
						key="step-13"
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -18 }}
						transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto max-w-md sm:max-w-[460px] lg:max-w-[480px] text-left space-y-5 select-none"
					>
						<div className="text-xs font-mono tracking-widest text-[#D85A64] uppercase font-semibold">
							06 — FUTURE // DIALOGUE
						</div>

						<h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#F4E6CF] tracking-tight leading-none">
							<span className="font-editorial italic font-normal text-[#F4E6CF]">Let&apos;s connect.</span>
						</h2>

						<p className="text-sm sm:text-base text-[#D0C1B8] font-light leading-relaxed">
							Let&apos;s discuss autonomous systems, research collaborations, or engineering roles.
						</p>

						<div className="pt-3 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs">
							<a
								href={siteConfig.links.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex items-center gap-1.5 text-[#F4E6CF] hover:text-white transition-colors"
							>
								<span>LINKEDIN</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</a>
							<a
								href={siteConfig.links.github}
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex items-center gap-1.5 text-[#F4E6CF] hover:text-white transition-colors"
							>
								<span>GITHUB</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</a>
							<a
								href={siteConfig.links.email}
								className="group inline-flex items-center gap-1.5 text-[#D85A64] hover:text-[#F4E6CF] transition-colors"
							>
								<span>EMAIL</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</a>
							<a
								href={siteConfig.links.cv}
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex items-center gap-1.5 text-[#D85A64] hover:text-[#F4E6CF] transition-colors"
							>
								<span>RESUME PDF</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</a>
						</div>

						<div className="pt-4 border-t border-[#26080D]">
							<button
								type="button"
								onClick={() => onSelectStep(0)}
								className="font-mono text-xs text-[#A99898] hover:text-[#F4E6CF] transition-colors cursor-pointer"
							>
								↺ Return to Opening
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
