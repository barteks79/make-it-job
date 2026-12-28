import 'server-only';

import { createTransport } from 'nodemailer';
import { env } from '@/env';

const { GMAIL_MAIL, GMAIL_PASSWORD, NODE_ENV } = env;

const SENDER_NAME = 'MakeITJob';
const TIMEOUT = 10_000; // in milliseconds

const transporter =
  GMAIL_MAIL && GMAIL_PASSWORD
    ? createTransport({
        service: 'gmail',
        auth: { user: GMAIL_MAIL, pass: GMAIL_PASSWORD },
        connectionTimeout: TIMEOUT,
        greetingTimeout: TIMEOUT,
        socketTimeout: TIMEOUT
      })
    : null;

// Everything that needs an email is turned off without it
export const canSendEmails = transporter !== null || NODE_ENV === 'development';

export type EmailContent = { subject: string; html: string; text: string };

export async function sendEmail(to: string, content: EmailContent) {
  if (transporter) {
    await transporter.sendMail({
      from: { name: SENDER_NAME, address: GMAIL_MAIL! },
      to: { name: '', address: to }, // as an object, so it is never read as a list of addresses
      ...content
    });
    return;
  }

  // The links have to work also without a Gmail account
  if (NODE_ENV === 'development') {
    console.log(`\n[Email] To: ${to}\nSubject: ${content.subject}\n\n${content.text}\n`);
    return;
  }

  throw new Error('Set GMAIL_MAIL and GMAIL_PASSWORD to send emails');
}
