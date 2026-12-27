import { Skeleton } from '@/components/ui/skeleton';
import { FormSection, FormSections } from '../../_components/form-section';
import { PreviewLayout } from '../../_components/preview-layout';

export function OfferFormSkeleton() {
  return (
    <PreviewLayout>
      <FormSections>
        <FormSection title="Position" description="What candidates see first on the list.">
          <Skeleton className="h-15" />
          <Skeleton className="h-26" />
        </FormSection>

        <FormSection title="Conditions" description="Every offer has to show its salary.">
          <Skeleton className="h-34" />
          <Skeleton className="h-15" />
        </FormSection>

        <FormSection title="Stack" description="Technologies the person will work with.">
          <Skeleton className="h-19" />
        </FormSection>

        <FormSection title="Details" description="Put every item on its own line.">
          <Skeleton className="h-26" />
          <Skeleton className="h-26" />
        </FormSection>

        <div className="h-15" />
      </FormSections>

      <Skeleton className="h-80 rounded-xl" />
    </PreviewLayout>
  );
}
