'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { CompanyMark } from '@/components/custom/company-mark';
import { Spotlight } from '@/components/custom/spotlight';
import { ArrowRightIcon } from 'lucide-react';

import { FINDER_OPTIONS, type FinderField } from '@/config/landing';
import { formatSalary } from '@/lib/utils';
import type { OfferSummary } from '@/lib/post/get-offer-summaries';

const VISIBLE_OFFERS = 3;

// Positions of the chosen options in FINDER_OPTIONS
type Choice = Record<FinderField, number>;

const INITIAL_CHOICE: Choice = { experience: 0, workType: 1, jobType: 0, minSalary: 0 };

export function JobFinder({ offers }: { offers: OfferSummary[] }) {
  const [choice, setChoice] = useState(INITIAL_CHOICE);

  const matchingOffers = offers.filter(offer => isMatching(offer, choice));
  const hasMatches = matchingOffers.length > 0;
  const address = getOffersAddress(choice);

  function getWordProps(field: FinderField) {
    return {
      options: FINDER_OPTIONS[field].map(option => option.label),
      selected: choice[field],
      onSelect: (index: number) => setChoice(current => ({ ...current, [field]: index }))
    };
  }

  return (
    <section
      aria-label="Find a job"
      className="relative isolate grid rounded-3xl bg-card/85 shadow-raised backdrop-blur-2xl lg:grid-cols-[1.15fr_1fr]"
    >
      <Spotlight hasPixels />

      <div className="flex flex-col justify-between gap-8 p-5 md:p-8">
        <p className="text-2xl leading-[1.65] font-medium tracking-tight text-muted-foreground md:text-[2rem] md:leading-[1.6]">
          I want <FinderWord label="Experience" {...getWordProps('experience')} />, working{' '}
          <FinderWord label="Work type" {...getWordProps('workType')} />,{' '}
          <FinderWord label="Job type" {...getWordProps('jobType')} />, for{' '}
          <FinderWord label="Annual salary" {...getWordProps('minSalary')} />.
        </p>

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button asChild size="lg">
            <Link href={hasMatches ? address : '/offers'}>
              {hasMatches ? 'Open these offers' : 'Browse all offers'}
              <ArrowRightIcon />
            </Link>
          </Button>
          <code className="font-code text-xs text-muted-foreground">
            {/* A long address breaks into lines between the filters */}
            {address.split(/(?=&)/).map(part => (
              <Fragment key={part}>
                <wbr />
                {part}
              </Fragment>
            ))}
          </code>
        </div>
      </div>

      <div className="flex flex-col border-t lg:border-t-0 lg:border-l">
        <p
          aria-live="polite"
          className="flex items-baseline gap-3 px-5 pt-5 pb-4 text-sm text-muted-foreground md:px-6"
        >
          <span className="font-pixel text-5xl leading-none text-foreground tabular-nums">
            {matchingOffers.length}
          </span>
          {matchingOffers.length === 1 ? 'offer matches' : 'offers match'}
        </p>

        {/* As tall as a full list, so the page does not jump when the sentence changes */}
        <div className="min-h-52">
          {hasMatches ? (
            <ul>
              {matchingOffers.slice(0, VISIBLE_OFFERS).map(offer => (
                <FinderOffer key={offer.id} offer={offer} />
              ))}
            </ul>
          ) : (
            <p className="px-5 py-4 text-muted-foreground text-pretty border-t md:px-6">
              Nobody is hiring for exactly this today. Try a different work type or a lower salary.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function FinderWord({
  label,
  options,
  selected,
  onSelect
}: {
  label: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <Select value={String(selected)} onValueChange={value => onSelect(Number(value))}>
      <SelectTrigger
        aria-label={label}
        className="inline-flex gap-1.5 px-3 py-0 align-baseline text-[length:inherit] leading-[1.35] text-foreground rounded-xl data-[size=default]:h-auto [&_svg]:size-5"
      >
        <SelectValue>{options[selected]}</SelectValue>
      </SelectTrigger>

      <SelectContent>
        {options.map((option, index) => (
          <SelectItem key={option} value={String(index)} className="text-base">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function FinderOffer({ offer }: { offer: OfferSummary }) {
  return (
    <li className="border-t animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none">
      <Link
        href={`/offers?job=${offer.id}`}
        className="flex items-center gap-3 h-17 px-5 outline-none transition-colors hover:bg-accent/60 focus-visible:bg-accent md:px-6"
      >
        <CompanyMark name={offer.company} />
        <span className="flex flex-col flex-1 min-w-0 text-sm">
          <span className="font-medium truncate">{offer.position}</span>
          <span className="text-muted-foreground truncate">
            {offer.company} · {offer.workType}
          </span>
        </span>
        <span className="text-sm font-medium tabular-nums">{formatSalary(offer.salary)}</span>
      </Link>
    </li>
  );
}

export function JobFinderSkeleton() {
  return (
    <div className="grid rounded-3xl bg-card/85 shadow-raised lg:grid-cols-[1.15fr_1fr]">
      <div className="flex flex-col gap-5 p-5 md:p-8">
        <Skeleton className="w-4/5 h-9" />
        <Skeleton className="w-full h-9" />
        <Skeleton className="w-3/5 h-9" />
      </div>
      <div className="h-71 border-t lg:border-t-0 lg:border-l" />
    </div>
  );
}

function getOption<T>(options: Readonly<{ value?: T; param?: string }[]>, index: number) {
  return options[index];
}

function isMatching(offer: OfferSummary, choice: Choice) {
  const experience = getOption(FINDER_OPTIONS.experience, choice.experience).value;
  const workType = getOption(FINDER_OPTIONS.workType, choice.workType).value;
  const jobType = getOption(FINDER_OPTIONS.jobType, choice.jobType).value;
  const minSalary = getOption(FINDER_OPTIONS.minSalary, choice.minSalary).value;

  return (
    (!experience || offer.experience === experience) &&
    (!workType || offer.workType === workType) &&
    (!jobType || offer.jobType === jobType) &&
    (!minSalary || offer.salary >= minSalary)
  );
}

function getOffersAddress(choice: Choice) {
  const params = [
    getOption(FINDER_OPTIONS.experience, choice.experience).param,
    getOption(FINDER_OPTIONS.workType, choice.workType).param,
    getOption(FINDER_OPTIONS.jobType, choice.jobType).param,
    getOption(FINDER_OPTIONS.minSalary, choice.minSalary).param
  ].filter(param => param !== undefined);

  return params.length > 0 ? `/offers?${params.join('&')}` : '/offers';
}
