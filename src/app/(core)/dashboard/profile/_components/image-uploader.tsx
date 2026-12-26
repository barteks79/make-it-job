'use client';

import { useProfileForm } from '@/store/profile-form';
import { removeImage, saveImage } from '../_actions/save-image';

import { FileUploader } from './file-uploader';
import { ProfilePicture } from './profile-picture';

export function ImageUploader() {
  const { image, isCustomImage, refetch } = useProfileForm();

  // Session is cached in a cookie, so it has to be read from the database again
  const refreshSession = () => refetch({ query: { disableCookieCache: true } });

  return (
    <FileUploader
      kind="avatar"
      label="profile picture"
      hint="PNG, JPG or WebP, up to 5 MB"
      savedFile={{ name: 'Profile picture', isRemovable: isCustomImage }}
      renderThumbnail={preview => <ProfilePicture src={preview ?? image} className="size-12" />}
      onSave={async key => {
        await saveImage(key);
        await refreshSession();
      }}
      onRemove={async () => {
        await removeImage();
        await refreshSession();
      }}
    />
  );
}
