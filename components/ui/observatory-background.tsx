'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useReducedMotion } from 'framer-motion';

interface Star {
	x: number;
	y: number;
	z: number;
	size: number;
	opacity: number;
	speed: number;
	color: string;
}

interface AuroraBlob {
	x: number;
	y: number;
	rx: number;
	ry: number;
	color: string;
	phase: number;
	phaseSpeed: number;
	driftX: number;
	driftY: number;
}

const STAR_COLORS = [
	'rgba(7, 207, 245,',   // cyan
	'rgba(139, 92, 246,',  // violet
	'rgba(20, 184, 166,',  // teal
	'rgba(255, 255, 255,', // white
	'rgba(147, 197, 253,', // light blue
];

const AURORA_DEFS: Array<{cx: number; cy: number; rx: number; ry: number; color: string}> = [
	{ cx: 0.15, cy: 0.2,  rx: 420, ry: 280, color: 'rgba(7, 207, 245, 0.038)' },
	{ cx: 0.85, cy: 0.75, rx: 380, ry: 260, color: 'rgba(139, 92, 246, 0.032)' },
	{ cx: 0.5,  cy: 0.5,  rx: 340, ry: 200, color: 'rgba(20, 184, 166, 0.022)' },
];

export function ObservatoryBackground() {
	const pathname = usePathname();
	const is3D = Boolean(pathname?.startsWith('/3d'));
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const shouldReduceMotion = useReducedMotion();
	const animRef = useRef<number>(0);
	const starsRef = useRef<Star[]>([]);
	const auroraRef = useRef<AuroraBlob[]>([]);

	useEffect(() => {
		if (is3D) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const resize = () => {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
			initStars();
			initAurora();
		};

		const initStars = () => {
			const count = Math.min(220, Math.floor((canvas.width * canvas.height) / 7000));
			starsRef.current = Array.from({ length: count }, () => {
				const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
				return {
					x: Math.random() * canvas.width,
					y: Math.random() * canvas.height,
					z: Math.random(),
					size: 0.4 + Math.random() * 1.6,
					opacity: 0.15 + Math.random() * 0.65,
					speed: 0.008 + Math.random() * 0.022,
					color,
				};
			});
		};

		const initAurora = () => {
			auroraRef.current = AURORA_DEFS.map((def) => ({
				x: def.cx * canvas.width,
				y: def.cy * canvas.height,
				rx: def.rx,
				ry: def.ry,
				color: def.color,
				phase: Math.random() * Math.PI * 2,
				phaseSpeed: 0.003 + Math.random() * 0.004,
				driftX: (Math.random() - 0.5) * 40,
				driftY: (Math.random() - 0.5) * 30,
			}));
		};

		let frame = 0;

		const draw = () => {
			if (!ctx || !canvas) return;
			ctx.clearRect(0, 0, canvas.width, canvas.height);

			// Aurora blobs
			for (const blob of auroraRef.current) {
				if (!shouldReduceMotion) blob.phase += blob.phaseSpeed;
				const cx = blob.x + Math.sin(blob.phase) * blob.driftX;
				const cy = blob.y + Math.cos(blob.phase * 0.7) * blob.driftY;
				const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(blob.rx, blob.ry));
				grad.addColorStop(0, blob.color);
				grad.addColorStop(1, 'rgba(0,0,0,0)');
				ctx.save();
				ctx.scale(1, blob.ry / blob.rx);
				ctx.beginPath();
				ctx.arc(cx, cy * (blob.rx / blob.ry), blob.rx, 0, Math.PI * 2);
				ctx.fillStyle = grad;
				ctx.fill();
				ctx.restore();
			}

			// Subtle grid overlay (drawn once via canvas)
			const GRID = 48;
			ctx.save();
			ctx.strokeStyle = 'rgba(7, 207, 245, 0.022)';
			ctx.lineWidth = 0.5;
			for (let x = 0; x <= canvas.width; x += GRID) {
				ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
			}
			for (let y = 0; y <= canvas.height; y += GRID) {
				ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
			}
			ctx.restore();

			// Stars
			for (const star of starsRef.current) {
				if (!shouldReduceMotion) {
					star.opacity += (Math.random() - 0.5) * 0.012;
					star.opacity = Math.max(0.08, Math.min(0.85, star.opacity));
					// Very slow drift
					star.x += (Math.random() - 0.5) * 0.04;
					star.y += star.speed * 0.15;
					if (star.y > canvas.height) star.y = 0;
					if (star.x < 0) star.x = canvas.width;
					if (star.x > canvas.width) star.x = 0;
				}

				// Draw star
				const grad = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 2.5);
				grad.addColorStop(0, `${star.color}${star.opacity})`);
				grad.addColorStop(0.5, `${star.color}${star.opacity * 0.4})`);
				grad.addColorStop(1, `${star.color}0)`);
				ctx.beginPath();
				ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
				ctx.fillStyle = grad;
				ctx.fill();

				// Core point
				ctx.beginPath();
				ctx.arc(star.x, star.y, star.size * 0.5, 0, Math.PI * 2);
				ctx.fillStyle = `${star.color}${Math.min(1, star.opacity * 1.8)})`;
				ctx.fill();
			}

			// Constellation lines between nearby stars (sparse)
			if (frame % 3 === 0) { // only update every 3 frames for perf
				ctx.save();
				ctx.strokeStyle = 'rgba(7, 207, 245, 0.045)';
				ctx.lineWidth = 0.5;
				const sample = starsRef.current.filter((_, i) => i < 80);
				for (let i = 0; i < sample.length; i++) {
					for (let j = i + 1; j < sample.length; j++) {
						const dx = sample[i].x - sample[j].x;
						const dy = sample[i].y - sample[j].y;
						const dist = Math.sqrt(dx * dx + dy * dy);
						if (dist < 110) {
							ctx.globalAlpha = (1 - dist / 110) * 0.25;
							ctx.beginPath();
							ctx.moveTo(sample[i].x, sample[i].y);
							ctx.lineTo(sample[j].x, sample[j].y);
							ctx.stroke();
						}
					}
				}
				ctx.globalAlpha = 1;
				ctx.restore();
			}

			frame++;
			animRef.current = requestAnimationFrame(draw);
		};

		resize();
		window.addEventListener('resize', resize);
		animRef.current = requestAnimationFrame(draw);

		return () => {
			window.removeEventListener('resize', resize);
			cancelAnimationFrame(animRef.current);
		};
	}, [is3D, shouldReduceMotion]);

	if (is3D) return null;

	return (
		<canvas
			ref={canvasRef}
			className="fixed inset-0 w-full h-full pointer-events-none"
			style={{ zIndex: 0 }}
			aria-hidden="true"
		/>
	);
}
