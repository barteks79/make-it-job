'use client';

import { useState, useContext, createContext, SetStateAction } from 'react';
import { authClient } from '@/lib/auth/client';
import { getProfileImage } from '@/lib/storage/get-profile-image';
import { type Profile } from '@/db/schema';

export type ProfileFormT = {
  image: string; // Custom, provider or default image
  isCustomImage: boolean;
  username: string;
  initialUsername: string;
  setUsername: (value: string) => void;
  profile: Profile;
  setProfile: React.Dispatch<SetStateAction<Profile>>;
  initialProfile: Profile;
  refetch: (query: { query?: { disableCookieCache?: boolean } }) => Promise<void>;
};

export const ProfileFormContext = createContext<ProfileFormT>({
  image: '',
  isCustomImage: false,
  username: '',
  initialUsername: '',
  setUsername: () => {},
  profile: { biography: '', skills: [] },
  setProfile: () => {},
  initialProfile: { biography: '', skills: [] },
  refetch: async () => {}
});

export function useProfileForm() {
  const context = useContext(ProfileFormContext);

  if (!context) {
    throw new Error('useProfileForm must be used within a ProfileFormProvider');
  }

  return context;
}

type SessionResult = ReturnType<typeof authClient.useSession>;
type SessionUser = NonNullable<SessionResult['data']>['user'];

function isSameList(a: string[] = [], b: string[] = []) {
  return a.length === b.length && a.every((item, idx) => item === b[idx]);
}

export default function ProfileFormProvider({ children }: { children: React.ReactNode }) {
  const { data: auth, isPending, refetch } = authClient.useSession();

  if (isPending || !auth) {
    return <p>Loading...</p>;
  }

  // Keyed by user, so the form state starts over when the account changes
  return (
    <ProfileFormState key={auth.user.id} user={auth.user} refetch={refetch}>
      {children}
    </ProfileFormState>
  );
}

function ProfileFormState({
  user,
  refetch,
  children
}: {
  user: SessionUser;
  refetch: SessionResult['refetch'];
  children: React.ReactNode;
}) {
  const initialProfile = user.profile as Profile;

  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [username, setUsername] = useState<string>(user.name);
  const [prevUser, setPrevUser] = useState(user);

  // Follow values changed on the server (e.g. in another tab), but only in fields without edits
  if (user !== prevUser) {
    const prevProfile = prevUser.profile as Profile;

    setPrevUser(user);
    if (username === prevUser.name) setUsername(user.name);
    setProfile({
      ...profile,
      biography:
        profile.biography === prevProfile.biography ? initialProfile.biography : profile.biography,
      skills: isSameList(profile.skills, prevProfile.skills)
        ? initialProfile.skills
        : profile.skills
    });
  }

  return (
    <ProfileFormContext.Provider
      value={{
        image: getProfileImage(user),
        isCustomImage: Boolean(user.image),
        username,
        setUsername,
        initialUsername: user.name,
        profile,
        setProfile,
        initialProfile,
        refetch
      }}
    >
      {children}
    </ProfileFormContext.Provider>
  );
}
