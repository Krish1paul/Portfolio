import React from 'react';

interface SectionContainerProps {
	id?: string;
	className?: string;
	children: React.ReactNode;
	bg?: 'light' | 'dark';
}

export function SectionContainer({
	id,
	className = '',
	children,
	bg = 'light',
}: SectionContainerProps) {
	const bgStyles =
		bg === 'light'
			? 'bg-[#F2F2F2] text-[#000000]'
			: 'bg-[#000000] text-[#FFFFFF]';

	return (
		<section
			id={id}
			className={`w-full transition-colors duration-500 relative ${bgStyles} ${className}`}
		>
			<div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 w-full">
				{children}
			</div>
		</section>
	);
}
