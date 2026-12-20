'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { experiences } from '@/lib/constants';
import { SectionContainer } from '../layout/section-container';
import { KineticHeading } from '../ui/kinetic-heading';

export function CareerTimeline() {
	const shouldReduceMotion = useReducedMotion();

	return (
		<SectionContainer id="experience" bg="dark" className="py-24 sm:py-36 lg:py-44 border-t border-white/10 relative selection:bg-white selection:text-black">
			{/* ── 1. Section Header: Monospace Eyebrow & Clipped Monumental Title ── */}
			<div className="relative pb-12 sm:pb-16 mb-20 sm:mb-28">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16">
					<div className="space-y-4">
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
							className="flex items-center gap-3 font-mono-meta text-xs tracking-widest text-[#888888] uppercase font-semibold"
						>
							<span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
							<span>03 — CHRONOLOGY // INDUSTRY & RESEARCH</span>
						</motion.div>
						<KineticHeading
							text="EXPERIENCE"
							driftDirection="right"
							driftAmount={16}
							className="font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-[-0.04em] text-white uppercase leading-[0.92]"
						/>
					</div>

					<motion.div
						initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
						className="max-w-md md:text-right space-y-2"
					>
						<p className="font-mono-meta text-xs sm:text-sm text-[#AAAAAA] leading-relaxed">
							Applied engineering internships and institutional technical leadership across autonomous systems, robotics, and scientific communication.
						</p>
						<div className="font-mono-meta text-[11px] text-[#666666] tracking-wider uppercase">
							[ 02 VERIFIED MILESTONES ]
						</div>
					</motion.div>
				</div>
				{/* Expanding architectural border rule */}
				<motion.div
					initial={shouldReduceMotion ? {} : { scaleX: 0 }}
					whileInView={{ scaleX: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
					className="origin-left h-px bg-white/15 w-full"
				/>
			</div>

			{/* ── 2. Editorial Chronology Sequence (Date Column + Content Column) ── */}
			<div className="divide-y divide-white/15">
				{experiences.map((exp, idx) => {
					const sequenceNumber = `0${idx + 1}`;

					return (
						<article
							key={exp.company + exp.title}
							className="py-12 sm:py-16 lg:py-20 first:pt-0 last:pb-0"
						>
							<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
								{/* Left Column: Date & Sequence Identifier (4 Cols) */}
								<motion.div
									initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.15 }}
									transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
									className="lg:col-span-4 space-y-4"
								>
									<div className="flex items-center gap-3 font-mono-meta text-xs text-[#888888]">
										<span className="text-white font-bold tracking-wider">[{sequenceNumber}]</span>
										<span>/</span>
										<span className="tracking-widest uppercase">ROLE AUDIT</span>
									</div>

									<div className="font-mono-meta text-sm font-semibold text-emerald-400 tracking-wider">
										{exp.startDate.toUpperCase()} — {exp.endDate.toUpperCase()}
									</div>

									<div className="font-mono-meta text-xs text-[#777777] uppercase space-y-1">
										<div>LOCATION // {exp.location}</div>
										<div>STATUS // COMPLETED</div>
									</div>
								</motion.div>

								{/* Right Column: Organization, Role & Technical Narrative (8 Cols) */}
								<div className="lg:col-span-8 space-y-6">
									<div className="space-y-2">
										<motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="overflow-hidden py-1">
											<motion.h3
												variants={{ hidden: { y: shouldReduceMotion ? 0 : '105%', opacity: shouldReduceMotion ? 1 : 0.2 }, visible: { y: 0, opacity: 1, transition: { duration: shouldReduceMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] } } }}
												className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight will-change-transform"
											>
												{exp.company}
											</motion.h3>
										</motion.div>
										<motion.div
											initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
											whileInView={{ opacity: 1, y: 0 }}
											viewport={{ once: true, amount: 0.15 }}
											transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
											className="font-mono-meta text-sm text-[#CCCCCC]"
										>
											{exp.title}
										</motion.div>
									</div>

									{/* Concise Bulleted Contributions with sequential cascade */}
									<ul className="space-y-3 pt-2 text-sm sm:text-base text-[#AAAAAA] font-light leading-relaxed">
										{exp.description.map((bullet, bIdx) => (
											<motion.li
												key={bIdx}
												initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
												whileInView={{ opacity: 1, y: 0 }}
												viewport={{ once: true, amount: 0.15 }}
												transition={{
													duration: 0.65,
													delay: shouldReduceMotion ? 0 : 0.12 + bIdx * 0.08,
													ease: [0.16, 1, 0.3, 1],
												}}
												className="flex items-start gap-3"
											>
												<span className="text-[#666666] font-mono-meta text-xs mt-1 shrink-0">↳</span>
												<span>{bullet}</span>
											</motion.li>
										))}
									</ul>

									{/* Applied Domain / Technology Tags */}
									<motion.div
										initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true, amount: 0.15 }}
										transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
										className="pt-4 flex flex-wrap gap-2"
									>
										{exp.technologies.map((tech) => (
											<span
												key={tech}
												className="font-mono-meta text-[11px] px-2.5 py-1 border border-white/10 text-[#CCCCCC] bg-white/[0.03]"
											>
												{tech}
											</span>
										))}
									</motion.div>
								</div>
							</div>
						</article>
					);
				})}
			</div>
		</SectionContainer>
	);
}

export default CareerTimeline;
