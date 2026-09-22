import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Terminal } from 'lucide-react';

interface SectionHeaderProps {
	eyebrow?: string;
	title: string;
	description?: string;
	align?: 'left' | 'center';
	className?: string;
	badgeColor?: string;
	children?: ReactNode;
}

export function SectionHeader({
	eyebrow,
	title,
	description,
	align = 'left',
	className,
	children,
}: SectionHeaderProps) {
	const isCenter = align === 'center';

	return (
		<div
			className={cn(
				'space-y-3',
				isCenter ? 'text-center mx-auto max-w-3xl flex flex-col items-center' : 'text-left',
				className
			)}
		>
			{eyebrow && (
				<div className="terminal-eyebrow">
					<Terminal className="h-3 w-3 text-emerald-400" />
					<span className="text-emerald-400 font-mono tracking-wider">{eyebrow}</span>
				</div>
			)}
			<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
				{title}
			</h2>
			<div
				className={cn(
					'terminal-accent-line',
					isCenter ? 'mx-auto' : ''
				)}
			/>
			{description && (
				<p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed pt-1 font-normal">
					{description}
				</p>
			)}
			{children}
		</div>
	);
}