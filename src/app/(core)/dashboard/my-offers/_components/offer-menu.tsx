'use client';

import { useState, useTransition } from 'react';
import { setOfferClosed } from '../_actions/set-offer-closed';
import { unstable_rethrow } from 'next/navigation';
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

type OfferMenuProps = {
  offerId: string;
  position: string;
  isClosed: boolean;
  className?: string;
};

export function OfferMenu({ offerId, position, isClosed, className }: OfferMenuProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleChange(shouldClose: boolean) {
    startTransition(async () => {
      try {
        const { error } = await setOfferClosed(offerId, shouldClose);
        if (error) {
          toast.error(error);
          return;
        }

        toast.success(shouldClose ? 'Offer closed' : 'Offer opened again', {
          description: position
        });
      } catch (error) {
        unstable_rethrow(error);
        toast.error('The offer was not changed. Please try again.');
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
            aria-label={`Actions for ${position}`}
            className={cn('size-7.5 cursor-pointer', className)}
          >
            {isPending ? <Spinner /> : <EllipsisIcon />}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" sideOffset={6} className="min-w-44">
          <DropdownLink href={`/dashboard/my-offers/${offerId}/edit`}>
            <PencilIcon />
            Edit
          </DropdownLink>

          {/* The offer details are visible only on screens this wide */}
          <DropdownLink href={`/offers?job=${offerId}`} className="hidden xl:flex">
            <EyeIcon />
            See as a candidate
          </DropdownLink>

          <DropdownMenuSeparator />

          {isClosed ? (
            <DropdownMenuItem disabled={isPending} onSelect={() => handleChange(false)}>
              <RotateCcwIcon />
              Open again
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem disabled={isPending} onSelect={() => setIsConfirming(true)}>
              <ArchiveIcon />
              Close offer
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={isConfirming} onOpenChange={setIsConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Close this offer?</AlertDialogTitle>
            <AlertDialogDescription>
              {position} will disappear from the list of offers and nobody new can apply. You keep
              the applications and messages, and you can open the offer again at any time. It still
              counts towards the limit of your plan.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <Button disabled={isPending} onClick={() => handleChange(true)}>
              {isPending ? <Spinner /> : undefined}
              Close offer
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
