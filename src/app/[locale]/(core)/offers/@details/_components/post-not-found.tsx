'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

export function PostNotFound() {
  const t = useTranslations('Offers');
  const router = useRouter();

  return (
    <div className="flex flex-col justify-center items-center gap-1 h-full w-3/4 mx-auto">
      <h4 className="text-xl font-semibold font-geist">{t('missing.title')}</h4>
      <p className="text-center text-balance text-base text-muted-foreground tracking-tight">
        {t('missing.text')}
      </p>

      <Button
        variant="secondary"
        className="mt-3 px-8 cursor-pointer"
        onClick={() => router.back()}
      >
        {t('missing.back')}
      </Button>
    </div>
  );
}
