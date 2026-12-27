import { useFormatter, useTranslations } from 'next-intl';
import { SummaryBar, SummaryItem } from '../../offers/_components/job-card/summary-bar';
import { type OfferItemProps } from '../../offers/_components/job-card/offer-item';

export function BookmarksSummary({ offers }: { offers: OfferItemProps[] }) {
  const t = useTranslations('Bookmarks');
  const format = useFormatter();
  const salaries = offers.map(({ post }) => post.salary);
  const average = salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length;
  const appliedCount = offers.filter(({ isApplied }) => isApplied).length;

  return (
    <SummaryBar>
      <SummaryItem label={t('saved', { count: offers.length })}>
        {offers.length}
      </SummaryItem>
      <SummaryItem label={t('applied')}>{appliedCount}</SummaryItem>
      <SummaryItem label={t('averageSalary')} className="hidden @min-[40rem]:flex">
        {format.number(average, 'salary')}
      </SummaryItem>
      <SummaryItem label={t('salaryRange')} className="hidden @min-[60rem]:flex">
        {format.number(Math.min(...salaries), 'salary')} – {format.number(Math.max(...salaries), 'salary')}
      </SummaryItem>
    </SummaryBar>
  );
}
