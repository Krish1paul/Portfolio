'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Telescope, Menu, X, ArrowUpRight, Terminal } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/constants';

const NAV_ITEMS = [
	{ label: 'About', href: '#about' },
	{ label: 'Skills', href: '#skills' },
	{ label: 'Experience', href: '#experience' },
	{ label: 'Education', href: '#education' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Certificates', href: '#certificates' },
	{ label: 'Contact', href: '#contact' },
];

export function Navbar() {
	const [activeSection, setActiveSection] = useState<string>('hero');
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
	const [scrolled, setScrolled] = useState<boolean>(false);

	// Scroll progress bar
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 200,
		damping: 30,
		restDelta: 0.001,
	});

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 20);

			// Detect active section via scroll position
			const sections = ['hero', 'about', 'skills', 'experience', 'education', 'projects', 'certificates', 'contact'];
			const scrollPosition = window.scrollY + 160;

			for (let i = sections.length - 1; i >= 0; i--) {
				const el = document.getElementById(sections[i]);
				if (el && el.offsetTop <= scrollPosition) {
					setActiveSection(sections[i]);
					break;
				}
			}
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<>
			{/* Slim cyan scroll progress bar */}
			<motion.div
				className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-teal-400 to-violet-500 origin-left z-50 shadow-[0_0_8px_#07CFF5]"
				style={{ scaleX }}
			/>

			<header
				className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
					scrolled
						? 'bg-[#060A12]/85 backdrop-blur-xl border-b border-white/[0.07] py-2.5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
						: 'bg-[#060A12]/40 backdrop-blur-md border-b border-white/[0.04] py-3.5'
				}`}
			>
				<div className="container flex items-center justify-between px-4 sm:px-6">
					{/* Observatory Logo & Title */}
					<a
						href="#hero"
						className="flex items-center gap-2.5 group select-none shrink-0"
					>
						<div
							className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(7,207,245,0.4)]"
							style={{
								background: 'rgba(7, 207, 245, 0.08)',
								border: '1px solid rgba(7, 207, 245, 0.3)',
							}}
						>
							<Telescope className="h-4 w-4 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
						</div>
						<div className="flex flex-col leading-tight">
							<span className="text-sm font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
								Krish Paul
							</span>
							<span className="text-[10px] font-mono text-cyan-400/75 tracking-widest uppercase flex items-center gap-1">
								<span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
								Observatory
							</span>
						</div>
					</a>

					{/* Desktop Minimal Navigation Links */}
					<nav className="hidden lg:flex items-center gap-1">
						{NAV_ITEMS.map((item) => {
							const id = item.href.replace('#', '');
							const isActive = activeSection === id;
							return (
								<a
									key={item.label}
									href={item.href}
									className={`relative px-3 py-1.5 rounded-lg font-mono text-xs transition-all duration-200 ${
										isActive
											? 'text-cyan-300 font-semibold bg-cyan-500/10 border border-cyan-500/25 shadow-[0_0_12px_rgba(7,207,245,0.15)]'
											: 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.03] border border-transparent'
									}`}
								>
									{item.label}
								</a>
							);
						})}
					</nav>

					{/* Right Actions: Resume & Status / Mobile Toggle */}
					<div className="flex items-center gap-2.5">
						<a
							href={siteConfig.links.cv}
							download="Krish_Paul_Resume.pdf"
							className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 hover:bg-cyan-500/15 hover:border-cyan-400 transition-all shadow-[0_0_12px_rgba(7,207,245,0.1)]"
						>
							<span>Resume</span>
							<ArrowUpRight className="w-3 h-3" />
						</a>

						{/* Mobile Menu Button */}
						<button
							type="button"
							onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
							aria-label="Toggle Menu"
							className="lg:hidden p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
						>
							{isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
						</button>
					</div>
				</div>

				{/* Mobile Dropdown Menu */}
				{isMobileMenuOpen && (
					<motion.div
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
						className="lg:hidden bg-[#080D18]/95 backdrop-blur-2xl border-b border-cyan-500/20 px-5 py-4 space-y-2 mt-2 shadow-[0_12px_40px_rgba(0,0,0,0.8)]"
					>
						<div className="flex flex-col space-y-1">
							{NAV_ITEMS.map((item) => {
								const id = item.href.replace('#', '');
								const isActive = activeSection === id;
								return (
									<a
										key={item.label}
										href={item.href}
										onClick={() => setIsMobileMenuOpen(false)}
										className={`px-3 py-2 rounded-lg font-mono text-xs flex items-center justify-between ${
											isActive
												? 'text-cyan-300 bg-cyan-500/15 border border-cyan-500/30'
												: 'text-slate-300 hover:text-cyan-300 hover:bg-white/[0.03]'
										}`}
									>
										<span>{item.label}</span>
										<span className="text-[10px] text-slate-500">#{id}</span>
									</a>
								);
							})}
						</div>

						<div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
							<a
								href={siteConfig.links.cv}
								download="Krish_Paul_Resume.pdf"
								className="w-full text-center py-2 rounded-lg font-mono text-xs text-cyan-300 bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center gap-1.5"
							>
								<span>Download Resume</span>
								<ArrowUpRight className="w-3.5 h-3.5" />
							</a>
						</div>
					</motion.div>
				)}
			</header>
		</>
	);
}