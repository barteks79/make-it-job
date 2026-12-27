import { getFormatter, getTranslations } from 'next-intl/server';
import { type PostsWithCompanyT } from '@/lib/post/get-posts';
import { SummaryBar, SummaryItem } from './summary-bar';

export async function PostsSummary({ postsPromise }: { postsPromise: PostsWithCompanyT }) {
  const t = await getTranslations('Offers');
  const format = await getFormatter();
  const posts = await postsPromise;
  const salaries = posts.map(({ post }) => post.salary);
  const average = salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length;
  const remoteCount = posts.filter(({ post }) => post.workType === 'Remote').length;

  return (
    <SummaryBar>
      <SummaryItem label={t('summary.inView', { count: posts.length })}>{posts.length}</SummaryItem>

      {posts.length > 0 ? (
        <>
          <SummaryItem label={t('summary.averageSalary')}>
            {format.number(average, 'salary')}
          </SummaryItem>
          <SummaryItem label={t('summary.salaryRange')} className="hidden @min-[40rem]:flex">
            {format.number(Math.min(...salaries), 'salary')} –{' '}
            {format.number(Math.max(...salaries), 'salary')}
          </SummaryItem>
          <SummaryItem label={t('summary.remote')} className="hidden @min-[60rem]:flex">
            {remoteCount}
          </SummaryItem>
        </>
      ) : undefined}
    </SummaryBar>
  );
}
