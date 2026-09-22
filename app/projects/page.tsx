'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, ExternalLink, FolderGit2, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/ui/section-header';
import { projects } from '@/lib/constants';

const accentThemes = [
	{
		headerBg: 'bg-[#FBBF24]',
		badge: 'ML BUILD #01',
		tagColor: 'bg-[#FAF7F0]',
	},
	{
		headerBg: 'bg-[#10B981]',
		badge: 'DATA SYSTEM #02',
		tagColor: 'bg-[#FAF7F0]',
	},
	{
		headerBg: 'bg-[#EC4899]',
		badge: 'SOFTWARE TOOL #03',
		tagColor: 'bg-[#FAF7F0]',
	},
];

export default function ProjectsPage() {
	const shouldReduceMotion = useReducedMotion();

	return (
		<div className="py-16 md:py-24 relative pattern-dots min-h-screen">
			<div className="container relative z-10 px-4">
				<SectionHeader
					eyebrow="ARCHIVE // WORKS"
					title="Engineering & Data Projects"
					description="A collection of machine learning algorithms, statistical prediction models, and computational software implementations."
					badgeColor="bg-[#2563EB] text-white"
					className="mb-14"
				/>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{projects.map((project, index) => {
						const theme = accentThemes[index % accentThemes.length];

						return (
							<motion.div
								key={index}
								whileHover={
									shouldReduceMotion
										? undefined
										: {
												x: -4,
												y: -4,
												transition: { duration: 0.15 },
										  }
								}
								className="rounded-2xl border-3 border-[#0F172A] bg-[#FFFDF9] shadow-brutal hover:shadow-brutal-xl transition-all duration-150 flex flex-col justify-between overflow-hidden group"
							>
								{/* Card Header Bar */}
								<div className={`${theme.headerBg} border-b-3 border-[#0F172A] p-3.5 flex items-center justify-between`}>
									<span className="font-mono text-xs font-black uppercase tracking-wider text-[#0F172A] flex items-center gap-1.5">
										<FolderGit2 className="h-4 w-4" />
										{theme.badge}
									</span>
									<span className="w-3 h-3 rounded-full border-2 border-[#0F172A] bg-[#FFFDF9]" />
								</div>

								{/* Large Image Area */}
								<div className="relative h-56 w-full border-b-3 border-[#0F172A] bg-[#0F172A] overflow-hidden">
									<Image
										src={project.image}
										alt={project.title}
										fill
										className="object-cover transition-transform duration-500 group-hover:scale-105"
										sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
									/>
									<div className="absolute top-3 right-3 z-10">
										<span className="px-2.5 py-1 bg-[#FFFDF9] border-2 border-[#0F172A] rounded-md font-mono text-[10px] font-black text-[#0F172A] shadow-brutal-sm uppercase">
											PYTHON // ML
										</span>
									</div>
								</div>

								{/* Content */}
								<div className="p-6 flex-grow flex flex-col">
									<h3 className="font-black text-xl text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors leading-tight">
										{project.title}
									</h3>
									<p className="text-[#526071] text-sm font-medium leading-relaxed mb-6 flex-grow">
										{project.description}
									</p>

									{/* Tags as Stickers */}
									<div className="flex flex-wrap gap-1.5 pt-2 mb-6">
										{project.tags.map((tag, tagIndex) => (
											<span
												key={tagIndex}
												className="px-2.5 py-1 bg-[#FAF7F0] border-2 border-[#0F172A] rounded-md text-[11px] font-mono font-bold text-[#0F172A] shadow-brutal-sm"
											>
												#{tag}
											</span>
										))}
									</div>

									{/* Actions */}
									<div className="pt-4 border-t-2 border-[#0F172A] flex gap-3">
										{project.link && (
											<Button
												size="sm"
												asChild
												className="flex-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#0F172A] rounded-lg font-mono font-bold text-xs shadow-brutal-sm hover:shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
											>
												<Link href={project.link} target="_blank" rel="noreferrer">
													<ExternalLink className="h-3.5 w-3.5 mr-1.5" /> LIVE DEMO
												</Link>
											</Button>
										)}
										{project.repo && (
											<Button
												size="sm"
												asChild
												className="flex-1 bg-[#FFFDF9] hover:bg-[#FAF7F0] text-[#0F172A] border-2 border-[#0F172A] rounded-lg font-mono font-bold text-xs shadow-brutal-sm hover:shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
											>
												<Link href={project.repo} target="_blank" rel="noreferrer">
													<Github className="h-3.5 w-3.5 mr-1.5" /> REPOSITORY
												</Link>
											</Button>
										)}
									</div>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</div>
	);
}