'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useController, type Control } from 'react-hook-form';

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  useFormField
} from '@/components/ui/form';

import { Input } from '@/components/ui/input';
import { EXAMPLE_SALARY } from '@/config/salary';
import { useErrorMessage } from '@/hooks/use-error-message';
import { parseSalary, toLocalSalary, toYearlyDollars } from '@/lib/salary';
import { getSalaryError, type TOfferInput } from '@/types/offer-schema';
import type { AppLocale } from '@/i18n/routing';

type SalaryFieldProps = {
  control: Control<TOfferInput>;
  language: AppLocale; // opened in the tabs, decides about the currency
  otherLanguage: AppLocale | undefined;
};

// One salary for all languages of the offer. The form keeps the amount as it was typed, together
// with the language it was typed in, so opening another tab and coming back does not change it
export function SalaryField({ control, language, otherLanguage }: SalaryFieldProps) {
  const t = useTranslations('OfferForm');
  const format = useFormatter();
  const { field: typedIn } = useController({ control, name: 'salaryLanguage' });

  return (
    <FormField
      control={control}
      name="salary"
      render={({ field: { value, onChange, ...field } }) => {
        const yearlySalary = toYearlyDollars(parseSalary(value), typedIn.value);
        const isConverted = typedIn.value !== language && yearlySalary > 0;

        return (
          <FormItem>
            <FormLabel>{t(`conditions.salary.${language}`)}</FormLabel>
            <FormControl>
              <Input
                {...field}
                value={isConverted ? String(toLocalSalary(yearlySalary, language)) : value}
                onChange={event => {
                  typedIn.onChange(language);
                  onChange(event);
                }}
                inputMode="numeric"
                placeholder={format.number(toLocalSalary(EXAMPLE_SALARY, language))}
                className="md:text-sm"
              />
            </FormControl>
            {otherLanguage && yearlySalary > 0 ? (
              <FormDescription>
                {t(`conditions.otherSalary.${otherLanguage}`, {
                  amount: toLocalSalary(yearlySalary, otherLanguage)
                })}
              </FormDescription>
            ) : undefined}
            <SalaryMessage language={language} />
          </FormItem>
        );
      }}
    />
  );
}

// The limits are given in the currency of the opened tab, also when it was opened after the error
function SalaryMessage({ language }: { language: AppLocale }) {
  const { error, formMessageId } = useFormField();
  const getMessage = useErrorMessage();
  if (!error) return undefined;

  return (
    <p id={formMessageId} className="text-destructive text-sm">
      {getMessage(getSalaryError(language))}
    </p>
  );
}
