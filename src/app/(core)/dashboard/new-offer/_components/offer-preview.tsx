'use client';

import { useWatch, type Control } from 'react-hook-form';

import { CompanyMark } from '@/components/custom/company-mark';
import { ExperienceLevel } from '../../../offers/_components/job-card/experience-level';
import { JobTagBadge, JobTypeBadge } from '../../../offers/_components/job-card/job-tag-badge';

import { formatSalary } from '@/lib/utils';
import { parseSalary, splitLines, type TOfferInput } from '@/types/offer-schema';

type OfferPreviewProps = {
  control: Control<TOfferInput>;
  companyName: string | undefined;
};

export function OfferPreview({ control, companyName }: OfferPreviewProps) {
  const offer = useWatch({ control });

  const company = companyName ?? (offer.companyName?.trim() || 'Your company');
  const salary = parseSalary(offer.salary ?? '');
  const tags = offer.tags ?? [];

  return (
    <aside
      aria-label="Offer preview"
      className="flex flex-col rounded-xl bg-card shadow-raised @4xl:sticky @4xl:top-6"
    >
      <p className="px-5 py-3 border-b text-sm text-muted-foreground">Preview for candidates</p>

      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center gap-3.5">
          <CompanyMark name={company} className="size-12 text-lg rounded-xl" />
          <div className="flex flex-col min-w-0">
            <h2 className="text-lg font-semibold tracking-tight wrap-anywhere">
              {offer.position?.trim() || 'Your position'}
            </h2>
            <p className="text-sm text-muted-foreground wrap-anywhere">{company}</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-pretty wrap-anywhere">
          {offer.description?.trim() || 'A short description will show up here.'}
        </p>

        {offer.workType || offer.jobType || tags.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {offer.workType ? <JobTypeBadge type={offer.workType} /> : undefined}
            {offer.jobType ? <JobTypeBadge type={offer.jobType} /> : undefined}
            {tags.map(tag => (
              <JobTagBadge key={tag}>{tag}</JobTagBadge>
            ))}
          </ul>
        ) : undefined}
      </div>

      <dl className="flex flex-col px-5 py-2 border-t text-sm">
        <PreviewRow label="Annual salary">
          {salary ? (
            <span className="font-medium tabular-nums">{formatSalary(salary)}</span>
          ) : undefined}
        </PreviewRow>
        <PreviewRow label="Experience">
          {offer.experience ? <ExperienceLevel experience={offer.experience} /> : undefined}
        </PreviewRow>
        <PreviewRow label="Location">{offer.location?.trim() || undefined}</PreviewRow>
      </dl>

      <PreviewList title="About the job" items={splitLines(offer.information ?? '')} />
      <PreviewList title="Requirements" items={splitLines(offer.requirements ?? '')} />
    </aside>
  );
}

function PreviewRow({ label, children }: React.PropsWithChildren<{ label: string }>) {
  return (
    <div className="flex justify-between items-center gap-4 min-h-9">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right wrap-anywhere">
        {children ?? <span className="text-muted-foreground">Not set</span>}
      </dd>
    </div>
  );
}

function PreviewList({ title, items }: { title: string; items: string[] }) {
  return items.length > 0 ? (
    <section className="flex flex-col gap-2.5 px-5 py-4 border-t">
      <h3 className="text-sm font-medium">{title}</h3>
      <ul className="flex flex-col gap-1.5 pl-4 list-disc marker:text-input">
        {items.map(item => (
          <li key={item} className="text-sm text-muted-foreground text-pretty wrap-anywhere">
            {item}
          </li>
        ))}
      </ul>
    </section>
  ) : undefined;
}
