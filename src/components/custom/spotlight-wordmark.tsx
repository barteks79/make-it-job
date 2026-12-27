'use client';

import { useRef } from 'react';
import { useSpotlight } from '@/hooks/use-spotlight';

import { GeistPixelSquare } from 'geist/font/pixel';

const NAME = 'MakeITJob';

// The name of the app across the whole width, cut off at the bottom. The cursor lights up its
// letters. Decoration, so it is hidden from screen readers
export function SpotlightWordmark() {
  const wordRef = useRef<HTMLSpanElement>(null);
  useSpotlight(wordRef);

  return (
    <div aria-hidden className="@container mt-8 select-none md:mt-10">
      <div
        className={`flex justify-center h-[0.84em] overflow-clip text-[18cqw] leading-[0.9] whitespace-nowrap ${GeistPixelSquare.className}`}
      >
        <span ref={wordRef} className="group/word reveal-[slide-up] relative [--delay:250ms] [--duration:1.2s]">
          <span className="text-foreground/8">{NAME}</span>
          <span className="spotlight-text absolute inset-0 text-transparent opacity-0 transition-opacity duration-500 [--spotlight:var(--ribbon-end)] group-data-lit/word:opacity-100 motion-reduce:hidden">
            {NAME}
          </span>
        </span>
      </div>
    </div>
  );
}
