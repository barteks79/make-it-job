import { getTranslations } from 'next-intl/server';
import { type PostsPage } from '@/lib/post/get-posts';
import { Salary } from '@/components/custom/salary';
import { SummaryBar, SummaryItem } from './summary-bar';

export async function PostsSummary({ postsPromise }: { postsPromise: Promise<PostsPage> }) {
  const t = await getTranslations('Offers');
  const { summary } = await postsPromise;

  return (
    <SummaryBar>
      <SummaryItem label={t('summary.inView', { count: summary.total })}>
        {summary.total}
      </SummaryItem>

      {summary.total > 0 ? (
        <>
          <SummaryItem label={t('summary.averageSalary')}>
            <Salary value={summary.averageSalary} />
          </SummaryItem>
          <SummaryItem label={t('summary.salaryRange')} className="hidden @min-[40rem]:flex">
            <Salary value={summary.minSalary} /> –{' '}
            <Salary value={summary.maxSalary} />
          </SummaryItem>
          <SummaryItem label={t('summary.remote')} className="hidden @min-[60rem]:flex">
            {summary.remote}
          </SummaryItem>
        </>
      ) : undefined}
    </SummaryBar>
  );
}
