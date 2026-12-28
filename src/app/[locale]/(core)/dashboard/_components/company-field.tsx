'use client';

import { useTranslations } from 'next-intl';
import type { Control } from 'react-hook-form';
import { Link } from '@/i18n/navigation';

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

import { CompanyMark } from '@/components/custom/company-mark';
import type { TOfferInput } from '@/types/offer-schema';

export type OfferCompany = { id: string; name: string; logo: string | null };

type CompanyFieldProps = {
  control: Control<TOfferInput>;
  companies: OfferCompany[]; // the only one is chosen and can't be changed
};

export function CompanyField({ control, companies }: CompanyFieldProps) {
  const t = useTranslations('OfferForm');
  const onlyCompany = companies.length === 1 ? companies[0] : undefined;

  return (
    <FormField
      control={control}
      name="companyId"
      render={({ field: { value, onChange, onBlur, ref } }) => {
        const company = onlyCompany ?? companies.find(({ id }) => id === value);

        return (
          <FormItem>
            <FormLabel>{t('company.label')}</FormLabel>
            <Select
              value={company?.id ?? ''}
              onValueChange={onChange}
              disabled={Boolean(onlyCompany)}
            >
              <FormControl>
                <SelectTrigger
                  ref={ref}
                  onBlur={onBlur}
                  className="w-full rounded-lg data-[size=default]:h-11 disabled:opacity-80"
                >
                  {/* Without the children the name would show up only after the page loads its scripts */}
                  <SelectValue placeholder={t('choose')}>
                    {company ? <CompanyOption company={company} /> : undefined}
                  </SelectValue>
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {companies.map(option => (
                  <SelectItem key={option.id} value={option.id}>
                    <CompanyOption company={option} />
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormDescription>
              {t.rich('company.hint', {
                link: chunks => (
                  <Link
                    href={
                      onlyCompany
                        ? `/dashboard/my-companies/${onlyCompany.id}`
                        : '/dashboard/my-companies'
                    }
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    {chunks}
                  </Link>
                )
              })}
            </FormDescription>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}

function CompanyOption({ company: { name, logo } }: { company: OfferCompany }) {
  return (
    <>
      <CompanyMark name={name} logo={logo} className="size-6 rounded-md text-xs" />
      {name}
    </>
  );
}
