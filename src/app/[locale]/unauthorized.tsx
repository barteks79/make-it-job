import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { FloatingNavigation } from '@/components/custom/floating-navigation';
import { StatusScreen } from '@/components/custom/status-screen';

// Shown when the session has ended, without a session cookie proxy.ts goes to the sign-in page
export default function UnauthorizedPage() {
  const t = useTranslations('Unauthorized');

  return (
    <div className="flex flex-col flex-1 overflow-y-auto">
      <FloatingNavigation />
      <main className="flex flex-col flex-1">
        <StatusScreen digits={[4, 0, 1]} title={t('title')} text={t('text')}>
          <Button asChild size="lg">
            <Link href="/sign-in">{t('signIn')}</Link>
          </Button>
        </StatusScreen>
      </main>
    </div>
  );
}
