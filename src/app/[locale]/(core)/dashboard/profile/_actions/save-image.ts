'use server';

import { auth } from '@/lib/auth';
import { deleteFile, getFileExists, isFileOwner } from '@/lib/storage';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh } from 'next/cache';
import { z } from 'zod';

import { replaceImage } from './update-db-profile';

export const saveImage = async (key: string) => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;
  const newImage = z.string().max(255).parse(key);

  if (!isFileOwner('avatar', newImage, userId) || !(await getFileExists('avatar', newImage))) {
    throw new Error('Uploaded image was not found');
  }

  const oldImage = await replaceImage(newImage, userId);
  if (oldImage && oldImage !== newImage) await deleteFile('avatar', oldImage, userId);
  refresh(); // the browser keeps visited pages of the dashboard
};

export const removeImage = async () => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;
  const oldImage = await replaceImage(null, userId);
  if (oldImage) await deleteFile('avatar', oldImage, userId);
  refresh(); // the browser keeps visited pages of the dashboard
};
