'use server';

import { auth } from '@/lib/auth';
import { createFileUpload, deleteFile, getUserFiles, type FileUpload } from '@/lib/storage';
import { getOwnedCompanies } from '@/lib/company/get-owned-companies';
import { getResumeByUserId } from '@/lib/resume/get-resume';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { z } from 'zod';

import { getImage } from './update-db-profile';
import { errorMessage } from '@/lib/error-message';
import type { UploadKind } from '@/config/uploads';

const MAX_RECENT_FILES = 10;
// Longer than an upload can take, so a file that is just being saved is never deleted
const UNSAVED_FILE_LIFETIME = 15 * 60 * 1000;

const uploadSchema = z.object({
  kind: z.enum(['avatar', 'logo', 'resume']),
  fileName: z.string().min(1).max(255)
});

type CreateUploadResult =
  { upload: FileUpload; error?: undefined } | { upload?: undefined; error: string };

export const createUpload = async (
  input: z.infer<typeof uploadSchema>
): Promise<CreateUploadResult> => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;
  const { kind, fileName } = uploadSchema.parse(input);

  const recentFiles = await deleteUnsavedFiles(kind, userId);
  if (recentFiles >= MAX_RECENT_FILES) return { error: errorMessage('tooManyUploads') };

  const upload = await createFileUpload(kind, userId, fileName);
  return upload ? { upload } : { error: errorMessage('fileTypeNotAccepted') };
};

const SAVED_KEYS: Readonly<
  Record<UploadKind, (userId: string) => Promise<(string | null | undefined)[]>>
> = {
  avatar: async userId => [await getImage(userId)],
  logo: async userId => (await getOwnedCompanies(userId)).map(({ logo }) => logo),
  resume: async userId => [(await getResumeByUserId(userId))?.key]
};

// Interrupted uploads leave files that nothing points to. Returns how many files are too new to tell
async function deleteUnsavedFiles(kind: UploadKind, userId: string) {
  const files = await getUserFiles(kind, userId);
  if (files.length === 0) return 0;

  // Read after the list, so a file saved in the meantime is not taken for an unsaved one
  const savedKeys = await SAVED_KEYS[kind](userId);

  const otherFiles = files.filter(({ key }) => !savedKeys.includes(key));
  const oldFiles = otherFiles.filter(
    ({ uploadedAt }) => Date.now() - uploadedAt.getTime() > UNSAVED_FILE_LIFETIME
  );
  await Promise.all(oldFiles.map(({ key }) => deleteFile(kind, key, userId)));

  return otherFiles.length - oldFiles.length;
}
