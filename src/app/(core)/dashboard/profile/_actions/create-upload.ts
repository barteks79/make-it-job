'use server';

import { auth } from '@/lib/auth';
import { createFileUpload } from '@/lib/storage';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { z } from 'zod';

const uploadSchema = z.object({
  kind: z.enum(['avatar', 'resume']),
  fileName: z.string().min(1).max(255)
});

export const createUpload = async (input: z.infer<typeof uploadSchema>) => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { kind, fileName } = uploadSchema.parse(input);
  return createFileUpload(kind, data.user.id, fileName);
};
