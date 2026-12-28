import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { Skeleton } from '@/components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { CompanyMark } from '@/components/custom/company-mark';
import { Reveal } from '@/components/custom/reveal';
import { Spotlight } from '@/components/custom/spotlight';

import { toLocalSalary } from '@/lib/salary';
import type { OfferSummary } from '@/lib/post/get-offer-summaries';
import type { AppLocale } from '@/i18n/routing';

const MAX_COLUMNS = 8;
const MAX_OFFERS_IN_COLUMN = 4;
const COLUMN_DELAY = 90; // milliseconds between the entrances of two columns
// In the currency of the language, see SALARY_UNITS
const COLUMN_WIDTHS: Readonly<Record<AppLocale, Readonly<number[]>>> = {
  en: [5_000, 10_000, 20_000, 25_000, 50_000, 100_000],
  pl: [1_000, 2_000, 2_500, 5_000, 10_000, 20_000, 50_000]
};

// Each column is a range of salaries and holds the offers that pay that much
export function SalaryScale({ offers }: { offers: OfferSummary[] }) {
  const t = useTranslations('Landing');
  const locale = useLocale();
  if (offers.length === 0) return <p className="text-muted-foreground">{t('salaries.empty')}</p>;

  const columns = getSalaryColumns(
    offers.map(offer => ({ ...offer, salary: toLocalSalary(offer.salary, locale) })),
    COLUMN_WIDTHS[locale]
  );

  return (
    <Reveal>
      <ol
        className="grid items-stretch min-h-56 md:min-h-80"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
      >
        {columns.map(({ from, offers: columnOffers }, index) => (
          <li
            key={from}
            aria-label={t('salaries.from', { amount: from })}
            className="relative isolate flex flex-col justify-between border-l last:border-r"
            style={{ '--delay': `${index * COLUMN_DELAY}ms` } as React.CSSProperties}
          >
            {columnOffers.length > 0 ? (
              <span
                aria-hidden
                className="reveal-[grow] absolute inset-0 -z-10 origin-bottom bg-linear-to-t from-primary/20 to-60% to-transparent"
              />
            ) : undefined}

            <ul className="flex flex-col flex-1 justify-end gap-2 p-1 md:p-2">
              {columnOffers.length > MAX_OFFERS_IN_COLUMN ? (
                <li className="reveal text-sm text-center text-muted-foreground tabular-nums">
                  +{columnOffers.length - MAX_OFFERS_IN_COLUMN}
                </li>
              ) : undefined}

              {columnOffers.slice(0, MAX_OFFERS_IN_COLUMN).map(offer => (
                <SalaryOffer key={offer.id} offer={offer} />
              ))}
            </ul>

            <p
              aria-hidden
              className="py-3 pl-1.5 border-t border-input bg-background font-code text-2xs text-muted-foreground tabular-nums md:pl-2 md:text-xs"
            >
              {t('salaries.thousands', { amount: from / 1000 })}
            </p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

// The salary is already in the currency of the page
function SalaryOffer({ offer }: { offer: OfferSummary }) {
  const t = useTranslations('Landing');
  const format = useFormatter();
  const salary = format.number(offer.salary, 'salary');
  const label = t('salaries.offer', {
    position: offer.position,
    company: offer.company,
    salary: offer.salary
  });

  return (
    <li className="reveal-[drop]">
      <Tooltip>
        <TooltipTrigger asChild>
          <Link
            href={`/offers?job=${offer.id}`}
            aria-label={label}
            className="relative isolate flex flex-col gap-6 items-center rounded-xl bg-card shadow-raised outline-none transition-transform duration-200 hover:-translate-y-1 focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none lg:items-stretch lg:p-3"
          >
            <Spotlight />
            <CompanyMark name={offer.company} logo={offer.companyLogo} className="w-full lg:w-9" />
            <span className="hidden flex-col gap-0.5 text-sm lg:flex">
              <span className="leading-tight text-muted-foreground">{offer.position}</span>
              <span className="font-medium tabular-nums">{salary}</span>
            </span>
          </Link>
        </TooltipTrigger>
        <TooltipContent sideOffset={6}>{label}</TooltipContent>
      </Tooltip>
    </li>
  );
}

export function SalaryScaleSkeleton() {
  return <Skeleton className="w-full h-56 rounded-xl md:h-80" />;
}

// Picks the narrowest ranges that still fit on the screen
function getSalaryColumns(offers: OfferSummary[], widths: Readonly<number[]>) {
  const salaries = offers.map(offer => offer.salary);
  const min = Math.min(...salaries);
  const max = Math.max(...salaries);

  const getCount = (width: number) => Math.floor(max / width) - Math.floor(min / width) + 1;
  const width =
    widths.find(columnWidth => getCount(columnWidth) <= MAX_COLUMNS) ??
    Math.ceil((max - min) / (MAX_COLUMNS - 1) / 100_000) * 100_000;
  const start = Math.floor(min / width) * width;

  return Array.from({ length: getCount(width) }, (_, index) => {
    const from = start + index * width;

    return {
      from,
      offers: offers.filter(({ salary }) => salary >= from && salary < from + width)
    };
  });
}
