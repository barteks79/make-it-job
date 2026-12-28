import 'server-only';

import { getFileExists, isFileOwner } from '@/lib/storage';

// Keys come from the browser, so one could belong to another user or to a file that was never sent
export async function isLogoUploaded(key: string, userId: string) {
  return isFileOwner('logo', key, userId) && (await getFileExists('logo', key));
}
