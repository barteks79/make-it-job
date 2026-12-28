import { useTranslations } from 'next-intl';
import { APPLICATION_STATUS_TONES, type ApplicationStatus } from '@/config/application-status';
import { DEMO_APPLICATIONS, DEMO_FILTERS, DEMO_OFFERS, DEMO_SKILLS } from '@/config/pricing-story';

import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { OptionLabel } from '@/components/custom/option-label';
import { Spotlight } from '@/components/custom/spotlight';
import { CheckIcon, FileTextIcon, UserRoundIcon } from 'lucide-react';
import { DemoOfferCard } from './demo-offer-card';
import { cn } from '@/lib/utils';
import type { CSSProperties } from 'react';

// The places cards move between. `--head` is the height of the line above the list, `--row` of
// one card with the gap below it
const PLACES = {
  first: 'translate-y-(--head)',
  second: 'translate-y-[calc(var(--head)+var(--row))]',
  third: 'translate-y-[calc(var(--head)+var(--row)*2)]'
} as const;

const CARD = 'absolute inset-x-0 top-0';

// Three stages: the offers are filtered until one is left, a profile is sent to it, and it
// becomes the first application on the list. The chosen offer stays on the screen all the time
export function JourneyPicture() {
  const t = useTranslations('Pricing');

  return (
    <div
      aria-hidden
      className="glide relative isolate w-full max-w-md h-[calc(var(--head)+var(--row)*3)] mx-auto perspective-distant [--head:3.25rem] [--row:5.25rem] md:mx-0 lg:max-w-lg lg:mx-auto lg:[--row:5.75rem] at-1:delay-200 until-1:opacity-0 until-1:translate-y-16"
    >
      <div className="glide absolute inset-0 -z-10 rounded-full bg-primary/20 opacity-0 blur-[5rem] until-3:opacity-100 at-3:delay-1000" />
      <div className="glide absolute inset-0 -z-10 rounded-full bg-emerald-500/20 blur-[5rem] until-3:opacity-0 at-3:delay-1000" />

      <Filters />
      <OtherOffers />
      <Profile />
      <Applications />
      <ChosenOffer />

      <p className="absolute inset-x-0 top-full pt-1 text-xs text-center text-muted-foreground">
        {t('exampleOffers')}
      </p>
    </div>
  );
}

