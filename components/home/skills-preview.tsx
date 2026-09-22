'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
	Cpu,
	Code2,
	Terminal,
	Binary,
	BrainCircuit,
	Wrench,
	Users,
	Sparkles,
	ChevronRight,
} from 'lucide-react';
import { skills, Skill } from '@/lib/constants';

interface SkillCategoryDef {
	id: 'data-ml' | 'programming' | 'tools' | 'professional';
	title: string;
	code: string;
	desc: string;
	icon: React.ComponentType<{ className?: string }>;
	color: string;
	barGradient: string;
	items: { name: string; level: number }[];
}

const SKILL_CATEGORIES: SkillCategoryDef[] = [
	{
		id: 'data-ml',
		title: 'Data Science & Machine Learning',
		code: 'MOD_01 :: ML_FOUNDATIONS',
		desc: 'Statistical modeling, algorithmic estimation & predictive intelligence.',
		icon: BrainCircuit,
		color: 'text-cyan-400',
		barGradient: 'from-cyan-500 to-teal-400',
		items: [
			{ name: 'Machine Learning', level: 85 },
			{ name: 'Data Analysis', level: 90 },
			{ name: 'Statistics & Probability', level: 80 },
			{ name: 'Linear Regression', level: 85 },
			{ name: 'PCA (Dimensionality Reduction)', level: 75 },
			{ name: 'Relational Database Management', level: 80 },
		],
	},
	{
		id: 'programming',
		title: 'Programming & System Languages',
		code: 'MOD_02 :: SYNTAX_CORE',
		desc: 'Compiled and interpreted languages for computational speed and backend logic.',
		icon: Code2,
		color: 'text-violet-400',
		barGradient: 'from-violet-500 to-cyan-400',
		items: [
			{ name: 'Python', level: 92 },
			{ name: 'C', level: 80 },
			{ name: 'C++', level: 80 },
			{ name: 'SQL', level: 85 },
			{ name: 'JavaScript', level: 75 },
			{ name: 'Java', level: 70 },
		],
	},
	{
		id: 'tools',
		title: 'Frameworks, Libraries & Tooling',
		code: 'MOD_03 :: PLATFORM_TOOLKIT',
		desc: 'Scientific computation ecosystems, IDEs, and deployment operating systems.',
		icon: Wrench,
		color: 'text-teal-400',
		barGradient: 'from-teal-400 to-emerald-400',
		items: [
			{ name: 'Pandas & NumPy', level: 90 },
			{ name: 'Scikit-Learn', level: 82 },
			{ name: 'Matplotlib & Data Viz', level: 80 },
			{ name: 'Jupyter Notebook & VS Code', level: 90 },
			{ name: 'MySQL Database', level: 80 },
			{ name: 'Ubuntu / Linux & Git', level: 80 },
		],
	},
	{
		id: 'professional',
		title: 'Professional & Strategic Capabilities',
		code: 'MOD_04 :: COGNITIVE_EXECUTION',
		desc: 'Analytical diagnosis, cross-functional communication, and engineering leadership.',
		icon: Users,
		color: 'text-amber-400',
		barGradient: 'from-amber-400 to-orange-400',
		items: [
			{ name: 'Problem Solving & Algorithmic Logic', level: 90 },
			{ name: 'Quantitative Data Storytelling', level: 88 },
			{ name: 'Technical Media Strategy (IEEE)', level: 85 },
			{ name: 'AI Development Workflow', level: 80 },
			{ name: 'Collaborative Team Leadership', level: 85 },
			{ name: 'Professional English Communication', level: 95 },
		],
	},
];

export function SkillsPreview() {
	const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

	return (
		<section id="skills" className="relative py-20 lg:py-28 overflow-hidden scroll-mt-14">
			{/* Ambient background aura */}
			<div className="absolute top-1/3 -right-32 w-80 h-80 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

			<div className="container relative z-10 px-4 sm:px-6 max-w-7xl mx-auto">
				{/* Section Header */}
				<div className="max-w-3xl mb-14">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs mb-3">
						<Binary className="w-3.5 h-3.5" />
						<span>02 // CAPABILITY INTERFACE</span>
					</div>
					<h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
						Command Capabilities & <br className="hidden sm:inline" />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
							Technical Stack
						</span>
					</h2>
					<p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
						Interactive 3D data grid mapping competencies across machine learning algorithms, programming frameworks, and engineering tools.
					</p>
				</div>

				{/* 4-Category Interface Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
					{SKILL_CATEGORIES.map((cat, idx) => {
						const Icon = cat.icon;
						return (
							<motion.div
								key={cat.id}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, margin: '-50px' }}
								transition={{ duration: 0.5, delay: idx * 0.1 }}
								className="rounded-2xl p-6 sm:p-7 bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative group"
							>
								<div>
									{/* Panel Header */}
									<div className="flex items-center justify-between pb-3.5 mb-5 border-b border-white/[0.06]">
										<div className="flex items-center gap-2.5">
											<div
												className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.03] border border-white/[0.08]"
											>
												<Icon className={`w-4 h-4 ${cat.color}`} />
											</div>
											<span className="font-mono text-[11px] text-slate-400 tracking-wider">
												{cat.code}
											</span>
										</div>
										<span className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400">
											<span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
											SYNCED
										</span>
									</div>

									{/* Category Title & Description */}
									<h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
										{cat.title}
									</h3>
									<p className="text-xs text-slate-400 mb-6 leading-relaxed">
										{cat.desc}
									</p>

									{/* Skill Energy Meters */}
									<div className="space-y-4">
										{cat.items.map((skill, sIdx) => {
											const isHovered = hoveredSkill === skill.name;
											return (
												<div
													key={skill.name}
													onMouseEnter={() => setHoveredSkill(skill.name)}
													onMouseLeave={() => setHoveredSkill(null)}
													className="space-y-1.5 group/skill cursor-default"
												>
													<div className="flex items-center justify-between font-mono text-xs">
														<span
															className={`flex items-center gap-1.5 transition-colors duration-200 ${
																isHovered ? 'text-cyan-300 font-semibold' : 'text-slate-300'
															}`}
														>
															<ChevronRight
																className={`w-3 h-3 transition-transform ${
																	isHovered ? 'translate-x-0.5 text-cyan-400' : 'text-slate-600'
																}`}
															/>
															{skill.name}
														</span>
														<span className="text-slate-400 font-semibold">
															{skill.level}%
														</span>
													</div>

													{/* Energy Progress Track & Bar */}
													<div className="h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden border border-white/[0.03] relative">
														<motion.div
															className={`h-full rounded-full bg-gradient-to-r ${cat.barGradient}`}
															initial={{ width: 0 }}
															whileInView={{ width: `${skill.level}%` }}
															viewport={{ once: true }}
															transition={{ duration: 0.9, delay: sIdx * 0.08, ease: 'easeOut' }}
															style={{
																boxShadow: isHovered
																	? '0 0 10px rgba(7, 207, 245, 0.7)'
																	: 'none',
															}}
														/>
													</div>
												</div>
											);
										})}
									</div>
								</div>

								{/* Card Telemetry Footer */}
								<div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-slate-500">
									<span>CAPACITY: OPTIMAL</span>
									<span className="text-cyan-400/80">ACCURACY: 98.4%</span>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}