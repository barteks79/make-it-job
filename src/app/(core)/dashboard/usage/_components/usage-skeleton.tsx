import { Skeleton } from '@/components/ui/skeleton';
import { FormSection } from '../../_components/form-section';

export function UsageSkeleton() {
  return (
    <>
      <FormSection title="Plan" description="What your account can use.">
        <Skeleton className="w-64 max-w-full h-11" />
      </FormSection>

      <FormSection title="Job posts">
        <Skeleton className="w-28 h-8" />
        <Skeleton className="h-2 rounded-full" />
        <Skeleton className="w-48 h-7.5" />
      </FormSection>

      <FormSection title="Applications" description="Free and unlimited on every plan.">
        <Skeleton className="w-32 h-8" />
      </FormSection>
    </>
  );
}
