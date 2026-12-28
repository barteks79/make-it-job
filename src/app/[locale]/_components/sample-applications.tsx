'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { CompanyLogo } from '@/components/custom/company-mark';
import { OptionLabel } from '@/components/custom/option-label';
import { RelativeDate } from '@/components/custom/relative-date';
import { Salary } from '@/components/custom/salary';
import { SlidingTabsList } from '@/components/custom/sliding-tabs-list';
import { Spotlight } from '@/components/custom/spotlight';

import { APPLICATION_STATUSES, APPLICATION_STATUS_TONES } from '@/config/application-status';
import { SAMPLE_APPLICATIONS, type SampleApplication } from '@/config/landing';
import { TAG_TONES } from '@/config/tag-tones';
import { cn } from '@/lib/utils';

const TABS = ['All', ...APPLICATION_STATUSES] as const;
type Tab = (typeof TABS)[number];

// Works like the list in the dashboard, but on made-up applications
export function SampleApplications() {
  const t = useTranslations('Landing');
  const tOptions = useTranslations('Options');
  const [tab, setTab] = useState<Tab>('All');

  const isVisible = ({ status }: SampleApplication) => tab === 'All' || status === tab;

  return (
    <figure aria-label={t('applying.example')} className="reveal relative isolate">
      <div
        aria-hidden
        className="absolute inset-x-8 -bottom-8 -z-10 h-2/3 rounded-full bg-linear-to-r from-primary to-ribbon-end opacity-20 blur-3xl dark:opacity-30"
      />

      <Tabs
        value={tab}
        onValueChange={value => setTab(value as Tab)}
        className="relative isolate gap-0 overflow-clip rounded-3xl bg-card shadow-raised"
      >
        <Spotlight />

        <div className="flex flex-wrap justify-between items-center gap-3 p-4 md:px-6 md:py-5">
          <figcaption className="text-sm text-muted-foreground">{t('applying.caption')}</figcaption>
          <SlidingTabsList
            tabs={TABS}
            getLabel={value => tOptions(value === 'All' ? 'all' : `status.${value}`)}
            selected={tab}
            className="w-full sm:w-fit"
          />
        </div>

        <TabsContent value={tab}>
          {/* All rows stay here and only change places, so the list can move smoothly */}
          <ul className="relative h-80">
            {SAMPLE_APPLICATIONS.map((application, index) => (
              <SampleApplicationRow
                key={application.company}
                application={application}
                isVisible={isVisible(application)}
                position={SAMPLE_APPLICATIONS.slice(0, index).filter(isVisible).length}
                delay={300 + index * 130}
              />
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </figure>
  );
}

type SampleApplicationRowProps = {
  application: SampleApplication;
  isVisible: boolean;
  position: number; // the number of visible rows above
  delay: number; // of the entrance, in milliseconds
};

function SampleApplicationRow({
  application,
  isVisible,
  position,
  delay
}: SampleApplicationRowProps) {
  const t = useTranslations('Landing');
  const { position: jobPosition, company, logo, salary, workType, daysAgo, status } = application;

  return (
    <li
      aria-hidden={!isVisible}
      className={cn(
        'reveal-[slide-in] absolute inset-x-0 top-0 flex items-center gap-3 h-20 px-4 border-t transition-[transform,opacity] ease-out motion-reduce:transition-none md:gap-4 md:px-6',
        isVisible ? 'opacity-100 duration-450' : 'opacity-0 duration-250 pointer-events-none'
      )}
      style={
        {
          '--delay': `${delay}ms`,
          transform: `translateY(${position * 100}%) scale(${isVisible ? 1 : 0.96})`
        } as React.CSSProperties
      }
    >
      <CompanyLogo src={logo} className="size-10" />

      <div className="flex flex-col flex-1 min-w-0">
        <p className="font-medium truncate">{jobPosition}</p>
        <p className="text-sm text-muted-foreground truncate">
          {company} · {t('applying.applied')} <RelativeDate daysAgo={daysAgo} />
        </p>
      </div>

      <Badge
        variant="outline"
        className={cn('hidden font-normal sm:inline-flex', TAG_TONES[workType])}
      >
        <OptionLabel group="workType" value={workType} />
      </Badge>
      <p className="hidden w-18 text-sm font-medium text-right tabular-nums sm:block">
        <Salary value={salary} writtenIn="en" />
      </p>
      {/* The status comes last, like the answer of a company */}
      <p
        className="reveal-[pop] flex justify-end w-18 [--duration:500ms]"
        style={{ '--delay': `${delay + 650}ms` } as React.CSSProperties}
      >
        <Badge variant="outline" className={APPLICATION_STATUS_TONES[status]}>
          <OptionLabel group="status" value={status} />
        </Badge>
      </p>
    </li>
  );
}
