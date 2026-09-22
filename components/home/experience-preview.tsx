'use client';

import { motion } from 'framer-motion';
import {
	Briefcase,
	Calendar,
	MapPin,
	CheckCircle2,
	Terminal,
	Binary,
	Sparkles,
	Tag,
} from 'lucide-react';
import { experiences } from '@/lib/constants';

export default function ExperiencePreview() {
	return (
		<section id="experience" className="relative py-20 lg:py-28 overflow-hidden scroll-mt-14">
			{/* Ambient background glow */}
			<div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

			<div className="container relative z-10 px-4 sm:px-6 max-w-5xl mx-auto">
				{/* Section Header */}
				<div className="max-w-3xl mb-14">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs mb-3">
						<Binary className="w-3.5 h-3.5" />
						<span>03 // SIGNAL TIMELINE</span>
					</div>
					<h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
						Professional Experience & <br className="hidden sm:inline" />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-400 to-violet-400">
							Leadership Roles
						</span>
					</h2>
					<p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
						Track record of technical media leadership, quantitative analytics, and collaborative project execution.
					</p>
				</div>

				{/* Signal Timeline Container */}
				<div className="relative pl-6 sm:pl-10 border-l-2 border-cyan-500/30 space-y-12">
					{experiences.map((exp, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, x: 20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, margin: '-60px' }}
							transition={{ duration: 0.6 }}
							className="relative group"
						>
							{/* Glowing Signal Marker Node on Timeline */}
							<div className="absolute -left-[31px] sm:-left-[47px] top-6 w-5 h-5 rounded-full bg-[#060A12] border-2 border-cyan-400 shadow-[0_0_16px_#07CFF5] flex items-center justify-center">
								<div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping opacity-75" />
								<div className="absolute w-2 h-2 rounded-full bg-cyan-400" />
							</div>

							{/* Glass Milestone Panel */}
							<div className="p-6 sm:p-8 rounded-2xl bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
								{/* Top Bar: Title, Organization, Dates */}
								<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b border-white/[0.06]">
									<div className="flex items-start gap-4">
										<div className="w-12 h-12 rounded-xl bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
											<Briefcase className="w-5 h-5" />
										</div>
										<div>
											<div className="font-mono text-[11px] text-cyan-400 tracking-wider mb-1">
												RECORD // APPOINTMENT_0{index + 1}
											</div>
											<h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
												{exp.title}
											</h3>
											<p className="text-slate-300 font-medium text-sm mt-0.5">
												{exp.company}
											</p>
										</div>
									</div>

									<div className="flex flex-col sm:items-end gap-1.5 font-mono text-xs shrink-0">
										<div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-semibold">
											<Calendar className="w-3.5 h-3.5" />
											<span>{exp.startDate} — {exp.endDate}</span>
										</div>
										<div className="flex items-center gap-1 text-slate-400">
											<MapPin className="w-3.5 h-3.5 text-slate-500" />
											<span>{exp.location}</span>
										</div>
									</div>
								</div>

								{/* Deliverables & Responsibilities */}
								<div className="mb-6 space-y-3">
									<div className="font-mono text-xs text-slate-400 uppercase tracking-wider">
										Key Deliverables & Responsibilities:
									</div>
									<ul className="space-y-2.5">
										{exp.description.map((item, i) => (
											<li key={i} className="flex items-start text-sm text-slate-300 leading-relaxed">
												<CheckCircle2 className="w-4 h-4 mr-2.5 text-cyan-400 shrink-0 mt-0.5" />
												<span>{item}</span>
											</li>
										))}
									</ul>
								</div>

								{/* Domain Tags */}
								<div className="pt-4 border-t border-white/[0.06]">
									<div className="flex flex-wrap gap-2">
										{exp.technologies.map((tech, tIdx) => (
											<span
												key={tIdx}
												className="px-3 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] font-mono text-xs text-slate-300 hover:border-cyan-500/30 transition-colors"
											>
												#{tech}
											</span>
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
