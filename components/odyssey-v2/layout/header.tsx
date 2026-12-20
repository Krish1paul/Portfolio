'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export function OdysseyHeader() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			// Reveal sticky navigation when scrolled past the hero
			setScrolled(window.scrollY > 250);
		};
		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const navItems = [
		{ label: 'WORK', href: '#works' },
		{ label: 'ABOUT', href: '#about' },
		{ label: 'EXPERIENCE', href: '#experience' },
		{ label: 'CAPABILITIES', href: '#capabilities' },
		{ label: 'CONTACT', href: '#contact' },
	];

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 select-none transition-all duration-300 ${
				scrolled
					? 'opacity-100 translate-y-0 pointer-events-auto bg-black/80 backdrop-blur-md border-b border-white/10'
					: 'opacity-0 -translate-y-4 pointer-events-none'
			}`}
		>
			<div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-5 sm:py-6 flex items-center justify-between w-full">
				{/* ── Left: Personal Wordmark & Label ── */}
				<div className="pointer-events-auto flex items-baseline gap-3">
					<Link
						href="#hero"
						className="group inline-flex items-baseline gap-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
					>
						<span className="font-display font-extrabold text-sm sm:text-base tracking-tighter text-white uppercase">
							KRISH PAUL
						</span>
						<span className="hidden sm:inline-block font-mono-meta text-[11px] tracking-widest text-[#B3B3B3] uppercase">
							// PERSPECTIVE
						</span>
					</Link>
				</div>

				{/* ── Right: Semantic Desktop Navigation ── */}
				<nav
					aria-label="Odyssey Navigation"
					className="pointer-events-auto hidden md:flex items-center gap-6 lg:gap-8"
				>
					{navItems.map((item) => (
						<a
							key={item.label}
							href={item.href}
							className="font-mono-meta text-xs tracking-wider text-[#E5E5E5] hover:text-white transition-colors duration-200 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-white after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
						>
							{item.label}
						</a>
					))}

					{/* Return to Odyssey Mode */}
					<Link
						href="/"
						className="inline-flex items-center gap-1 font-mono-meta text-[11px] tracking-wider text-white border border-white/40 hover:border-white px-3 py-1.5 rounded-full transition-all hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
					>
						<span>ODYSSEY</span>
						<ArrowUpRight className="w-3 h-3" />
					</Link>
				</nav>

				{/* ── Mobile Menu Toggle ── */}
				<div className="pointer-events-auto md:hidden flex items-center gap-2">
					<Link
						href="/"
						className="font-mono-meta text-[10px] tracking-wider text-white border border-white/30 px-2.5 py-1 rounded-full"
					>
						ODYSSEY
					</Link>
					<button
						type="button"
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
						className="text-white p-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
					>
						{mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
					</button>
				</div>
			</div>

			{/* ── Mobile Menu Dropdown Drawer ── */}
			{mobileMenuOpen && (
				<div className="pointer-events-auto md:hidden bg-black/95 text-white px-6 py-8 border-b border-white/20 transition-all duration-300">
					<nav className="flex flex-col gap-4">
						{navItems.map((item) => (
							<a
								key={item.label}
								href={item.href}
								onClick={() => setMobileMenuOpen(false)}
								className="font-mono-meta text-sm tracking-widest text-[#E5E5E5] hover:text-white py-2 border-b border-white/10"
							>
								{item.label}
							</a>
						))}
					</nav>
				</div>
			)}
		</header>
	);
}

export default OdysseyHeader;
