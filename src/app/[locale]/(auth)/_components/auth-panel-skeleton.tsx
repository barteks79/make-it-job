import { Skeleton } from '@/components/ui/skeleton';
import { AuthPanel } from './auth-screen';

export function AuthPanelSkeleton() {
  return (
    <AuthPanel>
      <Skeleton className="h-17" />
      <Skeleton className="h-36" />
    </AuthPanel>
  );
}
