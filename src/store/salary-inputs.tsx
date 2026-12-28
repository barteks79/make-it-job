'use client';

import {
	useState,
	useContext,
	createContext,
	type PropsWithChildren
} from 'react';

import { useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import { parseSalaryParam } from '@/lib/salary';

// In the currency of the page, the address keeps US dollars per year
type SalaryInputsContextType = {
	salaryMin: number | undefined;
	setSalaryMin: (value: number | undefined) => void;
	salaryMax: number | undefined;
	setSalaryMax: (value: number | undefined) => void;
};

const SalaryInputsContext = createContext<
	SalaryInputsContextType | undefined
>(undefined);

export function useSalaryInputs() {
	const context = useContext(SalaryInputsContext);

	if (!context) {
		throw new Error(
			'useSalaryInputs must be used within a SalaryInputsProvider'
		);
	}

	return context;
}

export default function SalaryInputsProvider({
	children
}: PropsWithChildren) {
	const searchParams = useSearchParams();
	const locale = useLocale();

	const [salaryMin, setSalaryMin] = useState(
		parseSalaryParam(searchParams.get('salary-min'), locale)
	);

	const [salaryMax, setSalaryMax] = useState(
		parseSalaryParam(searchParams.get('salary-max'), locale)
	);

	return (
		<SalaryInputsContext.Provider
			value={{
				salaryMin,
				setSalaryMin,
				salaryMax,
				setSalaryMax
			}}
		>
			{children}
		</SalaryInputsContext.Provider>
	);
}
