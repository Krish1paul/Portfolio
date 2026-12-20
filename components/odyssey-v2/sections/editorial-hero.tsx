'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

import { WordmarkFluidReveal } from '@/components/odyssey-v2/ui/wordmark-fluid-reveal';
import { MagneticBadge } from '@/components/odyssey-v2/ui/magnetic-badge';

export function EditorialHero() {
	const heroRef = useRef<HTMLElement>(null);
	const shouldReduceMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ['start start', 'end start'],
	});

	// Intentional hero-to-manifesto spatial choreography
	const topRowY = useTransform(scrollYProgress, [0, 0.85], shouldReduceMotion ? [0, 0] : [0, -30]);
	const topRowOpacity = useTransform(scrollYProgress, [0, 0.75], shouldReduceMotion ? [1, 1] : [1, 0.3]);
	const wordmarkY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -48]);
	const wordmarkScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [1, 0.94]);
	const bottomRowY = useTransform(scrollYProgress, [0, 0.85], shouldReduceMotion ? [0, 0] : [0, 18]);
	const bottomRowOpacity = useTransform(scrollYProgress, [0, 0.85], shouldReduceMotion ? [1, 1] : [1, 0.35]);

	return (
		<section
			id="hero"
			ref={heroRef}
			className="w-full min-h-[100svh] bg-[#F2F2F2] text-[#000000] flex flex-col justify-between p-6 sm:p-10 md:p-12 lg:p-16 transition-colors relative overflow-hidden selection:bg-black selection:text-white"
		>
			{/* ── Top Row: Perspective Headline & Minimal Navigation (noth.in Inspired) ── */}
			<motion.div
				style={{ y: topRowY, opacity: topRowOpacity }}
				className="w-full flex flex-col sm:flex-row sm:items-start justify-between gap-6 pt-1 sm:pt-2 will-change-transform"
			>
				{/* Top-Left: Distinctive Editorial Statement with noth.in Magnetic Letter Repulsion */}
				<div className="space-y-3 sm:space-y-4 max-w-lg animate-hero-statement">
					<div className="space-y-0.5">
						<h1 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-black leading-[1.18] block">
							Not just code, a perspective.
						</h1>
						<p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-black/70 leading-[1.18] block">
							Turning ideas into useful systems.
						</p>
					</div>
					<div>
						<MagneticBadge influenceRadius={220} maxDistance={28} scaleOnHover={1.05}>
							<a
								href="mailto:krishpaul2005@gmail.com"
								className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white font-mono-meta text-xs tracking-wider font-medium hover:bg-neutral-800 transition-all active:scale-95 group shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
							>
								<span>GET IN TOUCH</span>
								<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</a>
						</MagneticBadge>
					</div>
				</div>

				{/* Top-Right: Restrained Semantic Navigation */}
				<nav
					aria-label="Hero Navigation"
					className="flex items-center gap-5 sm:gap-7 font-mono-meta text-xs tracking-wider text-black pt-1 animate-hero-nav"
				>
					<a href="#works" className="relative py-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-black after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300 hidden sm:inline-block">
						WORKS
					</a>
					<a href="#about" className="relative py-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-black after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300 hidden sm:inline-block">
						ABOUT
					</a>
					<a href="#experience" className="relative py-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-black after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300 hidden md:inline-block">
						EXPERIENCE
					</a>
					<a href="#contact" className="relative py-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-black after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300 hidden md:inline-block">
						CONTACT
					</a>
					<Link
						href="/"
						className="inline-flex items-center gap-1 text-black border border-black/30 hover:border-black px-3.5 py-1.5 rounded-full transition-all hover:bg-black hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
					>
						<span>ODYSSEY</span>
						<ArrowUpRight className="w-3 h-3" />
					</Link>
				</nav>
			</motion.div>

			{/* ── Center Stage: Monumental Oversized Wordmark with Fluid Cursor Reveal ── */}
			<motion.div
				style={{ y: wordmarkY, scale: wordmarkScale }}
				className="w-full my-auto py-8 sm:py-12 lg:py-16 relative flex items-center justify-center select-none will-change-transform"
			>
				{/* Vertical studio ribbon on left margin (Editorial detail inspired by noth.in award badge) */}
				<div className="hidden xl:flex absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 origin-left items-center gap-2 font-mono-meta text-[10px] tracking-widest text-[#7F7F7F] uppercase pl-2 pointer-events-none animate-hero-ribbon">
					<span className="w-1.5 h-1.5 rounded-full bg-black" />
					<span>PERSPECTIVE // 2026 · CSE DATA SCIENCE</span>
				</div>

				{/* Edge-to-Edge Responsive Scalable Wordmark with Fluid Cursor Reveal */}
				<div className="w-full overflow-hidden">
					<div className="w-full animate-hero-wordmark">
						<WordmarkFluidReveal />
					</div>
				</div>
			</motion.div>

			{/* ── Bottom Row: Supporting Metadata & Exploration Cue (noth.in Inspired) ── */}
			<motion.div
				style={{ y: bottomRowY, opacity: bottomRowOpacity }}
				className="w-full pt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 border-t border-black/10 animate-hero-bottom will-change-transform"
			>
				{/* Bottom-Left: Concise Academic & Discipline Identity */}
				<div className="space-y-1 max-w-md">
					<p className="font-sans text-xs sm:text-sm font-medium text-black">
						Computer Science & Data Science student at Manipal University Jaipur.
					</p>
					<p className="font-mono-meta text-[11px] sm:text-xs text-[#7F7F7F] uppercase tracking-wider">
						BUILDING ML SYSTEMS, DISTRIBUTED BACKENDS & APPLIED TECH
					</p>
				</div>

				{/* Bottom-Right: Social Channels & Circular Interactive Badge */}
				<div className="flex items-center gap-6 sm:gap-10 w-full sm:w-auto justify-between sm:justify-end">
					<div className="flex items-center gap-4 sm:gap-6 font-mono-meta text-xs tracking-wider text-black">
						<a
							href={siteConfig.links.linkedin}
							target="_blank"
							rel="noreferrer"
							className="hover:text-[#7F7F7F] transition-colors"
						>
							LINKEDIN
						</a>
						<span className="text-black/30">/</span>
						<a
							href={siteConfig.links.github}
							target="_blank"
							rel="noreferrer"
							className="hover:text-[#7F7F7F] transition-colors"
						>
							GITHUB
						</a>
						<span className="text-black/30">/</span>
						<a
							href={siteConfig.links.cv}
							target="_blank"
							rel="noreferrer"
							className="hover:text-[#7F7F7F] transition-colors"
						>
							RESUME
						</a>
					</div>

					{/* Circular Action Badge inspired by noth.in's circular ASK US badge with magnetic cursor floating */}
					<MagneticBadge influenceRadius={240} maxDistance={45} rotationForce={25} scaleOnHover={1.12}>
						<a
							href="#about"
							aria-label="Scroll to explore story and projects"
							className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-black/25 flex flex-col items-center justify-center font-mono-meta text-[9px] sm:text-[10px] tracking-widest text-black hover:bg-black hover:text-white transition-all duration-300 group shrink-0 shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
						>
							<span>EXPLORE</span>
							<ArrowDown className="w-3 h-3 mt-0.5 group-hover:translate-y-0.5 transition-transform" />
						</a>
					</MagneticBadge>
				</div>
			</motion.div>
		</section>
	);
}

export default EditorialHero;
