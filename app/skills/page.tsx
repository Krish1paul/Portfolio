'use client';

import { Code2, Cpu, Brain, Languages, Sliders, Play } from 'lucide-react';

import { SectionHeader } from '@/components/ui/section-header';
import { skills } from '@/lib/constants';

function BlockMeter({ level }: { level: number }) {
	const totalBlocks = 10;
	return (
		<div className="flex gap-1 items-center">
			{Array.from({ length: totalBlocks }).map((_, i) => {
				const isFilled = i < level;
				return (
					<span
						key={i}
						className={`h-3 w-full rounded-sm border border-[#0F172A] ${
							isFilled ? 'bg-[#0F172A]' : 'bg-[#FAF7F0]'
						}`}
					/>
				);
			})}
		</div>
	);
}

export default function SkillsPage() {
	const technicalSkills = skills.filter((skill) => skill.category === 'technical');
	const softwareSkills = skills.filter((skill) => skill.category === 'software');
	const softSkills = skills.filter((skill) => skill.category === 'soft');
	const languageSkills = skills.filter((skill) => skill.category === 'language');

	const SkillPanel = ({
		badge,
		title,
		skillsList,
		headerBg,
		icon: Icon,
	}: {
		badge: string;
		title: string;
		skillsList: typeof technicalSkills;
		headerBg: string;
		icon: any;
	}) => (
		<div className="rounded-2xl border-3 border-[#0F172A] bg-[#FFFDF9] shadow-brutal hover:shadow-brutal-xl transition-all duration-150 flex flex-col justify-between overflow-hidden">
			{/* Panel Titlebar */}
			<div className={`${headerBg} border-b-3 border-[#0F172A] p-4 flex items-center justify-between`}>
				<div className="flex items-center gap-2">
					<Icon className="h-5 w-5 stroke-[2.5]" />
					<span className="font-mono text-xs font-black uppercase tracking-wider text-[#0F172A]">
						{badge}
					</span>
				</div>
				<Sliders className="h-4 w-4 text-[#0F172A]" />
			</div>

			<div className="p-6 flex-grow space-y-6">
				<h3 className="font-mono text-sm font-black text-[#0F172A] uppercase tracking-wide pb-2 border-b-2 border-[#0F172A]">
					// {title}
				</h3>

				<div className="space-y-4">
					{skillsList.map((skill, index) => (
						<div key={index} className="space-y-1.5">
							<div className="flex items-center justify-between text-xs font-mono font-black">
								<span className="text-[#0F172A] flex items-center gap-1.5">
									<Play className="h-2.5 w-2.5 fill-[#0F172A]" />
									{skill.name}
								</span>
								<span className="text-[#526071]">{skill.level * 10}%</span>
							</div>
							<BlockMeter level={skill.level} />
						</div>
					))}
				</div>
			</div>

			<div className="bg-[#FAF7F0] border-t-2 border-[#0F172A] px-6 py-3 flex items-center justify-between font-mono text-[11px] font-bold text-[#526071]">
				<span>STATUS: OPERATIONAL</span>
				<span className="text-[#10B981] font-black">ACTIVE</span>
			</div>
		</div>
	);

	return (
		<div className="py-16 md:py-24 relative pattern-dots min-h-screen">
			<div className="container relative z-10 px-4">
				<SectionHeader
					eyebrow="CAPABILITIES // MATRIX"
					title="Arcade Skills & Frameworks"
					description="A full inventory of technical competencies, data science toolkits, languages, and analytical proficiencies."
					badgeColor="bg-[#10B981] text-[#0F172A]"
					className="mb-14"
				/>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					<SkillPanel
						badge="GAUGE 01 // AI & ML"
						title="Data Science & Machine Learning"
						skillsList={technicalSkills}
						headerBg="bg-[#FBBF24]"
						icon={Cpu}
					/>
					<SkillPanel
						badge="GAUGE 02 // STACK"
						title="Languages, Libraries & Tools"
						skillsList={softwareSkills}
						headerBg="bg-[#10B981]"
						icon={Code2}
					/>
					<SkillPanel
						badge="GAUGE 03 // CORE"
						title="Analytical & Problem Solving"
						skillsList={softSkills}
						headerBg="bg-[#EC4899] text-white"
						icon={Brain}
					/>
					<SkillPanel
						badge="GAUGE 04 // LINGUA"
						title="Languages & Communication"
						skillsList={languageSkills}
						headerBg="bg-[#2563EB] text-white"
						icon={Languages}
					/>
				</div>
			</div>
		</div>
	);
}