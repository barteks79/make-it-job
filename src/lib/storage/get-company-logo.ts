import { UPLOAD_RULES } from '@/config/uploads';

const { bucket, folder } = UPLOAD_RULES.logo;

// Sample companies from older databases have a name of a file that was never uploaded
export function getCompanyLogo(key: string | null | undefined) {
  return key?.startsWith(folder)
    ? `${process.env.NEXT_PUBLIC_STORAGE_URL}/${bucket}/${key}`
    : undefined;
}
