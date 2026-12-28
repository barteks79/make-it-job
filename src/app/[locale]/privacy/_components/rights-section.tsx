import { useTranslations } from 'next-intl';
import { AUTHORITY_URL } from '@/config/privacy';
import { PrivacySection, SectionText } from './privacy-section';
import { TextLink } from './text-link';

export function RightsSection() {
  const t = useTranslations('Privacy.rights');

  return (
    <PrivacySection id="rights">
      <SectionText>{t('text')}</SectionText>
      <SectionText>
        {t.rich('self', {
          profile: chunks => <TextLink href="/dashboard/profile">{chunks}</TextLink>,
          settings: chunks => <TextLink href="/dashboard/settings">{chunks}</TextLink>
        })}
      </SectionText>
      <SectionText>
        {t.rich('complaint', { link: chunks => <TextLink href={AUTHORITY_URL}>{chunks}</TextLink> })}
      </SectionText>
    </PrivacySection>
  );
}
