import { useTranslations } from 'next-intl';
import { Skeleton } from '@/components/ui/skeleton';
import { FormSection, FormSections } from '../../_components/form-section';
import { PreviewLayout } from '../../_components/preview-layout';

export function ProfileSkeleton() {
  const t = useTranslations('Profile');

  return (
    <PreviewLayout>
      <FormSections>
        <FormSection title={t('basics.title')} description={t('basics.description')}>
          <Skeleton className="h-18 rounded-xl" />
          <Skeleton className="h-15" />
          <Skeleton className="h-15" />
        </FormSection>

        <FormSection title={t('biography.title')} description={t('biography.description')}>
          <Skeleton className="h-28" />
        </FormSection>

        <FormSection title={t('skills.title')} description={t('skills.description')}>
          <Skeleton className="h-19" />
        </FormSection>

        <FormSection title={t('resume.title')} description={t('resume.description')}>
          <Skeleton className="h-18 rounded-xl" />
        </FormSection>

        <div className="h-15" />
      </FormSections>

      <Skeleton className="h-96 rounded-xl" />
    </PreviewLayout>
  );
}
