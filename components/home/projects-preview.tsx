'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
	Github,
	ExternalLink,
	Binary,
	X,
	Maximize2,
	Layers,
	Database,
	CheckCircle2,
	Sparkles,
	Terminal,
	Code2,
	TrendingUp,
} from 'lucide-react';
import { projects, Project } from '@/lib/constants';

interface ExtendedProject extends Project {
	id: string;
	timeframe: string;
	category: string;
	metrics: { label: string; value: string }[];
	architecture: string[];
}

const EXTENDED_PROJECTS: ExtendedProject[] = [
	{
		id: 'PRJ-01',
		title: 'GuardianX',
		description:
			'Privacy-first personal cybersecurity risk platform and SOC intelligence engine. Analyzes URLs, messages, and files using multi-vector ML heuristics, external threat feeds, and attack-chain correlation.',
		image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80',
		tags: ['FastAPI', 'Python', 'React', 'TypeScript', 'Redis', 'VirusTotal v3', 'scikit-learn'],
		link: 'https://github.com/Krish1paul/ai-cybersecurity-guardian',
		repo: 'https://github.com/Krish1paul/ai-cybersecurity-guardian',
		timeframe: '2025 – 2026',
		category: 'Security Intelligence & ML',
		metrics: [
			{ label: 'TEST SUITE RIGOR', value: '677 / 677 Passed' },
			{ label: 'THREAT ENRICHMENT', value: 'VirusTotal v3 API' },
			{ label: 'CORRELATION', value: 'MITRE ATT&CK Chain' },
			{ label: 'PRIVACY MODEL', value: 'Local Hash Anonymization' },
		],
		architecture: [
			'Built an asynchronous FastAPI ingestion pipeline analyzing URLs, SMS, emails, and file hashes without uploading plaintext payloads to external clouds.',
			'Engineered multi-vector ML heuristics scoring lexical entropy, obfuscated IP patterns, and structural phishing indicators.',
			'Integrated MITRE ATT&CK behavioral technique mapping to correlate suspicious artifacts into explainable attack chains.',
			'Added Redis-backed rate-limiting, query caching, and external VirusTotal v3 threat feed enrichment.',
			'Verified reliability across 677 automated unit and integration tests covering parsers, scorers, and mock threat feeds.',
		],
	},
	{
		id: 'PRJ-02',
		title: 'LegalGuard AI',
		description:
			'An AI-powered legal document intelligence platform designed for the Indian legal ecosystem. It analyzes legal documents, identifies potential risks and anomalies, generates actionable suggestions, and explains complex legal language in simple terms.',
		image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
		tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'AI/LLM Integration'],
		timeframe: 'Indian Legal Ecosystem',
		category: 'Legal Document Intelligence',
		metrics: [
			{ label: 'CORE ANALYSIS', value: 'AI Document Analysis' },
			{ label: 'RISK ENGINE', value: 'Contract Risk Heatmap' },
			{ label: 'DETECTION', value: 'Risk & Anomaly Identification' },
			{ label: 'CLARITY', value: 'Simplified Explanations' },
		],
		architecture: [
			'AI-powered legal document analysis tailored specifically for Indian legal contracts and regulatory terminology.',
			'Contract risk and anomaly detection highlighting problematic, ambiguous, or one-sided clauses.',
			'Contract Risk Heatmap visually mapping risk concentration across document sections for rapid review.',
			'Actionable recommendations guiding users on clause improvements and practical next steps.',
			'Simplified legal explanations translating dense statutory and contractual phrasing into plain language.',
		],
	},
	{
		id: 'PRJ-03',
		title: 'Predictify',
		description:
			'Full-stack AI-powered placement prediction and career readiness platform. Features a Random Forest ML pipeline achieving 88% accuracy and 0.91 ROC-AUC, a 30-question adaptive assessment engine, a rule-based recommendation engine across 6 skill dimensions, and a React frontend with radar charts, PlacementAI chatbot, and admin Recharts visualizations.',
		image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
		tags: [
			'Python',
			'Flask',
			'scikit-learn',
			'Random Forest',
			'React',
			'Framer Motion',
			'Recharts',
			'SQLite',
			'Tailwind CSS',
			'joblib',
		],
		link: 'https://github.com/Krish1paul/Predictify',
		repo: 'https://github.com/Krish1paul/Predictify',
		timeframe: 'Jan 2025 – Present',
		category: 'Full-Stack ML & Career Intelligence',
		metrics: [
			{ label: 'MODEL ACCURACY', value: '88.0% Accuracy' },
			{ label: 'DISCRIMINATION', value: '0.91 ROC-AUC' },
			{ label: 'ASSESSMENT ENGINE', value: '30 Adaptive Questions' },
			{ label: 'SKILL TRACKS', value: '6 Dynamic Dimensions' },
		],
		architecture: [
			'Built end-to-end ML pipeline using Random Forest classifier achieving 88% accuracy and 0.91 ROC-AUC on placement prediction across 215 student records with 20 engineered features.',
			'Developed a 30-question adaptive assessment engine covering DSA, OOP, Aptitude, and Communication with randomized question shuffling and automated scoring.',
			'Engineered rule-based recommendation engine generating personalized improvement plans across 6 skill dimensions based on feature importance and probability thresholds.',
			'Built React frontend with Framer Motion animations, dark/light mode, radar charts, animated probability gauge, and integrated PlacementAI chatbot with 20+ topic knowledge base.',
			'Implemented admin analytics dashboard with 4 interactive Recharts visualizations including placement distribution, employability band trends, and prediction timelines.',
		],
	},
];

