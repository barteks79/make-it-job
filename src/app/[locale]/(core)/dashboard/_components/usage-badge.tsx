import { useTranslations } from 'next-intl';
import { CircleAlertIcon, TriangleAlertIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { USAGE_TONES, type UsageStatus } from '@/config/usage-status';

export function UsageBadge({ status }: { status: UsageStatus }) {
  const t = useTranslations('Usage');
  if (status === 'ok') return undefined;

  return (
    <Badge variant="outline" className={USAGE_TONES[status].badge}>
      {status === 'reached' ? <CircleAlertIcon aria-hidden /> : <TriangleAlertIcon aria-hidden />}
      {status === 'reached' ? t('badge.reached') : t('badge.near')}
    </Badge>
  );
}
