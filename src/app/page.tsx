import { Suspense } from 'react';
import { io } from 'next/cache';
import { getOfferSummaries } from '@/lib/post/get-offer-summaries';

import { GeistMono } from 'geist/font/mono';
import { GeistPixelSquare } from 'geist/font/pixel';

import { FloatingNavigation } from '@/components/custom/floating-navigation';
import { Reveal } from '@/components/custom/reveal';
import { ApplyingSection } from './_components/applying-section';
import { ClosingSection } from './_components/closing-section';
import { CompaniesSection } from './_components/companies-section';
import { JobFinder, JobFinderSkeleton } from './_components/job-finder';
import { LandingFooter } from './_components/landing-footer';
import { PixelWord } from './_components/pixel-word';
import { SalaryScale, SalaryScaleSkeleton } from './_components/salary-scale';
import { SignalRibbon } from './_components/signal-ribbon';

export default function HomePage() {
  return (
    // The body does not scroll, so this element does
    <div
      className={`relative flex-1 overflow-x-clip overflow-y-auto scroll-smooth motion-reduce:scroll-auto ${GeistMono.variable} ${GeistPixelSquare.variable}`}
    >
      <FloatingNavigation />

      <main>
        <section className="relative isolate -mt-20 pt-36 pb-24 md:pt-40 md:pb-32">
          <Reveal className="absolute inset-x-0 top-0 -z-10 h-240">
            <SignalRibbon
              shape="hero"
              className="reveal-[unroll] absolute inset-0 [--clip:inset(0_0_100%_0)] [--duration:2.2s]"
            />
          </Reveal>

          <div className="flex flex-col gap-10 max-w-7xl mx-auto px-4 md:gap-14 md:px-8">
            <header className="flex flex-col gap-6">
              <h1 className="text-[clamp(3.75rem,10vw,8.75rem)] leading-[0.92] font-semibold tracking-[-0.055em]">
                <span className="arrive block">
                  Make <PixelWord />
                </span>{' '}
                <span className="arrive block [--delay:100ms]">your job.</span>
              </h1>
              <p className="arrive max-w-md text-lg text-muted-foreground text-pretty [--delay:220ms]">
                Offers for developers, designers and engineers. Say what you want in one sentence
                and see who is hiring.
              </p>
            </header>

            <div className="arrive [--delay:340ms]">
              <Suspense fallback={<JobFinderSkeleton />}>
                <Finder />
              </Suspense>
            </div>
          </div>
        </section>

        <section
          id="salaries"
          className="flex flex-col gap-12 max-w-7xl mx-auto px-4 py-20 scroll-mt-16 md:gap-16 md:px-8 md:py-24"
        >
          <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end">
            <h2 className="reveal text-4xl font-semibold tracking-[-0.04em] text-balance md:text-6xl">
              Every offer shows the salary.
            </h2>
            <p className="reveal max-w-md text-lg text-muted-foreground text-pretty [--delay:120ms] lg:justify-self-end">
              A company can’t post a job without a number. These are the offers open now, placed by
              what they pay a year.
            </p>
          </Reveal>

          <Suspense fallback={<SalaryScaleSkeleton />}>
            <Salaries />
          </Suspense>
        </section>

        <ApplyingSection />
        <CompaniesSection />
        <ClosingSection />
      </main>

      <LandingFooter />
    </div>
  );
}

// The offers are read on request, so the app can be built without a database
async function Finder() {
  await io();
  return <JobFinder offers={await getOfferSummaries()} />;
}

async function Salaries() {
  await io();
  return <SalaryScale offers={await getOfferSummaries()} />;
}
