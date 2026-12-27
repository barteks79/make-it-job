'use client';

import { useRouter } from '@/i18n/navigation';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { type ReactNode } from 'react';

export default function DropdownLink({
	children,
	href,
	className
}: {
	children: ReactNode;
	href: string;
	className?: string;
}) {
	const router = useRouter();

	return (
		<DropdownMenuItem className={className} onSelect={() => router.push(href)}>
			{children}
		</DropdownMenuItem>
	);
}
