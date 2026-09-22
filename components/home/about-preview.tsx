'use client';

import { motion } from 'framer-motion';
import {
	GraduationCap,
	Award,
	Code2,
	Cpu,
	Binary,
	BrainCircuit,
	Sparkles,
	FolderGit2,
	Compass,
	CheckCircle2,
} from 'lucide-react';
import { projects, certificates, skills } from '@/lib/constants';

export function AboutPreview() {
	return (
		<section id="about" className="relative py-20 lg:py-28 overflow-hidden scroll-mt-14">
			{/* Subtle section background accents */}
			<div className="absolute top-1/2 -left-48 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
			<div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-violet-500/5 blur-[100px] pointer-events-none" />

			<div className="container relative z-10 px-4 sm:px-6 max-w-7xl mx-auto">
				{/* Editorial Heading */}
				<div className="max-w-3xl mb-14">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs mb-3">
						<Binary className="w-3.5 h-3.5" />
						<span>01 // DIGITAL DOSSIER</span>
					</div>
					<h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
						Engineering Foundations & <br className="hidden sm:inline" />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
							Computational Focus
						</span>
					</h2>
					<p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
						An in-depth profile of technical education, applied machine learning competencies, and systemic problem solving.
					</p>
				</div>

				{/* 2-Column Content Grid: Biography & Visual Node + Glass Data Modules */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
					{/* Left: Editorial Biography + Rotating 3D/SVG Geometry Node */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: '-60px' }}
						transition={{ duration: 0.6 }}
						className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden"
					>
						{/* Ambient corner glow */}
						<div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/[0.04] rounded-full blur-3xl pointer-events-none" />

						<div className="relative z-10">
							<div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.06] font-mono text-xs text-slate-400">
								<span className="text-cyan-400 font-semibold">// BIOGRAPHY RECORD</span>
								<span>STATUS: ENROLLED · B.TECH CSE (DS)</span>
							</div>

							<h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
								Bridging algorithmic theory with empirical predictive architectures.
							</h3>

							<div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
								<p>
									I am a Computer Science Engineering student with a deep specialization in Data Science at Manipal University Jaipur. My academic and project pursuits focus on mathematical modeling, statistical learning, and building robust predictive systems.
								</p>
								<p>
									From engineering regression algorithms and dimensionality reduction techniques (such as PCA) to full-stack application development, I build clean, performant, and reproducible computational workflows.
								</p>
								<p>
									Beyond core coursework, I have completed technical training in satellite systems and rocketry as a Summer Intern at India Space Lab, and lead media strategy and analytics for the IEEE Sensors Council, synthesizing quantitative performance metrics to guide operational goals.
								</p>
							</div>
						</div>

						{/* Interactive Wireframe Geometry Node Representation */}
						<div className="mt-8 pt-6 border-t border-white/[0.06] flex items-center justify-between">
							<div className="flex items-center gap-4">
								{/* Rotating SVG Octahedron / Constellation Graphic */}
								<div className="relative w-14 h-14 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center shrink-0">
									<svg
										className="w-8 h-8 text-cyan-400 animate-[spin_12s_linear_infinite]"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.5"
									>
										<polygon points="12 2 2 12 12 22 22 12" />
										<line x1="2" y1="12" x2="22" y2="12" />
										<line x1="12" y1="2" x2="12" y2="22" />
										<circle cx="12" cy="12" r="2" fill="currentColor" />
									</svg>
								</div>
								<div>
									<div className="font-mono text-xs font-semibold text-white">OBSERVATORY_CORE :: DATA_MESH</div>
									<div className="text-xs text-slate-400">High-concurrency mathematical & neural modeling</div>
								</div>
							</div>

							<span className="hidden sm:inline-flex items-center gap-1 font-mono text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
								<CheckCircle2 className="w-3.5 h-3.5" />
								<span>ACTIVE RESEARCH</span>
							</span>
						</div>
					</motion.div>

					{/* Right: Glass Data Modules Grid */}
					<div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
						{/* Module 1: Academic Focus & GPA */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, margin: '-60px' }}
							transition={{ duration: 0.5, delay: 0.1 }}
							className="p-5 rounded-2xl bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl hover:border-cyan-500/30 transition-all group"
						>
							<div className="flex items-center justify-between mb-3">
								<div className="w-9 h-9 rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
									<GraduationCap className="w-4 h-4" />
								</div>
								<span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-mono text-xs font-bold">
									7.43 CGPA
								</span>
							</div>
							<div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mb-1">PROGRAM // UNDERGRADUATE</div>
							<div className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
								B.Tech CSE (Data Science)
							</div>
							<div className="text-xs text-slate-400 mt-1">Manipal University Jaipur · 2023 — Present</div>
						</motion.div>

						{/* Module 2: Focus Areas */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, margin: '-60px' }}
							transition={{ duration: 0.5, delay: 0.2 }}
							className="p-5 rounded-2xl bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl hover:border-violet-500/30 transition-all group"
						>
							<div className="flex items-center justify-between mb-3">
								<div className="w-9 h-9 rounded-lg bg-violet-950/50 border border-violet-500/30 text-violet-400 flex items-center justify-center">
									<BrainCircuit className="w-4 h-4" />
								</div>
								<span className="px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 font-mono text-xs">
									SPECIALIZATION
								</span>
							</div>
							<div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mb-1">PRIMARY DOMAIN</div>
							<div className="text-base font-bold text-white group-hover:text-violet-300 transition-colors">
								Machine Learning & Analytics
							</div>
							<div className="text-xs text-slate-400 mt-1">Linear Regression, PCA, Probability & Statistics</div>
						</motion.div>

						{/* Module 3: Projects & Verified Accreditations */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, margin: '-60px' }}
							transition={{ duration: 0.5, delay: 0.3 }}
							className="p-5 rounded-2xl bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl hover:border-teal-500/30 transition-all group sm:col-span-2 lg:col-span-1"
						>
							<div className="flex items-center justify-between mb-3">
								<div className="w-9 h-9 rounded-lg bg-teal-950/50 border border-teal-500/30 text-teal-400 flex items-center justify-center">
									<Award className="w-4 h-4" />
								</div>
								<div className="flex items-center gap-2">
									<span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-cyan-300">
										{certificates.length} Certifications
									</span>
									<span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-teal-300">
										{projects.length} Featured Work
									</span>
								</div>
							</div>
							<div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mb-1">CREDENTIAL REPOSITORY</div>
							<div className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
								IBM & NPTEL Accreditations
							</div>
							<div className="text-xs text-slate-400 mt-1">
								Data Science Methodology, Relational Databases with Python & Java
							</div>
						</motion.div>
					</div>
				</div>
			</div>
		</section>
	);
}