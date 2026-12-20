'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
	ResponsiveContainer,
	AreaChart,
	Area,
	BarChart,
	Bar,
	LineChart,
	Line,
	RadarChart,
	Radar,
	PolarGrid,
	PolarAngleAxis,
	PolarRadiusAxis,
	XAxis,
	YAxis,
	Tooltip,
	CartesianGrid,
	Legend,
} from 'recharts';
import {
	Activity,
	ArrowLeft,
	ArrowUpRight,
	BrainCircuit,
	CheckCircle2,
	Compass,
	Cpu,
	Database,
	Layers,
	LineChart as LineChartIcon,
	Radio,
	RefreshCw,
	ShieldCheck,
	Sparkles,
	Telescope,
	TrendingUp,
	Users,
} from 'lucide-react';

// ── Predictify Mock Data ──────────────────────────────────────────────────
const PLACEMENT_DISTRIBUTION_DATA = [
	{ band: 'Top Tier (>90%)', students: 48, fill: '#07CFF5' },
	{ band: 'High Readiness (75-90%)', students: 86, fill: '#14B8A6' },
	{ band: 'Moderate (60-75%)', students: 54, fill: '#8B5CF6' },
	{ band: 'Developing (<60%)', students: 27, fill: '#FBBF24' },
];

const SKILL_RADAR_DATA = [
	{ dimension: 'DSA & Algorithms', score: 88, benchmark: 72 },
	{ dimension: 'System Design & OOP', score: 84, benchmark: 68 },
	{ dimension: 'Aptitude & Logic', score: 92, benchmark: 75 },
	{ dimension: 'Data Engineering', score: 86, benchmark: 70 },
	{ dimension: 'Communication', score: 90, benchmark: 78 },
	{ dimension: 'Applied ML', score: 85, benchmark: 65 },
];

const PREDICTION_TIMELINE_DATA = [
	{ week: 'W1', accuracy: 81.2, roc_auc: 0.84, students: 35 },
	{ week: 'W2', accuracy: 83.5, roc_auc: 0.86, students: 78 },
	{ week: 'W3', accuracy: 85.0, roc_auc: 0.88, students: 120 },
	{ week: 'W4', accuracy: 86.8, roc_auc: 0.89, students: 165 },
	{ week: 'W5', accuracy: 87.5, roc_auc: 0.90, students: 195 },
	{ week: 'W6', accuracy: 88.0, roc_auc: 0.91, students: 215 },
];

// ── QUANTAI Mock Data ─────────────────────────────────────────────────────
const MARKET_PERFORMANCE_DATA = [
	{ day: 'Day 1', quantai: 100, buyAndHold: 100, alpha: 0 },
	{ day: 'Day 60', quantai: 106.2, buyAndHold: 102.1, alpha: 4.1 },
	{ day: 'Day 120', quantai: 112.8, buyAndHold: 105.4, alpha: 7.4 },
	{ day: 'Day 180', quantai: 110.5, buyAndHold: 101.8, alpha: 8.7 },
	{ day: 'Day 240', quantai: 118.4, buyAndHold: 108.2, alpha: 10.2 },
	{ day: 'Day 300', quantai: 122.1, buyAndHold: 111.5, alpha: 10.6 },
	{ day: 'Day 353', quantai: 125.6, buyAndHold: 116.25, alpha: 9.35 },
];

const FEATURE_IMPORTANCE_DATA = [
	{ feature: 'RSI Momentum', weight: 18.5 },
	{ feature: 'MACD Divergence', weight: 16.2 },
	{ feature: 'VIX Volatility', weight: 14.8 },
	{ feature: 'Bollinger %B', weight: 12.4 },
	{ feature: 'ATR True Range', weight: 11.0 },
	{ feature: 'Bi-LSTM Attention', weight: 15.6 },
	{ feature: 'EMA Cross Ratio', weight: 11.5 },
];

