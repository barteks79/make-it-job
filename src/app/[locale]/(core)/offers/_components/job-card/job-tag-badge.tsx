import type { JobType, WorkType } from '@/types/job-post';
import { TAG_TONES } from '@/config/tag-tones';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { OptionLabel } from '@/components/custom/option-label';
import { WORK_TYPES } from '@/config/offer-form';

const isWorkType = (type: JobType | WorkType): type is WorkType =>
  WORK_TYPES.some(workType => workType === type);

export function JobTagBadge({ children }: React.PropsWithChildren) {
  return (
    <li className="flex min-w-0">
      <Badge variant="outline" className="block max-w-full truncate font-normal bg-secondary">
        {children}
      </Badge>
    </li>
  );
}

export function JobTypeBadge({
  type,
  className
}: {
  type: JobType | WorkType;
  className?: string;
}) {
  return (
    <li className={cn('flex', className)}>
      <Badge variant="outline" className={cn('font-normal', TAG_TONES[type])}>
        {isWorkType(type) ? (
          <OptionLabel group="workType" value={type} />
        ) : (
          <OptionLabel group="jobType" value={type} />
        )}
      </Badge>
    </li>
  );
}
