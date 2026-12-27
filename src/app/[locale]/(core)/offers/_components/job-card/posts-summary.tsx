import { getFormatter, getTranslations } from 'next-intl/server';
import { type PostsPage } from '@/lib/post/get-posts';
import { SummaryBar, SummaryItem } from './summary-bar';

export async function PostsSummary({ postsPromise }: { postsPromise: Promise<PostsPage> }) {
  const t = await getTranslations('Offers');
  const format = await getFormatter();
  const { summary } = await postsPromise;

  return (
    <SummaryBar>
      <SummaryItem label={t('summary.inView', { count: summary.total })}>
        {summary.total}
      </SummaryItem>

      {summary.total > 0 ? (
        <>
          <SummaryItem label={t('summary.averageSalary')}>
            {format.number(summary.averageSalary, 'salary')}
          </SummaryItem>
          <SummaryItem label={t('summary.salaryRange')} className="hidden @min-[40rem]:flex">
            {format.number(summary.minSalary, 'salary')} –{' '}
            {format.number(summary.maxSalary, 'salary')}
          </SummaryItem>
          <SummaryItem label={t('summary.remote')} className="hidden @min-[60rem]:flex">
            {summary.remote}
          </SummaryItem>
        </>
      ) : undefined}
    </SummaryBar>
  );
}
