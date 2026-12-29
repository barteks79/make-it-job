'use server';

import { auth } from '@/lib/auth';
import { unauthorized } from 'next/navigation';
import { headers } from 'next/headers';
import { refresh } from 'next/cache';

import { updateProfile, updateUsername } from './update-db-profile';
import { shallowCompare } from '@/lib/utils';
import { ProfileSchema, UsernameSchema } from '@/types/profile-schema';
import { type ProfileFormT } from '@/store/profile-form';

type ProfileChanges = Pick<
  ProfileFormT,
  'username' | 'initialUsername' | 'profile' | 'initialProfile'
>;

export const saveProfileChanges = async (profileData: ProfileChanges) => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { userId } = data.session;

  // update username if changed
  if (profileData.username !== profileData.initialUsername)
    await updateUsername(UsernameSchema.parse(profileData.username), userId);

  // update profile if changed
  if (!shallowCompare(profileData.profile, profileData.initialProfile))
    await updateProfile(ProfileSchema.parse(profileData.profile), userId);

  refresh(); // the browser keeps visited pages of the dashboard
};
