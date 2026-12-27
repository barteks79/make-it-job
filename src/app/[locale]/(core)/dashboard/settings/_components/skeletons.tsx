import { useTranslations } from 'next-intl';
import { Skeleton } from '@/components/ui/skeleton';
import { FormSection } from '../../_components/form-section';

export function AccountSectionsSkeleton() {
  const t = useTranslations('Settings');

  return (
    <>
      <FormSection title={t('email.title')} description={t('email.description')}>
        <Skeleton className="w-56 h-5.5" />
      </FormSection>

      <FormSection
        title={t('methods.title')}
        description={t('methods.description')}
      >
        <ul className="flex flex-col rounded-lg shadow-raised divide-y divide-border">
          {Array.from({ length: 3 }).map((_, index) => (
            <li key={index} className="flex items-center gap-4 h-17.5 px-4">
              <Skeleton className="size-9 shrink-0 rounded-lg" />
              <div className="flex flex-col flex-1 gap-2">
                <Skeleton className="w-20 h-4" />
                <Skeleton className="w-2/3 max-w-64 h-4" />
              </div>
              <Skeleton className="w-20 h-7.5 rounded-full" />
            </li>
          ))}
        </ul>
      </FormSection>
    </>
  );
}

export function DeleteAccountSkeleton() {
  return <Skeleton className="w-32 h-7.5 rounded-full" />;
}
