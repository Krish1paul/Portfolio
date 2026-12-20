'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
	X,
	ArrowLeft,
	ExternalLink,
	Github,
	Calendar,
	MapPin,
	Award,
	CheckCircle2,
	ChevronLeft,
	ChevronRight,
	TrendingUp,
	ShieldCheck,
	Lock,
	Mail,
	Phone,
	MessageSquare,
	Linkedin,
	Send,
	FileDown,
	BookOpen,
	EyeOff,
} from 'lucide-react';
import {
	education,
	skills,
	projects,
	experiences,
	certificates,
	achievements,
	futureGoals,
	siteConfig,
} from '@/lib/constants';
import { Chapter } from './journey-hud';

interface JourneyDrawerProps {
	chapter: Chapter;
	isOpen: boolean;
	onClose: () => void;
	onNextChapter?: () => void;
	onPrevChapter?: () => void;
	currentIndex?: number;
	totalChapters?: number;
}

export function JourneyDrawer({
	chapter,
	isOpen,
	onClose,
	onNextChapter,
	onPrevChapter,
	currentIndex = 0,
	totalChapters = 8,
}: JourneyDrawerProps) {
	// Close on ESC
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && isOpen) onClose();
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [isOpen, onClose]);

	const Icon = chapter.icon;

	return (
		<AnimatePresence>
			{isOpen && (
				<div
					className="fixed top-16 right-3 sm:right-6 lg:right-8 bottom-24 z-20 pointer-events-none flex flex-col justify-center max-w-lg lg:max-w-xl w-full"
					role="region"
					aria-label={chapter.title}
				>
					{/* Sliding Glass Holographic Data Panel */}
					<motion.div
						initial={{ opacity: 0, x: 40, scale: 0.98 }}
						animate={{ opacity: 1, x: 0, scale: 1 }}
						exit={{ opacity: 0, x: 40, scale: 0.98 }}
						transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
						className="pointer-events-auto relative w-full max-h-[78vh] flex flex-col rounded-3xl bg-[#060A14]/92 border border-cyan-500/35 backdrop-blur-2xl shadow-[0_16px_50px_rgba(0,0,0,0.9),0_0_28px_rgba(7,207,245,0.18)] overflow-hidden"
					>
						{/* Cyber corner accents */}
						<div className="absolute top-2 left-2 font-mono text-[9px] text-cyan-500/40 select-none pointer-events-none">┌</div>
						<div className="absolute top-2 right-2 font-mono text-[9px] text-cyan-500/40 select-none pointer-events-none">┐</div>
						<div className="absolute bottom-2 left-2 font-mono text-[9px] text-cyan-500/40 select-none pointer-events-none">└</div>
						<div className="absolute bottom-2 right-2 font-mono text-[9px] text-cyan-500/40 select-none pointer-events-none">┘</div>

						{/* Titlebar with Chapter Navigation & Minimize */}
						<div className="flex items-center justify-between px-5 py-2.5 border-b border-white/[0.08] bg-cyan-950/40 shrink-0">
							<div className="flex items-center gap-1.5 font-mono text-xs text-cyan-300">
								<button
									type="button"
									onClick={onPrevChapter}
									disabled={currentIndex === 0}
									className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-cyan-500/40 hover:bg-cyan-500/20 disabled:opacity-30 disabled:pointer-events-none transition-all text-[11px]"
									title="Previous Waypoint"
								>
									<ChevronLeft className="w-3.5 h-3.5" />
									<span>Prev</span>
								</button>
								<button
									type="button"
									onClick={onNextChapter}
									disabled={typeof totalChapters === 'number' && currentIndex === totalChapters - 1}
									className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-cyan-500/40 hover:bg-cyan-500/20 disabled:opacity-30 disabled:pointer-events-none transition-all text-[11px]"
									title="Next Waypoint"
								>
									<span>Next</span>
									<ChevronRight className="w-3.5 h-3.5" />
								</button>
								<span className="ml-2 text-[11px] font-semibold text-slate-300">
									0{chapter.id} / 0{totalChapters}
								</span>
							</div>

							<div className="flex items-center gap-2">
								<span className="hidden sm:inline-block font-mono text-[10px] text-cyan-400/80 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
									TETHER LINK: ACTIVE
								</span>
								<button
									type="button"
									onClick={onClose}
									title="Minimize details (View full 3D space)"
									className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-cyan-300 hover:border-cyan-500/30 transition-all font-mono text-[11px]"
								>
									<EyeOff className="w-3.5 h-3.5" />
									<span className="hidden sm:inline">Hide</span>
								</button>
							</div>
						</div>

						{/* Chapter Header Banner */}
						<div className="px-5 py-3.5 border-b border-white/[0.06] bg-white/[0.01] shrink-0">
							<div className="flex items-center gap-3">
								<div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shrink-0">
									<Icon className="w-4 h-4" />
								</div>
								<div>
									<div className="font-mono text-[10px] text-cyan-400 font-semibold tracking-widest uppercase">
										WAYPOINT 0{chapter.id} // {chapter.title}
									</div>
									<h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
										{chapter.label}
									</h2>
								</div>
							</div>
							<p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
								{chapter.summary}
							</p>
						</div>

						{/* Scrollable Content Details based on Chapter Key */}
						<div data-scrollable="true" className="overflow-y-auto p-5 sm:p-6 space-y-6 flex-grow overscroll-contain">
							<AnimatePresence mode="wait">
								<motion.div
									key={chapter.key}
									initial={{ opacity: 0, y: 8 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -8 }}
									transition={{ duration: 0.2 }}
									className="space-y-6"
								>
							{/* ── CHAPTER 1: EDUCATION ── */}
							{chapter.key === 'education' && (
								<div className="space-y-6">
									{education.map((edu, idx) => (
										<div key={idx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-4">
											<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
												<div>
													<h3 className="text-lg font-bold text-white">{edu.degree}</h3>
													<p className="text-cyan-400 font-mono text-xs">{edu.field}</p>
												</div>
												{edu.gpa && (
													<span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold self-start">
														CGPA: {edu.gpa} / 10.0
													</span>
												)}
											</div>

											<div className="flex flex-wrap gap-4 font-mono text-xs text-slate-400">
												<div className="flex items-center gap-1.5 text-slate-200">
													<BookOpen className="w-3.5 h-3.5 text-cyan-400" />
													<span>{edu.institution}</span>
												</div>
												<div className="flex items-center gap-1.5">
													<MapPin className="w-3.5 h-3.5 text-slate-500" />
													<span>{edu.location}</span>
												</div>
												<div className="flex items-center gap-1.5 text-cyan-400">
													<Calendar className="w-3.5 h-3.5" />
													<span>{edu.startDate} — {edu.endDate}</span>
												</div>
											</div>

											<div>
												<span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block mb-2">
													// Core Curriculum & Modules Completed
												</span>
												<div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
													{edu.achievements.map((item, i) => (
														<div
															key={i}
															className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.06] font-mono text-[11px] text-slate-300 flex items-center gap-1.5"
														>
															<span className="w-1 h-1 rounded-full bg-cyan-400 shrink-0" />
															<span className="truncate">{item}</span>
														</div>
													))}
												</div>
											</div>
										</div>
									))}
								</div>
							)}

							{/* ── CHAPTER 2: SKILLS ── */}
							{chapter.key === 'skills' && (
								<div className="space-y-5">
									{['technical', 'software', 'soft'].map((catKey) => {
										const catTitle =
											catKey === 'technical'
												? 'Data Science & Machine Learning'
												: catKey === 'software'
												? 'Programming Languages & Systems'
												: 'Analytical & Leadership Competencies';
										const filtered = skills.filter((s) => s.category === catKey);

										return (
											<div key={catKey} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
												<h4 className="font-mono text-xs font-bold text-cyan-400 tracking-wider uppercase mb-3">
													// {catTitle}
												</h4>
												<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
													{filtered.map((skill, sIdx) => (
														<div key={sIdx} className="space-y-1">
															<div className="flex items-center justify-between text-xs font-mono">
																<span className="text-slate-300">{skill.name}</span>
																<span className="text-slate-400">{skill.level * 10}%</span>
															</div>
															<div className="h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden">
																<div
																	className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-teal-400"
																	style={{ width: `${skill.level * 10}%` }}
																/>
															</div>
														</div>
													))}
												</div>
											</div>
										);
									})}
								</div>
							)}

							{/* ── CHAPTER 3: PROJECTS ── */}
							{chapter.key === 'projects' && (
								<div className="space-y-6">
									{projects.map((proj, pIdx) => (
										<div key={pIdx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-4">
											<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
												<h3 className="text-xl font-bold text-white">{proj.title}</h3>
												{proj.repo && (
													<a
														href={proj.repo}
														target="_blank"
														rel="noopener noreferrer"
														className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs hover:bg-cyan-500/20 transition-all self-start"
													>
														<Github className="w-3.5 h-3.5" />
														<span>View on GitHub</span>
														<ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
													</a>
												)}
											</div>

											<p className="text-sm text-slate-300 leading-relaxed font-normal">
												{proj.description}
											</p>

											<div className="flex flex-wrap gap-1.5 pt-1">
												{proj.tags.map((tag, tIdx) => (
													<span
														key={tIdx}
														className="px-2.5 py-0.5 rounded-lg bg-white/[0.03] border border-white/[0.08] font-mono text-xs text-cyan-300"
													>
														{tag}
													</span>
												))}
											</div>
										</div>
									))}
								</div>
							)}

							{/* ── CHAPTER 4: EXPERIENCE ── */}
							{chapter.key === 'experience' && (
								<div className="space-y-6">
									{experiences.map((exp, idx) => (
										<div key={idx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-4">
											<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-white/[0.06] pb-3">
												<div>
													<h3 className="text-lg font-bold text-white">{exp.title}</h3>
													<p className="text-cyan-400 font-mono text-xs">{exp.company}</p>
												</div>
												<div className="flex flex-col sm:items-end font-mono text-xs text-slate-400">
													<div className="flex items-center gap-1 text-cyan-300">
														<Calendar className="w-3.5 h-3.5" />
														<span>{exp.startDate} — {exp.endDate}</span>
													</div>
													<div className="flex items-center gap-1 text-slate-500">
														<MapPin className="w-3.5 h-3.5" />
														<span>{exp.location}</span>
													</div>
												</div>
											</div>

											<div className="space-y-2">
												<span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
													// Key Deliverables
												</span>
												<ul className="space-y-2 text-xs sm:text-sm text-slate-300">
													{exp.description.map((item, i) => (
														<li key={i} className="flex items-start gap-2 leading-relaxed">
															<CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
															<span>{item}</span>
														</li>
													))}
												</ul>
											</div>

											<div className="pt-2 flex flex-wrap gap-1.5">
												{exp.technologies.map((tech, i) => (
													<span
														key={i}
														className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] font-mono text-[11px] text-slate-400"
													>
														#{tech}
													</span>
												))}
											</div>
										</div>
									))}
								</div>
							)}

							{/* ── CHAPTER 5: ACHIEVEMENTS ── */}
							{chapter.key === 'achievements' && (
								<div className="space-y-4">
									{achievements.map((ach, idx) => (
										<div key={idx} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] flex items-start gap-3.5">
											<div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-300 flex items-center justify-center shrink-0">
												<Award className="w-5 h-5" />
											</div>
											<div className="flex-1">
												<div className="flex items-center justify-between gap-2 mb-1">
													<h4 className="text-base font-bold text-white">{ach.title}</h4>
													<span className="px-2.5 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 font-mono text-xs font-bold shrink-0">
														{ach.metric}
													</span>
												</div>
												<p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
													{ach.description}
												</p>
											</div>
										</div>
									))}
								</div>
							)}

							{/* ── CHAPTER 6: CERTIFICATIONS ── */}
							{chapter.key === 'certifications' && (
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									{certificates.map((cert, idx) => (
										<div key={idx} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-2">
											<div className="flex items-center justify-between">
												<span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-mono text-[10px] font-semibold">
													{cert.issuer}
												</span>
												<div className="flex items-center gap-1 text-emerald-400 font-mono text-[10px]">
													<ShieldCheck className="w-3 h-3" />
													<span>VERIFIED</span>
												</div>
											</div>
											<h4 className="text-sm font-bold text-white leading-snug">{cert.title}</h4>
											<div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400 pt-1 border-t border-white/[0.06]">
												<Calendar className="w-3 h-3 text-cyan-400" />
												<span>ISSUED: {cert.date}</span>
											</div>
										</div>
									))}
								</div>
							)}

							{/* ── CHAPTER 7: FUTURE ── */}
							{chapter.key === 'future' && (
								<div className="space-y-4">
									{futureGoals.map((goal, idx) => (
										<div key={idx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-2.5">
											<div className="flex items-center justify-between">
												<span className="font-mono text-[10px] text-cyan-400 uppercase tracking-wider">
													// {goal.focus}
												</span>
												<span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
											</div>
											<h4 className="text-lg font-bold text-white">{goal.title}</h4>
											<p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
												{goal.description}
											</p>
											<div className="flex flex-wrap gap-1.5 pt-2">
												{goal.tags.map((tag, tIdx) => (
													<span
														key={tIdx}
														className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] font-mono text-[11px] text-violet-300"
													>
														{tag}
													</span>
												))}
											</div>
										</div>
									))}
								</div>
							)}

							{/* ── CHAPTER 8: CONTACT ── */}
							{chapter.key === 'contact' && (
								<div className="space-y-4">
									<p className="text-sm text-slate-300 leading-relaxed">
										Open for quantitative engineering roles, machine learning research appointments, and collaborative software projects.
									</p>

									<div className="space-y-2.5">
										<a
											href={siteConfig.links.email}
											className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all text-sm group"
										>
											<Mail className="w-4 h-4 text-cyan-400" />
											<div className="min-w-0 flex-1">
												<span className="font-mono text-[10px] text-slate-400 uppercase block">EMAIL</span>
												<span className="text-slate-200 group-hover:text-cyan-300 transition-colors truncate block">
													krishpaul2005@gmail.com
												</span>
											</div>
										</a>

										<a
											href={siteConfig.links.linkedin}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all text-sm group"
										>
											<Linkedin className="w-4 h-4 text-cyan-400" />
											<div className="min-w-0 flex-1">
												<span className="font-mono text-[10px] text-slate-400 uppercase block">LINKEDIN</span>
												<span className="text-slate-200 group-hover:text-cyan-300 transition-colors truncate block">
													linkedin.com/in/krish-paul
												</span>
											</div>
											<ExternalLink className="w-3.5 h-3.5 text-slate-500" />
										</a>

										<a
											href={siteConfig.links.github}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all text-sm group"
										>
											<Github className="w-4 h-4 text-cyan-400" />
											<div className="min-w-0 flex-1">
												<span className="font-mono text-[10px] text-slate-400 uppercase block">GITHUB</span>
												<span className="text-slate-200 group-hover:text-cyan-300 transition-colors truncate block">
													github.com/Krish1paul
												</span>
											</div>
											<ExternalLink className="w-3.5 h-3.5 text-slate-500" />
										</a>

										<a
											href={siteConfig.links.phone}
											className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all text-sm group"
										>
											<Phone className="w-4 h-4 text-cyan-400" />
											<div className="min-w-0 flex-1">
												<span className="font-mono text-[10px] text-slate-400 uppercase block">PHONE / DIRECT</span>
												<span className="text-slate-200 group-hover:text-cyan-300 transition-colors truncate block">
													+91 72908 90556
												</span>
											</div>
										</a>
									</div>

									<div className="pt-3">
										<a
											href={siteConfig.links.email}
											className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-mono text-sm font-semibold text-[#060A12] bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 hover:brightness-110 shadow-[0_0_20px_rgba(7,207,245,0.3)] transition-all"
										>
											<Send className="w-4 h-4" />
											<span>Let&apos;s Connect</span>
										</a>
									</div>
								</div>
							)}
								</motion.div>
							</AnimatePresence>
						</div>

						{/* Bottom Telemetry Bar: Auto-advance indicator */}
						<div className="px-5 py-2.5 bg-cyan-950/20 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400 shrink-0">
							<span className="flex items-center gap-1.5 text-cyan-400">
								<span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
								<span>SCROLL TO TRAVEL</span>
							</span>
							<span className="text-slate-500 text-[10px]">
								{currentIndex < totalChapters - 1 ? `Scroll down for Chapter 0${currentIndex + 2}` : 'Final Chapter'}
							</span>
						</div>
					</motion.div>
				</div>
			)}
		</AnimatePresence>
	);
}
