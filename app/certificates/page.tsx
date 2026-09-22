'use client';

import { Award, Calendar, CheckCircle2, ExternalLink, FileDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/ui/section-header';
import { certificates } from '@/lib/constants';

export default function CertificatesPage() {
	return (
		<div className="py-16 md:py-24 relative pattern-dots min-h-screen">
			<div className="container relative z-10 px-4">
				<SectionHeader
					eyebrow="ACCREDITATIONS"
					title="Verified Professional Certifications"
					description="Official credentials in Data Science methodologies, SQL database architecture, and enterprise Java programming."
					badgeColor="bg-[#10B981] text-[#0F172A]"
					className="mb-14"
				/>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{certificates.map((cert, index) => (
						<div
							key={index}
							className="rounded-2xl border-3 border-[#0F172A] bg-[#FFFDF9] shadow-brutal hover:shadow-brutal-xl transition-all duration-150 p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
						>
							<div>
								<div className="flex items-start justify-between gap-4 mb-4">
									<div className="w-12 h-12 rounded-xl bg-[#FBBF24] border-2 border-[#0F172A] text-[#0F172A] flex items-center justify-center shrink-0 shadow-brutal-sm">
										<Award className="h-6 w-6 stroke-[2.5]" />
									</div>
									<span className="px-3 py-1 bg-[#2563EB] text-white border-2 border-[#0F172A] rounded-lg font-mono text-xs font-black uppercase shadow-brutal-sm">
										{cert.issuer}
									</span>
								</div>

								<h2 className="text-xl sm:text-2xl font-black text-[#0F172A] mb-2 leading-tight">
									{cert.title}
								</h2>

								<div className="flex items-center gap-2 font-mono text-xs text-[#526071] font-bold mt-3">
									<Calendar className="h-4 w-4 text-[#EF4444]" />
									<span>ISSUED: {cert.date}</span>
								</div>

								{cert.id && (
									<p className="font-mono text-xs text-[#526071] mt-1">
										CERTIFICATE ID: {cert.id}
									</p>
								)}
							</div>

							<div className="pt-6 mt-6 border-t-2 border-[#0F172A] flex flex-wrap items-center justify-between gap-3">
								<span className="inline-flex items-center gap-1.5 font-mono text-xs font-black text-[#10B981]">
									<CheckCircle2 className="h-4 w-4 stroke-[3]" />
									100% VERIFIED CREDENTIAL
								</span>

								<div className="flex items-center gap-2">
									{cert.url && (
										<Button
											size="sm"
											asChild
											className="bg-[#FFFDF9] hover:bg-[#FAF7F0] text-[#0F172A] border-2 border-[#0F172A] rounded-lg font-mono font-bold text-xs shadow-brutal-sm hover:shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
										>
											<a href={cert.url} target="_blank" rel="noreferrer">
												<ExternalLink className="h-3.5 w-3.5 mr-1 text-[#2563EB]" />
												VERIFY
											</a>
										</Button>
									)}
									{cert.pdf && (
										<Button
											size="sm"
											asChild
											className="bg-[#FAF7F0] hover:bg-white text-[#0F172A] border-2 border-[#0F172A] rounded-lg font-mono font-bold text-xs shadow-brutal-sm hover:shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
										>
											<a href={cert.pdf} download>
												<FileDown className="h-3.5 w-3.5 mr-1 text-[#EF4444]" />
												DOWNLOAD
											</a>
										</Button>
									)}
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}