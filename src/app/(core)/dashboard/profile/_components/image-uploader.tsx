'use client';

import { useProfileForm } from '@/store/profile-form';
import { removeImage, saveImage } from '../_actions/save-image';

import Image from 'next/image';
import { FileUploader } from './file-uploader';

export function ImageUploader() {
  const { image, isCustomImage, refetch } = useProfileForm();

  // Session is cached in a cookie, so it has to be read from the database again
  const refreshSession = () => refetch({ query: { disableCookieCache: true } });

  return (
    <FileUploader
      kind="avatar"
      label="profile picture"
      hint="PNG, JPG, JPEG, WebP (max 5MB)"
      savedFile={{ name: 'Profile Picture', isRemovable: isCustomImage }}
      renderThumbnail={preview => (
        <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-gray-100">
          <Image
            src={preview ?? image}
            className="object-cover object-center"
            alt="Profile Picture"
            fill
            sizes="40px"
          />
        </div>
      )}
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
