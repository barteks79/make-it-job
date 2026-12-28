import { canSendEmails } from '@/lib/email';

import { EmailReminder } from '@/components/custom/email-reminder';
import Navigation from '@/components/custom/navigation';

export default function CoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      {canSendEmails ? <EmailReminder /> : undefined}
      {children}
    </>
  );
}
