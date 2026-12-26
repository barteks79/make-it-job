import { formatSalary } from '@/lib/utils';
import { SummaryBar, SummaryItem } from '../../offers/_components/job-card/summary-bar';
import { type OfferItemProps } from '../../offers/_components/job-card/offer-item';

export function BookmarksSummary({ offers }: { offers: OfferItemProps[] }) {
  const salaries = offers.map(({ post }) => post.salary);
  const average = salaries.reduce((sum, salary) => sum + salary, 0) / salaries.length;
  const appliedCount = offers.filter(({ isApplied }) => isApplied).length;

  return (
    <SummaryBar>
      <SummaryItem label={offers.length === 1 ? 'saved offer' : 'saved offers'}>
        {offers.length}
      </SummaryItem>
      <SummaryItem label="applied">{appliedCount}</SummaryItem>
      <SummaryItem label="average salary" className="hidden @min-[40rem]:flex">
        {formatSalary(average)}
      </SummaryItem>
      <SummaryItem label="salary range" className="hidden @min-[60rem]:flex">
        {formatSalary(Math.min(...salaries))} – {formatSalary(Math.max(...salaries))}
      </SummaryItem>
    </SummaryBar>
  );
}
