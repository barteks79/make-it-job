import 'server-only';

import { z } from 'zod';
import { db } from '@/db';
import {
  applications,
  companies,
  conversations,
  messages,
  posts,
  resumes,
  users
} from '@/db/schema';
import { and, asc, eq } from 'drizzle-orm';
import { selectPosition } from '@/lib/post/localize-post';
import { routing, type AppLocale } from '@/i18n/routing';

type ApplicantOptions = {
  applicationId: string;
  userId: string; // owner of the offer
  locale?: AppLocale; // of the position
};

// Finds only people who applied to an offer of this user. Shows what the candidate sees in the
// "Preview for employers" on the profile page, so without the e-mail address
export async function getApplicant({
  applicationId,
  userId,
  locale = routing.defaultLocale
}: ApplicantOptions) {
  if (!z.uuid().safeParse(applicationId).success) return undefined;

  const [applicant] = await db
    .select({
      applicationId: applications.id,
      status: applications.status,
      appliedAt: applications.createdAt,
      post: { id: posts.id, position: selectPosition(locale) },
      companyName: companies.name,
      companyLogo: companies.image,
      candidate: {
        id: users.id,
        name: users.name,
        image: users.image,
        providerImage: users.providerImage,
        profile: users.profile
      },
      resume: { fileName: resumes.fileName, extension: resumes.extension, key: resumes.key }
    })
    .from(applications)
    .innerJoin(users, eq(applications.userId, users.id))
    .innerJoin(posts, eq(applications.postId, posts.id))
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .leftJoin(resumes, eq(resumes.userId, users.id))
    .where(and(eq(applications.id, applicationId), eq(companies.ownerId, userId)));

  return applicant;
}

export type Applicant = NonNullable<Awaited<ReturnType<typeof getApplicant>>>;

// Messages of all conversations about one application, from the oldest. Check the owner first
export async function getApplicationMessages(applicationId: string) {
  return db
    .select({
      id: messages.id,
      sender: messages.sender,
      body: messages.body,
      readAt: messages.readAt,
      createdAt: messages.createdAt,
      conversationId: conversations.id,
      subject: conversations.subject
    })
    .from(messages)
    .innerJoin(conversations, eq(messages.conversationId, conversations.id))
    .where(eq(conversations.applicationId, applicationId))
    .orderBy(asc(conversations.createdAt), asc(conversations.id), asc(messages.createdAt));
}

export type ApplicationMessage = Awaited<ReturnType<typeof getApplicationMessages>>[number];
