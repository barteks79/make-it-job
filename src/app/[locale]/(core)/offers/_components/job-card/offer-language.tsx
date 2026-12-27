import { useLocale, useTranslations } from 'next-intl';

import type { AppLocale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

type OfferLanguageProps = { language: AppLocale; className?: string };

// Shows up only on offers that were not written in the language of the page
export function OfferLanguage({ language, className }: OfferLanguageProps) {
  const t = useTranslations('Offers');
  if (language === useLocale()) return undefined;

  return (
    <span
      title={t(`onlyIn.${language}`)}
      className={cn(
        'shrink-0 px-1 rounded border border-input text-2xs font-medium text-muted-foreground uppercase',
        className
      )}
    >
      <span aria-hidden>{language}</span>
      <span className="sr-only">{t(`onlyIn.${language}`)}</span>
    </span>
  );
}
