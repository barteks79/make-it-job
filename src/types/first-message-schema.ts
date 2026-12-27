import { z } from 'zod';
import { SUBJECT_MAX_LENGTH } from '@/config/hiring';
import { replySchema } from '@/types/reply-schema';

export const firstMessageSchema = replySchema.extend({
  subject: z
    .string()
    .trim()
    .min(1, 'Enter the subject.')
    .max(SUBJECT_MAX_LENGTH, `Subject can have up to ${SUBJECT_MAX_LENGTH} characters.`)
});

export type TFirstMessage = z.infer<typeof firstMessageSchema>;
