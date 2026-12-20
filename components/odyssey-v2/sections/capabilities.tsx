'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SectionContainer } from '../layout/section-container';
import { KineticHeading } from '../ui/kinetic-heading';

interface CapabilityGroup {
	index: string;
	title: string;
	focus: string;
	items: string[];
}

export function CapabilitiesSection() {
	const shouldReduceMotion = useReducedMotion();

	const capabilityGroups: CapabilityGroup[] = [
		{
			index: '01',
			title: 'PROGRAMMING & PROBLEM SOLVING',
			focus: 'Core syntax, algorithms & mathematical foundations',
			items: [
				'Python',
				'C',
				'C++',
				'JavaScript',
				'Java',
				'Data Structures & Algorithms (DSA)',
				'Object-Oriented Programming (OOP)',
				'Computational Mathematics',
			],
		},
		{
			index: '02',
			title: 'SOFTWARE & BACKEND ENGINEERING',
			focus: 'Asynchronous services, web architectures & APIs',
			items: [
				'FastAPI',
				'Flask',
				'React',
				'Next.js',
				'TypeScript',
				'RESTful APIs & WebSockets',
				'Distributed Inference Pipelines',
				'System Architecture & Design',
			],
		},
		{
			index: '03',
			title: 'DATA SCIENCE & MACHINE LEARNING',
			focus: 'Predictive modeling, deep learning & RL agents',
			items: [
				'PyTorch',
				'Scikit-Learn',
				'Stable-Baselines3 (PPO RL)',
				'Random Forest & Ensembles',
				'Pandas & NumPy',
				'Statistical Feature Engineering',
			],
		},
		{
			index: '04',
			title: 'DATABASES & INFRASTRUCTURE',
			focus: 'Persistence, caching, containerization & OS',
			items: [
				'SQL & Relational Databases',
				'MySQL',
				'SQLite',
				'Redis (Rate-Limiting & Cache)',
				'Git & GitHub CI Tooling',
				'Linux / Ubuntu & Bash Scripting',
				'Docker Containers',
				'Jupyter & VS Code Toolchains',
			],
		},
	];

	return (
		<SectionContainer id="capabilities" bg="dark" className="py-24 sm:py-36 lg:py-44 border-t border-white/10 relative selection:bg-white selection:text-black">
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
							<span>04 — TECHNICAL CAPABILITIES // INVENTORY</span>
						</motion.div>
						<KineticHeading
							text="CAPABILITIES"
							driftDirection="left"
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
							A structured technical inventory spanning computational mathematics, machine learning pipelines, and full-stack backend infrastructure.
						</p>
						<div className="font-mono-meta text-[11px] text-[#666666] tracking-wider uppercase">
							[ 04 VERIFIED DOMAIN MATRICES ]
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

			{/* ── 2. Structured Typographic Lists (4-Quadrant Editorial Matrix) ── */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
				{capabilityGroups.map((group, groupIdx) => (
					<div
						key={group.index}
						className="space-y-6 flex flex-col justify-between"
					>
						{/* Group Header */}
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : groupIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
							className="space-y-2 border-b border-white/15 pb-4"
						>
							<div className="flex items-center justify-between font-mono-meta text-xs">
								<span className="text-white font-bold tracking-wider">[{group.index}]</span>
								<span className="text-[#666666] uppercase text-[10px]">VERIFIED</span>
							</div>
							<h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
								{group.title}
							</h3>
							<p className="font-mono-meta text-[11px] text-[#888888] leading-relaxed">
								{group.focus}
							</p>
						</motion.div>

						{/* Typographic List with sequential reveals */}
						<ul className="space-y-2.5 font-mono-meta text-xs sm:text-[13px] text-[#AAAAAA] flex-1">
							{group.items.map((item, itemIdx) => {
								const itemSeq = itemIdx < 9 ? `0${itemIdx + 1}` : `${itemIdx + 1}`;
								return (
									<motion.li
										key={item}
										initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true, amount: 0.15 }}
										transition={{
											duration: 0.55,
											delay: shouldReduceMotion ? 0 : groupIdx * 0.08 + itemIdx * 0.025,
											ease: [0.16, 1, 0.3, 1],
										}}
										className="flex items-baseline justify-between py-1.5 border-b border-white/[0.06] group hover:border-white/20 transition-colors"
									>
										<span className="text-[#888888] text-[11px] font-mono group-hover:text-emerald-400 transition-colors mr-2">
											{itemSeq}
										</span>
										<span className="text-[#CCCCCC] group-hover:text-white transition-colors flex-1 text-left">
											{item}
										</span>
									</motion.li>
								);
							})}
						</ul>
					</div>
				))}
			</div>
		</SectionContainer>
	);
}

export default CapabilitiesSection;
