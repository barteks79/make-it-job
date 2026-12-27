'use client';

import { useTranslations } from 'next-intl';
import { useOffersView } from '@/hooks/use-offers-view';
import { type OffersView } from '@/config/offers-view';
import { LayoutGridIcon, Rows3Icon } from 'lucide-react';
import { cn } from '@/lib/utils';

const VIEW_OPTIONS = [
  { value: 'table', icon: Rows3Icon },
  { value: 'cards', icon: LayoutGridIcon }
] as const;

export function ViewSwitch({ savedView }: { savedView: OffersView }) {
  const t = useTranslations('Offers');
  const { view, setView } = useOffersView(savedView);

  return (
    <div
      role="group"
      aria-label={t('view.label')}
      className="flex gap-0.5 h-7.5 p-0.5 rounded-full bg-raised shadow-raised"
    >
      {VIEW_OPTIONS.map(({ value, icon: Icon }) => (
        <button
          key={value}
          type="button"
          title={t(`view.${value}`)}
          aria-label={t(`view.${value}`)}
          aria-pressed={view === value}
          onClick={() => setView(value)}
          className={cn(
            'grid place-items-center w-8 rounded-full text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 cursor-pointer',
            { 'text-foreground bg-sidebar-accent': view === value }
          )}
        >
          <Icon className="size-3.5" />
        </button>
      ))}
    </div>
  );
}
