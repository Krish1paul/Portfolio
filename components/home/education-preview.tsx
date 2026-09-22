'use client';

import { motion } from 'framer-motion';
import {
	GraduationCap,
	Calendar,
	MapPin,
	Award,
	BookOpen,
	Binary,
	CheckCircle,
} from 'lucide-react';
import { education } from '@/lib/constants';

export default function EducationPreview() {
	return (
		<section id="education" className="relative py-20 lg:py-28 overflow-hidden scroll-mt-14">
			{/* Ambient background glow */}
			<div className="absolute top-1/2 -right-40 w-96 h-96 rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />

			<div className="container relative z-10 px-4 sm:px-6 max-w-5xl mx-auto">
				{/* Section Header */}
				<div className="max-w-3xl mb-14">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 font-mono text-xs mb-3">
						<Binary className="w-3.5 h-3.5" />
						<span>04 // ACADEMIC SYSTEM LOG</span>
					</div>
					<h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
						Formal Education & <br className="hidden sm:inline" />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-teal-300 to-cyan-400">
							Curriculum Foundation
						</span>
					</h2>
					<p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
						Rigorous engineering degree, official academic transcript, and core computational coursework.
					</p>
				</div>

				{/* Signal Timeline Container */}
				<div className="relative pl-6 sm:pl-10 border-l-2 border-violet-500/30 space-y-12">
					{education.map((edu, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, x: 20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, margin: '-60px' }}
							transition={{ duration: 0.6 }}
							className="relative group"
						>
							{/* Glowing Signal Marker Node on Timeline */}
							<div className="absolute -left-[31px] sm:-left-[47px] top-6 w-5 h-5 rounded-full bg-[#060A12] border-2 border-violet-400 shadow-[0_0_16px_#8B5CF6] flex items-center justify-center">
								<div className="w-2 h-2 rounded-full bg-violet-400 animate-ping opacity-75" />
								<div className="absolute w-2 h-2 rounded-full bg-violet-400" />
							</div>

							{/* Glass Milestone Panel */}
							<div className="p-6 sm:p-8 rounded-2xl bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl hover:border-violet-500/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
								{/* Header */}
								<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b border-white/[0.06]">
									<div className="flex items-start gap-4">
										<div className="w-12 h-12 rounded-xl bg-violet-950/50 border border-violet-500/30 text-violet-400 flex items-center justify-center shrink-0">
											<GraduationCap className="w-5 h-5" />
										</div>
										<div>
											<div className="font-mono text-[11px] text-violet-400 tracking-wider mb-1">
												DEGREE // BACHELOR_OF_TECHNOLOGY
											</div>
											<h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-violet-300 transition-colors">
												{edu.degree}
											</h3>
											<p className="text-cyan-400 font-mono text-sm mt-0.5">
												{edu.field}
											</p>
										</div>
									</div>

									<div className="flex flex-col sm:items-end gap-1.5 font-mono text-xs shrink-0">
										{edu.gpa && (
											<div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
												<Award className="w-3.5 h-3.5 text-emerald-400" />
												<span>CGPA: {edu.gpa} / 10.0</span>
											</div>
										)}
										<div className="flex items-center gap-1 text-slate-400 mt-1">
											<Calendar className="w-3.5 h-3.5 text-violet-400" />
											<span>{edu.startDate} — {edu.endDate}</span>
										</div>
									</div>
								</div>

								{/* Institution & Location */}
								<div className="flex flex-wrap items-center gap-6 font-mono text-xs text-slate-400 mb-6">
									<div className="flex items-center gap-1.5 text-slate-200">
										<BookOpen className="w-4 h-4 text-violet-400" />
										<span>{edu.institution}</span>
									</div>
									<div className="flex items-center gap-1.5">
										<MapPin className="w-4 h-4 text-slate-500" />
										<span>{edu.location}</span>
									</div>
								</div>

								{/* Completed Coursework Modules Grid */}
								<div>
									<div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3">
										// Completed Curriculum Modules & Foundations
									</div>
									<div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
										{edu.achievements.map((item, i) => (
											<div
												key={i}
												className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] font-mono text-xs text-slate-300 hover:border-violet-500/40 hover:text-violet-300 transition-colors flex items-center gap-2"
											>
												<span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
												<span className="truncate">{item}</span>
											</div>
										))}
									</div>
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
