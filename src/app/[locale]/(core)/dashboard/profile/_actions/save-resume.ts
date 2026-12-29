'use server';

import path from 'node:path';
import { auth } from '@/lib/auth';
import { deleteFile, getFileExists, isFileOwner } from '@/lib/storage';
import { getResumeByUserId } from '@/lib/resume/get-resume';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh } from 'next/cache';
import { z } from 'zod';

import { deleteDbResume, upsertDbResume } from './update-db-resume';
import { resumeExtensionEnum } from '@/db/schema';

const resumeSchema = z.object({
  key: z.string().max(255),
  fileName: z.string().min(1).max(255)
});

export const saveResume = async (input: z.infer<typeof resumeSchema>) => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;
  const { key, fileName } = resumeSchema.parse(input);

  if (!isFileOwner('resume', key, userId) || !(await getFileExists('resume', key))) {
    throw new Error('Uploaded resume was not found');
  }

  const extension = z.enum(resumeExtensionEnum.enumValues).parse(path.extname(key));
  const oldResume = await getResumeByUserId(userId);

  await upsertDbResume({ userId, key, extension, fileName: path.parse(fileName).name });
  if (oldResume && oldResume.key !== key) await deleteFile('resume', oldResume.key, userId);
  refresh(); // the browser keeps visited pages of the dashboard
};

export const removeResume = async () => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;
  const oldResume = await deleteDbResume(userId);
  if (oldResume) await deleteFile('resume', oldResume.key, userId);
  refresh(); // the browser keeps visited pages of the dashboard
};
