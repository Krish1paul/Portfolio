'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { education, certificates, achievements } from '@/lib/constants';
import { SectionContainer } from '../layout/section-container';
import { KineticHeading } from '../ui/kinetic-heading';

export function CertificationsSection() {
	const shouldReduceMotion = useReducedMotion();
	const eduData = education[0];

	return (
		<SectionContainer id="education" bg="dark" className="py-24 sm:py-36 lg:py-44 border-t border-white/10 relative selection:bg-white selection:text-black">
			{/* ── 1. Section Header: Eyebrow & Clipped Monumental Title ── */}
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
							<span>05 — ACADEMICS & VERIFIED CREDENTIALS // AUDIT</span>
						</motion.div>
						<KineticHeading
							text="EDUCATION & CREDENTIALS"
							driftDirection="right"
							driftAmount={16}
							className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-[-0.04em] text-white uppercase leading-[0.92]"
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
							Formal academic grounding at Manipal University Jaipur paired with accredited data science certifications and technical research milestones.
						</p>
						<div className="font-mono-meta text-[11px] text-[#666666] tracking-wider uppercase">
							[ VERIFIED AUDIT // 2023 – 2026 ]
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

			<div className="space-y-24 sm:space-y-32">
				{/* ── 2. Academic Foundation Block (Manipal University Jaipur) ── */}
				<div className="border-b border-white/15 pb-16 sm:pb-24">
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
						{/* Left Sub-Column: Institutional Degree Details (6 cols) */}
						<div className="lg:col-span-6 space-y-6">
							<motion.div
								initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.15 }}
								transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
								className="flex items-center gap-3 font-mono-meta text-xs text-[#888888]"
							>
								<span className="text-white font-bold tracking-wider">[ 01 ]</span>
								<span>/</span>
								<span className="tracking-widest uppercase">DEGREE & ENROLLMENT</span>
							</motion.div>

							<div className="space-y-2">
								<motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="overflow-hidden py-1">
									<motion.h3
										variants={{ hidden: { y: shouldReduceMotion ? 0 : '105%', opacity: shouldReduceMotion ? 1 : 0.2 }, visible: { y: 0, opacity: 1, transition: { duration: shouldReduceMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] } } }}
										className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight will-change-transform"
									>
										{eduData.institution}
									</motion.h3>
								</motion.div>
								<motion.div
									initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.15 }}
									transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
									className="text-base sm:text-lg text-[#CCCCCC]"
								>
									{eduData.degree} — <span className="text-white font-medium">{eduData.field}</span>
								</motion.div>
								<motion.div
									initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.15 }}
									transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
									className="font-mono-meta text-xs text-[#777777] uppercase"
								>
									{eduData.startDate.toUpperCase()} — {eduData.endDate.toUpperCase()} · {eduData.location.toUpperCase()}
								</motion.div>
							</div>

							{/* Verified CGPA Metric Strip */}
							<motion.div
								initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.15 }}
								transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
								className="inline-flex items-center gap-3 py-2 px-4 border border-emerald-400/30 bg-emerald-950/20 text-emerald-300 font-mono-meta text-xs"
							>
								<span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
								<span>ACADEMIC STANDING: {eduData.gpa} / 10.0 CGPA</span>
							</motion.div>
						</div>

						{/* Right Sub-Column: Core Engineering Curriculum (6 cols) */}
						<div className="lg:col-span-6 space-y-4">
							<motion.div
								initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.15 }}
								transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
								className="font-mono-meta text-xs text-[#888888] uppercase tracking-wider pb-2 border-b border-white/10"
							>
								EVALUATED ENGINEERING CURRICULUM
							</motion.div>
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono-meta text-xs text-[#CCCCCC]">
								{eduData.achievements.map((course, idx) => {
									const courseNum = idx < 9 ? `0${idx + 1}` : `${idx + 1}`;
									return (
										<motion.div
											key={course}
											initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
											whileInView={{ opacity: 1, y: 0 }}
											viewport={{ once: true, amount: 0.15 }}
											transition={{
												duration: 0.55,
												delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.03,
												ease: [0.16, 1, 0.3, 1],
											}}
											className="flex items-baseline gap-2 py-1 border-b border-white/[0.05]"
										>
											<span className="text-[#666666] text-[10px]">{courseNum}.</span>
											<span className="hover:text-white transition-colors truncate">{course}</span>
										</motion.div>
									);
								})}
							</div>
						</div>
					</div>
				</div>

				{/* ── 3. Accreditations & Milestones (2-Column Division) ── */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
					{/* Left Column: Accredited Industry Certifications (6 cols) */}
					<div className="lg:col-span-6 space-y-6">
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
							className="border-b border-white/15 pb-4"
						>
							<div className="flex items-center justify-between font-mono-meta text-xs">
								<span className="text-white font-bold tracking-wider">[ 02 ]</span>
								<span className="text-[#888888] uppercase text-[10px]">INDUSTRY ACCREDITATION</span>
							</div>
							<h4 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
								CERTIFICATIONS
							</h4>
						</motion.div>

						<div className="divide-y divide-white/10 font-mono-meta text-xs">
							{certificates.map((cert, certIdx) => (
								<motion.div
									key={cert.title}
									initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.15 }}
									transition={{
										duration: 0.65,
										delay: shouldReduceMotion ? 0 : 0.08 + certIdx * 0.06,
										ease: [0.16, 1, 0.3, 1],
									}}
									className="py-4 space-y-1.5 group hover:pl-1 transition-all"
								>
									<div className="flex items-center justify-between text-[#888888]">
										<span className="text-emerald-400 font-semibold uppercase">{cert.issuer}</span>
										<span>{cert.date.toUpperCase()}</span>
									</div>
									<div className="font-sans text-sm sm:text-base font-medium text-white group-hover:text-emerald-300 transition-colors">
										{cert.title}
									</div>
									<div className="text-[11px] text-[#666666]">
										STATUS: VERIFIED CREDENTIAL
									</div>
								</motion.div>
							))}
						</div>
					</div>

					{/* Right Column: Verified Academic & Engineering Milestones (6 cols) */}
					<div className="lg:col-span-6 space-y-6">
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
							className="border-b border-white/15 pb-4"
						>
							<div className="flex items-center justify-between font-mono-meta text-xs">
								<span className="text-white font-bold tracking-wider">[ 03 ]</span>
								<span className="text-[#888888] uppercase text-[10px]">DOCUMENTED MILESTONES</span>
							</div>
							<h4 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
								ENGINEERING ACHIEVEMENTS
							</h4>
						</motion.div>

						<div className="divide-y divide-white/10 font-mono-meta text-xs">
							{achievements.slice(0, 4).map((ach, achIdx) => (
								<motion.div
									key={ach.title}
									initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.15 }}
									transition={{
										duration: 0.65,
										delay: shouldReduceMotion ? 0 : 0.08 + achIdx * 0.06,
										ease: [0.16, 1, 0.3, 1],
									}}
									className="py-4 space-y-1.5 group hover:pl-1 transition-all"
								>
									<div className="flex items-center justify-between text-[#888888]">
										<span className="text-white font-semibold uppercase">{ach.category}</span>
										<span className="text-emerald-400 font-bold">{ach.metric}</span>
									</div>
									<div className="font-sans text-sm sm:text-base font-medium text-white group-hover:text-white/90 transition-colors">
										{ach.title}
									</div>
									<p className="font-sans text-xs text-[#999999] leading-relaxed font-light">
										{ach.description}
									</p>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</div>
		</SectionContainer>
	);
}

export default CertificationsSection;
