'use client';

import { useTranslations } from 'next-intl';
import { useController, type Control, type FieldErrors } from 'react-hook-form';

import { Checkbox } from '@/components/ui/checkbox';
import { FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OptionLabel } from '@/components/custom/option-label';

import { routing, type AppLocale } from '@/i18n/routing';
import type { TOfferInput } from '@/types/offer-schema';

type LanguageFieldProps = {
  control: Control<TOfferInput>;
  onAdd: (language: AppLocale) => void;
  onFirstChange: (language: AppLocale) => void;
};

// The offer is written in at least one language, so the last one can't be turned off
export function LanguageField({ control, onAdd, onFirstChange }: LanguageFieldProps) {
  const { field } = useController({ control, name: 'languages' });
  const languages = field.value;

  function handleChange(language: AppLocale, isChecked: boolean) {
    const newLanguages = isChecked
      ? [...languages, language]
      : languages.filter(value => value !== language);

    field.onChange(newLanguages);
    if (isChecked) onAdd(language);
    if (newLanguages[0] !== languages[0]) onFirstChange(newLanguages[0]);
  }

  return (
    <FormField
      control={control}
      name="languages"
      render={() => (
        <FormItem>
          <div className="grid gap-3 @md:grid-cols-2">
            {routing.locales.map(language => {
              const isChecked = languages.includes(language);

              return (
                <label
                  key={language}
                  className="flex items-center gap-2.5 h-10 px-3.5 rounded-lg shadow-raised text-sm transition-colors cursor-pointer hover:bg-accent/50 has-data-[state=checked]:bg-accent"
                >
                  <Checkbox
                    checked={isChecked}
                    disabled={isChecked && languages.length === 1}
                    onCheckedChange={checked => handleChange(language, checked === true)}
                    className="disabled:opacity-100"
                  />
                  <OptionLabel group="language" value={language} />
                </label>
              );
            })}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

type LanguageTabsProps = {
  languages: AppLocale[];
  selected: AppLocale;
  onSelect: (language: AppLocale) => void;
  errors: FieldErrors<TOfferInput>['texts'];
};

export function LanguageTabs({ languages, selected, onSelect, errors }: LanguageTabsProps) {
  const t = useTranslations('OfferForm');

  return (
    <Tabs value={selected} onValueChange={value => onSelect(value as AppLocale)}>
      <TabsList aria-label={t('language.tabs')}>
        {routing.locales
          .filter(language => languages.includes(language))
          .map(language => (
            <TabsTrigger key={language} value={language} className="px-3 cursor-pointer">
              <OptionLabel group="language" value={language} />
              {errors?.[language] ? (
                <span className="size-1.5 rounded-full bg-destructive">
                  <span className="sr-only">{t('language.hasErrors')}</span>
                </span>
              ) : undefined}
            </TabsTrigger>
          ))}
      </TabsList>
    </Tabs>
  );
}
