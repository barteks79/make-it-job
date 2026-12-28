import { useTranslations } from 'next-intl';
import { DATA_RECIPIENTS } from '@/config/privacy';
import { DetailsItem, DetailsList } from './details-list';
import { PrivacySection, SectionText } from './privacy-section';
import { TextLink } from './text-link';

export function AccessSection() {
  const t = useTranslations('Privacy');

  return (
    <PrivacySection id="access">
      <DetailsList>
        {DATA_RECIPIENTS.map(({ id, policy }) => (
          <DetailsItem key={id} title={t(`access.${id}.title`)}>
            {t.rich(`access.${id}.text`, {
              link: chunks => (policy ? <TextLink href={policy}>{chunks}</TextLink> : chunks)
            })}
          </DetailsItem>
        ))}
      </DetailsList>
      <SectionText>{t('transfer')}</SectionText>
    </PrivacySection>
  );
}
