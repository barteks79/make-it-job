import { useTranslations } from 'next-intl';

import { MAX_UNANSWERED_MESSAGES } from '@/config/inbox';
import { cn } from '@/lib/utils';

type MessageAllowanceProps = {
  used: number; // messages in a row without an answer
  recipient: string;
  className?: string;
};

// A bar with one part for each message that can be sent before the other side answers
export function MessageAllowance({ used, recipient, className }: MessageAllowanceProps) {
  const t = useTranslations('Inbox');
  const left = Math.max(MAX_UNANSWERED_MESSAGES - used, 0);

  return (
    <div role="status" className={cn('flex items-center gap-2.5 min-w-0', className)}>
      <span aria-hidden className="flex gap-1 shrink-0">
        {Array.from({ length: MAX_UNANSWERED_MESSAGES }, (_, idx) => (
          <span
            key={idx}
            className={cn(
              'w-5 h-1.5 rounded-full transition-colors',
              left > 1 ? 'bg-primary/15 dark:bg-primary/25' : 'bg-amber-500/20',
              { 'bg-primary dark:bg-primary': idx < used && left > 1 },
              { 'bg-amber-500 dark:bg-amber-400': idx < used && left <= 1 }
            )}
          />
        ))}
      </span>

      <p className="text-xs text-muted-foreground text-pretty">
        {left > 0
          ? t('allowance.left', { count: left, name: recipient })
          : t('allowance.none', { limit: MAX_UNANSWERED_MESSAGES, name: recipient })}
      </p>
    </div>
  );
}
