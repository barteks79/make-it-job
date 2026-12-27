import { z } from 'zod';
import { REPLY_MAX_LENGTH } from '@/config/inbox';

export const replySchema = z.object({
  body: z
    .string()
    .trim()
    .min(1, 'Write a message first.')
    .max(REPLY_MAX_LENGTH, `Message can have up to ${REPLY_MAX_LENGTH} characters.`)
});

export type TReply = z.infer<typeof replySchema>;
