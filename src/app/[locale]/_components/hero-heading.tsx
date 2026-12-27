import { Fragment } from 'react';
import { useTranslations } from 'next-intl';

import { PixelWord } from './pixel-word';

const LETTER_DELAY = 45;

// The letters rise one after another, then the squares of "IT" fly in and form the word
export function HeroHeading() {
  const t = useTranslations('Landing');
  const wordsBefore = t('hero.beforeIt').split(' ');
  const wordsAfter = t('hero.afterIt').split(' ');
  const lettersBefore = t('hero.beforeIt').length;

  return (
    <h1 className="font-display text-[clamp(3.75rem,10vw,8.75rem)] leading-[0.95] font-medium tracking-[-0.05em]">
      <span className="sr-only">{`${t('hero.beforeIt')} IT ${t('hero.afterIt')}`}</span>
      <span aria-hidden className="block">
        <RisingWords words={wordsBefore} /> <PixelWord />
      </span>
      <span aria-hidden className="block">
        <RisingWords words={wordsAfter} startAt={lettersBefore} />
      </span>
    </h1>
  );
}

function RisingWords({ words, startAt = 0 }: { words: string[]; startAt?: number }) {
  return words.map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? ' ' : undefined}
      <RisingWord word={word} startAt={startAt + words.slice(0, index).join('').length} />
    </Fragment>
  ));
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
