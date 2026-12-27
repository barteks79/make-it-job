import { Skeleton } from '@/components/ui/skeleton';
import { AuthPanel } from '../../_components/auth-screen';

export function ProfileStepsSkeleton() {
  return (
    <>
      <AuthPanel>
        <Skeleton className="h-8" />
        <Skeleton className="h-17" />
        <Skeleton className="h-36" />
        <Skeleton className="h-10" />
      </AuthPanel>

      <div className="hidden flex-1 p-3 pl-0 lg:block">
        <div className="h-full rounded-2xl bg-sidebar shadow-raised" />
      </div>
    </>
  );
}
