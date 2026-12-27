import type { Experience } from '@/types/job-post';
import { cn } from '@/lib/utils';
import { OptionLabel } from '@/components/custom/option-label';

const LEVELS: Readonly<Experience[]> = ['Junior', 'Mid', 'Senior'];
const BAR_HEIGHTS: Readonly<string[]> = ['h-1.5', 'h-2.5', 'h-3.5'];

export function ExperienceLevel({
  experience,
  className
}: {
  experience: Experience;
  className?: string;
}) {
  const level = LEVELS.indexOf(experience);

  return (
    <span className={cn('inline-flex items-center gap-2 text-sm', className)}>
      <span aria-hidden="true" className="flex items-end gap-0.5">
        {BAR_HEIGHTS.map((height, idx) => (
          <span
            key={height}
            className={cn('w-1 rounded-full', height, idx <= level ? 'bg-foreground' : 'bg-input')}
          />
        ))}
      </span>
      <OptionLabel group="experience" value={experience} />
    </span>
  );
}
