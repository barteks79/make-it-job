import 'server-only';

import { db } from '@/db';
import { applications, conversations } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';
import { createMessage } from '@/lib/inbox/create-message';

type CompanyMessage = { applicationId: string; body: string; subject?: string };

// Continues the newest conversation about the application. The first message needs a subject
export async function createCompanyMessage({ applicationId, body, subject }: CompanyMessage) {
  return db.transaction(async tx => {
    // The lock stops two first messages sent at once from starting two conversations
    await tx
      .select({ id: applications.id })
      .from(applications)
      .where(eq(applications.id, applicationId))
      .for('update');

    const [newest] = await tx
      .select({ id: conversations.id })
      .from(conversations)
      .where(eq(conversations.applicationId, applicationId))
      .orderBy(desc(conversations.createdAt), desc(conversations.id))
      .limit(1);

    if (!newest && !subject) throw new Error('The first message needs a subject');

    const [conversation] = newest
      ? [newest]
      : await tx
          .insert(conversations)
          .values({ applicationId, subject: subject as string })
          .returning({ id: conversations.id });

    return createMessage(tx, { conversationId: conversation.id, body, sender: 'Company' });
  });
}
