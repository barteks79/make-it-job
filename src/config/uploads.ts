type UploadRules = Readonly<{
  bucket: string;
  folder: string; // start of the keys, tells apart the kinds of files in one bucket
  maxSize: number; // of the chosen file, in bytes
  maxStoredSize: number; // after it is made smaller in the browser, in bytes
  contentTypes: Readonly<Record<string, string>>; // allowed extensions with their content types
}>;

export type UploadKind = 'avatar' | 'logo' | 'resume';

const IMAGE_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
} as const;

export const UPLOAD_RULES: Readonly<Record<UploadKind, UploadRules>> = {
  avatar: {
    bucket: 'avatars', // public
    folder: '',
    maxSize: 5 * 1024 * 1024, // 5MB
    maxStoredSize: 1.5 * 1024 * 1024, // 1.5MB
    contentTypes: IMAGE_TYPES
  },
  logo: {
    bucket: 'avatars', // public
    folder: 'logos/',
    maxSize: 3 * 1024 * 1024, // 3MB
    maxStoredSize: 1.5 * 1024 * 1024, // 1.5MB
    contentTypes: IMAGE_TYPES
  },
  resume: {
    bucket: 'resumes', // private
    folder: '',
    maxSize: 10 * 1024 * 1024, // 10MB
    maxStoredSize: 10 * 1024 * 1024, // sent as it is
    contentTypes: {
      '.pdf': 'application/pdf',
      '.doc': 'application/msword',
      '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    }
  }
};
