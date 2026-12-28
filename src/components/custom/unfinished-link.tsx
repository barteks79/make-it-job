'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

import { cn } from '@/lib/utils';

type UnfinishedLinkProps = React.ComponentProps<typeof TooltipTrigger> & {
  side?: React.ComponentProps<typeof TooltipContent>['side'];
};

// Stands in for a link to something that doesn't exist yet. It goes nowhere and says why.
// Radix opens tooltips on hover and focus only, so choosing the link opens it on touch screens
export function UnfinishedLink({ side, className, onClick, ...props }: UnfinishedLinkProps) {
  const t = useTranslations('Common');
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <Tooltip open={isOpen} onOpenChange={setIsOpen}>
      <TooltipTrigger
        ref={triggerRef}
        type="button"
        aria-disabled
        className={cn('text-left cursor-help', className)}
        {...props}
        // By default pressing a trigger closes its tooltip
        onPointerDown={event => event.preventDefault()}
        onClick={event => {
          onClick?.(event);
          event.preventDefault();
          setIsOpen(true);
        }}
      />
      <TooltipContent
        side={side}
        sideOffset={6}
        onPointerDownOutside={event => {
          if (triggerRef.current?.contains(event.target as Node)) event.preventDefault();
        }}
      >
        {t('unfinished')}
      </TooltipContent>
    </Tooltip>
  );
}