// Stage 1: the filters turn on one after another, and the offers that don't fit step back
function Filters() {
  const t = useTranslations('Pricing');

  return (
    <ul className="glide absolute top-0 left-0 flex gap-2 opacity-0 -translate-y-3 until-2:opacity-100 until-2:translate-y-0">
      {DEMO_FILTERS.map((filter, index) => (
        <li
          key={t(`journey.filters.${filter}`)}
          className="relative grid items-center h-8 px-3.5 rounded-full text-sm text-muted-foreground bg-card shadow-raised"
        >
          {t(`journey.filters.${filter}`)}
          <span
            className="glide-spring absolute inset-0 grid place-items-center rounded-full text-primary-foreground bg-primary until-1:opacity-0 until-1:scale-50 at-1:delay-(--delay)"
            style={{ '--delay': `${500 + index * 220}ms` } as CSSProperties}
          >
            {t(`journey.filters.${filter}`)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function OtherOffers() {
  const leaves = 'opacity-0 blur-xs until-2:opacity-100 until-2:blur-none until-2:translate-x-0';
  const stepsBack = 'at-1:opacity-35 at-1:scale-95 at-1:delay-[1300ms]';

  return (
    <>
      <div
        className={cn(
          'glide',
          CARD,
          PLACES.first,
          '-translate-x-24 -rotate-6 until-2:rotate-0',
          leaves,
          stepsBack
        )}
      >
        <DemoOfferCard offer={DEMO_OFFERS.backend} className="lg:p-5" />
      </div>
      <div
        className={cn(
          'glide',
          CARD,
          PLACES.third,
          'translate-x-24 rotate-6 until-2:rotate-0',
          leaves,
          stepsBack
        )}
      >
        <DemoOfferCard offer={DEMO_OFFERS.design} className="lg:p-5" />
      </div>
    </>
  );
}

// In the middle of the offers, then above the profile, then the first of the applications
function ChosenOffer() {
  return (
    <div
      className={cn(
        'glide',
        CARD,
        PLACES.first,
        'until-3:translate-y-0 until-2:translate-y-[calc(var(--head)+var(--row))]'
      )}
    >
      <DemoOfferCard offer={DEMO_OFFERS.frontend} className="lg:p-5">
        <ChosenOfferState />
      </DemoOfferCard>

      <span className="glide absolute inset-0 rounded-xl ring-2 ring-primary opacity-0 until-3:opacity-100 until-1:opacity-0 until-1:scale-105 at-1:delay-[1300ms]" />
      <span className="absolute inset-0 rounded-xl ring-2 ring-primary opacity-0 at-2:[animation:ripple_0.8s_ease-out_1.35s]" />
      <span className="glide absolute inset-0 rounded-xl ring-2 ring-emerald-500 until-3:opacity-0 at-3:delay-1000" />
      <span className="absolute inset-0 rounded-xl ring-2 ring-emerald-500 opacity-0 at-3:[animation:ripple_0.8s_ease-out_1.1s]" />
    </div>
  );
}

// "Apply" is pressed and turns into "Applied", later into the status of the application. The
// motion is on wrappers, because buttons and badges have transitions of their own
function ChosenOfferState() {
  const t = useTranslations('Pricing');

  return (
    <span className="grid justify-items-end items-center shrink-0 perspective-near *:[grid-area:1/1]">
      <span className="glide opacity-0 until-3:opacity-100 at-2:opacity-0 at-2:duration-200 at-2:delay-[1300ms] at-2:[animation:tap_0.35s_ease-in-out_1.1s]">
        <span className={buttonVariants({ size: 'sm' })}>{t('journey.picture.apply')}</span>
      </span>
      <span className="glide-spring opacity-0 scale-75 at-2:opacity-100 at-2:scale-100 at-2:delay-[1300ms]">
        <span className={buttonVariants({ size: 'sm', variant: 'outline' })}>
          <CheckIcon />
          {t('journey.picture.applied')}
        </span>
      </span>
      <span className="opacity-0 at-3:[animation:flip-away_0.9s_ease-in-out_0.15s_backwards]">
        <StatusBadge status="Pending" />
      </span>
      <span className="glide-spring until-3:opacity-0 until-3:scale-50 at-3:delay-[950ms]">
        <StatusBadge status="Accepted" />
      </span>
    </span>
  );
}

// Stage 2: comes from below and is sent to the offer above it
function Profile() {
  const t = useTranslations('Pricing');

  return (
    <div className="glide absolute inset-x-0 top-0 translate-y-(--head) scale-75 opacity-0 origin-top until-3:translate-y-[calc(var(--row)+1.5rem)] until-3:scale-100 at-2:opacity-100 at-2:delay-150 until-2:translate-y-[calc(var(--row)+9rem)]">
      <div className="absolute bottom-full left-9 w-0.5 h-9 lg:left-10 overflow-hidden">
        <span className="glide block size-full bg-primary/30 origin-bottom until-3:scale-y-100 until-2:scale-y-0 at-2:delay-500" />
        <span className="absolute inset-0 translate-y-full bg-linear-to-t from-transparent via-primary to-primary at-2:[animation:run-up_0.6s_ease-in_0.75s_backwards]" />
      </div>

      <div className="relative isolate flex flex-col gap-4 p-4 rounded-xl bg-card shadow-raised lg:p-5">
        <Spotlight />
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-10 shrink-0 rounded-full text-primary-foreground bg-primary">
            <UserRoundIcon className="size-4.5" />
          </span>
          <div className="flex flex-col flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{t('journey.picture.yourProfile')}</p>
            <p className="text-sm text-muted-foreground truncate">Frontend Developer</p>
          </div>
          <span className="flex items-center gap-1.5 h-7 px-2.5 rounded-md text-xs text-muted-foreground bg-secondary">
            <FileTextIcon className="size-3.5" />
            resume.pdf
          </span>
        </div>

        <ul className="flex flex-wrap gap-1.5">
          {DEMO_SKILLS.map((skill, index) => (
            <li
              key={skill}
              className="glide-spring until-2:opacity-0 until-2:scale-50 at-2:delay-(--delay)"
              style={{ '--delay': `${350 + index * 70}ms` } as CSSProperties}
            >
              <Badge variant="outline" className="font-normal bg-secondary">
                {skill}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Stage 3: the list the chosen offer joins
function Applications() {
  const t = useTranslations('Pricing');

  return (
    <>
      <div className="glide absolute inset-x-0 top-0 flex justify-between items-center h-8 text-sm until-3:opacity-0 until-3:-translate-y-3 at-3:delay-200">
        <p className="font-medium">{t('journey.picture.yourApplications')}</p>
        <p className="text-muted-foreground tabular-nums">{DEMO_APPLICATIONS.length + 1}</p>
      </div>

      {DEMO_APPLICATIONS.map(({ offer, status }, index) => (
        <div
          key={offer.position}
          className={cn(
            'glide',
            CARD,
            index === 0 ? PLACES.second : PLACES.third,
            'until-3:opacity-0 until-3:translate-y-[calc(var(--head)+var(--row)*3)] until-3:scale-95 at-3:delay-(--delay)'
          )}
          style={{ '--delay': `${250 + index * 120}ms` } as CSSProperties}
        >
          <DemoOfferCard offer={offer} className="lg:p-5">
            <StatusBadge status={status} />
          </DemoOfferCard>
        </div>
      ))}
    </>
  );
}

function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <Badge variant="outline" className={APPLICATION_STATUS_TONES[status]}>
      <OptionLabel group="status" value={status} />
    </Badge>
  );
}
