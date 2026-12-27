import { useTranslations } from 'next-intl';
import { parseErrorMessage } from '@/lib/error-message';

// Returns a function that turns an error of a form into a text in the language of the page
export function useErrorMessage() {
  const t = useTranslations('Errors');

  return (message = '') => {
    const { key, values } = parseErrorMessage(message);
    return t.has(key) ? t(key, values) : message;
  };
}
