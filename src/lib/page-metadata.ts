import type { Metadata } from 'next';
import type { MessageKeys, Messages, NestedKeyOf } from 'next-intl';
import { getTranslations } from 'next-intl/server';

type MessageKey = MessageKeys<Messages, NestedKeyOf<Messages>>;
type PageTexts = Record<'title' | 'description', MessageKey>;

// Gives a page its title and description in the language of the address. The root layout adds the
// name of the app to the title, and copies both to the preview of a shared link
export const createPageMetadata =
  ({ title, description }: PageTexts) =>
  async (): Promise<Metadata> => {
    const t = await getTranslations();
    return { title: t(title), description: t(description) };
  };
