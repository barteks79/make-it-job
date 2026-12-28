'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useWatch, type Control } from 'react-hook-form';

import { CompanyMark } from '@/components/custom/company-mark';
import { ExperienceLevel } from '../../offers/_components/job-card/experience-level';
import { JobTagBadge, JobTypeBadge } from '../../offers/_components/job-card/job-tag-badge';

import { SALARY_UNITS } from '@/config/salary';
import { parseSalary, toLocalSalary, toYearlyDollars } from '@/lib/salary';
import { splitLines, type TOfferInput } from '@/types/offer-schema';
import type { AppLocale } from '@/i18n/routing';
import type { OfferCompany } from './company-field';

type OfferPreviewProps = {
  control: Control<TOfferInput>;
  company: OfferCompany | undefined; // not chosen yet
  language: AppLocale;
};

export function OfferPreview({ control, company, language }: OfferPreviewProps) {
  const t = useTranslations('OfferForm');
  const format = useFormatter();
  const offer = useWatch({ control });

  const companyName = company?.name ?? t('preview.company');
  const yearlySalary = toYearlyDollars(
    parseSalary(offer.salary ?? ''),
    offer.salaryLanguage ?? language
  );
  const texts = offer.texts?.[language];
  const tags = offer.tags ?? [];

  return (
    <aside
      aria-label={t('preview.label')}
      className="flex flex-col rounded-xl bg-card shadow-raised @4xl:sticky @4xl:top-6"
    >
      <p className="px-5 py-3 border-b text-sm text-muted-foreground">{t('preview.title')}</p>

      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center gap-3.5">
          <CompanyMark
            name={companyName}
            logo={company?.logo}
            className="size-12 text-lg rounded-xl"
          />
          <div className="flex flex-col min-w-0">
            <h2 className="text-lg font-semibold tracking-tight wrap-anywhere">
              {texts?.position?.trim() || t('preview.position')}
            </h2>
            <p className="text-sm text-muted-foreground wrap-anywhere">{companyName}</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-pretty wrap-anywhere">
          {texts?.description?.trim() || t('preview.summary')}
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
        <PreviewRow label={t(`preview.salary.${language}`)}>
          {yearlySalary ? (
            <span className="font-medium tabular-nums">
              {format.number(toLocalSalary(yearlySalary, language), SALARY_UNITS[language].currency)}
            </span>
          ) : undefined}
        </PreviewRow>
        <PreviewRow label={t('preview.experience')}>
          {offer.experience ? <ExperienceLevel experience={offer.experience} /> : undefined}
        </PreviewRow>
        <PreviewRow label={t('preview.location')}>{offer.location?.trim() || undefined}</PreviewRow>
      </dl>

      <PreviewList title={t('preview.about')} items={splitLines(texts?.information ?? '')} />
      <PreviewList
        title={t('preview.requirements')}
        items={splitLines(texts?.requirements ?? '')}
      />
    </aside>
  );
}

function PreviewRow({ label, children }: React.PropsWithChildren<{ label: string }>) {
  const t = useTranslations('OfferForm');

  return (
    <div className="flex justify-between items-center gap-4 min-h-9">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right wrap-anywhere">
        {children ?? <span className="text-muted-foreground">{t('preview.notSet')}</span>}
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
