'use client';

import { HeroSection } from '@/components/home/hero-section';
import { AboutPreview } from '@/components/home/about-preview';
import { SkillsPreview } from '@/components/home/skills-preview';
import ExperiencePreview from '@/components/home/experience-preview';
import EducationPreview from '@/components/home/education-preview';
import { ProjectsPreview } from '@/components/home/projects-preview';
import CertificatesPreview from '@/components/home/certificates-preview';
import { ContactPreview } from '@/components/home/contact-preview';

export default function Home() {
	return (
		<div className="relative flex flex-col w-full min-h-screen overflow-x-hidden">
			{/* 1. Hero / Identity */}
			<HeroSection />

			{/* 2. About ("Digital Dossier") */}
			<AboutPreview />

			{/* 3. Skills ("3D Data Interface") */}
			<SkillsPreview />

			{/* 4. Experience ("Signal Timeline") */}
			<ExperiencePreview />

			{/* 5. Education ("Academic System Log") */}
			<EducationPreview />

			{/* 6. Projects ("Interactive Project Portals") */}
			<ProjectsPreview />

			{/* 7. Certificates ("Credential Vault") */}
			<CertificatesPreview />

			{/* 8. Contact ("Communications Panel") */}
			<ContactPreview />
		</div>
	);
}