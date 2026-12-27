import type { CSSProperties } from 'react';

import { APPLICATION_STATUS_TONES } from '@/config/application-status';
import { DEMO_OFFERS, JOURNEY_STEPS } from '@/config/pricing-story';

import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Spotlight } from '@/components/custom/spotlight';
import { CheckIcon, FileTextIcon, InboxIcon, UserRoundIcon } from 'lucide-react';
import { DemoOfferCard } from './demo-offer-card';
import { cn } from '@/lib/utils';

// Stays on the screen while the page is scrolled and shows the way from an offer to an answer
export function OfferJourney() {
  return (
    <section className="scene overflow-x-clip scroll-motion:h-[340svh] scroll-motion:-mt-[12svh]">
      <div className="flex flex-col justify-center gap-8 max-w-6xl mx-auto px-4 py-20 md:px-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-20 scroll-motion:sticky scroll-motion:top-0 scroll-motion:h-svh scroll-motion:pt-20 scroll-motion:pb-6">
        <div className="contents lg:flex lg:flex-col lg:gap-10">
          <h2 className="scene-enter font-display text-3xl md:text-5xl font-medium tracking-[-0.035em] text-balance">
            From an offer to an answer
          </h2>
          <JourneySteps />
        </div>

        <JourneyPicture />
      </div>
    </section>
  );
}

function JourneySteps() {
  return (
    <div className="scene-enter relative order-1 lg:order-none lg:pl-7">
      <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 rounded-full bg-border hidden lg:block">
        <span className="block h-full rounded-full bg-primary origin-top scene-[grow]" />
      </span>

      {/* On small screens only the active step is visible, all of them share one place */}
      <ol className="grid gap-6 lg:gap-9 lg:[--idle:0.35] max-lg:scroll-motion:*:[grid-area:1/1]">
        {JOURNEY_STEPS.map(({ title, description, from, to }) => (
          <li
            key={title}
            className="flex flex-col gap-1.5 scene-[spotlight]"
            style={{ '--from': `${from}%`, '--to': `${to}%` } as CSSProperties}
          >
            <h3 className="text-lg md:text-xl font-semibold tracking-tight">{title}</h3>
            <p className="max-w-md text-muted-foreground text-pretty">{description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function JourneyPicture() {
  return (
    <div aria-hidden className="scene-enter relative isolate w-full max-w-md lg:max-w-lg mx-auto md:mx-0 lg:mx-auto">
      <div className="absolute inset-0 -z-10 rounded-full bg-primary/20 opacity-0 blur-[5rem] scene-[vanish] [--from:80%] [--to:92%]" />
      <div className="absolute inset-0 -z-10 rounded-full bg-emerald-500/20 blur-[5rem] scene-[appear] [--from:80%] [--to:92%]" />

      <div className="grid gap-7 lg:gap-11 *:col-start-1">
        <DemoOfferCard
          offer={DEMO_OFFERS.backend}
          className="row-start-1 lg:p-5 opacity-0 scene-[step-aside] [--from:8%] [--to:36%] [--shift:-2rem]"
        />
        <JourneyCard
          icon={UserRoundIcon}
          title="Your profile"
          description="Bio, skills and resume"
          className="row-start-1 scene-[appear] [--from:36%] [--to:44%] [--shift:-3rem]"
        >
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <FileTextIcon className="size-3.5" />
            resume.pdf
          </span>
        </JourneyCard>

        <div className="relative row-start-2">
          <Connector className="[--from:43%] [--to:49%]" />
          <DemoOfferCard offer={DEMO_OFFERS.frontend} className="lg:p-5">
            <ApplyPicture />
          </DemoOfferCard>
          <span className="absolute inset-0 rounded-xl ring-2 ring-primary scene-[appear] [--from:12%] [--to:18%] [--scale:1.05]" />
        </div>

        <DemoOfferCard
          offer={DEMO_OFFERS.design}
          className="row-start-3 lg:p-5 opacity-0 scene-[step-aside] [--from:8%] [--to:36%] [--shift:2rem]"
        />
        <div className="relative row-start-3 scene-[appear] [--from:66%] [--to:73%] [--shift:3rem]">
          <Connector className="[--from:66%] [--to:73%]" />
          <JourneyCard icon={InboxIcon} title="Your application" description="Frontend Developer">
            <StatusPicture />
          </JourneyCard>
        </div>
      </div>
    </div>
  );
}

type JourneyCardProps = React.PropsWithChildren<{
  icon: typeof InboxIcon;
  title: string;
  description: string;
  className?: string;
}>;

function JourneyCard({ icon: Icon, title, description, className, children }: JourneyCardProps) {
  return (
    <div className={cn('relative isolate flex items-center gap-3 p-4 lg:p-5 rounded-xl bg-card shadow-raised', className)}>
      <Spotlight />
      <span className="grid place-items-center size-10 shrink-0 rounded-lg bg-raised shadow-raised">
        <Icon className="size-4" />
      </span>
      <div className="flex flex-col flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{title}</p>
        <p className="text-sm text-muted-foreground truncate">{description}</p>
      </div>
      {children}
    </div>
  );
}

// Fills the gap above a card
function Connector({ className }: { className: string }) {
  return (
    <span
      className={cn(
        'absolute bottom-full left-9 lg:left-10 w-0.5 h-7 lg:h-11 bg-primary origin-top scene-[grow]',
        className
      )}
    />
  );
}

// "Apply" is pressed and turns into "Applied"
function ApplyPicture() {
  return (
    <span className="grid shrink-0 *:[grid-area:1/1] scene-[press] [--from:49%] [--to:55%]">
      <span
        className={cn(
          buttonVariants({ size: 'sm' }),
          'opacity-0 scene-[vanish] [--from:52%] [--to:54%]'
        )}
      >
        Apply
      </span>
      <span
        className={cn(
          buttonVariants({ size: 'sm', variant: 'outline' }),
          'scene-[appear] [--from:52%] [--to:54%]'
        )}
      >
        <CheckIcon />
        Applied
      </span>
    </span>
  );
}

function StatusPicture() {
  return (
    <span className="grid justify-items-end shrink-0 *:[grid-area:1/1]">
      <Badge
        variant="outline"
        className={cn(
          APPLICATION_STATUS_TONES.Pending,
          'opacity-0 scene-[vanish] [--from:82%] [--to:85%]'
        )}
      >
        Pending
      </Badge>
      <Badge
        variant="outline"
        className={cn(
          APPLICATION_STATUS_TONES.Accepted,
          'scene-[appear] [--from:83%] [--to:88%] [--scale:1.6]'
        )}
      >
        Accepted
      </Badge>
    </span>
  );
}
