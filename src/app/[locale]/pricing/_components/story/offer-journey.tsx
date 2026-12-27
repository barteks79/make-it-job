import { useTranslations } from 'next-intl';
import { JOURNEY_STEPS } from '@/config/pricing-story';

import { JourneyPicture } from './journey-picture';
import { JourneyStage } from './journey-stage';
import { cn } from '@/lib/utils';

// Whole class names, so Tailwind can find them
const STEP_STYLES = [
  {
    item: 'at-1:opacity-100 at-1:translate-y-0 max-lg:at-1:duration-700 max-lg:at-1:delay-150',
    title: 'at-1:opacity-100',
    description: 'at-1:grid-rows-[1fr] at-1:opacity-100',
    column: 'until-1:scale-y-0',
    row: 'until-1:scale-x-0'
  },
  {
    item: 'at-2:opacity-100 at-2:translate-y-0 max-lg:at-2:duration-700 max-lg:at-2:delay-150',
    title: 'at-2:opacity-100',
    description: 'at-2:grid-rows-[1fr] at-2:opacity-100',
    column: 'until-2:scale-y-0',
    row: 'until-2:scale-x-0'
  },
  {
    item: 'at-3:opacity-100 at-3:translate-y-0 max-lg:at-3:duration-700 max-lg:at-3:delay-150',
    title: 'at-3:opacity-100',
    description: 'at-3:grid-rows-[1fr] at-3:opacity-100',
    column: 'until-3:scale-y-0',
    row: 'until-3:scale-x-0'
  }
] as const;

// Stays on the screen while the page is scrolled and shows, stage by stage, the way from an
// offer to an answer
export function OfferJourney() {
  const t = useTranslations('Pricing');

  return (
    <JourneyStage>
      <div className="flex flex-col justify-center gap-8 max-w-6xl mx-auto px-4 py-20 md:px-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-20 staged:sticky staged:top-0 staged:h-svh staged:pt-20 staged:pb-6">
        <div className="contents lg:flex lg:flex-col lg:gap-10">
          <h2 className="glide font-display text-3xl md:text-5xl font-medium tracking-[-0.035em] text-balance until-1:opacity-0 until-1:translate-y-10 until-1:blur-sm">
            {t('journey.title')}
          </h2>
          <JourneySteps />
        </div>

        <JourneyPicture />
      </div>
    </JourneyStage>
  );
}

function JourneySteps() {
  const t = useTranslations('Pricing');

  return (
    <div className="glide flex flex-col gap-5 order-1 lg:order-none at-1:delay-100 until-1:opacity-0 until-1:translate-y-10">
      <div aria-hidden className="hidden gap-1.5 staged:max-lg:flex">
        {STEP_STYLES.map(({ row }, index) => (
          <ProgressBar key={index} className="w-10 h-1" fillClassName={cn('origin-left', row)} />
        ))}
      </div>

      {/* On small screens only the current step is visible, all of them share one place */}
      <ol className="grid gap-6 max-lg:staged:*:[grid-area:1/1]">
        {JOURNEY_STEPS.map((step, index) => {
          const styles = STEP_STYLES[index];

          return (
            <li
              key={step}
              className={cn(
                'glide relative lg:pl-7 max-lg:staged:opacity-0 max-lg:staged:translate-y-4 max-lg:staged:duration-200',
                styles.item
              )}
            >
              <ProgressBar
                className="absolute inset-y-0 left-0 w-0.5 hidden lg:block"
                fillClassName={cn('origin-top', styles.column)}
              />

              <h3
                className={cn(
                  'glide text-lg md:text-xl font-semibold tracking-tight lg:staged:opacity-45',
                  styles.title
                )}
              >
                {t(`journey.steps.${step}.title`)}
              </h3>
              <div
                className={cn(
                  'glide grid lg:staged:grid-rows-[0fr] lg:staged:opacity-0',
                  styles.description
                )}
              >
                <p className="max-w-md min-h-0 overflow-hidden text-muted-foreground text-pretty">
                  <span className="block pt-1.5">{t(`journey.steps.${step}.description`)}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function ProgressBar({ className, fillClassName }: { className: string; fillClassName: string }) {
  return (
    <span aria-hidden className={cn('rounded-full bg-border overflow-hidden', className)}>
      <span className={cn('glide block size-full rounded-full bg-primary', fillClassName)} />
    </span>
  );
}
