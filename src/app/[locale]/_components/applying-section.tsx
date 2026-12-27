import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/custom/reveal';
import { SampleApplications } from './sample-applications';

import { APPLYING_FEATURES } from '@/config/landing';

export function ApplyingSection() {
  const t = useTranslations('Landing');

  return (
    <section
      id="applying"
      className="grid grid-cols-[minmax(0,1fr)] gap-12 max-w-7xl mx-auto px-4 py-20 scroll-mt-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-20"
    >
      <Reveal className="flex flex-col gap-10">
        <h2 className="reveal font-display text-4xl font-medium tracking-[-0.035em] text-balance md:text-6xl">
          {t('applying.title')}
        </h2>

        <dl className="flex flex-col gap-6">
          {APPLYING_FEATURES.map((id, index) => (
            <div
              key={id}
              className="reveal flex flex-col gap-1"
              style={{ '--delay': `${(index + 1) * 120}ms` } as React.CSSProperties}
            >
              <dt className="text-lg font-medium tracking-tight">
                {t(`applying.features.${id}.title`)}
              </dt>
              <dd className="max-w-md text-muted-foreground text-pretty">
                {t(`applying.features.${id}.text`)}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="self-center">
        <SampleApplications />
      </Reveal>
    </section>
  );
}
