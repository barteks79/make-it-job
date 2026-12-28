import { useTranslations } from 'next-intl';
import { STORED_ITEMS } from '@/config/privacy';
import { PrivacySection, SectionText } from './privacy-section';

// A table that turns into a list on phones, where three columns would not fit
export function CookiesSection() {
  const t = useTranslations('Privacy.cookies');

  return (
    <PrivacySection id="cookies">
      <SectionText>{t('text')}</SectionText>

      <table className="block w-full rounded-xl bg-card shadow-raised text-sm md:table">
        <caption className="sr-only">{t('caption')}</caption>
        <thead className="sr-only md:not-sr-only md:table-header-group">
          <tr className="text-left text-muted-foreground">
            <th scope="col" className="py-3 pl-5 pr-4 font-normal">
              {t('name')}
            </th>
            <th scope="col" className="px-4 py-3 font-normal">
              {t('purpose')}
            </th>
            <th scope="col" className="py-3 pl-4 pr-5 font-normal">
              {t('lifetime')}
            </th>
          </tr>
        </thead>

        <tbody className="block divide-y divide-border md:table-row-group">
          {STORED_ITEMS.map(({ id, name, kind }) => (
            <tr
              key={id}
              className="flex flex-col gap-1.5 px-5 py-4 md:table-row md:align-top md:*:py-3.5 md:first:border-t"
            >
              <th scope="row" className="text-left font-normal md:pl-5 md:pr-4">
                <code className="font-code text-[0.8125rem] whitespace-nowrap">{name}</code>
                <span className="block text-xs text-muted-foreground">{t(`kinds.${kind}`)}</span>
              </th>
              <td className="text-pretty md:px-4">{t(`items.${id}.purpose`)}</td>
              <td className="text-muted-foreground text-pretty md:w-52 md:pl-4 md:pr-5">
                {t(`items.${id}.lifetime`)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <SectionText>{t('control')}</SectionText>
    </PrivacySection>
  );
}
