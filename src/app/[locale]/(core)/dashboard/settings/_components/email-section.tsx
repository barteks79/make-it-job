import { getPendingEmailChange } from '@/lib/email/pending-email-change';
import { canSendEmails } from '@/lib/email';
import { getTranslations } from 'next-intl/server';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FormSection } from '../../_components/form-section';
import { CancelEmailChangeButton } from './cancel-email-change-button';
import { ChangeEmailDialog } from './change-email-dialog';
import { RefreshOnReturn } from './refresh-on-return';
import { VerifyEmailButton } from './verify-email-button';

const STATUS_STYLES = {
  verified:
    'border-emerald-600/20 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-200',
  notVerified: 'text-muted-foreground',
  pending:
    'border-amber-600/25 bg-amber-500/12 text-amber-800 dark:border-amber-400/25 dark:text-amber-200'
} as const;

type EmailSectionProps = { userId: string; email: string; isVerified: boolean };

export async function EmailSection({ userId, email, isVerified }: EmailSectionProps) {
  const t = await getTranslations('Settings');
  const pendingChange = await getPendingEmailChange(userId);

  const savedStatus = isVerified ? 'verified' : 'notVerified';
  // After the first link the new address is shown, but the account still uses the current one
  const shownEmail = pendingChange?.step === 'confirm' ? pendingChange.newEmail : email;

  return (
    <FormSection title={t('email.title')} description={t('email.description')} className="gap-2">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="min-w-0 text-sm font-medium break-all">{shownEmail}</p>

        <Badge variant="outline" className={STATUS_STYLES[pendingChange ? 'pending' : savedStatus]}>
          {pendingChange
            ? t(`pendingEmail.${pendingChange.step}.status`)
            : t(`email.${savedStatus}`)}
        </Badge>

        {pendingChange ? (
          <CancelEmailChangeButton />
        ) : canSendEmails ? (
          <>
            {isVerified ? undefined : <VerifyEmailButton key={email} email={email} />}
            <ChangeEmailDialog email={email} isVerified={isVerified}>
              <Button variant="outline" size="sm">
                {t('changeEmail.open')}
              </Button>
            </ChangeEmailDialog>
          </>
        ) : undefined}
      </div>

      {pendingChange ? (
        <p className="text-sm text-muted-foreground text-pretty wrap-anywhere">
          {t.rich(`pendingEmail.${pendingChange.step}.text`, {
            email,
            newEmail: pendingChange.newEmail,
            strong: chunks => <strong className="font-medium text-foreground">{chunks}</strong>
          })}
        </p>
      ) : undefined}

      {pendingChange || !isVerified ? <RefreshOnReturn /> : undefined}
    </FormSection>
  );
}
