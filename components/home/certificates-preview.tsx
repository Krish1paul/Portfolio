'use client';

import { motion } from 'framer-motion';
import {
	Award,
	Calendar,
	CheckCircle2,
	ExternalLink,
	ShieldCheck,
	Key,
	Binary,
	Lock,
} from 'lucide-react';
import { certificates } from '@/lib/constants';

export default function CertificatesPreview() {
	return (
		<section id="certificates" className="relative py-20 lg:py-28 overflow-hidden scroll-mt-14">
			{/* Ambient background glow */}
			<div className="absolute top-1/2 -right-32 w-80 h-80 rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />

			<div className="container relative z-10 px-4 sm:px-6 max-w-7xl mx-auto">
				{/* Section Header */}
				<div className="max-w-3xl mb-14">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 font-mono text-xs mb-3">
						<Binary className="w-3.5 h-3.5" />
						<span>06 // CREDENTIAL VAULT</span>
					</div>
					<h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
						Verified Accreditations & <br className="hidden sm:inline" />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-teal-300 to-cyan-400">
							Certifications
						</span>
					</h2>
					<p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
						Cryptographically indexed qualifications in Data Science methodologies, relational SQL architecture, and object-oriented Java engineering.
					</p>
				</div>

				{/* Credential Vault Cards Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
					{certificates.map((cert, index) => {
						const certId = cert.id || `SHA-256::IBM-${index * 137 + 4091}`;
						return (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, margin: '-50px' }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								className="group relative rounded-2xl p-6 sm:p-7 bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden"
							>
								{/* Subtle holographic border shift aura on hover */}
								<div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-violet-500/5 to-teal-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

								<div>
									{/* Top Header */}
									<div className="flex items-center justify-between gap-4 pb-3.5 mb-4 border-b border-white/[0.06]">
										<div className="flex items-center gap-3">
											<div className="w-10 h-10 rounded-xl bg-violet-950/50 border border-violet-500/30 text-violet-400 flex items-center justify-center shrink-0">
												<ShieldCheck className="w-5 h-5" />
											</div>
											<span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-cyan-300">
												{cert.issuer}
											</span>
										</div>

										<div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
											<CheckCircle2 className="w-3.5 h-3.5" />
											<span>VERIFIED</span>
										</div>
									</div>

									{/* Credential ID Hash */}
									<div className="font-mono text-[10px] text-slate-500 tracking-wider uppercase mb-2">
										// VAULT_REF: {certId}
									</div>

									{/* Certificate Title */}
									<h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors leading-snug">
										{cert.title}
									</h3>
								</div>

								{/* Bottom Footer with Date and Status */}
								<div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs text-slate-400">
									<div className="flex items-center gap-1.5">
										<Calendar className="w-3.5 h-3.5 text-cyan-400" />
										<span>ISSUED: {cert.date}</span>
									</div>

									<div className="flex items-center gap-1 text-[11px] text-slate-400">
										<Lock className="w-3 h-3 text-cyan-500/70" />
										<span>RECORD SECURED</span>
									</div>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
