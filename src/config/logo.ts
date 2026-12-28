// The mark of the app: an "M" of squares, the last one lit up. Plain SVG paths without classes, so
// they also work outside of the pages. src/app/favicon.ico, icon.svg and apple-icon.png show the
// same mark. One square is 4 units, which is exactly 2px in a 16px icon
export const LOGO_MARK = {
  viewBox: '0 0 32 32',
  letter: 'M6 6h4v4h4v4h4v-4h8v16h-4V14h-4v4h-4v-4h-4v12H6z',
  square: 'M22 6h4v4h-4z',
  colors: { top: '#3a6bff', bottom: '#1746f0', letter: '#ffffff', square: '#22d3f5' }
} as const;
