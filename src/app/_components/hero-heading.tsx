import { PixelWord } from './pixel-word';

const LETTER_DELAY = 45;

// The letters rise one after another, then the squares of "IT" fly in and form the word
export function HeroHeading() {
  return (
    <h1 className="font-display text-[clamp(3.75rem,10vw,8.75rem)] leading-[0.95] font-medium tracking-[-0.05em]">
      <span className="sr-only">Make IT your job.</span>
      <span aria-hidden className="block">
        <RisingWord word="Make" /> <PixelWord />
      </span>
      <span aria-hidden className="block">
        <RisingWord word="your" startAt={4} /> <RisingWord word="job." startAt={8} />
      </span>
    </h1>
  );
}

function RisingWord({ word, startAt = 0 }: { word: string; startAt?: number }) {
  return (
    // Cuts the letters off just below the line, where they come from
    <span className="inline-block whitespace-nowrap [clip-path:inset(-0.2em_-0.2em_-0.25em)]">
      {[...word].map((letter, index) => (
        <span
          key={index}
          className="arrive-[letter-rise] inline-block origin-bottom-left"
          style={{ '--delay': `${(startAt + index) * LETTER_DELAY}ms` } as React.CSSProperties}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}
