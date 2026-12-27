'use client';

import { useTranslations } from 'next-intl';
import { useProfileForm } from '@/store/profile-form';
import { removeImage, saveImage } from '../_actions/save-image';

import { UserAvatar } from '@/components/custom/user-avatar';
import { FileUploader } from './file-uploader';

export function ImageUploader() {
  const t = useTranslations('Profile');
  const { image, isCustomImage, refetch } = useProfileForm();

  // Session is cached in a cookie, so it has to be read from the database again
  const refreshSession = () => refetch({ query: { disableCookieCache: true } });

  return (
    <FileUploader
      kind="avatar"
      hint={t('uploads.avatar.hint')}
      savedFile={{ name: t('picture'), isRemovable: isCustomImage }}
      renderThumbnail={preview => (
        <UserAvatar src={preview ?? image} alt={t('picture')} className="size-12" />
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
