import type { getFormats } from '@/i18n/formats';
import type { routing } from '@/i18n/routing';
import type messages from '../../messages/en.json';

// Keys of the translations and names of the formats are checked by TypeScript
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
    Formats: ReturnType<typeof getFormats>;
  }
}
