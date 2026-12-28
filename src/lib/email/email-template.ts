import type { AppLocale } from '@/i18n/routing';

type EmailTemplate = {
  locale: AppLocale;
  title: string;
  text: string;
  action: { label: string; url: string };
  note: string;
  linkHelp: string; // above the address, for programs that don't show the button
  footer: string;
};

// Email programs ignore most of CSS, so the layout is a table and the styles are inline.
// The colours are those of the light theme from globals.css
const COLORS = {
  background: '#f4f5f6',
  card: '#ffffff',
  border: '#e2e3e6',
  text: '#15171a',
  muted: '#62656b',
  primary: '#174bea'
} as const;

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function renderEmailHtml(template: EmailTemplate) {
  const { locale, title, text, note, linkHelp, footer } = escapeValues(template);
  const label = escapeHtml(template.action.label);
  const url = escapeHtml(template.action.url);

  return `<!DOCTYPE html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>${title}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: ${COLORS.background};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: ${COLORS.background};">
      <tr>
        <td align="center" style="padding: 32px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 480px; font-family: ${FONT}; color: ${COLORS.text};">
            <tr>
              <td style="padding: 0 4px 16px; font-size: 18px; font-weight: 700; letter-spacing: -0.01em;">MakeITJob</td>
            </tr>
            <tr>
              <td style="padding: 32px 28px; background-color: ${COLORS.card}; border: 1px solid ${COLORS.border}; border-radius: 14px;">
                <h1 style="margin: 0 0 12px; font-size: 24px; line-height: 30px; font-weight: 600; letter-spacing: -0.02em;">${title}</h1>
                <p style="margin: 0 0 24px; font-size: 15px; line-height: 24px; overflow-wrap: anywhere;">${text}</p>
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="background-color: ${COLORS.primary}; border-radius: 999px;">
                      <a href="${url}" style="display: inline-block; padding: 12px 24px; font-size: 15px; line-height: 20px; font-weight: 600; color: #ffffff; text-decoration: none;">${label}</a>
                    </td>
                  </tr>
                </table>
                <p style="margin: 24px 0 0; font-size: 14px; line-height: 22px; color: ${COLORS.muted};">${note}</p>
              </td>
            </tr>
            <tr>
              <td style="padding: 20px 4px 0; font-size: 12px; line-height: 18px; color: ${COLORS.muted};">
                <p style="margin: 0 0 4px;">${linkHelp}</p>
                <p style="margin: 0 0 16px; word-break: break-all;"><a href="${url}" style="color: ${COLORS.muted};">${url}</a></p>
                <p style="margin: 0;">${footer}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function renderEmailText({ title, text, action, note, footer }: EmailTemplate) {
  return [title, text, `${action.label}:\n${action.url}`, note, footer].join('\n\n');
}

function escapeValues(template: EmailTemplate) {
  const { title, text, note, linkHelp, footer } = template;

  return {
    locale: template.locale,
    title: escapeHtml(title),
    text: escapeHtml(text),
    note: escapeHtml(note),
    linkHelp: escapeHtml(linkHelp),
    footer: escapeHtml(footer)
  };
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
