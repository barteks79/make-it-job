'use client';

import { useOptimistic, startTransition } from 'react';
import { useFilterAddress } from '@/hooks/use-filter-address';

export default function useOptimisticFilter<T extends string | boolean>(
	paramName: string,
	defaultValue: T,
	{ scroll = true }: { scroll?: boolean } = {} // false keeps the scroll position
) {
	const { searchParams, setFilter } = useFilterAddress();

	const [optimisticValue, setOptimisticValue] = useOptimistic<T, T>(
		(searchParams.get(paramName) as T) ?? defaultValue,
		(_, newValue) => newValue
	);

	function setValue(newValue: T) {
		startTransition(() => setOptimisticValue(newValue));

		const param = typeof newValue === 'string' ? newValue : newValue ? 'true' : undefined;
		setFilter(paramName, param, { scroll });
	}

	return [optimisticValue, setValue] as const;
}
