'use client';

import { useTranslations } from 'next-intl';
import { useProfileForm } from '@/store/profile-form';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PROFILE_LIMITS } from '@/config/profile';

export function NameFields() {
  const t = useTranslations('Profile');
  const { username, setUsername, profile, setProfile } = useProfileForm();

  return (
    <div className="@container flex flex-col gap-4">
      <div className="grid gap-4 @xs:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="first-name">{t('name.first')}</Label>
          <Input
            id="first-name"
            value={profile.firstName ?? ''}
            onChange={e => setProfile({ ...profile, firstName: e.target.value })}
            maxLength={PROFILE_LIMITS.name}
            placeholder={t('name.firstPlaceholder')}
            autoComplete="given-name"
            className="md:text-sm"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="last-name">{t('name.last')}</Label>
          <Input
            id="last-name"
            value={profile.lastName ?? ''}
            onChange={e => setProfile({ ...profile, lastName: e.target.value })}
            maxLength={PROFILE_LIMITS.name}
            placeholder={t('name.lastPlaceholder')}
            autoComplete="family-name"
            className="md:text-sm"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="username">{t('name.username')}</Label>
        <Input
          id="username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          maxLength={PROFILE_LIMITS.username}
          pattern=".*\S.*"
          title={t('name.usernameHint')}
          placeholder={t('name.usernamePlaceholder')}
          autoComplete="username"
          className="md:text-sm"
          required
        />
      </div>
    </div>
  );
}
