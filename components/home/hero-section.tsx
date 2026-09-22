'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
	ArrowRight,
	FileDown,
	Compass,
	Terminal,
	MapPin,
	Cpu,
	Database,
	Layers,
	Sparkles,
	CheckCircle,
} from 'lucide-react';
import { siteConfig } from '@/lib/constants';

// Dynamically import 3D Hero Scene with SSR disabled for optimal performance & stability
const HeroScene = dynamic(() => import('@/components/3d/hero-scene'), {
	ssr: false,
	loading: () => (
		<div className="absolute inset-0 bg-[#060A12] flex items-center justify-center pointer-events-none opacity-30">
			<div className="w-48 h-48 rounded-full border border-cyan-500/20 animate-spin" />
		</div>
	),
});

export function HeroSection() {
	const heroRef = useRef<HTMLElement>(null);
	const shouldReduceMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ['start start', 'end start'],
	});

	// Framer Motion scroll transforms:
	// Slowly scale the identity card from approximately 0.94 to 1.05
	const cardScale = useTransform(scrollYProgress, [0, 0.7, 1], [0.94, 1.0, 1.05]);
	// Move 3D data core slightly backward in depth / parallax shift
	const coreZ = useTransform(scrollYProgress, [0, 1], [0, 80]);
	const coreOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.7, 0.15]);
	// Fade hero details gracefully into the next section
	const textOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.85, 0.2]);

	return (
		<section
			id="hero"
			ref={heroRef}
			className="relative min-h-[95vh] flex items-center justify-center pt-20 pb-16 overflow-hidden"
		>
			{/* 3D Hero Canvas Environment in Background */}
			<motion.div
				style={shouldReduceMotion ? {} : { y: coreZ, opacity: coreOpacity }}
				className="absolute inset-0 z-0 pointer-events-none"
			>
				<HeroScene />
			</motion.div>

			{/* Soft ambient gradient overlay to guarantee text legibility */}
			<div className="absolute inset-0 bg-gradient-to-b from-[#060A12]/40 via-transparent to-[#060A12] pointer-events-none z-0" />

			<div className="container relative z-10 px-4 sm:px-6 max-w-7xl mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
					{/* LEFT COLUMN: 3D "Identity Prism" Floating Glass Card */}
					<div className="lg:col-span-5 flex justify-center lg:justify-start">
						<motion.div
							style={shouldReduceMotion ? {} : { scale: cardScale }}
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
							className="w-full max-w-[390px] relative group"
						>
							{/* Ambient holographic edge aura */}
							<div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-teal-400/20 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

							{/* Identity Glass Card Surface */}
							<div
								className="relative rounded-2xl overflow-hidden border border-cyan-500/25 shadow-[0_8px_32px_rgba(0,0,0,0.8),0_0_24px_rgba(7,207,245,0.15)]"
								style={{
									background: 'linear-gradient(145deg, rgba(12, 18, 32, 0.85) 0%, rgba(6, 10, 18, 0.92) 100%)',
									backdropFilter: 'blur(18px)',
								}}
							>
								{/* Card Titlebar with Telemetry Status */}
								<div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between bg-white/[0.02]">
									<div className="flex items-center gap-2 font-mono text-[11px] text-cyan-400">
										<Terminal className="w-3.5 h-3.5" />
										<span className="tracking-wider font-semibold">IDENT_NODE // KP-05</span>
									</div>
									<div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-[10px] font-mono text-cyan-300">
										<span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
										<span>ACTIVE</span>
									</div>
								</div>

								{/* Sharp, Real Profile Photo Container */}
								<div className="relative p-5 sm:p-6 flex flex-col items-center">
									<div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-xl overflow-hidden border-2 border-cyan-500/30 shadow-[0_0_20px_rgba(7,207,245,0.2)] group-hover:border-cyan-400/60 transition-colors duration-500">
										<Image
											src="/profile-pic.jpeg"
											alt="Krish Paul — Profile"
											fill
											priority
											sizes="(max-width: 640px) 240px, 280px"
											className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
										/>
										{/* Subtle glass reflection scanline */}
										<div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-white/10 pointer-events-none" />
									</div>

									{/* Identity Spec Panel below photo */}
									<div className="w-full mt-5 pt-4 border-t border-white/[0.07] space-y-2 font-mono text-xs">
										<div className="flex items-center justify-between">
											<span className="text-slate-400">SPECIALIZATION</span>
											<span className="text-cyan-300 font-medium">Data Science & ML</span>
										</div>
										<div className="flex items-center justify-between">
											<span className="text-slate-400">INSTITUTION</span>
											<span className="text-slate-200">Manipal Univ. Jaipur</span>
										</div>
										<div className="flex items-center justify-between">
											<span className="text-slate-400">ACADEMIC CGPA</span>
											<span className="text-emerald-400 font-bold">7.43 / 10.0</span>
										</div>
										<div className="flex items-center justify-between">
											<span className="text-slate-400">LOCATION</span>
											<span className="text-slate-200 flex items-center gap-1">
												<MapPin className="w-3 h-3 text-cyan-400" /> Jaipur, India
											</span>
										</div>
									</div>
								</div>
							</div>
						</motion.div>
					</div>

					{/* RIGHT COLUMN: Name, Role, Bio, CTAs & Technical Metadata */}
					<motion.div
						style={shouldReduceMotion ? {} : { opacity: textOpacity }}
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
						className="lg:col-span-7 flex flex-col items-start"
					>
						{/* Availability Badge */}
						<div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono tracking-wide mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(7,207,245,0.15)]">
							<span className="relative flex h-2 w-2">
								<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
								<span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
							</span>
							<span className="font-semibold uppercase tracking-wider">Data Observatory</span>
							<span className="text-cyan-500/50">/</span>
							<span className="text-slate-200">Available for Opportunities</span>
						</div>

						{/* Main Identity Heading */}
						<h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-4">
							Krish <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">Paul</span>
						</h1>

						{/* Role Subtitle */}
						<div className="font-mono text-base sm:text-lg text-cyan-400/90 font-medium tracking-wide mb-5 flex flex-wrap items-center gap-2">
							<span>Computer Science Engineering</span>
							<span className="text-slate-600">|</span>
							<span className="text-violet-300">Data Science & ML</span>
						</div>

						{/* Concise Bio / Statement */}
						<p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
							Designing high-performance machine learning models, statistical data pipelines, and responsive full-stack applications. Dedicated to rigorous data-driven engineering with algorithmic clarity and predictive precision.
						</p>

						{/* Primary Action Buttons */}
						<div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
							<a
								href="#projects"
								className="group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-mono text-sm font-semibold text-[#060A12] bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 bg-[length:200%_auto] hover:bg-right transition-all duration-300 shadow-[0_0_24px_rgba(7,207,245,0.35)] hover:scale-[1.02] active:scale-[0.98]"
							>
								<span>Explore My Work</span>
								<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
							</a>

							<a
								href={siteConfig.links.cv}
								download="Krish_Paul_Resume.pdf"
								className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-mono text-sm font-semibold text-slate-200 bg-white/[0.04] border border-white/[0.12] hover:border-cyan-500/50 hover:bg-cyan-950/30 hover:text-cyan-300 transition-all duration-300 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98]"
							>
								<FileDown className="w-4 h-4 text-cyan-400" />
								<span>Download Resume</span>
							</a>
						</div>

						{/* Small Technical Metadata Cards */}
						<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-6 border-t border-white/[0.08]">
							<div className="p-3 rounded-xl bg-[#0C1220]/60 border border-white/[0.06] backdrop-blur-sm">
								<div className="flex items-center gap-2 mb-1 text-cyan-400">
									<Database className="w-3.5 h-3.5" />
									<span className="font-mono text-[10px] tracking-wider uppercase text-slate-400">DOMAIN</span>
								</div>
								<div className="text-xs font-bold text-white">Data Science</div>
							</div>

							<div className="p-3 rounded-xl bg-[#0C1220]/60 border border-white/[0.06] backdrop-blur-sm">
								<div className="flex items-center gap-2 mb-1 text-violet-400">
									<Cpu className="w-3.5 h-3.5" />
									<span className="font-mono text-[10px] tracking-wider uppercase text-slate-400">SPECIALTY</span>
								</div>
								<div className="text-xs font-bold text-white">Machine Learning</div>
							</div>

							<div className="p-3 rounded-xl bg-[#0C1220]/60 border border-white/[0.06] backdrop-blur-sm">
								<div className="flex items-center gap-2 mb-1 text-teal-400">
									<Layers className="w-3.5 h-3.5" />
									<span className="font-mono text-[10px] tracking-wider uppercase text-slate-400">ENGINEERING</span>
								</div>
								<div className="text-xs font-bold text-white">Full-Stack Dev</div>
							</div>

							<div className="p-3 rounded-xl bg-[#0C1220]/60 border border-white/[0.06] backdrop-blur-sm">
								<div className="flex items-center gap-2 mb-1 text-amber-400">
									<MapPin className="w-3.5 h-3.5" />
									<span className="font-mono text-[10px] tracking-wider uppercase text-slate-400">LOCATION</span>
								</div>
								<div className="text-xs font-bold text-white">Based in India</div>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}