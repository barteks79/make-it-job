import { type PostsWithCompanyT } from '@/lib/post/get-posts';
import { formatSalary } from '@/lib/utils';
import { SummaryBar, SummaryItem } from './summary-bar';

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
