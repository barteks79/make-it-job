import type { AppLocale } from '@/i18n/routing';

type GlobalErrorTexts = Record<'title' | 'text' | 'retry' | 'home', string>;

// Kept outside of messages/, because this page has to work when loading the texts fails
export const GLOBAL_ERROR_TEXTS: Readonly<Record<AppLocale, GlobalErrorTexts>> = {
  en: {
    title: 'Something broke on our side',
    text: 'The app didn’t load. Try again in a moment, it usually helps.',
    retry: 'Try again',
    home: 'Home page'
  },
  pl: {
    title: 'Coś się u nas zepsuło',
    text: 'Aplikacja się nie wczytała. Spróbuj ponownie za chwilę, zwykle to pomaga.',
    retry: 'Spróbuj ponownie',
    home: 'Strona główna'
  }
};
