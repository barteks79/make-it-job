'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';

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
			<SavedTheme />
			{children}
		</NextThemesProvider>
	);
}

// Each language has its own provider, hidden while the other language is on the screen. A hidden
// one doesn't notice a new theme, so it reads the saved one again when it comes back
function SavedTheme() {
	const { setTheme } = useTheme();

	React.useLayoutEffect(() => {
		try {
			const savedTheme = localStorage.getItem('theme');
			if (savedTheme) setTheme(savedTheme);
		} catch {
			// the browser blocks the storage, so there is no saved theme
		}
	}, [setTheme]);

	return null;
}
