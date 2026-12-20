import type { Config } from 'tailwindcss';

const config: Config = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			colors: {
				hacker: {
					bg: '#080B10',
					surface: '#0F141F',
					panel: '#131926',
					border: 'rgba(34, 197, 94, 0.2)',
					cyan: '#06B6D4',
					cyanGlow: '#22D3EE',
					green: '#10B981',
					greenNeon: '#22C55E',
					teal: '#14B8A6',
					purple: '#8B5CF6',
					amber: '#F59E0B',
					textMuted: '#64748B',
				},
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
			},
			boxShadow: {
				'glow-green': '0 0 25px -3px rgba(34, 197, 94, 0.25)',
				'glow-cyan': '0 0 25px -3px rgba(6, 182, 212, 0.25)',
				'glow-teal': '0 0 25px -3px rgba(20, 184, 166, 0.25)',
				'hud-panel': 'inset 0 0 0 1px rgba(255, 255, 255, 0.06), 0 8px 30px rgba(0, 0, 0, 0.5)',
			},
			keyframes: {
				'scanline': {
					'0%': { transform: 'translateY(-100%)' },
					'100%': { transform: 'translateY(1000%)' },
				},
				'blink': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0' },
				},
				'radar': {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(360deg)' },
				},
				'marquee-loop': {
					'0%': { transform: 'translateX(0%)' },
					'100%': { transform: 'translateX(-50%)' },
				},
			},
			animation: {
				'scanline': 'scanline 8s linear infinite',
				'blink': 'blink 1.2s step-start infinite',
				'radar': 'radar 12s linear infinite',
				'marquee-loop': 'marquee-loop 25s linear infinite',
			},
			fontFamily: {
				display: ['"Plus Jakarta Sans"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
				'mono-meta': ['"IBM Plex Mono"', '"JetBrains Mono"', 'monospace'],
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
};
export default config;
