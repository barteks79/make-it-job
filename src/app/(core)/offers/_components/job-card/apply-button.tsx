'use client';

import { useState, useTransition } from 'react';
import { applyForJob } from '@/lib/application/apply-for-job';
import { recordPostView } from '@/lib/post/record-post-view';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { CheckIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { CompanyMark } from '@/components/custom/company-mark';
import { ExperienceLevel } from './experience-level';
import { JobTagBadge, JobTypeBadge } from './job-tag-badge';
import { cn, formatSalary } from '@/lib/utils';
import type { Company, JobPost } from '@/db/schema';

type ApplyButtonProps = {
  post: Omit<JobPost, 'companyId'>;
  company: Pick<Company, 'name'>;
  isApplied: boolean;
  isSignedIn: boolean;
} & Pick<React.ComponentProps<typeof Button>, 'size' | 'className'>;

export function ApplyButton({
  post,
  company,
  isApplied,
  isSignedIn,
  size,
  className
}: ApplyButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleApply() {
    startTransition(async () => {
      const { error } = await applyForJob(post.id);

      if (error) {
        toast.error(error);
        return;
      }

      toast.success(`You applied to ${company.name}`, {
        description: post.position,
        action: { label: 'View', onClick: () => router.push('/dashboard/applications') }
      });

      // Closes together with the button changing to "Applied"
      startTransition(() => setIsOpen(false));
    });
  }

  // The dialog shows the offer too, and on small screens it is the only place that does
  function handleOpenChange(open: boolean) {
    if (open) recordPostView(post.id).catch(() => {});
    setIsOpen(open);
  }

  if (post.closedAt && !isApplied)
    return (
      <Button disabled variant="outline" size={size} className={className}>
        Closed
      </Button>
    );

  if (!isSignedIn)
    return (
      <Button asChild size={size} className={className}>
        <Link href="/sign-in">Apply</Link>
      </Button>
    );

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          size={size}
          variant={isApplied ? 'outline' : 'default'}
          disabled={isApplied}
          className={cn('cursor-pointer', className)}
        >
          {isApplied ? <CheckIcon className="size-3.5" /> : undefined}
          {isApplied ? 'Applied' : 'Apply'}
        </Button>
      </DialogTrigger>

      <DialogContent className="gap-5 bg-popover border-none shadow-raised rounded-xl">
        <DialogHeader className="flex-row items-center gap-3.5 pr-6 text-left">
          <CompanyMark name={company.name} className="size-12 text-lg rounded-xl" />

          <div className="flex flex-col gap-1 min-w-0">
            <DialogTitle className="leading-tight tracking-tight text-balance">
              {post.position}
            </DialogTitle>
            <DialogDescription>{company.name}</DialogDescription>
          </div>
        </DialogHeader>

        <p className="text-sm text-muted-foreground text-pretty">{post.description}</p>

        <dl className="flex flex-col py-2 -mx-6 px-6 border-y">
          <SummaryRow label="Annual salary">
            <span className="font-medium tabular-nums">{formatSalary(post.salary)}</span>
          </SummaryRow>
          <SummaryRow label="Type">
            <ul className="flex gap-1.5">
              <JobTypeBadge type={post.workType} />
              <JobTypeBadge type={post.jobType} />
            </ul>
          </SummaryRow>
          <SummaryRow label="Experience">
            <ExperienceLevel experience={post.experience} />
          </SummaryRow>
        </dl>

        <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
          {post.tags.map(tag => (
            <JobTagBadge key={tag}>{tag}</JobTagBadge>
          ))}
        </ul>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" className="cursor-pointer">
              Cancel
            </Button>
          </DialogClose>
          <Button disabled={isPending} onClick={handleApply} className="cursor-pointer">
            {isPending ? 'Sending...' : 'Send application'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SummaryRow({ label, children }: React.PropsWithChildren<{ label: string }>) {
  return (
    <div className="flex justify-between items-center gap-4 h-9 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
