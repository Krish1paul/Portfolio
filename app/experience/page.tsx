'use client';

import { Calendar, MapPin, CheckCircle2, Briefcase, Star } from 'lucide-react';

import { SectionHeader } from '@/components/ui/section-header';
import { experiences } from '@/lib/constants';

export default function ExperiencePage() {
	return (
		<div className="py-16 md:py-24 relative pattern-dots min-h-screen">
			<div className="container relative z-10 px-4 max-w-4xl">
				<SectionHeader
					eyebrow="SCRAPBOOK // TIMELINE"
					title="Professional Experience"
					description="Leadership appointments, student organization responsibilities, and analytical roles."
					badgeColor="bg-[#EC4899] text-white"
					className="mb-14"
				/>

				{/* Scrapbook Timeline Container */}
				<div className="relative pl-6 sm:pl-10 border-l-4 border-[#0F172A] space-y-10">
					{experiences.map((exp, index) => (
						<div key={index} className="relative group">
							{/* Push-Pin / Star Marker on Timeline */}
							<div className="absolute -left-[37px] sm:-left-[53px] top-6 w-9 h-9 rounded-full bg-[#FBBF24] border-3 border-[#0F172A] shadow-brutal-sm flex items-center justify-center">
								<Star className="h-4 w-4 text-[#0F172A] fill-[#0F172A]" />
							</div>

							{/* Scrapbook Card */}
							<div className="rounded-2xl border-3 border-[#0F172A] bg-[#FFFDF9] shadow-brutal hover:shadow-brutal-xl transition-all duration-150 p-6 sm:p-8 overflow-hidden">
								{/* Header Bar */}
								<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b-2 border-[#0F172A]">
									<div className="flex items-start gap-4">
										<div className="w-12 h-12 rounded-xl bg-[#2563EB] border-2 border-[#0F172A] text-white flex items-center justify-center shrink-0 shadow-brutal-sm">
											<Briefcase className="h-6 w-6 stroke-[2.5]" />
										</div>
										<div>
											<span className="font-mono text-xs font-black uppercase text-[#EF4444] tracking-wider block">
												// ROLE APPOINTMENT
											</span>
											<h2 className="text-2xl font-black text-[#0F172A]">{exp.title}</h2>
											<p className="text-[#2563EB] font-bold text-base mt-0.5">{exp.company}</p>
										</div>
									</div>

									<div className="flex flex-col sm:items-end gap-1.5 font-mono text-xs font-bold text-[#526071]">
										<span className="px-3 py-1 bg-[#FBBF24] border-2 border-[#0F172A] rounded-md text-[#0F172A] shadow-brutal-sm flex items-center gap-1.5">
											<Calendar className="h-3.5 w-3.5" />
											{exp.startDate} — {exp.endDate}
										</span>
										<span className="flex items-center gap-1 text-[#526071]">
											<MapPin className="h-3.5 w-3.5 text-[#EF4444]" />
											{exp.location}
										</span>
									</div>
								</div>

								{/* Responsibilities list */}
								<div className="space-y-4 mb-8">
									<h3 className="font-mono text-xs font-black uppercase tracking-wider text-[#0F172A]">
										// KEY DELIVERABLES & IMPACT
									</h3>
									<ul className="space-y-2.5">
										{exp.description.map((item, i) => (
											<li key={i} className="flex items-start text-sm text-[#0F172A] font-medium leading-relaxed">
												<CheckCircle2 className="h-4 w-4 mr-3 text-[#10B981] shrink-0 mt-0.5 stroke-[3]" />
												<span>{item}</span>
											</li>
										))}
									</ul>
								</div>

								{/* Tags */}
								<div className="pt-4 border-t-2 border-[#0F172A]">
									<h3 className="font-mono text-xs font-black uppercase tracking-wider text-[#526071] mb-2.5">
										// DOMAINS & TOOLS
									</h3>
									<div className="flex flex-wrap gap-2">
										{exp.technologies.map((tech, i) => (
											<span
												key={i}
												className="px-3 py-1 bg-[#FAF7F0] border-2 border-[#0F172A] rounded-md text-xs font-mono font-bold text-[#0F172A] shadow-brutal-sm"
											>
												#{tech}
											</span>
										))}
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}