import { getFormatter, getLocale, getTranslations } from 'next-intl/server';
import {
  BriefcaseIcon,
  CalendarIcon,
  ChartNoAxesColumnIncreasingIcon,
  DollarSignIcon,
  HouseIcon,
  MapPinIcon
} from 'lucide-react';

import { getViewer } from '@/lib/application/get-viewer';
import { getPostById } from '@/lib/post/get-post-by-id';
import { CompanyMark } from '@/components/custom/company-mark';
import { Salary } from '@/components/custom/salary';
import { ExperienceLevel } from '../../_components/job-card/experience-level';
import { JobTagBadge, JobTypeBadge } from '../../_components/job-card/job-tag-badge';
import { OfferButton } from '../../_components/job-card/offer-button';
import { PostNotFound } from './post-not-found';
import { RecordView } from './record-view';
import { localizePost } from '@/lib/post/localize-post';
import { OfferLanguage } from '../../_components/job-card/offer-language';

export async function PostDetails({ postId }: { postId: string }) {
  const t = await getTranslations('Offers');
  const format = await getFormatter();
  // Loaded together, without a separate <Suspense> for the button. React waits about 300 ms before
  // it replaces another skeleton, so the button would always show up after the text
  const [savedJob, viewer] = await Promise.all([getPostById(postId), getViewer()]);
  // notFound() would keep its message on screen after another offer is selected,
  // because Next.js clears it only when the pathname changes
  if (!savedJob) return <PostNotFound />;

  const { company } = savedJob;
  const post = localizePost(savedJob.post, await getLocale());

  return (
    <>
      <RecordView postId={postId} />

      <header className="flex flex-col gap-4 py-5">
        <div className="flex items-center gap-3.5">
          <CompanyMark name={company.name} logo={company.image} className="size-12 text-lg rounded-xl" />

          <div className="flex flex-col min-w-0">
            <h3 className="text-lg font-semibold tracking-tight text-balance">{post.position}</h3>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              {company.name}
              <OfferLanguage language={post.language} />
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground text-pretty">{post.description}</p>

        <OfferButton
          className="w-full"
          post={post}
          company={company}
          isApplied={viewer.appliedPostIds.includes(post.id)}
          isOwn={Boolean(viewer.userId) && company.ownerId === viewer.userId}
          isSignedIn={Boolean(viewer.userId)}
        />
      </header>

      <dl className="flex flex-col py-2 -mx-5 px-5 border-y">
        <Property icon={DollarSignIcon} label={t('details.salary')}>
          <span className="font-medium tabular-nums"><Salary value={post.salary} /></span>
        </Property>
        <Property icon={HouseIcon} label={t('details.workType')}>
          <ul>
            <JobTypeBadge type={post.workType} />
          </ul>
        </Property>
        <Property icon={BriefcaseIcon} label={t('details.jobType')}>
          <ul>
            <JobTypeBadge type={post.jobType} />
          </ul>
        </Property>
        <Property icon={ChartNoAxesColumnIncreasingIcon} label={t('details.experience')}>
          <ExperienceLevel experience={post.experience} />
        </Property>
        {post.location ? (
          <Property icon={MapPinIcon} label={t('details.location')}>
            {post.location}
          </Property>
        ) : undefined}
        <Property icon={CalendarIcon} label={t('details.posted')}>
          <span className="tabular-nums">
            {format.dateTime(post.createdAt, { dateStyle: 'medium' })}
          </span>
        </Property>
      </dl>

      <DetailsSection title={t('details.stack')}>
        <ul className="flex flex-wrap gap-1.5">
          {post.tags.map(tag => (
            <JobTagBadge key={tag}>{tag}</JobTagBadge>
          ))}
        </ul>
      </DetailsSection>

      <DetailsSection title={t('details.about')}>
        <DetailsList items={post.information} />
      </DetailsSection>

      <DetailsSection title={t('details.requirements')}>
        <DetailsList items={post.requirements} />
      </DetailsSection>

      <DetailsSection title={t('details.aboutCompany', { company: company.name })}>
        <p className="text-sm text-muted-foreground text-pretty">{company.description}</p>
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
