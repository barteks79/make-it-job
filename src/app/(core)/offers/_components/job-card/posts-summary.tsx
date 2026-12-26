import { type PostsWithCompanyT } from '@/lib/post/get-posts';
import { formatSalary } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export async function PostsSummary({ postsPromise }: { postsPromise: PostsWithCompanyT }) {
  const posts = await postsPromise;
  const salaries = posts.map(({ post }) => post.salary);
  const average = salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length;
  const remoteCount = posts.filter(({ post }) => post.workType === 'Remote').length;

  return (
    <SummaryBar>
      <SummaryItem label={posts.length === 1 ? 'offer in view' : 'offers in view'}>
        {posts.length}
      </SummaryItem>

      {posts.length > 0 ? (
        <>
          <SummaryItem label="average salary">{formatSalary(average)}</SummaryItem>
          <SummaryItem label="salary range" className="hidden @min-[40rem]:flex">
            {formatSalary(Math.min(...salaries))} – {formatSalary(Math.max(...salaries))}
          </SummaryItem>
          <SummaryItem label="fully remote" className="hidden @min-[60rem]:flex">
            {remoteCount}
          </SummaryItem>
        </>
      ) : undefined}
    </SummaryBar>
  );
}

export function PostsSummarySkeleton() {
  return (
    <SummaryBar>
      {Array.from({ length: 2 }).map((_, idx) => (
        <li key={idx} className="flex flex-1 items-center px-5 md:px-6">
          <Skeleton className="w-28 h-3.5" />
        </li>
      ))}
    </SummaryBar>
  );
}

function SummaryBar({ children }: React.PropsWithChildren) {
  return (
    <ul className="flex shrink-0 h-11 text-xs bg-background border-t divide-x divide-border">
      {children}
    </ul>
  );
}

function SummaryItem({
  label,
  className = 'flex',
  children
}: React.PropsWithChildren<{ label: string; className?: string }>) {
  return (
    <li className={`${className} flex-1 items-center gap-1.5 px-5 md:px-6 whitespace-nowrap`}>
      <span className="font-medium tabular-nums">{children}</span>
      <span className="text-muted-foreground">{label}</span>
    </li>
  );
}
