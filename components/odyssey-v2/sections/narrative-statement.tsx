'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { SectionContainer } from '../layout/section-container';

interface ScrollWordProps {
	word: string;
	progress: any;
	range: [number, number];
	shouldReduceMotion: boolean | null;
}

function ScrollWord({ word, progress, range, shouldReduceMotion }: ScrollWordProps) {
	// Clear progressive contrast from muted gray (0.22) to full black (1.0) — always legible
	const opacity = useTransform(progress, range, shouldReduceMotion ? [1, 1] : [0.22, 1]);
	const y = useTransform(progress, range, shouldReduceMotion ? [0, 0] : [6, 0]);
	const x = useTransform(progress, range, shouldReduceMotion ? [0, 0] : [2, 0]);

	if (shouldReduceMotion) {
		return <span className="inline-block mr-[0.28em] text-[#111111]">{word}</span>;
	}

	return (
		<motion.span
			style={{ opacity, y, x }}
			className="inline-block mr-[0.28em] text-[#111111] will-change-transform"
		>
			{word}
		</motion.span>
	);
}

export function NarrativeStatement() {
	const shouldReduceMotion = useReducedMotion();
	const sectionRef = useRef<HTMLDivElement>(null);

	// Continuous scroll progress for reading scrub & subtle parallax (completes as section reaches eye level)
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ['start 0.9', 'start 0.25'],
	});

	// Subtle opposing parallax drift for monumental headline lines
	const line1X = useTransform(
		scrollYProgress,
		[0, 0.6],
		shouldReduceMotion ? [0, 0] : [-24, 0]
	);
	const line2X = useTransform(
		scrollYProgress,
		[0, 0.6],
		shouldReduceMotion ? [0, 0] : [24, 0]
	);

	// Supporting paragraph opacity scrub (always readable, illuminates to full contrast)
	const secondaryOpacity = useTransform(
		scrollYProgress,
		[0.35, 0.75],
		shouldReduceMotion ? [1, 1] : [0.7, 1]
	);

	// Editorial border reveal
	const borderScaleX = useTransform(
		scrollYProgress,
		[0, 0.35],
		shouldReduceMotion ? [1, 1] : [0, 1]
	);

	// Words of the primary statement for the reading reveal
	const statementWords = [
		"I'm",
		"Krish",
		"Paul,",
		"a",
		"Computer",
		"Science",
		"and",
		"Data",
		"Science",
		"student",
		"interested",
		"in",
		"building",
		"useful",
		"software,",
		"exploring",
		"intelligent",
		"systems,",
		"and",
		"solving",
		"real-world",
		"problems",
		"through",
		"technology.",
	];

	// Masked entrance variants for section viewport trigger
	const containerVariants = {
		hidden: {},
		visible: {
			transition: {
				staggerChildren: shouldReduceMotion ? 0 : 0.1,
				delayChildren: shouldReduceMotion ? 0 : 0.04,
			},
		},
	};

	const maskLineVariants = {
		hidden: {
			y: shouldReduceMotion ? 0 : '108%',
			opacity: shouldReduceMotion ? 1 : 0.15,
		},
		visible: {
			y: 0,
			opacity: 1,
			transition: {
				duration: shouldReduceMotion ? 0 : 0.95,
				ease: [0.16, 1, 0.3, 1],
			},
		},
	};

	const fadeUpVariants = {
		hidden: {
			y: shouldReduceMotion ? 0 : 16,
			opacity: shouldReduceMotion ? 1 : 0,
		},
		visible: {
			y: 0,
			opacity: 1,
			transition: {
				duration: shouldReduceMotion ? 0 : 0.85,
				ease: [0.16, 1, 0.3, 1],
			},
		},
	};

	return (
		<SectionContainer
			id="about"
			bg="light"
			className="py-20 sm:py-28 md:py-36 lg:py-44 border-t border-black/10 relative overflow-hidden"
		>
			<div ref={sectionRef} className="w-full">
				<motion.div
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.18 }}
					variants={containerVariants}
					className="w-full space-y-12 sm:space-y-16 md:space-y-24"
				>
					{/* ── 1. Top Editorial Metadata Header ── */}
					<div className="w-full relative">
						<motion.div
							variants={fadeUpVariants}
							className="w-full flex items-center justify-between font-mono-meta text-xs tracking-widest uppercase pb-4 sm:pb-6"
						>
							<div className="flex items-center gap-3 text-black font-semibold">
								<span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
								<span>01 — PERSPECTIVE // MANIFESTO</span>
							</div>
							<div className="hidden sm:flex items-center gap-3 text-[#7F7F7F]">
								<span>( CORE ETHOS )</span>
								<span className="text-black/30">/</span>
								<span>CSE · DATA SCIENCE // 2026</span>
							</div>
						</motion.div>
						{/* Animated horizontal divider rule + scroll-linked reading progress hairline */}
						<div className="relative h-px bg-black/10 w-full overflow-hidden">
							<motion.div
								style={{ scaleX: borderScaleX }}
								className="origin-left h-px bg-black/25 w-full"
							/>
							<motion.div
								style={{ scaleX: shouldReduceMotion ? 1 : scrollYProgress }}
								className="origin-left absolute inset-y-0 left-0 h-px bg-black w-full"
							/>
						</div>
					</div>

					{/* ── 2. Monumental Typographic Statement with noth.in Magnetic Letter Repulsion & Opposing Drift ── */}
					<div className="w-full overflow-hidden">
						<h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-black tracking-[-0.035em] sm:tracking-[-0.045em] leading-[0.96] sm:leading-[0.93] text-black uppercase select-none">
							{/* Line 1 */}
							<span className="block overflow-hidden py-1">
								<motion.span
									style={{ x: line1X }}
									variants={maskLineVariants}
									className="block will-change-transform"
								>
									CURIOUS BY NATURE.
								</motion.span>
							</span>
							{/* Line 2 */}
							<span className="block overflow-hidden py-1">
								<motion.span
									style={{ x: line2X }}
									variants={maskLineVariants}
									className="block will-change-transform"
								>
									BUILDER BY CHOICE.
								</motion.span>
							</span>
						</h2>
					</div>

					{/* ── 3. Editorial Storytelling Body & Discipline Layout ── */}
					<motion.div
						variants={fadeUpVariants}
						className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-4 sm:pt-6"
					>
						{/* Left Column: Asymmetrical Discipline Index */}
						<div className="lg:col-span-4 space-y-6">
							<div className="font-mono-meta text-xs text-[#7F7F7F] uppercase tracking-widest font-semibold flex items-center gap-2">
								<span className="w-1 h-1 rounded-full bg-black/40" />
								<span>THE APPROACH // FOCUS</span>
							</div>
							<div className="border-l border-black/15 pl-4 sm:pl-5 space-y-3 font-mono-meta text-xs text-[#555555]">
								{['01. INTELLIGENT SYSTEMS & ML', '02. REINFORCEMENT LEARNING', '03. DISTRIBUTED ARCHITECTURES', '04. REAL-WORLD UTILITY'].map(
									(item, idx) => (
										<motion.p
											key={item}
											initial={shouldReduceMotion ? {} : { opacity: 0, x: -8 }}
											whileInView={{ opacity: 1, x: 0 }}
											viewport={{ once: true }}
											transition={{
												duration: 0.6,
												delay: shouldReduceMotion ? 0 : 0.15 + idx * 0.08,
												ease: [0.16, 1, 0.3, 1],
											}}
											className="hover:text-black transition-colors"
										>
											{item}
										</motion.p>
									)
								)}
							</div>
							<div className="pt-2 font-mono-meta text-[11px] text-[#7F7F7F] tracking-wider uppercase">
								<span>[ 26°55&apos;N 75°49&apos;E // JAIPUR, IN ]</span>
							</div>
						</div>

						{/* Right Column: Scroll-Driven Reading Reveal Statement */}
						<div className="lg:col-span-8 space-y-8">
							{/* Scroll-scrubbed editorial paragraph */}
							<p className="font-sans text-xl sm:text-2xl md:text-3xl text-[#111111] font-normal leading-[1.38] sm:leading-[1.35] tracking-tight max-w-3xl">
								{statementWords.map((word, index) => {
									const start = 0.05 + (index / statementWords.length) * 0.65;
									const end = Math.min(1, start + 0.12);
									return (
										<ScrollWord
											key={`${word}-${index}`}
											word={word}
											progress={scrollYProgress}
											range={[start, end]}
											shouldReduceMotion={shouldReduceMotion}
										/>
									);
								})}
							</p>

							{/* Secondary narrative with smooth progressive opacity */}
							<motion.p
								style={{ opacity: secondaryOpacity }}
								className="font-sans text-base sm:text-lg text-[#555555] font-light leading-relaxed max-w-2xl"
							>
								Bridging mathematical machine learning with dependable full-stack engineering—developing end-to-end pipelines engineered to perform reliably under real-world constraints.
							</motion.p>

							{/* Grounding Metadata Strip */}
							<motion.div
								initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
								className="pt-6 sm:pt-8 flex flex-wrap items-center gap-6 sm:gap-8 font-mono-meta text-xs text-[#7F7F7F] border-t border-black/10"
							>
								<div>
									<span className="text-black font-semibold">INSTITUTION:</span> MANIPAL UNIVERSITY JAIPUR
								</div>
								<span className="text-black/30 hidden sm:inline">/</span>
								<div>
									<span className="text-black font-semibold">DISCIPLINE:</span> B.TECH CSE (DATA SCIENCE)
								</div>
								<span className="text-black/30 hidden sm:inline">/</span>
								<div>
									<span className="text-black font-semibold">ACADEMIC CGPA:</span> 7.43 / 10.0
								</div>
							</motion.div>
						</div>
					</motion.div>
				</motion.div>
			</div>
		</SectionContainer>
	);
}

export default NarrativeStatement;
