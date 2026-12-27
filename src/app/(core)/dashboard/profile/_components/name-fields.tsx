'use client';

import { useProfileForm } from '@/store/profile-form';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PROFILE_LIMITS } from '@/config/profile';

export function NameFields() {
  const { username, setUsername, profile, setProfile } = useProfileForm();

  return (
    <div className="@container flex flex-col gap-4">
      <div className="grid gap-4 @xs:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="first-name">First name</Label>
          <Input
            id="first-name"
            value={profile.firstName ?? ''}
            onChange={e => setProfile({ ...profile, firstName: e.target.value })}
            maxLength={PROFILE_LIMITS.name}
            placeholder="Enter your first name"
            autoComplete="given-name"
            className="md:text-sm"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="last-name">Last name</Label>
          <Input
            id="last-name"
            value={profile.lastName ?? ''}
            onChange={e => setProfile({ ...profile, lastName: e.target.value })}
            maxLength={PROFILE_LIMITS.name}
            placeholder="Enter your last name"
            autoComplete="family-name"
            className="md:text-sm"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          maxLength={PROFILE_LIMITS.username}
          pattern=".*\S.*"
          title="Enter at least one character that is not a space"
          placeholder="Enter your username"
          autoComplete="username"
          className="md:text-sm"
          required
        />
      </div>
    </div>
  );
}
