import { z } from 'zod';
import { SUBJECT_MAX_LENGTH } from '@/config/hiring';
import { replySchema } from '@/types/reply-schema';
import { errorMessage } from '@/lib/error-message';

export const firstMessageSchema = replySchema.extend({
  subject: z
    .string()
    .trim()
    .min(1, errorMessage('subjectRequired'))
    .max(SUBJECT_MAX_LENGTH, errorMessage('textTooLong', SUBJECT_MAX_LENGTH))
});

export type TFirstMessage = z.infer<typeof firstMessageSchema>;
