import { Funnel_Display } from 'next/font/google';

// Large headings of the pages that present the app. The page puts `variable` on its root
// element, then `font-display` works inside
export const funnelDisplay = Funnel_Display({
  variable: '--font-funnel-display',
  subsets: ['latin', 'latin-ext'] // Polish letters are in the second one
});
