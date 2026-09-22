'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
	Send,
	Mail,
	MapPin,
	Phone,
	CheckCircle2,
	Terminal,
	Binary,
	Linkedin,
	Github,
	MessageSquare,
	Sparkles,
	Radio,
} from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export function ContactPreview() {
	const [formState, setFormState] = useState({
		name: '',
		email: '',
		subject: '',
		message: '',
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setFormState({
			...formState,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);

		// Local simulation state with realistic timing
		setTimeout(() => {
			setIsSubmitting(false);
			setIsSubmitted(true);
			setFormState({ name: '', email: '', subject: '', message: '' });
		}, 800);
	};

	return (
		<section id="contact" className="relative py-20 lg:py-28 overflow-hidden scroll-mt-14">
			{/* Ambient background transmission aura */}
			<div className="absolute top-1/2 -left-48 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

			<div className="container relative z-10 px-4 sm:px-6 max-w-7xl mx-auto">
				{/* Section Header */}
				<div className="max-w-3xl mb-14">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs mb-3">
						<Binary className="w-3.5 h-3.5" />
						<span>07 // COMMUNICATIONS PANEL</span>
					</div>
					<h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
						Initiate Direct <br className="hidden sm:inline" />
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">
							Transmission
						</span>
					</h2>
					<p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
						Open for engineering opportunities, machine learning research projects, and collaborative technical initiatives.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
					{/* Left: Contact Details & Channels */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: '-50px' }}
						transition={{ duration: 0.6 }}
						className="lg:col-span-5 space-y-5"
					>
						<div className="p-6 sm:p-7 rounded-2xl bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
							<div className="flex items-center justify-between pb-3.5 mb-5 border-b border-white/[0.06] font-mono text-xs">
								<div className="flex items-center gap-2 text-cyan-400">
									<Radio className="w-4 h-4 animate-pulse" />
									<span className="font-semibold uppercase tracking-wider">CHANNELS // DIRECT</span>
								</div>
								<span className="text-emerald-400">ACTIVE</span>
							</div>

							<div className="space-y-3.5">
								{/* Email */}
								<a
									href={siteConfig.links.email}
									className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all group"
								>
									<div className="w-9 h-9 rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
										<Mail className="w-4 h-4" />
									</div>
									<div className="min-w-0">
										<span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
											EMAIL TRANSMISSION
										</span>
										<span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors break-all">
											krishpaul2005@gmail.com
										</span>
									</div>
								</a>

								{/* Telephone */}
								<a
									href={siteConfig.links.phone}
									className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all group"
								>
									<div className="w-9 h-9 rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
										<Phone className="w-4 h-4" />
									</div>
									<div>
										<span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
											TELEPHONE / VOICE
										</span>
										<span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors">
											+91 72908 90556
										</span>
									</div>
								</a>

								{/* WhatsApp */}
								<a
									href={siteConfig.links.whatsapp}
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-emerald-500/40 hover:bg-emerald-950/20 transition-all group"
								>
									<div className="w-9 h-9 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
										<MessageSquare className="w-4 h-4" />
									</div>
									<div>
										<span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
											WHATSAPP / DIRECT
										</span>
										<span className="text-sm font-medium text-slate-200 group-hover:text-emerald-300 transition-colors">
											+91 72908 90556
										</span>
									</div>
								</a>

								{/* Location */}
								<div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
									<div className="w-9 h-9 rounded-lg bg-amber-950/50 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
										<MapPin className="w-4 h-4" />
									</div>
									<div>
										<span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
											BASE OF OPERATIONS
										</span>
										<span className="text-sm font-medium text-slate-200">
											Manipal University Jaipur, India
										</span>
									</div>
								</div>
							</div>

							{/* Social Grid */}
							<div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center gap-3">
								<a
									href={siteConfig.links.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									className="flex-1 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 font-mono text-xs flex items-center justify-center gap-2 transition-all"
								>
									<Linkedin className="w-3.5 h-3.5" />
									<span>LinkedIn</span>
								</a>

								<a
									href={siteConfig.links.github}
									target="_blank"
									rel="noopener noreferrer"
									className="flex-1 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 font-mono text-xs flex items-center justify-center gap-2 transition-all"
								>
									<Github className="w-3.5 h-3.5" />
									<span>GitHub</span>
								</a>
							</div>
						</div>
					</motion.div>

					{/* Right: Futuristic Communications Form Panel */}
					<motion.div
						initial={{ opacity: 0, x: 20 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, margin: '-50px' }}
						transition={{ duration: 0.6 }}
						className="lg:col-span-7"
					>
						<div className="p-6 sm:p-8 rounded-2xl bg-[#0C1220]/75 border border-white/[0.08] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden">
							{/* Form Titlebar */}
							<div className="flex items-center justify-between pb-3.5 mb-6 border-b border-white/[0.06] font-mono text-xs text-slate-400">
								<div className="flex items-center gap-2 text-cyan-400 font-semibold">
									<Terminal className="w-4 h-4" />
									<span>DISPATCH_MESSAGE.TS</span>
								</div>
								<span>SECURITY: ENCRYPTED_ENDPOINT</span>
							</div>

							{isSubmitted ? (
								<motion.div
									initial={{ opacity: 0, scale: 0.95 }}
									animate={{ opacity: 1, scale: 1 }}
									className="py-12 text-center space-y-4"
								>
									<div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(7,207,245,0.3)]">
										<CheckCircle2 className="w-8 h-8" />
									</div>
									<h3 className="text-2xl font-bold text-white">
										Transmission Recorded Locally
									</h3>
									<p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
										Thank you for reaching out! Your dispatch has been captured. You can also connect directly via{' '}
										<a
											href={siteConfig.links.email}
											className="text-cyan-400 hover:underline"
										>
											krishpaul2005@gmail.com
										</a>{' '}
										or LinkedIn for an immediate response.
									</p>
									<button
										type="button"
										onClick={() => setIsSubmitted(false)}
										className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all mt-4"
									>
										<span>Compose Another Dispatch</span>
									</button>
								</motion.div>
							) : (
								<form onSubmit={handleSubmit} className="space-y-4">
									<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
										<div>
											<label
												htmlFor="contact-name"
												className="block font-mono text-xs text-slate-300 mb-1.5"
											>
												YOUR NAME / IDENTIFIER <span className="text-cyan-400">*</span>
											</label>
											<input
												id="contact-name"
												type="text"
												name="name"
												required
												value={formState.name}
												onChange={handleChange}
												placeholder="e.g. Alex Mercer"
												className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/60 focus:bg-cyan-950/20 focus:outline-none text-white text-sm placeholder-slate-500 font-sans transition-all"
											/>
										</div>

										<div>
											<label
												htmlFor="contact-email"
												className="block font-mono text-xs text-slate-300 mb-1.5"
											>
												EMAIL ADDRESS <span className="text-cyan-400">*</span>
											</label>
											<input
												id="contact-email"
												type="email"
												name="email"
												required
												value={formState.email}
												onChange={handleChange}
												placeholder="e.g. alex@example.com"
												className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/60 focus:bg-cyan-950/20 focus:outline-none text-white text-sm placeholder-slate-500 font-sans transition-all"
											/>
										</div>
									</div>

									<div>
										<label
											htmlFor="contact-subject"
											className="block font-mono text-xs text-slate-300 mb-1.5"
										>
											SUBJECT / PURPOSE
										</label>
										<input
											id="contact-subject"
											type="text"
											name="subject"
											value={formState.subject}
											onChange={handleChange}
											placeholder="e.g. ML Engineering Collaboration / Role"
											className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/60 focus:bg-cyan-950/20 focus:outline-none text-white text-sm placeholder-slate-500 font-sans transition-all"
										/>
									</div>

									<div>
										<label
											htmlFor="contact-message"
											className="block font-mono text-xs text-slate-300 mb-1.5"
										>
											MESSAGE TRANSMISSION <span className="text-cyan-400">*</span>
										</label>
										<textarea
											id="contact-message"
											name="message"
											required
											rows={5}
											value={formState.message}
											onChange={handleChange}
											placeholder="Write your transmission message here..."
											className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500/60 focus:bg-cyan-950/20 focus:outline-none text-white text-sm placeholder-slate-500 font-sans transition-all resize-none"
										/>
									</div>

									<button
										type="submit"
										disabled={isSubmitting}
										className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-mono text-sm font-semibold text-[#060A12] bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-400 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(7,207,245,0.3)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
									>
										{isSubmitting ? (
											<span>Encoding & Dispatching...</span>
										) : (
											<>
												<span>Transmit Dispatch</span>
												<Send className="w-4 h-4" />
											</>
										)}
									</button>
								</form>
							)}
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}