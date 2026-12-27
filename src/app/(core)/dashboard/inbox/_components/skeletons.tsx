import { Skeleton } from '@/components/ui/skeleton';
import { InboxFrame } from './inbox-frame';

export function InboxSkeleton() {
  return (
    <InboxFrame
      isConversationOpen={false}
      list={
        <>
          <div className="shrink-0 p-3 border-b">
            <Skeleton className="h-9 rounded-lg" /> {/* tabs */}
          </div>

          <ul className="flex flex-col gap-0.5 p-1.5">
            {Array.from({ length: 3 }).map((_, idx) => (
              <li key={idx} className="flex gap-3 px-2.5 py-3">
                <Skeleton className="size-9 shrink-0 rounded-lg" />
                <div className="flex flex-col flex-1 gap-2 pt-1">
                  <Skeleton className="w-24 h-3.5" />
                  <Skeleton className="w-40 h-3.5" />
                  <Skeleton className="w-full h-3.5" />
                </div>
              </li>
            ))}
          </ul>
        </>
      }
    />
  );
}

export function ConversationSkeleton() {
  return (
    <div className="flex flex-col flex-1">
      <div className="flex flex-col gap-2 px-4 @2xl:px-6 py-4 border-b">
        <Skeleton className="w-52 h-4" />
        <Skeleton className="w-36 h-3.5" />
      </div>

      <div className="flex gap-3 px-4 @2xl:px-6 py-5">
        <Skeleton className="size-9 shrink-0 rounded-lg" />
        <div className="flex flex-col flex-1 gap-2 max-w-prose pt-1">
          <Skeleton className="w-24 h-3.5" />
          <Skeleton className="w-full h-3.5" />
          <Skeleton className="w-full h-3.5" />
          <Skeleton className="w-2/3 h-3.5" />
        </div>
      </div>
    </div>
  );
}
