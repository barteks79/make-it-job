import { useTranslations } from 'next-intl';
import { Skeleton } from '@/components/ui/skeleton';
import { FormSection } from '../../_components/form-section';

export function UsageSkeleton() {
  const t = useTranslations('Usage');

  return (
    <>
      <FormSection title={t('plan.title')} description={t('plan.description')}>
        <Skeleton className="w-64 max-w-full h-11" />
      </FormSection>

      <FormSection title={t('jobPosts.title')}>
        <Skeleton className="w-28 h-8" />
        <Skeleton className="h-2 rounded-full" />
        <Skeleton className="w-48 h-7.5" />
      </FormSection>

      <FormSection title={t('applications.title')} description={t('applications.description')}>
        <Skeleton className="w-32 h-8" />
      </FormSection>
    </>
  );
}
