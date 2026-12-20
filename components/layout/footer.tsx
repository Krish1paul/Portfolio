'use client';

import { usePathname } from 'next/navigation';
import { Linkedin, Github, Twitter, Phone, Mail, MessageSquare, Telescope, ArrowUp } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export function Footer() {
	const pathname = usePathname();
	const is3D = Boolean(pathname?.startsWith('/3d'));
	const currentYear = new Date().getFullYear();

	if (is3D) return null;

	const socialLinks = [
		{ icon: <Mail className="h-4 w-4" />, href: siteConfig.links.email, label: 'Email' },
		{ icon: <Linkedin className="h-4 w-4" />, href: siteConfig.links.linkedin, label: 'LinkedIn' },
		{ icon: <Github className="h-4 w-4" />, href: siteConfig.links.github, label: 'GitHub' },
		{ icon: <MessageSquare className="h-4 w-4" />, href: siteConfig.links.whatsapp, label: 'WhatsApp' },
		{ icon: <Twitter className="h-4 w-4" />, href: siteConfig.links.twitter, label: 'Twitter' },
		{ icon: <Phone className="h-4 w-4" />, href: siteConfig.links.phone, label: 'Phone' },
	];

	return (
		<footer className="relative text-slate-400 font-mono text-xs py-8 border-t border-white/[0.06] bg-[#060A12]/90 backdrop-blur-xl">
			<div className="container px-4 sm:px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
				{/* Left: Brand & End of Transmission */}
				<div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
					<div className="flex items-center gap-2">
						<div
							className="w-7 h-7 rounded-lg flex items-center justify-center"
							style={{
								background: 'rgba(7, 207, 245, 0.08)',
								border: '1px solid rgba(7, 207, 245, 0.25)',
							}}
						>
							<Telescope className="h-3.5 w-3.5 text-cyan-400" />
						</div>
						<span className="text-white font-semibold tracking-tight">Krish Paul</span>
					</div>
					<span className="hidden sm:inline text-slate-600">//</span>
					<div className="flex items-center gap-2 text-slate-400 text-[11px]">
						<span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
						<span>DATA OBSERVATORY · END OF TRANSMISSION</span>
					</div>
				</div>

				{/* Center/Right: System Status & Copyright */}
				<div className="flex flex-col sm:flex-row items-center gap-4 text-[11px] text-slate-400">
					<span>© {currentYear} All Rights Reserved</span>
					<span className="hidden sm:inline text-slate-600">·</span>
					<span className="text-cyan-400/80">LATENCY: 12ms · ALL SYSTEMS NOMINAL</span>
				</div>

				{/* Right: Social Links & Back to Top */}
				<div className="flex items-center gap-2">
					{socialLinks.map((item) => (
						<a
							key={item.label}
							href={item.href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={item.label}
							className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all hover:scale-105"
						>
							{item.icon}
						</a>
					))}

					<a
						href="#hero"
						aria-label="Back to top"
						className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all hover:scale-105 ml-2"
					>
						<ArrowUp className="w-4 h-4" />
					</a>
				</div>
			</div>
		</footer>
	);
}