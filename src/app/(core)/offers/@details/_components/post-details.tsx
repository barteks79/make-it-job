import { Suspense } from 'react';
import { createDateString } from '@/lib/date';
import { formatSalary } from '@/lib/utils';
import {
  BriefcaseIcon,
  CalendarIcon,
  ChartNoAxesColumnIncreasingIcon,
  DollarSignIcon,
  HouseIcon,
  MapPinIcon
} from 'lucide-react';

import { getPostById } from '@/lib/post/get-post-by-id';
import { Skeleton } from '@/components/ui/skeleton';
import { CompanyMark } from '@/components/custom/company-mark';
import { ExperienceLevel } from '../../_components/job-card/experience-level';
import { JobTagBadge, JobTypeBadge } from '../../_components/job-card/job-tag-badge';
import { DetailsApplyButton } from './details-apply-button';
import { PostNotFound } from './post-not-found';
import { RecordView } from './record-view';

export async function PostDetails({ postId }: { postId: string }) {
  const job = await getPostById(postId);
  // notFound() would keep its message on screen after another offer is selected,
  // because Next.js clears it only when the pathname changes
  if (!job) return <PostNotFound />;

  return (
    <>
      <RecordView postId={postId} />

      <header className="flex flex-col gap-4 py-5">
        <div className="flex items-center gap-3.5">
          <CompanyMark name={job.company.name} className="size-12 text-lg rounded-xl" />

          <div className="flex flex-col min-w-0">
            <h3 className="text-lg font-semibold tracking-tight text-balance">
              {job.post.position}
            </h3>
            <p className="text-sm text-muted-foreground">{job.company.name}</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-pretty">{job.post.description}</p>

        <Suspense fallback={<Skeleton className="w-full h-9 rounded-full" />}>
          <DetailsApplyButton post={job.post} company={job.company} />
        </Suspense>
      </header>

      <dl className="flex flex-col py-2 -mx-5 px-5 border-y">
        <Property icon={DollarSignIcon} label="Annual salary">
          <span className="font-medium tabular-nums">{formatSalary(job.post.salary)}</span>
        </Property>
        <Property icon={HouseIcon} label="Work type">
          <ul>
            <JobTypeBadge type={job.post.workType} />
          </ul>
        </Property>
        <Property icon={BriefcaseIcon} label="Job type">
          <ul>
            <JobTypeBadge type={job.post.jobType} />
          </ul>
        </Property>
        <Property icon={ChartNoAxesColumnIncreasingIcon} label="Experience">
          <ExperienceLevel experience={job.post.experience} />
        </Property>
        {job.post.location ? (
          <Property icon={MapPinIcon} label="Location">
            {job.post.location}
          </Property>
        ) : undefined}
        <Property icon={CalendarIcon} label="Posted">
          <span className="tabular-nums">{createDateString(job.post.createdAt)}</span>
        </Property>
      </dl>

      <DetailsSection title="Stack">
        <ul className="flex flex-wrap gap-1.5">
          {job.post.tags.map(tag => (
            <JobTagBadge key={tag}>{tag}</JobTagBadge>
          ))}
        </ul>
      </DetailsSection>

      <DetailsSection title="About the job">
        <DetailsList items={job.post.information} />
      </DetailsSection>

      <DetailsSection title="Requirements">
        <DetailsList items={job.post.requirements} />
      </DetailsSection>

      <DetailsSection title={`About ${job.company.name}`}>
        <p className="text-sm text-muted-foreground text-pretty">{job.company.description}</p>
      </DetailsSection>
    </>
  );
}

function Property({
  icon: Icon,
  label,
  children
}: React.PropsWithChildren<{
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
}>) {
  return (
    <div className="flex justify-between items-center gap-4 h-9 text-sm">
      <dt className="flex items-center gap-2.5 text-muted-foreground">
        <Icon aria-hidden="true" className="size-4" />
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

function DetailsSection({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <section className="flex flex-col gap-2.5 py-5 -mx-5 px-5 border-b last:border-none">
      <h4 className="text-sm font-medium">{title}</h4>
      {children}
    </section>
  );
}

function DetailsList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-1.5 pl-4 list-disc marker:text-input">
      {items.map(item => (
        <li key={item} className="text-sm text-muted-foreground text-pretty">
          {item}
        </li>
      ))}
    </ul>
  );
}