// ── 3D Tilt Project Card Component ──────────────────────────────────────────
function ProjectPortalCard({
	project,
	index,
	onSelect,
}: {
	project: ExtendedProject;
	index: number;
	onSelect: () => void;
}) {
	const cardRef = useRef<HTMLDivElement>(null);
	const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
	const [isHovered, setIsHovered] = useState(false);
	const shouldReduceMotion = useReducedMotion();

	const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
		if (shouldReduceMotion || !cardRef.current) return;
		const rect = cardRef.current.getBoundingClientRect();
		const x = (e.clientX - rect.left) / rect.width;
		const y = (e.clientY - rect.top) / rect.height;
		setMousePos({ x, y });
	};

	const tiltX = shouldReduceMotion || !isHovered ? 0 : (mousePos.y - 0.5) * -10;
	const tiltY = shouldReduceMotion || !isHovered ? 0 : (mousePos.x - 0.5) * 10;

	return (
		<motion.div
			ref={cardRef}
			layoutId={`project-card-${project.id}`}
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-50px' }}
			transition={{ duration: 0.6, delay: index * 0.1 }}
			onMouseMove={handleMouseMove}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => {
				setIsHovered(false);
				setMousePos({ x: 0.5, y: 0.5 });
			}}
			style={{
				transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
				transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.4s ease-out',
			}}
			className="rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] hover:border-cyan-500/40 backdrop-blur-xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.5)] group flex flex-col justify-between cursor-pointer relative will-change-transform"
			onClick={onSelect}
		>
			{/* Radial mouse-following highlight spotlight */}
			<div
				className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
				style={{
					background: `radial-gradient(400px circle at ${mousePos.x * 100}% ${
						mousePos.y * 100
					}%, rgba(7, 207, 245, 0.15), transparent 70%)`,
				}}
			/>

			<div>
				{/* Card Titlebar */}
				<div className="p-3.5 sm:p-4 border-b border-white/[0.06] flex items-center justify-between font-mono text-xs bg-white/[0.02]">
					<div className="flex items-center gap-2">
						<span className="text-cyan-400 font-bold tracking-wider">[{project.id}]</span>
						<span className="text-slate-400 font-medium truncate max-w-[160px] sm:max-w-none">
							PREDICTIVE_PORTAL.TS
						</span>
					</div>
					<div className="flex items-center gap-2 text-slate-400 text-[11px]">
						<span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
						<span>INTERACTIVE</span>
					</div>
				</div>

				{/* Large Image Container with Hover Scale */}
				<div className="relative h-60 sm:h-72 w-full overflow-hidden bg-[#060A12]">
					<Image
						src={project.image}
						alt={project.title}
						fill
						sizes="(max-width: 768px) 100vw, 50vw"
						className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-[#0C1220] via-[#0C1220]/40 to-transparent" />

					{/* Category & Timeframe Tag Overlay */}
					<div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
						<span className="px-3 py-1 rounded-full bg-[#060A12]/80 border border-cyan-500/30 text-cyan-300 font-mono text-[10px] backdrop-blur-md">
							{project.category}
						</span>
						<span className="px-2.5 py-1 rounded-full bg-[#060A12]/80 border border-white/[0.1] text-slate-300 font-mono text-[10px] backdrop-blur-md">
							{project.timeframe}
						</span>
					</div>

					{/* Expand Hint Overlay */}
					<div className="absolute bottom-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
						<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-mono text-xs backdrop-blur-md">
							<Maximize2 className="w-3 h-3" />
							<span>Expand Full Specs</span>
						</span>
					</div>
				</div>

				{/* Content Body */}
				<div className="p-6">
					<h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2.5 leading-snug">
						{project.title}
					</h3>
					<p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
						{project.description}
					</p>

					{/* Technology Tags */}
					<div className="flex flex-wrap gap-1.5 mb-2">
						{project.tags.map((tag, tIdx) => (
							<span
								key={tIdx}
								className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-300"
							>
								{tag}
							</span>
						))}
					</div>
				</div>
			</div>

			{/* Card Action Buttons */}
			<div className="p-6 pt-0 mt-2 border-t border-white/[0.06] flex items-center gap-3">
				{project.repo && (
					<a
						href={project.repo}
						target="_blank"
						rel="noopener noreferrer"
						onClick={(e) => e.stopPropagation()}
						className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold text-[#060A12] bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 hover:brightness-110 transition-all shadow-[0_0_12px_rgba(7,207,245,0.25)]"
					>
						<Github className="w-4 h-4" />
						<span>GitHub Repository</span>
					</a>
				)}
				<button
					type="button"
					onClick={onSelect}
					className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold text-slate-200 bg-white/[0.04] border border-white/[0.12] hover:border-cyan-500/50 hover:text-cyan-300 transition-all"
				>
					<Maximize2 className="w-3.5 h-3.5" />
					<span>Deep Specs</span>
				</button>
			</div>
		</motion.div>
	);
}

