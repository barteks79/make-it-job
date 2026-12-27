'use client';

import { useProfileForm } from '@/store/profile-form';

import { Textarea } from '@/components/ui/textarea';
import { PROFILE_LIMITS } from '@/config/profile';

export function BiographyInput() {
  const { profile, setProfile } = useProfileForm();

  return (
    <Textarea
      aria-label="Biography"
      className="min-h-28 resize-none"
      maxLength={PROFILE_LIMITS.biography}
      placeholder="Tell us about yourself"
      value={profile.biography ?? ''}
      onChange={e => setProfile({ ...profile, biography: e.target.value })}
    />
  );
}
