import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { GeistPixelSquare } from 'geist/font/pixel';

import { funnelDisplay } from '@/config/fonts';
import { Button } from '@/components/ui/button';
import { FloatingNavigation } from '@/components/custom/floating-navigation';

export default function NotFoundPage() {
  const t = useTranslations('NotFound');

  return (
    <div className={`flex flex-col flex-1 overflow-y-auto ${funnelDisplay.variable}`}>
      <FloatingNavigation />

      <main className="flex flex-col flex-1 justify-center items-center gap-6 px-4 py-20 text-center">
        <p
          aria-hidden
          className={`text-8xl leading-none text-primary md:text-9xl dark:text-ribbon-end ${GeistPixelSquare.className}`}
        >
          404
        </p>
        <h1 className="font-display text-3xl font-medium tracking-[-0.03em] text-balance">
          {t('title')}
        </h1>
        <p className="max-w-sm text-muted-foreground text-pretty">
          {t('text')}
        </p>
        <Button asChild size="lg">
          <Link href="/offers">{t('browseOffers')}</Link>
        </Button>
      </main>
    </div>
  );
}
