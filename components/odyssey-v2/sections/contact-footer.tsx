'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Github, Linkedin, FileText } from 'lucide-react';
import { siteConfig } from '@/lib/constants';
import { SectionContainer } from '../layout/section-container';
import { FooterWordmark } from '../ui/footer-wordmark';
import { MagneticBadge } from '../ui/magnetic-badge';
import { KineticHeading } from '../ui/kinetic-heading';

export function ContactFooter() {
	const shouldReduceMotion = useReducedMotion();

	const scrollToTop = () => {
		if (typeof window !== 'undefined') {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}
	};

	return (
		<SectionContainer id="contact" bg="dark" className="pt-24 sm:pt-36 pb-12 sm:pb-16 border-t border-white/10 relative selection:bg-white selection:text-black">
			<div className="space-y-20 sm:space-y-28">
				{/* ── Main Contact Call to Action ── */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
					{/* Left Column: Deliberate Typographic Entrance */}
					<div className="lg:col-span-8 space-y-6">
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
							className="flex items-center gap-3 font-mono-meta text-xs tracking-widest text-[#7F7F7F] uppercase font-semibold"
						>
							<span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
							<span>06 — DIALOGUE // INITIATION</span>
						</motion.div>

						<KineticHeading
							text="LET'S BUILD SOMETHING MEANINGFUL."
							driftDirection="left"
							driftAmount={14}
							className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-tight"
						/>

						<motion.p
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
							className="text-base sm:text-lg text-[#A6A6A6] font-light max-w-xl leading-relaxed"
						>
							Open to high-impact software engineering roles, research collaborations in AI/ML, and technical consulting.
						</motion.p>

						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
							className="pt-4"
						>
							<MagneticBadge influenceRadius={240} maxDistance={35} scaleOnHover={1.06}>
								<a
									href={siteConfig.links.email}
									className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-white text-black font-mono-meta text-xs sm:text-sm font-semibold tracking-wider hover:bg-[#E5E5E5] transition-all active:scale-95 shadow-[0_4px_30px_rgba(255,255,255,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
								>
									<span>KRISHPAUL2005@GMAIL.COM</span>
									<ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
								</a>
							</MagneticBadge>
						</motion.div>
					</div>

					{/* ── Direct Links & Back to Top ── */}
					<div className="lg:col-span-4 flex flex-col justify-between h-full space-y-12 lg:space-y-0">
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
							className="space-y-4"
						>
							<div className="font-mono-meta text-xs text-[#7F7F7F] uppercase tracking-wider border-b border-white/10 pb-2">
								DIRECT CHANNELS
							</div>
							<div className="flex flex-col space-y-3 font-mono-meta text-xs">
								<a
									href={siteConfig.links.linkedin}
									target="_blank"
									rel="noreferrer"
									className="inline-flex items-center justify-between text-[#CCCCCC] hover:text-white hover:pl-1.5 transition-all duration-200 py-1 group"
								>
									<span className="flex items-center gap-2">
										<Linkedin className="w-3.5 h-3.5 text-[#7F7F7F] group-hover:text-white transition-colors" />
										<span>LINKEDIN</span>
									</span>
									<ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
								</a>
								<a
									href={siteConfig.links.github}
									target="_blank"
									rel="noreferrer"
									className="inline-flex items-center justify-between text-[#CCCCCC] hover:text-white hover:pl-1.5 transition-all duration-200 py-1 group"
								>
									<span className="flex items-center gap-2">
										<Github className="w-3.5 h-3.5 text-[#7F7F7F] group-hover:text-white transition-colors" />
										<span>GITHUB</span>
									</span>
									<ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
								</a>
								<a
									href={siteConfig.links.cv}
									target="_blank"
									rel="noreferrer"
									className="inline-flex items-center justify-between text-[#CCCCCC] hover:text-white hover:pl-1.5 transition-all duration-200 py-1 group"
								>
									<span className="flex items-center gap-2">
										<FileText className="w-3.5 h-3.5 text-[#7F7F7F] group-hover:text-white transition-colors" />
										<span>CURRICULUM VITAE</span>
									</span>
									<ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
								</a>
								<Link
									href="/"
									className="inline-flex items-center justify-between text-[#CCCCCC] hover:text-white hover:pl-1.5 transition-all duration-200 py-1 group pt-2 border-t border-white/10"
								>
									<span>ODYSSEY PORTFOLIO ROUTE</span>
									<ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
								</Link>
							</div>
						</motion.div>

						{/* Back to Top Button with Magnetic Hover */}
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
							className="pt-6"
						>
							<MagneticBadge influenceRadius={180} maxDistance={20}>
								<button
									type="button"
									onClick={scrollToTop}
									className="group inline-flex items-center gap-2 font-mono-meta text-xs tracking-widest text-[#7F7F7F] hover:text-white transition-colors py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
								>
									<span>BACK TO TOP</span>
									<ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
								</button>
							</MagneticBadge>
						</motion.div>
					</div>
				</div>

				{/* ── Monumental Footer Wordmark with noth.in Stagger & Rubber Squish Bounce ── */}
				<FooterWordmark />

				{/* ── Sub-Footer Metadata Bar ── */}
				<motion.div
					initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
					className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-meta text-[11px] text-[#7F7F7F]"
				>
					<div>
						© 2026 KRISH PAUL. ALL RIGHTS RESERVED.
					</div>
					<div className="flex items-center gap-4">
						<span>JAIPUR, INDIA</span>
						<span>·</span>
						<span>DESIGN PERSPECTIVE / ODYSSEY V2</span>
					</div>
				</motion.div>
			</div>
		</SectionContainer>
	);
}

export default ContactFooter;
