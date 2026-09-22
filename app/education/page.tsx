'use client';

import { Calendar, MapPin, Award, GraduationCap, BookOpen, Star } from 'lucide-react';

import { SectionHeader } from '@/components/ui/section-header';
import { education } from '@/lib/constants';

export default function EducationPage() {
	return (
		<div className="py-16 md:py-24 relative pattern-dots min-h-screen">
			<div className="container relative z-10 px-4 max-w-4xl">
				<SectionHeader
					eyebrow="ACADEMIC TRANSCRIPT"
					title="Education & Coursework"
					description="Formal engineering training, curriculum modules, and academic achievements at Manipal University Jaipur."
					badgeColor="bg-[#FBBF24] text-[#0F172A]"
					className="mb-14"
				/>

				{/* Scrapbook Timeline */}
				<div className="relative pl-6 sm:pl-10 border-l-4 border-[#0F172A] space-y-10">
					{education.map((edu, index) => (
						<div key={index} className="relative group">
							{/* Pin Marker */}
							<div className="absolute -left-[37px] sm:-left-[53px] top-6 w-9 h-9 rounded-full bg-[#10B981] border-3 border-[#0F172A] shadow-brutal-sm flex items-center justify-center">
								<Star className="h-4 w-4 text-[#0F172A] fill-[#0F172A]" />
							</div>

							{/* Scrapbook Card */}
							<div className="rounded-2xl border-3 border-[#0F172A] bg-[#FFFDF9] shadow-brutal hover:shadow-brutal-xl transition-all duration-150 p-6 sm:p-8 overflow-hidden">
								<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b-2 border-[#0F172A]">
									<div className="flex items-start gap-4">
										<div className="w-12 h-12 rounded-xl bg-[#FBBF24] border-2 border-[#0F172A] text-[#0F172A] flex items-center justify-center shrink-0 shadow-brutal-sm">
											<GraduationCap className="h-6 w-6 stroke-[2.5]" />
										</div>
										<div>
											<span className="font-mono text-xs font-black uppercase text-[#2563EB] tracking-wider block">
												// UNDERGRADUATE PROGRAM
											</span>
											<h2 className="text-2xl font-black text-[#0F172A]">{edu.degree}</h2>
											<p className="text-[#EF4444] font-bold text-base mt-0.5">{edu.field}</p>
										</div>
									</div>

									{edu.gpa && (
										<div className="px-4 py-2 bg-[#10B981] border-2 border-[#0F172A] rounded-xl text-[#0F172A] font-mono font-black text-sm shadow-brutal-sm flex items-center gap-2 self-start sm:self-center">
											<Award className="h-4 w-4 stroke-[3]" />
											<span>CGPA: {edu.gpa} / 10</span>
										</div>
									)}
								</div>

								<div className="flex flex-wrap gap-6 font-mono text-xs font-bold text-[#526071] mb-8">
									<div className="flex items-center gap-2">
										<BookOpen className="h-4 w-4 text-[#2563EB]" />
										<span>{edu.institution}</span>
									</div>
									<div className="flex items-center gap-2">
										<MapPin className="h-4 w-4 text-[#EF4444]" />
										<span>{edu.location}</span>
									</div>
									<div className="flex items-center gap-2">
										<Calendar className="h-4 w-4 text-[#FBBF24]" />
										<span>{edu.startDate} — {edu.endDate}</span>
									</div>
								</div>

								<div>
									<h3 className="font-mono text-xs font-black uppercase tracking-wider text-[#0F172A] mb-4">
										// COMPLETED CURRICULUM MODULES & SUBJECTS
									</h3>
									<div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
										{edu.achievements.map((achievement, i) => (
											<div
												key={i}
												className="p-3 rounded-xl bg-[#FAF7F0] border-2 border-[#0F172A] font-mono text-xs font-bold text-[#0F172A] shadow-brutal-sm hover:bg-[#FCD34D] transition-colors flex items-center gap-2"
											>
												<span className="w-2 h-2 rounded-sm bg-[#0F172A] shrink-0" />
												<span className="truncate">{achievement}</span>
											</div>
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