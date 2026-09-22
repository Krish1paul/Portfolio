'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Linkedin, Github, Stamp } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SectionHeader } from '@/components/ui/section-header';
import { siteConfig } from '@/lib/constants';

export default function ContactPage() {
	const [formState, setFormState] = useState({
		name: '',
		email: '',
		subject: '',
		message: '',
	});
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
		setIsSubmitted(true);
		setTimeout(() => {
			setIsSubmitted(false);
			setFormState({ name: '', email: '', subject: '', message: '' });
		}, 4000);
	};

	return (
		<div className="py-16 md:py-24 relative pattern-dots min-h-screen">
			<div className="container relative z-10 px-4 max-w-5xl">
				<SectionHeader
					eyebrow="COMMUNICATIONS DESK"
					title="Get in Touch with Krish"
					description="Direct inquiries, research collaborations, machine learning opportunities, or hello messages."
					badgeColor="bg-[#EF4444] text-white"
					className="mb-14"
				/>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
					{/* Left: Contact Channels Card */}
					<div className="lg:col-span-5 space-y-6">
						<div className="rounded-2xl border-3 border-[#0F172A] bg-[#FFFDF9] shadow-brutal p-6 sm:p-8">
							<h2 className="text-xl font-black text-[#0F172A] uppercase mb-6 pb-3 border-b-2 border-[#0F172A]">
								Transmission Channels
							</h2>

							<div className="space-y-4">
								<a
									href={siteConfig.links.email}
									className="flex items-start gap-4 p-3 rounded-xl bg-[#FAF7F0] border-2 border-[#0F172A] hover:bg-[#FCD34D] transition-colors group shadow-brutal-sm"
								>
									<div className="w-10 h-10 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0 border border-[#0F172A]">
										<Mail className="h-5 w-5" />
									</div>
									<div>
										<span className="text-[10px] font-mono font-black uppercase text-[#526071] block">
											ELECTRONIC MAIL
										</span>
										<span className="text-sm font-bold text-[#0F172A] break-all">
											krishpaul2005@gmail.com
										</span>
									</div>
								</a>

								<a
									href={siteConfig.links.phone}
									className="flex items-start gap-4 p-3 rounded-xl bg-[#FAF7F0] border-2 border-[#0F172A] hover:bg-[#FCD34D] transition-colors group shadow-brutal-sm"
								>
									<div className="w-10 h-10 rounded-lg bg-[#10B981] text-[#0F172A] flex items-center justify-center shrink-0 border border-[#0F172A]">
										<Phone className="h-5 w-5 stroke-[2.5]" />
									</div>
									<div>
										<span className="text-[10px] font-mono font-black uppercase text-[#526071] block">
											VOICE & TEXT
										</span>
										<span className="text-sm font-bold text-[#0F172A]">
											+91 72908 90556
										</span>
									</div>
								</a>

								<div className="flex items-start gap-4 p-3 rounded-xl bg-[#FAF7F0] border-2 border-[#0F172A] shadow-brutal-sm">
									<div className="w-10 h-10 rounded-lg bg-[#FBBF24] text-[#0F172A] flex items-center justify-center shrink-0 border border-[#0F172A]">
										<MapPin className="h-5 w-5 stroke-[2.5]" />
									</div>
									<div>
										<span className="text-[10px] font-mono font-black uppercase text-[#526071] block">
											PHYSICAL LOCATION
										</span>
										<span className="text-sm font-bold text-[#0F172A]">
											Jaipur, Rajasthan, India
										</span>
									</div>
								</div>
							</div>

							<div className="mt-8 pt-6 border-t-2 border-[#0F172A]">
								<span className="text-xs font-mono font-black text-[#526071] block mb-3 uppercase">
									// NETWORKS & CHATS
								</span>
								<div className="flex flex-wrap gap-2">
									<Button size="sm" asChild className="bg-[#2563EB] text-white border-2 border-[#0F172A] font-mono font-bold text-xs shadow-brutal-sm">
										<Link href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
											<Linkedin className="h-3.5 w-3.5 mr-1" /> LINKEDIN
										</Link>
									</Button>
									<Button size="sm" asChild className="bg-[#FFFDF9] text-[#0F172A] border-2 border-[#0F172A] font-mono font-bold text-xs shadow-brutal-sm">
										<Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
											<Github className="h-3.5 w-3.5 mr-1" /> GITHUB
										</Link>
									</Button>
									<Button size="sm" asChild className="bg-[#10B981] text-[#0F172A] border-2 border-[#0F172A] font-mono font-bold text-xs shadow-brutal-sm">
										<Link href={siteConfig.links.whatsapp} target="_blank" rel="noreferrer">
											<MessageSquare className="h-3.5 w-3.5 mr-1" /> WHATSAPP
										</Link>
									</Button>
								</div>
							</div>
						</div>
					</div>

					{/* Right: Dispatch Memo Form */}
					<div className="lg:col-span-7">
						<div className="rounded-2xl border-4 border-[#0F172A] bg-[#FFFDF9] shadow-brutal-xl p-6 sm:p-10 relative">
							{/* Stamp badge */}
							<div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-16 h-20 border-2 border-dashed border-[#0F172A] bg-[#FBBF24] p-1 shadow-brutal-sm rotate-3 flex flex-col items-center justify-between pointer-events-none">
								<span className="text-[8px] font-mono font-black uppercase text-[#0F172A]">AIRMAIL</span>
								<Stamp className="h-6 w-6 text-[#0F172A]" />
								<span className="text-[8px] font-mono font-black text-[#0F172A]">FORM #09</span>
							</div>

							<div className="pb-4 mb-6 border-b-3 border-[#0F172A] pr-20">
								<span className="font-mono text-xs font-black uppercase text-[#EF4444] tracking-wider block">
									// AIRMAIL DISPATCH
								</span>
								<h3 className="text-2xl font-black text-[#0F172A] uppercase mt-0.5">
									Write Memorandum
								</h3>
							</div>

							{isSubmitted ? (
								<motion.div
									initial={{ opacity: 0, scale: 0.95 }}
									animate={{ opacity: 1, scale: 1 }}
									className="py-14 text-center space-y-4 bg-[#FAF7F0] border-2 border-[#0F172A] rounded-xl p-6 shadow-brutal-sm"
								>
									<div className="w-12 h-12 rounded-full bg-[#10B981] border-2 border-[#0F172A] text-[#0F172A] flex items-center justify-center mx-auto shadow-brutal-sm">
										<CheckCircle2 className="h-6 w-6 stroke-[3]" />
									</div>
									<h3 className="text-2xl font-black text-[#0F172A] uppercase">
										DISPATCH TRANSMITTED!
									</h3>
									<p className="text-[#526071] text-sm font-mono font-bold max-w-sm mx-auto">
										Thank you for the message. Krish will respond to your return address promptly.
									</p>
								</motion.div>
							) : (
								<form onSubmit={handleSubmit} className="space-y-5">
									<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
										<div>
											<label className="block text-xs font-mono font-black uppercase text-[#0F172A] mb-1.5">
												YOUR FULL NAME:
											</label>
											<Input
												name="name"
												placeholder="Alex Morgan"
												value={formState.name}
												onChange={handleChange}
												required
												className="bg-[#FAF7F0] border-2 border-[#0F172A] rounded-lg font-mono text-sm h-11 focus:bg-white focus:border-[#2563EB] shadow-brutal-sm"
											/>
										</div>
										<div>
											<label className="block text-xs font-mono font-black uppercase text-[#0F172A] mb-1.5">
												YOUR EMAIL:
											</label>
											<Input
												type="email"
												name="email"
												placeholder="alex@example.com"
												value={formState.email}
												onChange={handleChange}
												required
												className="bg-[#FAF7F0] border-2 border-[#0F172A] rounded-lg font-mono text-sm h-11 focus:bg-white focus:border-[#2563EB] shadow-brutal-sm"
											/>
										</div>
									</div>

									<div>
										<label className="block text-xs font-mono font-black uppercase text-[#0F172A] mb-1.5">
											SUBJECT / TOPIC:
										</label>
										<Input
											name="subject"
											placeholder="Machine Learning Collaboration / Job Opportunity"
											value={formState.subject}
											onChange={handleChange}
											required
											className="bg-[#FAF7F0] border-2 border-[#0F172A] rounded-lg font-mono text-sm h-11 focus:bg-white focus:border-[#2563EB] shadow-brutal-sm"
										/>
									</div>

									<div>
										<label className="block text-xs font-mono font-black uppercase text-[#0F172A] mb-1.5">
											DISPATCH BODY:
										</label>
										<Textarea
											name="message"
											placeholder="Outline your inquiry, opportunity, or research ideas..."
											value={formState.message}
											onChange={handleChange}
											required
											className="bg-[#FAF7F0] border-2 border-[#0F172A] rounded-lg font-mono text-sm min-h-[140px] resize-none focus:bg-white focus:border-[#2563EB] shadow-brutal-sm"
										/>
									</div>

									<Button
										type="submit"
										className="w-full h-12 bg-[#EF4444] text-white hover:bg-[#F87171] border-3 border-[#0F172A] rounded-xl font-mono font-black text-sm uppercase shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg transition-all"
									>
										<span>DISPATCH TRANSMISSION</span>
										<Send className="ml-2 h-4 w-4 stroke-[3]" />
									</Button>
								</form>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}