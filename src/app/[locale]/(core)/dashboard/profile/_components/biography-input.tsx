'use client';

import { useTranslations } from 'next-intl';
import { useProfileForm } from '@/store/profile-form';

import { Textarea } from '@/components/ui/textarea';
import { PROFILE_LIMITS } from '@/config/profile';

export function BiographyInput() {
  const t = useTranslations('Profile');
  const { profile, setProfile } = useProfileForm();

  return (
    <Textarea
      aria-label={t('biography.title')}
      className="min-h-28 resize-none"
      maxLength={PROFILE_LIMITS.biography}
      placeholder={t('biography.placeholder')}
      value={profile.biography ?? ''}
      onChange={e => setProfile({ ...profile, biography: e.target.value })}
    />
  );
}
