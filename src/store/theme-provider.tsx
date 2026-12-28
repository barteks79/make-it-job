'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

// next-themes sets the theme before the first paint with a <script>, which works only in the HTML
// from the server. Changing the language renders the root layout again in the browser, where React
// reports such a script as an error, so there it is marked as plain text. Effects set the theme then
const SCRIPT_PROPS = typeof window === 'undefined' ? undefined : { type: 'text/plain' };

export function ThemeProvider({
	children,
	...props
}: React.ComponentProps<typeof NextThemesProvider>) {
	return (
		<NextThemesProvider scriptProps={SCRIPT_PROPS} {...props}>
			{children}
		</NextThemesProvider>
	);
}
