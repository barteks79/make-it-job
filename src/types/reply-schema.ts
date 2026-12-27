import { z } from 'zod';
import { REPLY_MAX_LENGTH } from '@/config/inbox';
import { errorMessage } from '@/lib/error-message';

export const replySchema = z.object({
  body: z
    .string()
    .trim()
    .min(1, errorMessage('messageRequired'))
    .max(REPLY_MAX_LENGTH, errorMessage('textTooLong', REPLY_MAX_LENGTH))
});

export type TReply = z.infer<typeof replySchema>;
