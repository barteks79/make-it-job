'use client';

import { useState, useContext, createContext, SetStateAction } from 'react';
import { authClient } from '@/lib/auth/client';
import { type Profile } from '@/db/schema';

type ImageT = File | string | null;

export type ProfileFormT = {
  image: ImageT; // Realtime selected image
  setImage: (file: File | null) => void;
  initialImage: ImageT; // Custom image or provider
  username: string;
  initialUsername: string;
  setUsername: (value: string) => void;
  profile: Profile;
  setProfile: React.Dispatch<SetStateAction<Profile>>;
  initialProfile: Profile;
  refetch: (query: { query?: { disableCookieCache?: boolean; } }) => void;
};

export const ProfileFormContext = createContext<ProfileFormT>({
  image: null,
  setImage: () => {},
  initialImage: '',
  username: '',
  initialUsername: '',
  setUsername: () => {},
  profile: { biography: '', skills: [] },
  setProfile: () => {},
  initialProfile: { biography: '', skills: [] },
  refetch: () => {}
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

const DEFAULT_IMAGE = '/images/user-default1.jpg';

function getInitialImage(user: SessionUser) {
  return user.image ?? user.providerImage ?? DEFAULT_IMAGE;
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
  const initialImage = getInitialImage(user);

  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [username, setUsername] = useState<string>(user.name);
  const [image, setImage] = useState<ImageT>(initialImage);
  const [prevUser, setPrevUser] = useState(user);

  // Follow values changed on the server (e.g. in another tab), but keep unsaved edits otherwise
  if (user !== prevUser) {
    setPrevUser(user);
    if (user.name !== prevUser.name) setUsername(user.name);
    if (initialImage !== getInitialImage(prevUser)) setImage(initialImage);
    if (JSON.stringify(user.profile) !== JSON.stringify(prevUser.profile)) {
      setProfile(initialProfile);
    }
  }

  return (
    <ProfileFormContext.Provider
      value={{
        image,
        initialImage,
        setImage,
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
