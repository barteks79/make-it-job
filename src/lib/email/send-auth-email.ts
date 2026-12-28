import 'server-only';

import { APIError } from 'better-auth/api';
import { getTranslations } from 'next-intl/server';

import { addLocale, splitLocale } from '@/i18n/locale-path';
import { AUTH_LINK_PAGES, EMAIL_LIMIT_CODE } from '@/config/auth';
import { sendEmail } from './index';
import { isEmailLimitReached, recordSentEmail, type EmailGroup } from './email-limit';
import { renderEmailHtml, renderEmailText } from './email-template';

const EMAIL_GROUPS = {
  resetPassword: 'reset',
  verifyEmail: 'verify',
  approveChange: 'change', // to the old address
  confirmChange: 'change' // to the new address
} as const satisfies Record<string, EmailGroup>;

type AuthEmail = {
  kind: keyof typeof EMAIL_GROUPS;
  userId: string;
  to: string;
  email: string; // named in the text: the address of the account, or the new one
  url: string; // from Better Auth, goes to `callbackURL` after checking the token
};

export async function sendAuthEmail({ kind, userId, to, email, url }: AuthEmail) {
  const sentEmail = { group: EMAIL_GROUPS[kind], userId, address: to };
  if (await isEmailLimitReached(sentEmail)) throw createEmailLimitError();

  // The page that asks for an email gives an address in its own language as the callback URL
  const link = new URL(url);
  const { locale } = splitLocale(link.searchParams.get('callbackURL') ?? '/');
  link.searchParams.set('callbackURL', addLocale(AUTH_LINK_PAGES[kind], locale));

  const t = await getTranslations({ locale, namespace: 'Emails' });
  const template = {
    locale,
    title: t(`${kind}.title`),
    text: t(`${kind}.text`, { email }),
    action: { label: t(`${kind}.action`), url: link.href },
    note: t(`${kind}.note`),
    linkHelp: t('linkHelp'),
    footer: t('footer')
  };

  await sendEmail(to, {
    subject: t(`${kind}.subject`),
    html: renderEmailHtml(template),
    text: renderEmailText(template)
  });
  await recordSentEmail(sentEmail);
}

export const createEmailLimitError = () =>
  new APIError('TOO_MANY_REQUESTS', {
    code: EMAIL_LIMIT_CODE,
    message: 'Too many emails sent. Please try again later.'
  });