// ── Full-Screen Seamless Expanding Project Detail Overlay ───────────────────
function ProjectDetailOverlay({
	project,
	onClose,
}: {
	project: ExtendedProject;
	onClose: () => void;
}) {
	const shouldReduceMotion = useReducedMotion();

	// Escape key listener
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', handleKeyDown);
		document.body.style.overflow = 'hidden';
		return () => {
			window.removeEventListener('keydown', handleKeyDown);
			document.body.style.overflow = '';
		};
	}, [onClose]);

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10"
			role="dialog"
			aria-modal="true"
			aria-labelledby="modal-project-title"
		>
			{/* Backdrop */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				onClick={onClose}
				className="fixed inset-0 bg-[#060A12]/90 backdrop-blur-xl cursor-pointer"
			/>

			{/* Expanding Shared Layout Panel */}
			<motion.div
				layoutId={`project-card-${project.id}`}
				transition={
					shouldReduceMotion
						? { duration: 0 }
						: { type: 'spring', stiffness: 350, damping: 30 }
				}
				className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0C1220] border border-cyan-500/30 shadow-[0_0_80px_rgba(0,0,0,0.9),0_0_40px_rgba(7,207,245,0.15)] overflow-hidden"
			>
				{/* Modal Titlebar */}
				<div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-cyan-950/30 shrink-0">
					<div className="flex items-center gap-2.5">
						<span className="font-mono text-xs font-bold text-cyan-400">
							[{project.id}]
						</span>
						<span className="font-mono text-xs text-slate-300">
							DETAILED_SPECIFICATION_PORTAL
						</span>
					</div>

					<button
						type="button"
						onClick={onClose}
						aria-label="Close project modal"
						className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.1] text-slate-300 hover:text-white hover:border-cyan-500/40 transition-all font-mono text-xs"
					>
						<span>CLOSE</span>
						<span className="opacity-60 text-[10px]">[ESC]</span>
						<X className="w-3.5 h-3.5 ml-1" />
					</button>
				</div>

				{/* Modal Scrollable Body */}
				<div className="overflow-y-auto p-6 sm:p-8 space-y-8">
					{/* Image & Overview */}
					<div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
						<div className="md:col-span-6 relative h-64 sm:h-72 rounded-xl overflow-hidden border border-white/[0.08]">
							<Image
								src={project.image}
								alt={project.title}
								fill
								sizes="(max-width: 768px) 100vw, 500px"
								className="object-cover"
							/>
						</div>

						<div className="md:col-span-6 space-y-4">
							<div className="flex flex-wrap items-center gap-2">
								<div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-mono text-xs">
									{project.category}
								</div>
								<div className="inline-block px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 font-mono text-xs">
									{project.timeframe}
								</div>
							</div>
							<h3 id="modal-project-title" className="text-3xl font-extrabold text-white leading-tight">
								{project.title}
							</h3>
							<p className="text-slate-300 text-sm leading-relaxed">
								{project.description}
							</p>

							{/* Actions */}
							<div className="pt-2 flex flex-wrap items-center gap-3">
								{project.repo && (
									<a
										href={project.repo}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-semibold text-[#060A12] bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 hover:brightness-110 transition-all shadow-[0_0_16px_rgba(7,207,245,0.3)]"
									>
										<Github className="w-4 h-4" />
										<span>View Repository on GitHub</span>
										<ExternalLink className="w-3.5 h-3.5 ml-1 opacity-75" />
									</a>
								)}
							</div>
						</div>
					</div>

					{/* Metrics Grid */}
					<div>
						<div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3">
							// Computational Metrics & Benchmarks
						</div>
						<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
							{project.metrics.map((m, i) => (
								<div
									key={i}
									className="p-4 rounded-xl bg-[#080D18] border border-white/[0.06]"
								>
									<div className="font-mono text-[10px] text-slate-400 mb-1">
										{m.label}
									</div>
									<div className="font-mono text-sm font-bold text-cyan-300">
										{m.value}
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Pipeline Architecture Breakdown */}
					<div>
						<div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3">
							// Pipeline Architecture & Implementation Phases
						</div>
						<div className="space-y-2.5">
							{project.architecture.map((step, sIdx) => (
								<div
									key={sIdx}
									className="p-3.5 rounded-xl bg-[#080D18] border border-white/[0.06] flex items-start gap-3"
								>
									<div className="w-6 h-6 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
										{sIdx + 1}
									</div>
									<span className="text-slate-300 text-sm leading-relaxed font-normal">
										{step}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Technology Stack Tags */}
					<div>
						<div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3">
							// Technologies Applied
						</div>
						<div className="flex flex-wrap gap-2">
							{project.tags.map((t, idx) => (
								<span
									key={idx}
									className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-cyan-300"
								>
									{t}
								</span>
							))}
						</div>
					</div>
				</div>
			</motion.div>
		</div>
	);
}

// ── Main Projects Section ───────────────────────────────────────────────────
export function ProjectsPreview() {
	const [activeProject, setActiveProject] = useState<ExtendedProject | null>(null);

	return (
		<section id="projects" className="relative py-20 lg:py-28 overflow-hidden scroll-mt-14">
			{/* Ambient background aura */}
			<div className="absolute top-1/2 -left-32 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

			<div className="container relative z-10 px-4 sm:px-6 max-w-7xl mx-auto">
				{/* Section Header */}
				<div className="max-w-3xl mb-14">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs mb-3">
						<Binary className="w-3.5 h-3.5" />
						<span>05 // INTERACTIVE PROJECT PORTALS</span>
					</div>
					<h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
						Featured Works & <br className="hidden sm:inline" />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
							Predictive Architectures
						</span>
					</h2>
					<p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
						Interactive 3D project portals showcasing machine learning models, statistical evaluation, and engineering deployments. Click any card to expand full specifications.
					</p>
				</div>

				{/* Projects Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
					{EXTENDED_PROJECTS.map((project, index) => (
						<ProjectPortalCard
							key={project.id}
							project={project}
							index={index}
							onSelect={() => setActiveProject(project)}
						/>
					))}
				</div>
			</div>

			{/* Full-Screen Shared Layout Overlay Modal */}
			<AnimatePresence>
				{activeProject && (
					<ProjectDetailOverlay
						project={activeProject}
						onClose={() => setActiveProject(null)}
					/>
				)}
			</AnimatePresence>
		</section>
	);
}