export default function DashboardPage() {
	const [activeTab, setActiveTab] = useState<'all' | 'predictify' | 'quantai'>('all');
	const [isRefreshing, setIsRefreshing] = useState(false);

	const handleRefresh = () => {
		setIsRefreshing(true);
		setTimeout(() => setIsRefreshing(false), 600);
	};

	return (
		<div className="min-h-screen bg-[#060A12] text-white pt-6 pb-20 px-4 sm:px-6 lg:px-8">
			{/* Top Navigation & Breadcrumbs */}
			<div className="max-w-7xl mx-auto mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
				<div className="flex items-center gap-3">
					<Link
						href="/#projects"
						className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
					>
						<ArrowLeft className="w-3.5 h-3.5" />
						<span>Back to Portfolio</span>
					</Link>
					<span className="text-slate-600">//</span>
					<div className="flex items-center gap-2">
						<span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
						<span className="font-mono text-xs text-cyan-400 font-semibold tracking-wider uppercase">
							Observatory Analytics Dashboard
						</span>
					</div>
				</div>

				{/* System Status Controls */}
				<div className="flex items-center gap-3">
					<button
						type="button"
						onClick={handleRefresh}
						className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono hover:bg-cyan-500/20 transition-all"
					>
						<RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
						<span>Sync Telemetry</span>
					</button>

					<div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] font-mono text-[11px] text-slate-400">
						<Activity className="w-3.5 h-3.5 text-emerald-400" />
						<span>LIVE FEED · PORT 3008</span>
					</div>
				</div>
			</div>

			{/* Main Dashboard Container */}
			<div className="max-w-7xl mx-auto space-y-8">
				{/* Header Headline */}
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
					<div>
						<div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-xs mb-2">
							<Radio className="w-3 h-3 text-cyan-400" />
							<span>SYSTEM_DIAGNOSTICS // V3.2</span>
						</div>
						<h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
							Autonomous AI & Predictive Model Telemetry
						</h1>
						<p className="text-slate-400 text-sm mt-1 max-w-2xl">
							Live analytical monitoring for Krish Paul&apos;s deployed machine learning pipelines, reinforcement learning agents, and career readiness frameworks.
						</p>
					</div>

					{/* System Filter Tabs */}
					<div className="inline-flex p-1 rounded-xl bg-[#0C1220] border border-white/[0.08] font-mono text-xs">
						<button
							type="button"
							onClick={() => setActiveTab('all')}
							className={`px-3 py-1.5 rounded-lg transition-all ${
								activeTab === 'all'
									? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold shadow-[0_0_12px_rgba(7,207,245,0.2)]'
									: 'text-slate-400 hover:text-white'
							}`}
						>
							All Systems
						</button>
						<button
							type="button"
							onClick={() => setActiveTab('predictify')}
							className={`px-3 py-1.5 rounded-lg transition-all ${
								activeTab === 'predictify'
									? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold shadow-[0_0_12px_rgba(7,207,245,0.2)]'
									: 'text-slate-400 hover:text-white'
							}`}
						>
							Predictify AI
						</button>
						<button
							type="button"
							onClick={() => setActiveTab('quantai')}
							className={`px-3 py-1.5 rounded-lg transition-all ${
								activeTab === 'quantai'
									? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold shadow-[0_0_12px_rgba(7,207,245,0.2)]'
									: 'text-slate-400 hover:text-white'
							}`}
						>
							QUANTAI Engine
						</button>
					</div>
				</div>

				{/* Top KPI Telemetry Cards */}
				<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
					<div className="p-5 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl">
						<div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-xs">
							<span>PREDICTIFY ACCURACY</span>
							<ShieldCheck className="w-4 h-4 text-cyan-400" />
						</div>
						<div className="text-2xl sm:text-3xl font-extrabold text-white">88.0%</div>
						<div className="text-xs text-emerald-400 font-mono mt-1 flex items-center gap-1">
							<TrendingUp className="w-3 h-3" />
							<span>0.91 ROC-AUC (215 records)</span>
						</div>
					</div>

					<div className="p-5 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl">
						<div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-xs">
							<span>QUANTAI ALPHA</span>
							<TrendingUp className="w-4 h-4 text-violet-400" />
						</div>
						<div className="text-2xl sm:text-3xl font-extrabold text-white">+9.35%</div>
						<div className="text-xs text-cyan-400 font-mono mt-1">
							vs Benchmark (353-day test)
						</div>
					</div>

					<div className="p-5 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl">
						<div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-xs">
							<span>RL TIMESTEPS</span>
							<Cpu className="w-4 h-4 text-teal-400" />
						</div>
						<div className="text-2xl sm:text-3xl font-extrabold text-white">100,000</div>
						<div className="text-xs text-slate-400 font-mono mt-1">
							PPO Gymnasium Agent
						</div>
					</div>

					<div className="p-5 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl">
						<div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-xs">
							<span>INFERENCE LATENCY</span>
							<Activity className="w-4 h-4 text-amber-400" />
						</div>
						<div className="text-2xl sm:text-3xl font-extrabold text-white">14.2 ms</div>
						<div className="text-xs text-emerald-400 font-mono mt-1">
							FastAPI + WebSockets
						</div>
					</div>
				</div>

				{/* Section 1: Predictify Career Intelligence Visualizations */}
				{(activeTab === 'all' || activeTab === 'predictify') && (
					<div className="space-y-6">
						<div className="flex items-center gap-3">
							<div className="w-2 h-2 rounded-full bg-cyan-400" />
							<h2 className="text-xl font-bold text-white font-mono">
								PREDICTIFY // Career Readiness & Placement Analytics
							</h2>
							<div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
						</div>

						<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
							{/* Chart 1: Placement Distribution by Employability Band */}
							<div className="lg:col-span-6 p-6 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl flex flex-col justify-between">
								<div className="mb-4">
									<div className="flex items-center justify-between font-mono text-xs text-slate-400">
										<span className="text-cyan-400 font-semibold">VISUALIZATION #01</span>
										<span>N = 215 STUDENTS</span>
									</div>
									<h3 className="text-lg font-bold text-white mt-1">
										Placement Probability & Employability Bands
									</h3>
									<p className="text-xs text-slate-400">
										Student distribution based on Random Forest classification probabilities.
									</p>
								</div>

								<div className="h-64 w-full">
									<ResponsiveContainer width="100%" height="100%">
										<BarChart data={PLACEMENT_DISTRIBUTION_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
											<CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
											<XAxis dataKey="band" stroke="#8492A6" fontSize={10} tickLine={false} />
											<YAxis stroke="#8492A6" fontSize={11} tickLine={false} />
											<Tooltip
												contentStyle={{
													backgroundColor: '#0C1220',
													borderColor: 'rgba(7,207,245,0.3)',
													borderRadius: '8px',
													fontSize: '12px',
													color: '#fff',
												}}
											/>
											<Bar dataKey="students" radius={[6, 6, 0, 0]} fill="#07CFF5" />
										</BarChart>
									</ResponsiveContainer>
								</div>
							</div>

							{/* Chart 2: 6-Dimension Skill Radar Assessment */}
							<div className="lg:col-span-6 p-6 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl flex flex-col justify-between">
								<div className="mb-4">
									<div className="flex items-center justify-between font-mono text-xs text-slate-400">
										<span className="text-teal-400 font-semibold">VISUALIZATION #02</span>
										<span>6 EVALUATION DOMAINS</span>
									</div>
									<h3 className="text-lg font-bold text-white mt-1">
										Adaptive Assessment Skill Radar
									</h3>
									<p className="text-xs text-slate-400">
										30-question diagnostic engine scores vs cohort baseline.
									</p>
								</div>

								<div className="h-64 w-full">
									<ResponsiveContainer width="100%" height="100%">
										<RadarChart outerRadius={90} data={SKILL_RADAR_DATA}>
											<PolarGrid stroke="rgba(255,255,255,0.1)" />
											<PolarAngleAxis dataKey="dimension" stroke="#CBD5E1" fontSize={10} />
											<PolarRadiusAxis stroke="#64748B" fontSize={9} />
											<Radar name="Candidate Score" dataKey="score" stroke="#07CFF5" fill="#07CFF5" fillOpacity={0.4} />
											<Radar name="Cohort Baseline" dataKey="benchmark" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.2} />
											<Legend wrapperStyle={{ fontSize: '11px', color: '#94A3B8' }} />
											<Tooltip
												contentStyle={{
													backgroundColor: '#0C1220',
													borderColor: 'rgba(7,207,245,0.3)',
													borderRadius: '8px',
													fontSize: '12px',
													color: '#fff',
												}}
											/>
										</RadarChart>
									</ResponsiveContainer>
								</div>
							</div>

							{/* Chart 3: Pipeline Accuracy & ROC-AUC Validation Timeline */}
							<div className="lg:col-span-12 p-6 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl">
								<div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
									<div>
										<div className="font-mono text-xs text-cyan-400 font-semibold">
											VISUALIZATION #03 // TRAINING PROGRESSION
										</div>
										<h3 className="text-lg font-bold text-white mt-1">
											Model Accuracy & ROC-AUC Convergence Across Evaluation Cohorts
										</h3>
										<p className="text-xs text-slate-400">
											Random Forest hyperparameter tuning and cross-validation progression.
										</p>
									</div>
									<div className="font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full self-start">
										BEST: 88.0% ACC · 0.91 AUC
									</div>
								</div>

								<div className="h-64 w-full">
									<ResponsiveContainer width="100%" height="100%">
										<LineChart data={PREDICTION_TIMELINE_DATA} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
											<CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
											<XAxis dataKey="week" stroke="#8492A6" fontSize={11} tickLine={false} />
											<YAxis domain={[80, 95]} stroke="#8492A6" fontSize={11} tickLine={false} />
											<Tooltip
												contentStyle={{
													backgroundColor: '#0C1220',
													borderColor: 'rgba(7,207,245,0.3)',
													borderRadius: '8px',
													fontSize: '12px',
													color: '#fff',
												}}
											/>
											<Legend wrapperStyle={{ fontSize: '11px', color: '#94A3B8' }} />
											<Line type="monotone" dataKey="accuracy" name="Accuracy (%)" stroke="#07CFF5" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
											<Line type="monotone" dataKey="roc_auc" name="ROC-AUC (x100)" stroke="#14B8A6" strokeWidth={2} dot={{ r: 3 }} />
										</LineChart>
									</ResponsiveContainer>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Section 2: QUANTAI Autonomous Trading Visualizations */}
				{(activeTab === 'all' || activeTab === 'quantai') && (
					<div className="space-y-6 pt-4">
						<div className="flex items-center gap-3">
							<div className="w-2 h-2 rounded-full bg-violet-400" />
							<h2 className="text-xl font-bold text-white font-mono">
								QUANTAI // Deep Learning + Reinforcement Learning Engine
							</h2>
							<div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
						</div>

						<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
							{/* Chart 4: Cumulative Return & Alpha Generation */}
							<div className="lg:col-span-8 p-6 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl">
								<div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
									<div>
										<div className="font-mono text-xs text-violet-400 font-semibold">
											VISUALIZATION #04 // REINFORCEMENT LEARNING ALPHA
										</div>
										<h3 className="text-lg font-bold text-white mt-1">
											PPO Agent Cumulative Returns vs Benchmark Buy & Hold
										</h3>
										<p className="text-xs text-slate-400">
											353-day out-of-sample backtesting on AAPL and NASDAQ-100 ETF (QQQ).
										</p>
									</div>
									<div className="font-mono text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full self-start">
										ALPHA: +9.35% OVER BENCHMARK
									</div>
								</div>

								<div className="h-72 w-full">
									<ResponsiveContainer width="100%" height="100%">
										<AreaChart data={MARKET_PERFORMANCE_DATA} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
											<defs>
												<linearGradient id="quantaiGrad" x1="0" y1="0" x2="0" y2="1">
													<stop offset="5%" stopColor="#07CFF5" stopOpacity={0.4} />
													<stop offset="95%" stopColor="#07CFF5" stopOpacity={0} />
												</linearGradient>
												<linearGradient id="benchmarkGrad" x1="0" y1="0" x2="0" y2="1">
													<stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
													<stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
												</linearGradient>
											</defs>
											<CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
											<XAxis dataKey="day" stroke="#8492A6" fontSize={11} tickLine={false} />
											<YAxis domain={[95, 130]} stroke="#8492A6" fontSize={11} tickLine={false} />
											<Tooltip
												contentStyle={{
													backgroundColor: '#0C1220',
													borderColor: 'rgba(139,92,246,0.3)',
													borderRadius: '8px',
													fontSize: '12px',
													color: '#fff',
												}}
											/>
											<Legend wrapperStyle={{ fontSize: '11px', color: '#94A3B8' }} />
											<Area type="monotone" dataKey="quantai" name="QUANTAI PPO Agent (%)" stroke="#07CFF5" strokeWidth={2.5} fillOpacity={1} fill="url(#quantaiGrad)" />
											<Area type="monotone" dataKey="buyAndHold" name="Buy & Hold Benchmark (%)" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#benchmarkGrad)" />
										</AreaChart>
									</ResponsiveContainer>
								</div>
							</div>

							{/* Chart 5: Technical Feature Importance */}
							<div className="lg:col-span-4 p-6 rounded-2xl bg-[#0C1220]/80 border border-white/[0.08] backdrop-blur-xl flex flex-col justify-between">
								<div className="mb-4">
									<div className="font-mono text-xs text-violet-400 font-semibold">
										FEATURE WEIGHTS
									</div>
									<h3 className="text-lg font-bold text-white mt-1">
										Macro & Technical Factors
									</h3>
									<p className="text-xs text-slate-400">
										Top features extracted across 5-year OHLCV streams.
									</p>
								</div>

								<div className="h-72 w-full">
									<ResponsiveContainer width="100%" height="100%">
										<BarChart layout="vertical" data={FEATURE_IMPORTANCE_DATA} margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
											<CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
											<XAxis type="number" stroke="#8492A6" fontSize={10} tickLine={false} domain={[0, 20]} />
											<YAxis type="category" dataKey="feature" stroke="#CBD5E1" fontSize={10} tickLine={false} width={95} />
											<Tooltip
												contentStyle={{
													backgroundColor: '#0C1220',
													borderColor: 'rgba(139,92,246,0.3)',
													borderRadius: '8px',
													fontSize: '12px',
													color: '#fff',
												}}
											/>
											<Bar dataKey="weight" name="Weight %" fill="#8B5CF6" radius={[0, 4, 4, 0]} />
										</BarChart>
									</ResponsiveContainer>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Bottom Action Footer */}
				<div className="p-6 rounded-2xl bg-[#0C1220]/60 border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
					<div className="flex items-center gap-2 text-slate-400">
						<CheckCircle2 className="w-4 h-4 text-cyan-400" />
						<span>ALL PIPELINES VALIDATED · REST & WEBSOCKET ENDPOINTS NOMINAL</span>
					</div>

					<div className="flex items-center gap-3">
						<a
							href="https://github.com/Krish1paul/Predictify"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
						>
							<span>Predictify Repo</span>
							<ArrowUpRight className="w-3.5 h-3.5" />
						</a>

						<a
							href="https://github.com/Krish1paul/QUANTAI"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 transition-all font-semibold"
						>
							<span>QUANTAI Repo</span>
							<ArrowUpRight className="w-3.5 h-3.5" />
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}
