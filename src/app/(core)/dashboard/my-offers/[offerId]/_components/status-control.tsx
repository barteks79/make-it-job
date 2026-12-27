'use client';

import { useOptimistic, useTransition } from 'react';
import { changeStatus } from '../_actions/change-status';
import { unstable_rethrow } from 'next/navigation';
import { toast } from 'sonner';
import { CheckIcon, RotateCcwIcon, XIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { APPLICATION_STATUS_TONES, type ApplicationStatus } from '@/config/application-status';

type StatusControlProps = { applicationId: string; status: ApplicationStatus };

export function StatusControl({ applicationId, status: savedStatus }: StatusControlProps) {
  const [status, setStatus] = useOptimistic(savedStatus);
  const [isPending, startTransition] = useTransition();

  function handleChange(newStatus: ApplicationStatus) {
    startTransition(async () => {
      setStatus(newStatus);

      try {
        const { error } = await changeStatus(applicationId, newStatus);
        if (error) toast.error(error);
      } catch (error) {
        unstable_rethrow(error);
        toast.error('The status was not changed. Please try again.');
      }
    });
  }

  if (status === 'Pending')
    return (
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={isPending}
          onClick={() => handleChange('Rejected')}
          className="cursor-pointer"
        >
          <XIcon className="size-3.5" />
          Reject
        </Button>
        <Button
          size="sm"
          disabled={isPending}
          onClick={() => handleChange('Accepted')}
          className="cursor-pointer"
        >
          <CheckIcon className="size-3.5" />
          Accept
        </Button>
      </div>
    );

  return (
    <div className="flex items-center gap-1.5">
      <Badge variant="outline" className={APPLICATION_STATUS_TONES[status]}>
        <span className="sr-only">Application status: </span>
        {status}
      </Badge>
      <Button
        variant="ghost"
        size="sm"
        disabled={isPending}
        onClick={() => handleChange('Pending')}
        className="cursor-pointer"
      >
        <RotateCcwIcon className="size-3.5" />
        Undo
      </Button>
    </div>
  );
}
