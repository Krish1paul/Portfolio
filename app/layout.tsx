import './globals.css';
import type { Metadata } from 'next';

import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { CustomCursor } from '@/components/ui/cursor';
import { ObservatoryBackground } from '@/components/ui/observatory-background';

export const metadata: Metadata = {
	title: "Krish Paul — Odyssey (Data Observatory)",
	description: "Krish Paul — CS & Data Science student specializing in Machine Learning, predictive analytics, and full-stack development. Explore projects, skills, and achievements.",
	keywords: ["Krish Paul", "Data Science", "Machine Learning", "Portfolio", "Computer Science", "Manipal University Jaipur"],
	openGraph: {
		title: "Krish Paul — Odyssey (Data Observatory)",
		description: "Explore Krish Paul's portfolio: ML models, data pipelines, and engineering work.",
		type: "website",
	},
	icons: {
		icon: '/favicon.png',
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
				<link
					rel="stylesheet"
					href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Plus+Jakarta+Sans:wght@500;700;800;900&display=swap"
				/>
			</head>
			<body>
				<ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
					<CustomCursor />
					{/* Animated Data Observatory Background */}
					<ObservatoryBackground />
					<div className="relative min-h-screen flex flex-col" style={{ zIndex: 10 }}>
						<Navbar />
						<main className="flex-grow pt-14">{children}</main>
						<Footer />
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}