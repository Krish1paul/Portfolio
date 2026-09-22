import './globals.css';
import type { Metadata } from 'next';

import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { CustomCursor } from '@/components/ui/cursor';
import { ObservatoryBackground } from '@/components/ui/observatory-background';

export const metadata: Metadata = {
	title: "Krish Paul — Data Observatory",
	description: "Krish Paul — CS & Data Science student specializing in Machine Learning, predictive analytics, and full-stack development. Explore projects, skills, and achievements.",
	keywords: ["Krish Paul", "Data Science", "Machine Learning", "Portfolio", "Computer Science", "Manipal University Jaipur"],
	openGraph: {
		title: "Krish Paul — Data Observatory",
		description: "Explore Krish Paul's portfolio: ML models, data pipelines, and engineering work.",
		type: "website",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<link rel="shortcut icon" href="https://cdn-icons-png.freepik.com/256/12539/12539811.png" type="image/x-icon" />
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