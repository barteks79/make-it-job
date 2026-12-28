import { useTranslations } from 'next-intl';
import { Skeleton } from '@/components/ui/skeleton';
import { FormSection, FormSections } from './form-section';
import { PreviewLayout } from './preview-layout';

export function CompanyFormSkeleton() {
  const t = useTranslations('MyCompanies');

  return (
    <PreviewLayout>
      <FormSections>
        <FormSection title={t('logo.title')} description={t('logo.description')}>
          <Skeleton className="h-18 rounded-xl" />
        </FormSection>

        <FormSection title={t('about.title')} description={t('about.description')}>
          <Skeleton className="h-15" />
          <Skeleton className="h-38" />
        </FormSection>

        <div className="h-15" />
      </FormSections>

      <Skeleton className="h-60 rounded-xl" />
    </PreviewLayout>
  );
}
