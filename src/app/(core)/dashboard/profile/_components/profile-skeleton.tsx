import { Skeleton } from '@/components/ui/skeleton';
import { FormSection, FormSections } from '../../_components/form-section';
import { PreviewLayout } from '../../_components/preview-layout';

export function ProfileSkeleton() {
  return (
    <PreviewLayout>
      <FormSections>
        <FormSection title="Basics" description="Your picture and the name employers see.">
          <Skeleton className="h-18 rounded-xl" />
          <Skeleton className="h-15" />
          <Skeleton className="h-15" />
        </FormSection>

        <FormSection title="Biography" description="A few sentences about you and your work.">
          <Skeleton className="h-28" />
        </FormSection>

        <FormSection title="Skills" description="Technologies and tools you work with.">
          <Skeleton className="h-19" />
        </FormSection>

        <FormSection title="Resume" description="Saved as soon as you upload it.">
          <Skeleton className="h-18 rounded-xl" />
        </FormSection>

        <div className="h-15" />
      </FormSections>

      <Skeleton className="h-96 rounded-xl" />
    </PreviewLayout>
  );
}
