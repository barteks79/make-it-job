import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

// The same as in Next.js, but they keep the language of the page. Use them for all internal links
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
