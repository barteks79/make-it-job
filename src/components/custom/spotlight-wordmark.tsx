'use client';

import { useRef } from 'react';
import { useSpotlight } from '@/hooks/use-spotlight';

import { GeistPixelSquare } from 'geist/font/pixel';

// Size of the word written in 1000px Geist Pixel, without the empty space around the letters
const WIDTH = 4854;
const HEIGHT = 735;
const SPACE_BEFORE = 63;
const LINE_LENGTH = 4940;

// The name of the app across the whole width. The cursor lights up its letters. Decoration, so
// it is hidden from screen readers
export function SpotlightWordmark() {
  const wordRef = useRef<HTMLDivElement>(null);
  useSpotlight(wordRef);

  return (
    <div className="mx-5 mt-8 pb-5 overflow-clip select-none md:mx-12 md:mt-12 md:pb-12">
      <div
        ref={wordRef}
        aria-hidden
        className="group/word reveal relative [--delay:250ms] [--duration:1.2s]"
      >
        <Word className="fill-foreground/8" />
        {/* Cyan next to the cursor, then blue */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-data-lit/word:opacity-100 motion-reduce:hidden">
          <Word className="spotlight-mask absolute inset-0 fill-primary [--core:45%]" />
          <Word className="spotlight-mask absolute inset-0 fill-ribbon-end [--reach:45%]" />
        </div>
      </div>
    </div>
  );
}

// A picture instead of large text, because it always fits its box. Container units don't: with
// the page zoomed in, some browsers make the letters too wide
function Word({ className }: { className: string }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={`w-full h-auto ${className}`}>
      <text
        x={-SPACE_BEFORE}
        y={HEIGHT}
        textLength={LINE_LENGTH}
        lengthAdjust="spacingAndGlyphs"
        className={GeistPixelSquare.className}
        style={{ fontSize: 1000 }}
      >
        MakeITJob
      </text>
    </svg>
  );
}
