import 'server-only';

import { db } from '@/db';
import { createMessage } from './create-message';

type CandidateMessage = { conversationId: string; body: string };

export async function createCandidateMessage(message: CandidateMessage) {
  return db.transaction(tx => createMessage(tx, { ...message, sender: 'Candidate' }));
}
