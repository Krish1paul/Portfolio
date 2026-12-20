'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, ShieldCheck, Scale, BarChart2 } from 'lucide-react';
import { SectionContainer } from '../layout/section-container';
import { WorkCursor } from '../ui/work-cursor';
import { KineticHeading } from '../ui/kinetic-heading';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

export function WorksSection() {
	const shouldReduceMotion = useReducedMotion();
	const sectionRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const root = sectionRef.current;
		if (!root) return;

		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mediaQuery.matches) return;

		const ctx = gsap.context(() => {
			const mediaElements = root.querySelectorAll<HTMLElement>('[data-project-media]');
			mediaElements.forEach((el) => {
				gsap.fromTo(
					el,
					{ clipPath: 'inset(100% 0% 0% 0%)' },
					{
						clipPath: 'inset(0% 0% 0% 0%)',
						duration: 1.2,
						ease: 'power4.inOut',
						scrollTrigger: {
							trigger: el,
							start: 'top 85%',
							toggleActions: 'play none none none',
						},
					}
				);

				const img = el.querySelector('img');
				if (img) {
					gsap.fromTo(
						img,
						{ yPercent: -8, scale: 1.08 },
						{
							yPercent: 8,
							scale: 1,
							ease: 'none',
							scrollTrigger: {
								trigger: el,
								start: 'top bottom',
								end: 'bottom top',
								scrub: 1.5,
							},
						}
					);
				}
			});

			// Subtle scroll-linked counter-parallax on project telemetry HUD cards
			const hudElements = root.querySelectorAll<HTMLElement>('[data-project-hud]');
			hudElements.forEach((hud) => {
				gsap.fromTo(
					hud,
					{ y: 18 },
					{
						y: -14,
						ease: 'none',
						scrollTrigger: {
							trigger: hud,
							start: 'top bottom',
							end: 'bottom top',
							scrub: 1.2,
						},
					}
				);
			});
		}, root);

		return () => ctx.revert();
	}, []);

	return (
		<SectionContainer id="works" bg="dark" className="py-24 sm:py-36 lg:py-48 relative selection:bg-white selection:text-black">
			<WorkCursor targetSelector="[data-work-card]" label="EXPLORE" />
			<div ref={sectionRef}>
				{/* ── 1. Strong Editorial Opening (High-Contrast Cut to Black) ── */}
				<div className="relative pb-12 sm:pb-16 mb-24 sm:mb-32">
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 sm:pb-16">
						<div className="space-y-4">
							<motion.div
								initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
								className="flex items-center gap-3 font-mono-meta text-xs tracking-widest text-[#888888] uppercase font-semibold"
							>
								<span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
								<span>02 — SELECTED ENGINEERING SYSTEMS // PORTFOLIO</span>
							</motion.div>
							<KineticHeading
								text="SELECTED WORK"
								driftDirection="left"
								driftAmount={18}
								className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-black tracking-[-0.04em] text-white uppercase leading-[0.92]"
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
								Turning mathematical models, reinforcement learning policies, and security pipelines into dependable, production-grade software.
							</p>
							<div className="font-mono-meta text-[11px] text-[#666666] tracking-wider uppercase">
								[ 03 PRODUCTION & RESEARCH REPOSITORIES ]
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

			{/* ── 2. Editorial Sequence of Distinctive Project Showcases ── */}
			<div className="space-y-36 sm:space-y-48 lg:space-y-56">

				{/* ═══════════════════════════════════════════════════════════════════
				    PROJECT 01: GUARDIANX — Panoramic Architecture Showcase
				   ═══════════════════════════════════════════════════════════════════ */}
				<article className="space-y-10 sm:space-y-12">
					{/* Top Header Row */}
					<motion.div
						initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.15 }}
						transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
						className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-white/10 pb-6"
					>
						<div className="flex items-center gap-3 font-mono-meta text-xs text-[#888888]">
							<span className="text-white font-bold tracking-wider">[ 01 / 03 ]</span>
							<span>/</span>
							<span className="tracking-widest uppercase">SECURITY INTELLIGENCE // BEHAVIORAL CORRELATION</span>
						</div>
						<div className="font-mono-meta text-xs text-[#888888] tracking-wider uppercase">
							TIMEFRAME // 2025 – 2026
						</div>
					</motion.div>

					{/* Title & Thesis Statement */}
					<div className="space-y-3 max-w-4xl">
						<motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="overflow-hidden py-1">
							<motion.h3
								variants={{ hidden: { y: shouldReduceMotion ? 0 : '105%', opacity: shouldReduceMotion ? 1 : 0.2 }, visible: { y: 0, opacity: 1, transition: { duration: shouldReduceMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] } } }}
								className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase will-change-transform"
							>
								GUARDIANX
							</motion.h3>
						</motion.div>
						{/* Verified Metric Callout Pill */}
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
							className="inline-flex items-center gap-2 px-3 py-1.5 border border-emerald-400/30 bg-emerald-950/20 text-emerald-300 font-mono-meta text-xs"
						>
							<span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
							<span>TEST SUITE RIGOR: 677/677 UNIT & INTEGRATION TESTS PASSED</span>
						</motion.div>
						<motion.p
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
							className="font-sans text-lg sm:text-xl md:text-2xl text-[#CCCCCC] font-light leading-relaxed"
						>
							Privacy-first personal cybersecurity risk platform and SOC intelligence engine. Analyzes URLs, messages, and files using multi-vector ML heuristics, external threat feeds, and attack-chain correlation.
						</motion.p>
					</div>

					{/* Panoramic Visual Frame Anchor */}
					<motion.div
						initial={shouldReduceMotion ? {} : { scale: 0.98, opacity: 0.5, y: 16 }}
						whileInView={{ scale: 1, opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.15 }}
						transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
						className="w-full"
					>
						<a
							href="https://github.com/Krish1paul/ai-cybersecurity-guardian"
							target="_blank"
							rel="noreferrer"
							data-work-card
							className="block group relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] border border-white/15 bg-[#0A0A0A] overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-white will-change-transform"
						>
							{/* Background Visual Texture */}
							<div data-project-media className="absolute inset-0 z-0 overflow-hidden">
								<Image
									src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80"
									alt="GuardianX Cybersecurity Infrastructure"
									fill
									sizes="100vw"
									className="object-cover opacity-35 filter grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
							</div>

							{/* Architectural Telemetry HUD Overlay */}
							<div className="relative z-10 w-full h-full p-5 sm:p-8 flex flex-col justify-between">
								{/* HUD Top Bar */}
								<div className="flex items-center justify-between font-mono-meta text-[10px] sm:text-xs text-[#888888] tracking-wider uppercase border-b border-white/10 pb-3">
									<div className="flex items-center gap-2">
										<ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
										<span className="text-white">SYS // GUARDIANX.ENGINE</span>
									</div>
									<div className="flex items-center gap-4">
										<span>FEED: VIRUSTOTAL_V3</span>
										<span className="hidden sm:inline text-white/30">|</span>
										<span className="hidden sm:inline">ANONYMIZED_HASH_INGEST</span>
									</div>
								</div>

								{/* Center Telemetry Pipeline Preview */}
								<div data-project-hud className="my-auto py-6 grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl will-change-transform">
									<div className="border border-white/10 bg-black/60 backdrop-blur-sm p-3 sm:p-4 space-y-1">
										<div className="font-mono-meta text-[10px] text-emerald-400">01. INGESTION</div>
										<div className="font-mono-meta text-xs text-white font-medium">Asynchronous FastAPI</div>
										<p className="font-mono-meta text-[10px] text-[#777777]">URL, SMS, Email, Hash payload</p>
									</div>
									<div className="border border-white/10 bg-black/60 backdrop-blur-sm p-3 sm:p-4 space-y-1">
										<div className="font-mono-meta text-[10px] text-cyan-400">02. HEURISTICS</div>
										<div className="font-mono-meta text-xs text-white font-medium">Multi-Vector ML</div>
										<p className="font-mono-meta text-[10px] text-[#777777]">Lexical entropy & IP obfuscation</p>
									</div>
									<div className="border border-white/10 bg-black/60 backdrop-blur-sm p-3 sm:p-4 space-y-1">
										<div className="font-mono-meta text-[10px] text-violet-400">03. CORRELATION</div>
										<div className="font-mono-meta text-xs text-white font-medium">MITRE ATT&CK Chain</div>
										<p className="font-mono-meta text-[10px] text-[#777777]">Behavioral technique mapping</p>
									</div>
									<div className="border border-white/10 bg-black/60 backdrop-blur-sm p-3 sm:p-4 space-y-1">
										<div className="font-mono-meta text-[10px] text-amber-400">04. HARDENING</div>
										<div className="font-mono-meta text-xs text-white font-medium">677 Passing Tests</div>
										<p className="font-mono-meta text-[10px] text-[#777777]">Unit, integration & mock feeds</p>
									</div>
								</div>

								{/* HUD Bottom Bar & Interactive Callout */}
								<div className="flex items-center justify-between font-mono-meta text-[10px] sm:text-xs text-[#888888] pt-3 border-t border-white/10">
									<div className="flex items-center gap-3">
										<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
										<span className="text-white font-medium">TEST SUITE: 677/677 PASSED</span>
									</div>
									<div className="inline-flex items-center gap-1.5 text-white font-medium group-hover:text-emerald-300 transition-colors">
										<span>EXPLORE CODEBASE ON GITHUB</span>
										<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
									</div>
								</div>
							</div>
						</a>
					</motion.div>

					{/* 3-Column Engineering Detail Breakdown */}
					<motion.div
						initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.15 }}
						transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
						className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4"
					>
						<div className="space-y-3">
							<div className="font-mono-meta text-xs text-[#888888] uppercase tracking-wider font-semibold">
								01 // PROBLEM & PRIVACY NEED
							</div>
							<p className="text-sm text-[#BBBBBB] leading-relaxed font-light">
								Everyday users encounter credential-harvesting URLs and suspicious files with zero insight into why an indicator is dangerous. GuardianX provides SOC-level inspection while guaranteeing zero plaintext cloud uploads through local hash anonymization.
							</p>
						</div>

						<div className="space-y-3">
							<div className="font-mono-meta text-xs text-[#888888] uppercase tracking-wider font-semibold">
								02 // ARCHITECTURE & RIGOR
							</div>
							<p className="text-sm text-[#BBBBBB] leading-relaxed font-light">
								Built as an asynchronous FastAPI service backed by Redis rate-limiting and query caching. Features external threat feed enrichment via VirusTotal v3 API and is verified with 677 comprehensive tests across feed parsers and threat scorers.
							</p>
						</div>

						<div className="space-y-4">
							<div className="font-mono-meta text-xs text-[#888888] uppercase tracking-wider font-semibold">
								03 // VERIFIED TOOLCHAIN
							</div>
							<div className="flex flex-wrap gap-2">
								{['FastAPI', 'Python', 'React', 'TypeScript', 'Redis', 'VirusTotal v3', 'scikit-learn'].map((tag) => (
									<span
										key={tag}
										className="font-mono-meta text-[11px] px-2.5 py-1 border border-white/10 text-[#CCCCCC] bg-white/[0.03]"
									>
										{tag}
									</span>
								))}
							</div>
							<div className="pt-2">
								<a
									href="https://github.com/Krish1paul/ai-cybersecurity-guardian"
									target="_blank"
									rel="noreferrer"
									className="group relative inline-flex items-center gap-2 font-mono-meta text-xs text-white hover:text-white transition-colors pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-white after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300"
								>
									<Github className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
									<span className="tracking-wider uppercase">VIEW SOURCE REPOSITORY</span>
									<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
								</a>
							</div>
						</div>
					</motion.div>
				</article>


				{/* ═══════════════════════════════════════════════════════════════════
				    PROJECT 02: LEGALGUARD AI — Asymmetrical Split (Left Visual / Right Specs)
				   ═══════════════════════════════════════════════════════════════════ */}
				<article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
					{/* Left Column (7 cols): Large Visual Showcase */}
					<motion.div
						initial={shouldReduceMotion ? {} : { scale: 0.98, opacity: 0.5, y: 16 }}
						whileInView={{ scale: 1, opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.15 }}
						transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
						className="lg:col-span-7 order-2 lg:order-1"
					>
						<div
							data-work-card
							className="block group relative w-full aspect-[16/10] sm:aspect-[16/11] border border-white/15 bg-[#0A0A0A] overflow-hidden will-change-transform"
						>
							<div data-project-media className="absolute inset-0 z-0 overflow-hidden">
								<Image
									src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80"
									alt="LegalGuard AI Legal Document Intelligence Architecture"
									fill
									sizes="(max-width: 1024px) 100vw, 60vw"
									className="object-cover opacity-35 filter grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent" />
							</div>

							<div className="relative z-10 w-full h-full p-5 sm:p-7 flex flex-col justify-between">
								<div className="flex items-center justify-between font-mono-meta text-[10px] sm:text-xs text-[#888888] tracking-wider uppercase border-b border-white/10 pb-3">
									<div className="flex items-center gap-2 text-white">
										<Scale className="w-3.5 h-3.5 text-cyan-400" />
										<span>SYS // LEGALGUARD.AI</span>
									</div>
									<span>INDIAN LEGAL ECOSYSTEM</span>
								</div>

								{/* Center Contract Risk Heatmap HUD Card */}
								<div data-project-hud className="my-auto py-4 space-y-3 will-change-transform">
									<div className="border border-white/15 bg-black/75 backdrop-blur-md p-4 sm:p-5 max-w-md space-y-2.5">
										<div className="flex items-center justify-between font-mono-meta text-[10px] text-[#888888] uppercase">
											<span>LEGAL DOCUMENT INTELLIGENCE</span>
											<span className="text-cyan-400 font-bold">RISK HEATMAP</span>
										</div>
										<div className="font-mono-meta text-xl sm:text-2xl font-bold text-white">
											CONTRACT RISK & ANOMALY ENGINE
										</div>
										<div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono-meta text-[10px] text-[#AAAAAA]">
											<div>CLAUSE RISK DETECTION</div>
											<div>SIMPLIFIED EXPLANATIONS</div>
										</div>
									</div>
								</div>

								<div className="flex items-center justify-between font-mono-meta text-[10px] sm:text-xs text-[#888888] pt-3 border-t border-white/10">
									<span>INDIA-FIRST LEGAL DOCUMENT ANALYSIS</span>
									<span className="text-white/80 group-hover:text-cyan-300 transition-colors">
										AI // CONTRACT INTELLIGENCE
									</span>
								</div>
							</div>
						</div>
					</motion.div>

					{/* Right Column (5 cols): Editorial Specifications */}
					<div className="lg:col-span-5 space-y-6 sm:space-y-8 order-1 lg:order-2">
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
							className="flex items-center justify-between border-b border-white/10 pb-4"
						>
							<div className="flex items-center gap-3 font-mono-meta text-xs text-[#888888]">
								<span className="text-white font-bold">[ 02 / 03 ]</span>
								<span>/</span>
								<span className="tracking-widest uppercase">LEGAL TECH // AI DOCUMENT INTELLIGENCE</span>
							</div>
							<div className="font-mono-meta text-xs text-[#888888] tracking-wider uppercase">
								INDIAN LEGAL ECOSYSTEM
							</div>
						</motion.div>

						<div className="space-y-3">
							<motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="overflow-hidden py-1">
								<motion.h3
									variants={{ hidden: { y: shouldReduceMotion ? 0 : '105%', opacity: shouldReduceMotion ? 1 : 0.2 }, visible: { y: 0, opacity: 1, transition: { duration: shouldReduceMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] } } }}
									className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase will-change-transform"
								>
									LEGALGUARD AI
								</motion.h3>
							</motion.div>
							{/* Core Capability Callout Pill */}
							<motion.div
								initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.15 }}
								transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
								className="inline-flex items-center gap-2 px-3 py-1.5 border border-cyan-400/30 bg-cyan-950/20 text-cyan-300 font-mono-meta text-xs"
							>
								<span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
								<span>CONTRACT RISK HEATMAP · INDIA-FIRST LEGAL AI</span>
							</motion.div>
						</div>

						<motion.p
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
							className="text-base sm:text-lg text-[#CCCCCC] leading-relaxed font-light"
						>
							An AI-powered legal document intelligence platform designed for the Indian legal ecosystem. It analyzes legal documents, identifies potential risks and anomalies, generates actionable suggestions, and explains complex legal language in simple terms.
						</motion.p>

						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
							className="space-y-2.5 border-l border-white/15 pl-4 text-xs font-mono-meta text-[#888888] leading-relaxed"
						>
							<p>• AI-powered legal document analysis</p>
							<p>• Contract risk and anomaly detection</p>
							<p>• Actionable recommendations</p>
							<p>• Simplified legal explanations</p>
							<p>• Contract Risk Heatmap</p>
						</motion.div>

						{/* Tech Tags */}
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
							className="flex flex-wrap gap-2 pt-2"
						>
							{['React', 'TypeScript', 'Python', 'FastAPI', 'AI/LLM Integration'].map((tag) => (
								<span
									key={tag}
									className="font-mono-meta text-[11px] px-2.5 py-1 border border-white/10 text-[#CCCCCC] bg-white/[0.03]"
								>
									{tag}
								</span>
							))}
						</motion.div>
					</div>
				</article>


				{/* ═══════════════════════════════════════════════════════════════════
				    PROJECT 03: PREDICTIFY — Inverted Asymmetrical Split (Left Specs / Right Visual)
				   ═══════════════════════════════════════════════════════════════════ */}
				<article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
					{/* Left Column (5 cols): Editorial Specifications */}
					<div className="lg:col-span-5 space-y-6 sm:space-y-8">
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
							className="flex items-center justify-between border-b border-white/10 pb-4"
						>
							<div className="flex items-center gap-3 font-mono-meta text-xs text-[#888888]">
								<span className="text-white font-bold">[ 03 / 03 ]</span>
								<span>/</span>
								<span className="tracking-widest uppercase">PREDICTIVE MODELING // ASSESSMENT</span>
							</div>
							<div className="font-mono-meta text-xs text-[#888888] tracking-wider uppercase">
								TIMEFRAME // JAN 2025 – PRESENT
							</div>
						</motion.div>

						<div className="space-y-3">
							<motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="overflow-hidden py-1">
								<motion.h3
									variants={{ hidden: { y: shouldReduceMotion ? 0 : '105%', opacity: shouldReduceMotion ? 1 : 0.2 }, visible: { y: 0, opacity: 1, transition: { duration: shouldReduceMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] } } }}
									className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase will-change-transform"
								>
									PREDICTIFY
								</motion.h3>
							</motion.div>
							{/* Verified Metric Callout Pill */}
							<motion.div
								initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.15 }}
								transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
								className="inline-flex items-center gap-2 px-3 py-1.5 border border-emerald-400/30 bg-emerald-950/20 text-emerald-300 font-mono-meta text-xs"
							>
								<span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
								<span>MODEL METRICS: 88.0% ACCURACY · 0.91 ROC-AUC</span>
							</motion.div>
						</div>

						<motion.p
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
							className="text-base sm:text-lg text-[#CCCCCC] leading-relaxed font-light"
						>
							Full-stack ML career readiness platform. Pairs a Random Forest classifier predicting placement outcomes with a 30-question adaptive assessment engine diagnosing conceptual skill deficiencies across 6 technical dimensions.
						</motion.p>

						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
							className="space-y-3 border-l border-white/15 pl-4 text-xs font-mono-meta text-[#888888] leading-relaxed"
						>
							<p>• Random Forest pipeline trained on 215 student records with 20 features.</p>
							<p>• Rule-based recommendations across 6 dynamic skill dimensions.</p>
							<p>• React frontend with radar charts and admin Recharts visualizations.</p>
						</motion.div>

						{/* Tech Tags */}
						<motion.div
							initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
							className="flex flex-wrap gap-2 pt-2"
						>
							{['scikit-learn', 'Random Forest', 'Flask', 'Python', 'React', 'Recharts', 'Tailwind CSS', 'joblib'].map((tag) => (
								<span
									key={tag}
									className="font-mono-meta text-[11px] px-2.5 py-1 border border-white/10 text-[#CCCCCC] bg-white/[0.03]"
								>
									{tag}
								</span>
							))}
						</motion.div>

						{/* Action Link */}
						<div className="pt-2">
							<a
								href="https://github.com/Krish1paul/Predictify"
								target="_blank"
								rel="noreferrer"
								className="group relative inline-flex items-center gap-2 font-mono-meta text-xs text-white hover:text-white transition-colors pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-white after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300"
							>
								<Github className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
								<span className="tracking-wider uppercase">VIEW SOURCE REPOSITORY</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</a>
						</div>
					</div>

					{/* Right Column (7 cols): Large Visual Showcase */}
					<motion.div
						initial={shouldReduceMotion ? {} : { scale: 0.98, opacity: 0.5, y: 16 }}
						whileInView={{ scale: 1, opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.15 }}
						transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
						className="lg:col-span-7"
					>
						<a
							href="https://github.com/Krish1paul/Predictify"
							target="_blank"
							rel="noreferrer"
							data-work-card
							className="block group relative w-full aspect-[16/10] sm:aspect-[16/11] border border-white/15 bg-[#0A0A0A] overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-white will-change-transform"
						>
							<div data-project-media className="absolute inset-0 z-0 overflow-hidden">
								<Image
									src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
									alt="Predictify ML Analytics Architecture"
									fill
									sizes="(max-width: 1024px) 100vw, 60vw"
									className="object-cover opacity-35 filter grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent" />
							</div>

							<div className="relative z-10 w-full h-full p-5 sm:p-7 flex flex-col justify-between">
								<div className="flex items-center justify-between font-mono-meta text-[10px] sm:text-xs text-[#888888] tracking-wider uppercase border-b border-white/10 pb-3">
									<div className="flex items-center gap-2 text-white">
										<BarChart2 className="w-3.5 h-3.5 text-emerald-400" />
										<span>SYS // PREDICTIFY.DIAGNOSTICS</span>
									</div>
									<span>6 SKILL DIMENSIONS EVALUATED</span>
								</div>

								{/* Center Skill Radar Matrix Telemetry Card */}
								<div data-project-hud className="my-auto py-4 space-y-3 will-change-transform">
									<div className="border border-white/15 bg-black/75 backdrop-blur-md p-4 sm:p-5 max-w-md space-y-3">
										<div className="flex items-center justify-between font-mono-meta text-[10px] text-[#888888] uppercase">
											<span>ASSESSMENT MATRIX</span>
											<span className="text-emerald-400 font-bold">0.91 ROC-AUC</span>
										</div>
										<div className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono-meta text-[11px] text-[#CCCCCC]">
											<div className="flex justify-between"><span>DSA & ALGO</span><span className="text-white font-bold">88/100</span></div>
											<div className="flex justify-between"><span>SYSTEM DESIGN</span><span className="text-white font-bold">84/100</span></div>
											<div className="flex justify-between"><span>APTITUDE</span><span className="text-white font-bold">92/100</span></div>
											<div className="flex justify-between"><span>DATA ENG</span><span className="text-white font-bold">86/100</span></div>
										</div>
									</div>
								</div>

								<div className="flex items-center justify-between font-mono-meta text-[10px] sm:text-xs text-[#888888] pt-3 border-t border-white/10">
									<span>DATASET: 215 STUDENT PROFILES · 20 ATTRIBUTES</span>
									<span className="text-white group-hover:text-emerald-300 transition-colors inline-flex items-center gap-1">
										VIEW REPO <ArrowUpRight className="w-3 h-3" />
									</span>
								</div>
							</div>
						</a>
					</motion.div>
				</article>

			</div>
			</div>
		</SectionContainer>
	);
}

export default WorksSection;
