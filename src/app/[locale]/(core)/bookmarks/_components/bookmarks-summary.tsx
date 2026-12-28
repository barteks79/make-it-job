import { useTranslations } from 'next-intl';
import { SummaryBar, SummaryItem } from '../../offers/_components/job-card/summary-bar';
import { Salary } from '@/components/custom/salary';
import { type OfferItemProps } from '../../offers/_components/job-card/offer-item';

export function BookmarksSummary({ offers }: { offers: OfferItemProps[] }) {
  const t = useTranslations('Bookmarks');
  const salaries = offers.map(({ post }) => post.salary);
  const average = salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length;
  const appliedCount = offers.filter(({ isApplied }) => isApplied).length;

  return (
    <SummaryBar>
      <SummaryItem label={t('saved', { count: offers.length })}>{offers.length}</SummaryItem>
      <SummaryItem label={t('applied')}>{appliedCount}</SummaryItem>
      <SummaryItem label={t('averageSalary')} className="hidden @min-[40rem]:flex">
        <Salary value={average} />
      </SummaryItem>
      <SummaryItem label={t('salaryRange')} className="hidden @min-[60rem]:flex">
        <Salary value={Math.min(...salaries)} /> –{' '}
        <Salary value={Math.max(...salaries)} />
      </SummaryItem>
    </SummaryBar>
  );
}
