'use client';

import { useState, useTransition } from 'react';
import { setOfferClosed } from '../_actions/set-offer-closed';
import { unstable_rethrow } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

import { ArchiveIcon, EllipsisIcon, EyeIcon, PencilIcon, RotateCcwIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import DropdownLink from '@/components/custom/dropdown-link';
import { cn } from '@/lib/utils';
import { errorMessage } from '@/lib/error-message';
import { useErrorMessage } from '@/hooks/use-error-message';

type OfferMenuProps = {
  offerId: string;
  position: string;
  isClosed: boolean;
  className?: string;
};

export function OfferMenu({ offerId, position, isClosed, className }: OfferMenuProps) {
  const t = useTranslations('MyOffers');
  const getMessage = useErrorMessage();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleChange(shouldClose: boolean) {
    startTransition(async () => {
      try {
        const { error } = await setOfferClosed(offerId, shouldClose);
        if (error) {
          toast.error(getMessage(error));
          return;
        }

        toast.success(shouldClose ? t('menu.closed') : t('menu.opened'), {
          description: position
        });
      } catch (error) {
        unstable_rethrow(error);
        toast.error(getMessage(errorMessage('offerNotChanged')));
      }

      startTransition(() => setIsConfirming(false));
    });
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            aria-label={t('menu.label', { position })}
            className={cn('size-7.5 cursor-pointer', className)}
          >
            {isPending ? <Spinner /> : <EllipsisIcon />}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" sideOffset={6} className="min-w-44">
          <DropdownLink href={`/dashboard/my-offers/${offerId}/edit`}>
            <PencilIcon />
            {t('edit')}
          </DropdownLink>

          {/* The offer details are visible only on screens this wide */}
          <DropdownLink href={`/offers?job=${offerId}`} className="hidden xl:flex">
            <EyeIcon />
            {t('menu.view')}
          </DropdownLink>

          <DropdownMenuSeparator />

          {isClosed ? (
            <DropdownMenuItem disabled={isPending} onSelect={() => handleChange(false)}>
              <RotateCcwIcon />
              {t('menu.open')}
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem disabled={isPending} onSelect={() => setIsConfirming(true)}>
              <ArchiveIcon />
              {t('menu.close')}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={isConfirming} onOpenChange={setIsConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('menu.confirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>{t('menu.confirmText', { position })}</AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>{t('cancel')}</AlertDialogCancel>
            <Button disabled={isPending} onClick={() => handleChange(true)}>
              {isPending ? <Spinner /> : undefined} {t('menu.close')}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
