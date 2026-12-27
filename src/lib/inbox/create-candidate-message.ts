import 'server-only';

import { db } from '@/db';
import { messages } from '@/db/schema';

type CandidateMessage = { conversationId: string; body: string };

export const createCandidateMessage = async ({ conversationId, body }: CandidateMessage) => {
  await db.insert(messages).values({ conversationId, body, sender: 'Candidate' });
};
