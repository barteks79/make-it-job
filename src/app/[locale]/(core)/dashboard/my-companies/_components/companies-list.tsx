import { useTranslations } from 'next-intl';
import type { CompanyUsage } from '@/lib/company/get-company-usage';
import type { OwnedCompany } from '@/lib/company/get-owned-companies';
import { Link } from '@/i18n/navigation';
import { PencilIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { CompanyMark } from '@/components/custom/company-mark';

export function CompaniesList({ usage }: { usage: CompanyUsage }) {
  const t = useTranslations('MyCompanies');
  const { plan, limit, companies, activeCompanies } = usage;

  return (
    <>
      <ul className="@container flex flex-col rounded-xl bg-card shadow-raised divide-y divide-border">
        {companies.map(company => (
          <CompaniesListItem
            key={company.id}
            company={company}
            isActive={activeCompanies.includes(company)}
          />
        ))}
      </ul>

      {companies.length > limit ? (
        <p className="text-sm text-muted-foreground text-pretty">
          {t('inactive.text', { plan: plan.name, limit })}
        </p>
      ) : undefined}
    </>
  );
}

function CompaniesListItem({ company, isActive }: { company: OwnedCompany; isActive: boolean }) {
  const t = useTranslations('MyCompanies');
  const { id, name, logo, description, offers, openOffers } = company;

  return (
    <li className="relative flex items-start gap-4 px-4 md:px-5 py-4 first:rounded-t-xl last:rounded-b-xl transition-colors hover:bg-accent/50">
      <CompanyMark name={name} logo={logo} className="size-12 rounded-xl text-lg" />

      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="font-medium wrap-anywhere">
            {/* The link covers the whole row */}
            <Link
              href={`/dashboard/my-companies/${id}`}
              className="outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:ring-2 focus-visible:after:ring-ring/60"
            >
              {name}
            </Link>
          </h3>
          {isActive ? undefined : (
            <Badge variant="outline" className="text-muted-foreground bg-secondary">
              {t('inactive.badge')}
            </Badge>
          )}
        </div>

        <p className="max-w-2xl text-sm text-muted-foreground text-pretty line-clamp-2 wrap-anywhere">
          {description || t('noDescription')}
        </p>
        <p className="text-sm text-muted-foreground">
          {offers > 0 ? t('offers', { open: openOffers, count: offers }) : t('noOffers')}
        </p>
      </div>

      <span
        aria-hidden
        className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground"
      >
        <PencilIcon className="size-3.5" />
        <span className="hidden @lg:inline">{t('edit.action')}</span>
      </span>
    </li>
  );
}

export function CompaniesListSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center h-9">
        <Skeleton className="w-32 h-5" />
      </div>
      <div className="flex items-start gap-4 px-4 md:px-5 py-4 rounded-xl bg-card shadow-raised">
        <Skeleton className="size-12 shrink-0 rounded-xl" />
        <div className="flex flex-col flex-1 gap-2.5 min-w-0">
          <Skeleton className="w-40 max-w-full h-5" />
          <Skeleton className="w-80 max-w-full h-4" />
          <Skeleton className="w-24 h-4" />
        </div>
      </div>
    </div>
  );
}
