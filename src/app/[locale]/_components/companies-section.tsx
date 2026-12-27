import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/custom/reveal';
import { Spotlight } from '@/components/custom/spotlight';
import { FileTextIcon } from 'lucide-react';

import { SAMPLE_CANDIDATE } from '@/config/landing';

export function CompaniesSection() {
  const t = useTranslations('Landing');

  return (
    <section id="companies" className="px-3 py-12 scroll-mt-12 md:px-6">
      <div className="relative isolate grid gap-12 max-w-7xl mx-auto px-5 pt-14 overflow-clip rounded-3xl text-white bg-primary md:px-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pt-20">
        <Spotlight className="[--glow:9%] [--spotlight:white]" />
        <Reveal className="absolute inset-x-0 bottom-0 -z-10 h-1/2 lg:h-full">
          <PixelField />
        </Reveal>

        <Reveal className="flex flex-col items-start gap-6 lg:pb-20">
          <h2 className="reveal font-display text-4xl font-medium tracking-[-0.035em] text-balance md:text-6xl">
            {t('companies.title')}
          </h2>
          <p className="reveal max-w-md text-lg text-white/85 text-pretty [--delay:120ms]">
            {t('companies.text')}
          </p>
          <div className="reveal flex flex-wrap gap-3 [--delay:240ms]">
            <Button asChild size="lg" className="text-neutral-900 bg-white shadow-none hover:bg-white/90">
              <Link href="/dashboard/new-offer">{t('companies.postOffer')}</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="hover:text-white hover:bg-white/15">
              <Link href="/pricing">{t('companies.seePlans')}</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal className="self-end">
          <CandidateCard />
        </Reveal>
      </div>
    </section>
  );
}

function CandidateCard() {
  const t = useTranslations('Landing');
  const { name, skills, resume } = SAMPLE_CANDIDATE;

  return (
    <figure
      aria-label={t('candidate.label')}
      className="reveal-[slide-up] relative isolate flex flex-col rounded-t-2xl bg-card text-foreground shadow-2xl [--delay:200ms] [--duration:1.1s]"
    >
      <Spotlight />
      <figcaption className="px-5 py-3 border-b text-sm text-muted-foreground">
        {t('candidate.caption')}
      </figcaption>

      <div className="flex flex-col gap-4 p-5">
        <span
          aria-hidden
          className="grid place-items-center size-16 rounded-xl font-pixel text-2xl text-white bg-primary"
        >
          {name
            .split(' ')
            .map(word => word.charAt(0))
            .join('')}
        </span>
        <div className="flex flex-col gap-1.5">
          <p className="text-lg font-semibold tracking-tight">{name}</p>
          <p className="text-sm text-muted-foreground text-pretty">{t('candidate.biography')}</p>
        </div>
        <ul aria-label={t('candidate.skills')} className="flex flex-wrap gap-1.5">
          {skills.map(skill => (
            <li key={skill} className="flex">
              <Badge variant="outline" className="font-normal bg-secondary">
                {skill}
              </Badge>
            </li>
          ))}
        </ul>
      </div>

      <p className="flex items-center gap-2 px-5 py-4 border-t text-sm text-muted-foreground">
        <FileTextIcon aria-hidden className="size-4 shrink-0" />
        {resume}
      </p>
    </figure>
  );
}

const FIELD_COLUMNS = 40;
const FIELD_ROWS = 18;

// Decoration: squares that grow towards the bottom right corner, away from the text
function PixelField() {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${FIELD_COLUMNS} ${FIELD_ROWS}`}
      preserveAspectRatio="xMaxYMax slice"
      className="size-full fill-ribbon-end"
    >
      {Array.from({ length: FIELD_COLUMNS * FIELD_ROWS }, (_, index) => {
        const column = index % FIELD_COLUMNS;
        const row = Math.floor(index / FIELD_COLUMNS);
        const wave = Math.sin(column * 0.55 + row * 0.3) * 0.12 + Math.cos(row * 0.8 - column * 0.2) * 0.1;
        const size = (column / FIELD_COLUMNS) * 0.9 + (row / FIELD_ROWS) * 0.55 - 0.72 + wave;

        return size > 0.08 ? (
          <rect
            key={index}
            x={(column + 0.5 - Math.min(size, 0.8) / 2).toFixed(3)}
            y={(row + 0.5 - Math.min(size, 0.8) / 2).toFixed(3)}
            width={Math.min(size, 0.8).toFixed(3)}
            height={Math.min(size, 0.8).toFixed(3)}
            className="reveal-[pop] origin-center transform-fill"
            style={{ '--delay': `${(column + row) * 18}ms` } as React.CSSProperties}
          />
        ) : undefined;
      })}
    </svg>
  );
}
