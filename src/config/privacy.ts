import type { Messages } from 'next-intl';

type PrivacyTexts = Messages['Privacy'];

// The date shown on the page. Change it together with the texts
export const PRIVACY_UPDATED_ON = '2026-12-28';

// The owner of the app, who is responsible for the data
export const DATA_CONTROLLER = {
  name: 'Bartosz Sarnowski',
  profile: 'https://github.com/barteks79'
} as const;

// Ids of the sections are also their anchors in the address, and keys of the translations
export const PRIVACY_SECTIONS = [
  'controller',
  'data',
  'access',
  'retention',
  'cookies',
  'rights'
] as const satisfies readonly (keyof PrivacyTexts['sections'])[];
export type PrivacySection = (typeof PRIVACY_SECTIONS)[number];

export const COLLECTED_DATA = [
  'account',
  'social',
  'profile',
  'applications',
  'companies',
  'views',
  'security'
] as const satisfies readonly (keyof PrivacyTexts['data'])[];

type DataRecipient = { id: keyof PrivacyTexts['access']; policy?: string };

export const DATA_RECIPIENTS: Readonly<DataRecipient[]> = [
  { id: 'companies' },
  { id: 'everyone' },
  { id: 'neon', policy: 'https://www.databricks.com/legal/privacynotice' },
  { id: 'google', policy: 'https://policies.google.com/privacy' },
  {
    id: 'github',
    policy: 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement'
  }
];

export const AUTHORITY_URL = 'https://uodo.gov.pl';

export const RETENTION_RULES = [
  'account',
  'session',
  'files',
  'views',
  'emails',
  'limits'
] as const satisfies readonly (keyof PrivacyTexts['retention'])[];

type StoredItem = {
  id: keyof PrivacyTexts['cookies']['items'];
  name: string;
  kind: keyof PrivacyTexts['cookies']['kinds'];
};

// Everything the app saves in the browser. A new cookie has to be added here, and one that is not
// necessary for what the user asks for also needs a consent
export const STORED_ITEMS: Readonly<StoredItem[]> = [
  { id: 'session', name: 'better-auth.session_token', kind: 'cookie' },
  { id: 'sessionCache', name: 'better-auth.session_data', kind: 'cookie' },
  { id: 'state', name: 'better-auth.state', kind: 'cookie' },
  { id: 'language', name: 'NEXT_LOCALE', kind: 'cookie' },
  { id: 'offersView', name: 'offers-view', kind: 'cookie' },
  { id: 'theme', name: 'theme', kind: 'local' },
  { id: 'emailReminder', name: 'email-reminder-hidden', kind: 'session' }
];
