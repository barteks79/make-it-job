import { useTranslations } from 'next-intl';
import { Skeleton } from '@/components/ui/skeleton';
import { FormSection, FormSections } from './form-section';
import { PreviewLayout } from './preview-layout';

export function OfferFormSkeleton() {
  const t = useTranslations('OfferForm');

  return (
    <PreviewLayout>
      <FormSections>
        <FormSection title={t('company.title')} description={t('company.shared')}>
          <Skeleton className="h-18 rounded-xl" />
          <Skeleton className="h-15" />
        </FormSection>

        <FormSection title={t('language.title')} description={t('language.description')}>
          <Skeleton className="h-10" />
        </FormSection>

        <FormSection title={t('position.title')} description={t('position.description')}>
          <Skeleton className="h-15" />
          <Skeleton className="h-26" />
        </FormSection>

        <FormSection title={t('conditions.title')} description={t('conditions.description')}>
          <Skeleton className="h-34" />
          <Skeleton className="h-15" />
        </FormSection>

        <FormSection title={t('stack.title')} description={t('stack.description')}>
          <Skeleton className="h-19" />
        </FormSection>

        <FormSection title={t('details.title')} description={t('details.description')}>
          <Skeleton className="h-26" />
          <Skeleton className="h-26" />
        </FormSection>

        <div className="h-15" />
      </FormSections>

      <Skeleton className="h-80 rounded-xl" />
    </PreviewLayout>
  );
}
