'use client';

import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Terminal, Cpu, Volume2, VolumeX } from 'lucide-react';
import { MagneticBadge } from '../ui/magnetic-badge';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

export function ShowreelSection() {
	const containerRef = useRef<HTMLDivElement>(null);
	const mediaFrameRef = useRef<HTMLDivElement>(null);
	const contentOverlayRef = useRef<HTMLDivElement>(null);
	const videoRef = useRef<HTMLVideoElement>(null);
	const [isMuted, setIsMuted] = useState(true);

	useEffect(() => {
		const container = containerRef.current;
		const mediaFrame = mediaFrameRef.current;
		const contentOverlay = contentOverlayRef.current;
		if (!container || !mediaFrame) return;

		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mediaQuery.matches) return;

		// Pinned scaling showcase scrub matching noth.in's signature 3D showreel
		const ctx = gsap.context(() => {
			gsap.fromTo(
				mediaFrame,
				{
					width: '100%',
					height: '100vh',
					borderRadius: '0px',
					scale: 1,
				},
				{
					width: '60%',
					height: '64vh',
					borderRadius: '28px',
					scale: 0.98,
					ease: 'power3.inOut',
					scrollTrigger: {
						trigger: container,
						start: 'top top',
						end: '+=120%',
						pin: true,
						scrub: 1.5,
						anticipatePin: 1,
					},
				}
			);

			if (contentOverlay) {
				gsap.fromTo(
					contentOverlay,
					{ opacity: 0.85, y: 0 },
					{
						opacity: 1,
						y: 0,
						ease: 'power2.out',
						scrollTrigger: {
							trigger: container,
							start: 'top top',
							end: '+=60%',
							scrub: 1,
						},
					}
				);
			}
		}, container);

		return () => ctx.revert();
	}, []);

	useEffect(() => {
		const video = videoRef.current;
		if (!video) return;

		// Safety listener: if browser falls back to raw MP4, loop before any other pages
		const handleTimeUpdate = () => {
			if (video.currentSrc && video.currentSrc.endsWith('.mp4')) {
				if (video.currentTime >= 1.84) {
					video.currentTime = 0;
					video.play().catch(() => {});
				}
			}
		};

		video.addEventListener('timeupdate', handleTimeUpdate);
		return () => video.removeEventListener('timeupdate', handleTimeUpdate);
	}, []);

	const toggleSound = () => {
		if (videoRef.current) {
			videoRef.current.muted = !videoRef.current.muted;
			setIsMuted(videoRef.current.muted);
		}
	};

	return (
		<section
			ref={containerRef}
			className="relative w-full h-screen bg-[#000000] text-white overflow-hidden flex items-center justify-center select-none"
		>
			{/* Pinned Scaling Media Frame (noth.in 3D Inflatables Showreel transition) */}
			<div
				ref={mediaFrameRef}
				className="relative overflow-hidden shadow-[0_24px_90px_rgba(0,0,0,0.95)] border border-white/15 flex items-center justify-center will-change-transform transform-gpu bg-black"
			>
				{/* 3D Inflatable Balloon Showreel Video (Pure 3D artifact loop, 0 brand names) */}
				<video
					ref={videoRef}
					autoPlay
					loop
					muted
					playsInline
					className="absolute inset-0 w-full h-full object-cover"
				>
					<source src="/videos/inflatable-3d-clean.webm" type="video/webm" />
					<source src="/videos/inflatable-3d-clean.mp4" type="video/mp4" />
				</video>

				{/* Subtle Editorial Gradient Vignette for Legibility */}
				<div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/55 pointer-events-none" />

				{/* Subtle Synthetic Grid Accent */}
				<div
					className="absolute inset-0 opacity-20 mix-blend-screen pointer-events-none"
					style={{
						backgroundImage: `
							linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
							linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
						`,
						backgroundSize: '48px 48px',
					}}
				/>

				{/* Center Reel Content: High-impact Editorial Title & Engineering Perspective */}
				<div ref={contentOverlayRef} className="relative z-10 text-center px-6 max-w-3xl space-y-6">
					<div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-black/40 backdrop-blur-md font-mono-meta text-[11px] tracking-widest text-[#CCCCCC] uppercase shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
						<Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
						<span>01 // PERSPECTIVE SHOWCASE · 3D ARTIFACTS & SYSTEMS</span>
					</div>

					<h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
						THE COMPUTATIONAL<br />OBSERVATORY
					</h2>

					<p className="font-mono-meta text-xs sm:text-sm text-[#CCCCCC] max-w-xl mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
						Mathematical modeling meets production engineering. Constructing intelligent data pipelines, reinforcement learning policies, and robust distributed backends.
					</p>

					{/* Center Floating Action Badge */}
					<div className="pt-2">
						<MagneticBadge influenceRadius={200} maxDistance={40}>
							<a
								href="#works"
								className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white text-black font-mono-meta text-xs font-bold tracking-widest uppercase hover:bg-neutral-200 transition-all shadow-[0_0_35px_rgba(255,255,255,0.35)] group"
							>
								<Terminal className="w-3.5 h-3.5 text-black" />
								<span>EXPLORE PRODUCTION ARCHITECTURE</span>
							</a>
						</MagneticBadge>
					</div>
				</div>

				{/* Corner System Metadata (noth.in HUD style) */}
				<div className="absolute top-6 left-6 font-mono-meta text-[10px] tracking-widest text-white/70 uppercase flex items-center gap-2 bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
					<span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
					<span>SYS_OBS // REEL 2026</span>
				</div>

				{/* Sound Toggle Button (noth.in style) */}
				<button
					type="button"
					onClick={toggleSound}
					aria-label={isMuted ? 'Unmute showreel audio' : 'Mute showreel audio'}
					className="absolute top-6 right-6 flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full font-mono-meta text-[10px] tracking-widest text-white/80 hover:text-white hover:bg-black/60 transition-colors cursor-pointer"
				>
					{isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
					<span>{isMuted ? 'SOUND OFF' : 'SOUND ON'}</span>
				</button>

				<div className="absolute bottom-6 left-6 font-mono-meta text-[10px] tracking-widest text-white/60 uppercase flex items-center gap-2">
					<Cpu className="w-3.5 h-3.5 text-white/50" />
					<span>ML MODEL EVALUATION · PIPELINE ORCHESTRATION</span>
				</div>

				<div className="absolute bottom-6 right-6 font-mono-meta text-[10px] tracking-widest text-white/60 uppercase">
					[ SCROLL TO DIVE // 01 – 06 ]
				</div>
			</div>
		</section>
	);
}

export default ShowreelSection;
