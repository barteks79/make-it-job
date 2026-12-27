import { useTranslations } from 'next-intl';
import type { ApplicationStatus } from '@/config/application-status';
import type { AppLocale } from '@/i18n/routing';
import type { Experience, JobType, WorkType } from '@/types/job-post';

export type OptionLabelProps =
  | { group: 'experience'; value: Experience }
  | { group: 'jobType'; value: JobType }
  | { group: 'workType'; value: WorkType }
  | { group: 'status'; value: ApplicationStatus }
  | { group: 'language'; value: AppLocale };

// The database keeps these values in English, this is their name in the language of the page
export function OptionLabel({ group, value }: OptionLabelProps) {
  const t = useTranslations('Options');
  return t(`${group}.${value}` as Parameters<typeof t>[0]);
}
