import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';

// The words light up one after another, from the bottom of the screen to its middle
export function FreeStatement() {
  const t = useTranslations('Pricing');
  const sentences = t('freeStatement').split('\n');
  const wordCount = sentences.join(' ').split(' ').length;

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-10 pt-16 pb-24 md:pt-20 md:pb-40 lg:pt-16 md:staged:-mt-[8svh] lg:staged:-mt-[16svh]">
      <p className="scene font-display text-4xl md:text-7xl font-medium tracking-[-0.045em] [--phase:cover]">
        {sentences.map((sentence, index) => {
          const wordsBefore = sentences.slice(0, index).join(' ').split(' ').filter(Boolean);

          return (
            <span key={sentence} className="block text-balance">
              {sentence.split(' ').map((word, wordIndex) => (
                <span
                  key={wordIndex}
                  className="scene-[light-up]"
                  style={getWordStyle((wordsBefore.length + wordIndex) / wordCount)}
                >
                  {word}{' '}
                </span>
              ))}
            </span>
          );
        })}
      </p>
    </section>
  );
}

// `progress` is the part of the words that come before, from 0 to 1
function getWordStyle(progress: number) {
  const from = 18 + progress * 26;
  return { '--from': `${from.toFixed(1)}%`, '--to': `${(from + 6).toFixed(1)}%` } as CSSProperties;
}
