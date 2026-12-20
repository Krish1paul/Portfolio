'use client';

import React, { useEffect, useLayoutEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmoothScroll } from '@/components/odyssey-v2/ui/smooth-scroll';
import { FluidBlobCursor } from '@/components/odyssey-v2/ui/fluid-blob-cursor';
import { OdysseyHeader } from '@/components/odyssey-v2/layout/header';
import { EditorialHero } from '@/components/odyssey-v2/sections/editorial-hero';
import { ShowreelSection } from '@/components/odyssey-v2/sections/showreel-section';
import { NarrativeStatement } from '@/components/odyssey-v2/sections/narrative-statement';
import { WorksSection } from '@/components/odyssey-v2/sections/works-section';
import { CareerTimeline } from '@/components/odyssey-v2/sections/career-timeline';
import { CapabilitiesSection } from '@/components/odyssey-v2/sections/capabilities';
import { CertificationsSection } from '@/components/odyssey-v2/sections/certifications';
import { MarqueeBand } from '@/components/odyssey-v2/sections/marquee-band';
import { ContactFooter } from '@/components/odyssey-v2/sections/contact-footer';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function OdysseyV2Page() {
	useIsomorphicLayoutEffect(() => {
		document.documentElement.classList.add('classic-3d-route');
		gsap.registerPlugin(ScrollTrigger);
		const raf = requestAnimationFrame(() => {
			ScrollTrigger.refresh();
		});
		return () => {
			cancelAnimationFrame(raf);
			document.documentElement.classList.remove('classic-3d-route');
		};
	}, []);

	return (
		<MotionConfig reducedMotion="user">
			<SmoothScroll>
				<FluidBlobCursor />
				<div className="w-full max-w-full min-h-screen bg-[#F2F2F2] text-[#000000] -mt-14 relative overflow-x-clip selection:bg-black selection:text-white">
					{/* ── 1. Minimal Fixed Header ── */}
					<OdysseyHeader />

					{/* ── 2. Full-Viewport Editorial Hero & Wordmark (Off-White Canvas #F2F2F2) ── */}
					<EditorialHero />

					{/* ── 3. Pinned Cinematic Scaling Showreel (noth.in xv() transition) ── */}
					<ShowreelSection />

					{/* ── 4. Editorial Narrative Statement (Off-White Canvas #F2F2F2) ── */}
					<NarrativeStatement />

					{/* ── 5. Works Showcase (High-Contrast Cut to Black #000000) ── */}
					<WorksSection />

					{/* ── 6. Career Timeline: Experience & Academics (#000000) ── */}
					<CareerTimeline />

					{/* ── 7. Capabilities & Toolchain (#000000) ── */}
					<CapabilitiesSection />

					{/* ── 8. Verified Accreditations & Certifications (#000000) ── */}
					<CertificationsSection />

					{/* ── 9. Typographic Interlude (Infinite Marquee Band) ── */}
					<MarqueeBand />

					{/* ── 10. Contact Section & Grounded Footer (#000000) ── */}
					<ContactFooter />
				</div>
			</SmoothScroll>
		</MotionConfig>
	);
}
