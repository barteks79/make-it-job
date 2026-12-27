import 'server-only';

import { messages } from '@/db/schema';
import { and, eq, isNull } from 'drizzle-orm';

export const isUnreadByCandidate = and(eq(messages.sender, 'Company'), isNull(messages.readAt));

export const isUnreadByCompany = and(eq(messages.sender, 'Candidate'), isNull(messages.readAt));
