'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Compass, Sparkles } from 'lucide-react';

export function ModeSwitcher({ id = 'default' }: { id?: string }) {
	const pathname = usePathname();
	const is3D = Boolean(pathname?.startsWith('/3d'));

	return (
		<div
			className="inline-flex items-center p-1 rounded-xl font-mono text-xs select-none backdrop-blur-md transition-all duration-300"
			style={{
				background: is3D ? 'rgba(26, 8, 11, 0.85)' : 'rgba(12, 18, 32, 0.75)',
				border: is3D ? '1px solid rgba(216, 90, 100, 0.3)' : '1px solid rgba(7, 207, 245, 0.22)',
				boxShadow: is3D
					? '0 2px 16px rgba(0, 0, 0, 0.6), 0 0 12px rgba(117, 21, 37, 0.15)'
					: '0 2px 16px rgba(0, 0, 0, 0.4), 0 0 12px rgba(7, 207, 245, 0.08)',
			}}
		>
			{/* ODYSSEY PORTFOLIO TAB */}
			<Link
				href="/"
				className={`relative px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all duration-200 ${
					!is3D
						? 'text-cyan-300 font-semibold'
						: 'text-[#A99898] hover:text-[#F4E6CF] hover:bg-white/[0.04]'
				}`}
			>
				{!is3D && (
					<motion.div
						layoutId={`mode-switcher-active-${id}`}
						className="absolute inset-0 rounded-lg"
						style={{
							background: 'linear-gradient(135deg, rgba(7, 207, 245, 0.18) 0%, rgba(20, 184, 166, 0.12) 100%)',
							border: '1px solid rgba(7, 207, 245, 0.4)',
							boxShadow: '0 0 14px rgba(7, 207, 245, 0.2)',
						}}
						transition={{ type: 'spring', stiffness: 400, damping: 30 }}
					/>
				)}
				<span className="relative z-10 flex items-center gap-1.5">
					<span
						className={`w-1.5 h-1.5 rounded-full ${
							!is3D ? 'bg-cyan-400 animate-pulse' : 'bg-[#A99898]'
						}`}
					/>
					<span>ODYSSEY</span>
				</span>
			</Link>

			<span className={`${is3D ? 'text-[#3d141b]' : 'text-slate-600'} px-1 font-sans text-xs`}>|</span>

			{/* CLASSIC TAB */}
			<Link
				href="/3d"
				className={`relative px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all duration-200 ${
					is3D
						? 'text-[#F4E6CF] font-semibold'
						: 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
				}`}
			>
				{is3D && (
					<motion.div
						layoutId={`mode-switcher-active-${id}`}
						className="absolute inset-0 rounded-lg"
						style={{
							background: 'linear-gradient(135deg, rgba(117, 21, 37, 0.4) 0%, rgba(38, 8, 13, 0.5) 100%)',
							border: '1px solid rgba(216, 90, 100, 0.5)',
							boxShadow: '0 0 16px rgba(117, 21, 37, 0.3)',
						}}
						transition={{ type: 'spring', stiffness: 400, damping: 30 }}
					/>
				)}
				<span className="relative z-10 flex items-center gap-1.5">
					<Sparkles
						className={`w-3 h-3 ${is3D ? 'text-[#D85A64]' : 'text-slate-400'}`}
					/>
					<span>CLASSIC</span>
				</span>
			</Link>
		</div>
	);
}
