'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/ui/section-header';
import { blogPosts } from '@/lib/constants';

export default function BlogPage() {
	return (
		<div className="py-16 md:py-24 relative pattern-dots min-h-screen">
			<div className="container relative z-10 px-4">
				<SectionHeader
					eyebrow="PERIODICAL // DISPATCHES"
					title="Articles & Technical Insights"
					description="Engineering observations on sustainable technology, robotics automation, and data methodologies."
					badgeColor="bg-[#FBBF24] text-[#0F172A]"
					className="mb-14"
				/>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{blogPosts.map((post, index) => (
						<div
							key={index}
							className="rounded-2xl border-3 border-[#0F172A] bg-[#FFFDF9] shadow-brutal hover:shadow-brutal-xl transition-all duration-150 flex flex-col justify-between overflow-hidden group"
						>
							{/* Large Image Header */}
							<div className="relative h-52 w-full border-b-3 border-[#0F172A] bg-[#0F172A] overflow-hidden">
								<Image
									src={post.image}
									alt={post.title}
									fill
									className="object-cover transition-transform duration-500 group-hover:scale-105"
									sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
								/>
								<div className="absolute top-3 left-3 z-10">
									<span className="px-2.5 py-1 bg-[#FBBF24] border-2 border-[#0F172A] rounded-md font-mono text-[10px] font-black text-[#0F172A] shadow-brutal-sm uppercase">
										ESSAY #{index + 1}
									</span>
								</div>
							</div>

							{/* Post Content */}
							<div className="p-6 flex-grow flex flex-col">
								<div className="flex items-center gap-4 text-xs font-mono text-[#526071] font-bold mb-3">
									<div className="flex items-center gap-1.5 text-[#2563EB]">
										<Calendar className="h-3.5 w-3.5" />
										<span>{post.date}</span>
									</div>
									<div className="flex items-center gap-1.5">
										<User className="h-3.5 w-3.5" />
										<span>{post.author}</span>
									</div>
								</div>

								<h2 className="text-xl font-black text-[#0F172A] mb-3 leading-snug group-hover:text-[#2563EB] transition-colors">
									{post.title}
								</h2>

								<p className="text-sm font-medium text-[#526071] leading-relaxed mb-6 flex-grow">
									{post.excerpt}
								</p>

								{/* Action Button */}
								<div className="pt-4 border-t-2 border-[#0F172A]">
									<Button
										asChild
										className="w-full bg-[#FAF7F0] hover:bg-[#FCD34D] text-[#0F172A] border-2 border-[#0F172A] rounded-lg font-mono font-bold text-xs shadow-brutal-sm hover:shadow-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all h-10"
									>
										<Link href={`/blog`}>
											READ ARTICLE <ArrowRight className="ml-2 h-3.5 w-3.5" />
										</Link>
									</Button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}