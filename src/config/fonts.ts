import { Funnel_Display } from 'next/font/google';

// The logo and large headings of the pages that present the app (`font-display`). The root layout
// loads it for every page
export const funnelDisplay = Funnel_Display({
  variable: '--font-funnel-display',
  subsets: ['latin', 'latin-ext'] // Polish letters are in the second one
});
