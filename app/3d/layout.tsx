import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Krish Paul — Classic (Editorial Portfolio)',
	description:
		'An editorial exploration inspired by restrained typography, intentional composition, and the work of Krish Paul.',
};

export default function OdysseyLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <>{children}</>;
}
