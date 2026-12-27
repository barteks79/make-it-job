import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CompanyMark } from '@/components/custom/company-mark';

import { APPLICATION_STATUSES, APPLICATION_STATUS_TONES } from '@/config/application-status';
import { APPLYING_FEATURES, SAMPLE_APPLICATIONS, type SampleApplication } from '@/config/landing';
import { TAG_TONES } from '@/config/tag-tones';
import { cn, formatSalary } from '@/lib/utils';

const TABS = ['All', ...APPLICATION_STATUSES] as const;

export function ApplyingSection() {
  return (
    <section
      id="applying"
      className="grid grid-cols-[minmax(0,1fr)] gap-12 max-w-7xl mx-auto px-4 py-20 scroll-mt-16 md:px-8 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-20"
    >
      <div className="flex flex-col gap-10">
        <h2 className="text-4xl font-semibold tracking-[-0.04em] text-balance md:text-6xl">
          All your applications in one list.
        </h2>

        <dl className="flex flex-col gap-6">
          {APPLYING_FEATURES.map(({ title, text }) => (
            <div key={title} className="flex flex-col gap-1">
              <dt className="text-lg font-medium tracking-tight">{title}</dt>
              <dd className="max-w-md text-muted-foreground text-pretty">{text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <SampleApplications />
    </section>
  );
}

// Works like the list in the dashboard, but on made-up applications
function SampleApplications() {
  return (
    <figure aria-label="Example list of applications" className="relative isolate self-center">
      <div
        aria-hidden
        className="absolute inset-x-8 -bottom-8 -z-10 h-2/3 rounded-full bg-linear-to-r from-primary to-ribbon-end opacity-20 blur-3xl dark:opacity-30"
      />

      <Tabs defaultValue="All" className="gap-0 rounded-3xl bg-card shadow-raised">
        <div className="flex flex-wrap justify-between items-center gap-3 p-4 md:px-6 md:py-5">
          <figcaption className="text-sm text-muted-foreground">Example applications</figcaption>
          <TabsList className="w-full sm:w-fit">
            {TABS.map(tab => (
              <TabsTrigger key={tab} value={tab} className="cursor-pointer sm:px-3">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {TABS.map(tab => (
          // As tall as the whole list, so the page does not jump when the tab changes
          <TabsContent key={tab} value={tab} className="min-h-80">
            <ul>
              {SAMPLE_APPLICATIONS.filter(({ status }) => tab === 'All' || status === tab).map(
                application => (
                  <SampleApplicationRow key={application.company} application={application} />
                )
              )}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </figure>
  );
}

function SampleApplicationRow({ application }: { application: SampleApplication }) {
  const { position, company, salary, workType, applied, status } = application;

  return (
    <li className="scroll-rise flex items-center gap-3 h-20 px-4 border-t md:gap-4 md:px-6">
      <CompanyMark name={company} className="size-10" />

      <div className="flex flex-col flex-1 min-w-0">
        <p className="font-medium truncate">{position}</p>
        <p className="text-sm text-muted-foreground truncate">
          {company} · Applied {applied}
        </p>
      </div>

      <Badge
        variant="outline"
        className={cn('hidden font-normal sm:inline-flex', TAG_TONES[workType])}
      >
        {workType}
      </Badge>
      <p className="hidden w-18 text-sm font-medium text-right tabular-nums sm:block">
        {formatSalary(salary)}
      </p>
      <p className="flex justify-end w-18">
        <Badge variant="outline" className={APPLICATION_STATUS_TONES[status]}>
          {status}
        </Badge>
      </p>
    </li>
  );
}
