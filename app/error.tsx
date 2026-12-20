'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw, Home, Sparkles } from 'lucide-react';

export default function ErrorBoundary({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.warn('Recovered from route transition error:', error);
	}, [error]);

	return (
		<div className="min-h-screen bg-[#060A12] text-white flex flex-col items-center justify-center p-6 text-center select-none">
			<div className="max-w-md space-y-6">
				<div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono text-lg font-bold shadow-[0_0_20px_rgba(7,207,245,0.2)]">
					<Sparkles className="w-5 h-5 text-cyan-400" />
				</div>
				<div className="space-y-2">
					<h2 className="text-xl font-bold font-sans text-white">Route Transition Resync</h2>
					<p className="text-xs font-mono text-slate-400 leading-relaxed">
						The interface encountered a momentary rendering pause during switching. You can instantly resume or choose your desired portfolio mode below.
					</p>
				</div>
				<div className="flex flex-wrap items-center justify-center gap-3 pt-2">
					<button
						type="button"
						onClick={() => reset()}
						className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-mono text-xs hover:bg-cyan-500/25 transition-all shadow-[0_0_12px_rgba(7,207,245,0.15)]"
					>
						<RotateCcw className="w-3.5 h-3.5" />
						<span>Resume View</span>
					</button>
					<Link
						href="/"
						className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 font-mono text-xs hover:text-white hover:border-white/20 transition-all"
					>
						<Home className="w-3.5 h-3.5" />
						<span>Odyssey Observatory</span>
					</Link>
					<Link
						href="/3d"
						className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 font-mono text-xs hover:text-white hover:border-white/20 transition-all"
					>
						<Sparkles className="w-3.5 h-3.5 text-[#D85A64]" />
						<span>Classic Mode</span>
					</Link>
				</div>
			</div>
		</div>
	);
}
