'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownCircle, ArrowRight, Star, GraduationCap, Briefcase, Code2, Zap } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/ui/section-header';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { siteConfig } from '@/lib/constants';

export default function AboutPage() {
	const shouldReduceMotion = useReducedMotion();

	return (
		<div className="py-16 md:py-24 relative pattern-dots min-h-screen">
			<div className="container relative z-10 px-4">
				<SectionHeader
					eyebrow="DOSSIER // 01"
					title="About Krish Paul"
					description="Computer Science & Data Science undergraduate at Manipal University Jaipur."
					badgeColor="bg-[#FBBF24] text-[#0F172A]"
					className="mb-14"
				/>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
					{/* Trading Card Portrait Frame */}
					<div className="lg:col-span-5 flex justify-center">
						<motion.div
							whileHover={shouldReduceMotion ? {} : { rotate: -2, scale: 1.02 }}
							transition={{ duration: 0.2 }}
							className="relative w-full max-w-sm rounded-2xl border-4 border-[#0F172A] bg-[#FAF7F0] p-4 shadow-brutal-xl overflow-hidden"
						>
							<div className="absolute -top-3 left-8 w-24 h-7 bg-[#EF4444] text-white border-2 border-[#0F172A] -rotate-6 shadow-brutal-sm font-mono text-[10px] font-black uppercase tracking-widest flex items-center justify-center pointer-events-none z-20">
								★ OFFICIAL
							</div>

							<div className="flex items-center justify-between pb-2 mb-2 border-b-2 border-[#0F172A]">
								<span className="font-mono text-xs font-black uppercase text-[#0F172A]">
									DOSSIER // KRISH PAUL
								</span>
								<div className="flex items-center gap-1">
									<Star className="h-3.5 w-3.5 text-[#FBBF24] fill-[#FBBF24]" />
									<Star className="h-3.5 w-3.5 text-[#FBBF24] fill-[#FBBF24]" />
									<Star className="h-3.5 w-3.5 text-[#FBBF24] fill-[#FBBF24]" />
								</div>
							</div>

							<div className="relative h-[360px] w-full rounded-xl border-3 border-[#0F172A] overflow-hidden bg-[#0F172A]">
								<Image
									src="/profile-pic.jpeg"
									alt="Krish Paul Photo"
									fill
									className="object-cover"
									sizes="(max-width: 768px) 100vw, 400px"
									priority
								/>
								<div className="absolute bottom-3 left-3 z-10">
									<span className="px-3 py-1 bg-[#FBBF24] border-2 border-[#0F172A] rounded-md font-mono text-xs font-black text-[#0F172A] shadow-brutal-sm uppercase">
										STATUS: ACTIVE RESEARCHER
									</span>
								</div>
							</div>

							<div className="mt-3 pt-3 border-t-2 border-[#0F172A] flex items-center justify-between font-mono text-xs">
								<div className="flex flex-col">
									<span className="text-[9px] text-[#526071] uppercase font-bold">MANIPAL UNIV. JAIPUR</span>
									<span className="font-black text-sm text-[#2563EB]">CLASS OF 2027</span>
								</div>
								<span className="font-black text-base text-[#10B981]">GPA 7.43</span>
							</div>
						</motion.div>
					</div>

					{/* Biography Text & Mission */}
					<div className="lg:col-span-7 space-y-6">
						<div className="bg-[#FFFDF9] border-3 border-[#0F172A] rounded-2xl p-6 sm:p-8 shadow-brutal space-y-4">
							<div className="flex items-center gap-2 mb-2">
								<Zap className="h-5 w-5 text-[#FBBF24] fill-[#FBBF24]" />
								<h3 className="text-2xl font-black text-[#0F172A] uppercase">
									The Technical Blueprint
								</h3>
							</div>

							<p className="text-base sm:text-lg font-medium text-[#0F172A] leading-relaxed">
								Hello! I am <span className="font-black text-[#2563EB]">Krish Paul</span>, an engineering student focused on Computer Science with an emphasis on Data Science. I am captivated by how statistical mathematics, machine learning, and clean software engineering intersect.
							</p>
							<p className="text-sm sm:text-base text-[#526071] leading-relaxed font-medium">
								My coursework covers Object-Oriented Programming, Data Structures & Algorithms, Relational Database Management Systems, Computational Mathematics, and Cloud Computing.
							</p>
							<p className="text-sm sm:text-base text-[#526071] leading-relaxed font-medium">
								In addition to code, I served as a student lead at the IEEE Sensors Council, orchestrating media campaigns and analyzing performance metrics.
							</p>

							<div className="pt-4 flex flex-wrap gap-3">
								<Button
									asChild
									className="bg-[#EF4444] hover:bg-[#F87171] text-white border-3 border-[#0F172A] font-mono font-black shadow-brutal text-sm px-6 h-12"
								>
									<a href={siteConfig.links.cv} download>
										DOWNLOAD RESUME <ArrowDownCircle className="ml-2 h-4 w-4" />
									</a>
								</Button>
								<Button
									asChild
									variant="outline"
									className="bg-[#FAF7F0] text-[#0F172A] border-3 border-[#0F172A] font-mono font-bold shadow-brutal text-sm px-6 h-12"
								>
									<Link href="/projects">
										VIEW PORTFOLIO <ArrowRight className="ml-2 h-4 w-4" />
									</Link>
								</Button>
							</div>
						</div>
					</div>
				</div>

				{/* 3 Pillars in Retro Brutalist Cards */}
				<div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
					<SpotlightCard className="p-6 bg-[#FFFDF9]">
						<div className="w-10 h-10 rounded-lg bg-[#FBBF24] border-2 border-[#0F172A] shadow-brutal-sm flex items-center justify-center text-[#0F172A] mb-4">
							<GraduationCap className="h-5 w-5 stroke-[2.5]" />
						</div>
						<h3 className="text-lg font-black text-[#0F172A] uppercase mb-2">
							Academic Rigor
						</h3>
						<p className="text-sm text-[#526071] font-medium leading-relaxed">
							Thorough undergraduate training in Data Science, probability, algorithmic optimization, and computational algebra at Manipal University Jaipur.
						</p>
					</SpotlightCard>

					<SpotlightCard className="p-6 bg-[#FFFDF9]">
						<div className="w-10 h-10 rounded-lg bg-[#10B981] border-2 border-[#0F172A] shadow-brutal-sm flex items-center justify-center text-[#0F172A] mb-4">
							<Briefcase className="h-5 w-5 stroke-[2.5]" />
						</div>
						<h3 className="text-lg font-black text-[#0F172A] uppercase mb-2">
							Organizational Lead
						</h3>
						<p className="text-sm text-[#526071] font-medium leading-relaxed">
							Active engagement with IEEE Sensors Council, managing content schedules, engagement analytics, and multimedia design for campus initiatives.
						</p>
					</SpotlightCard>

					<SpotlightCard className="p-6 bg-[#FFFDF9]">
						<div className="w-10 h-10 rounded-lg bg-[#EC4899] border-2 border-[#0F172A] shadow-brutal-sm flex items-center justify-center text-white mb-4">
							<Code2 className="h-5 w-5 stroke-[2.5]" />
						</div>
						<h3 className="text-lg font-black text-[#0F172A] uppercase mb-2">
							Applied Toolkits
						</h3>
						<p className="text-sm text-[#526071] font-medium leading-relaxed">
							Daily engineering in Python, SQL, C++, Scikit-learn, and Git. Focused on verifiable data insights and clean, reusable codebases.
						</p>
					</SpotlightCard>
				</div>
			</div>
		</div>
	);
}