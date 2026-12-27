import 'server-only';

import { db } from '@/db';
import { applications, type Application } from '@/db/schema';
import { eq } from 'drizzle-orm';

type StatusChange = { applicationId: string; status: Application['status'] };

export const updateApplicationStatus = async ({ applicationId, status }: StatusChange) => {
  await db.update(applications).set({ status }).where(eq(applications.id, applicationId));
};
