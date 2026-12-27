import 'server-only';

import { messages } from '@/db/schema';
import { and, eq, isNull } from 'drizzle-orm';

export const isUnreadByCandidate = and(eq(messages.sender, 'Company'), isNull(messages.readAt));
