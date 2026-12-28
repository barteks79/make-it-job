import { useTranslations } from 'next-intl';
import { COLLECTED_DATA } from '@/config/privacy';
import { DetailsItem, DetailsList } from './details-list';
import { PrivacySection, SectionText } from './privacy-section';

export function DataSection() {
  const t = useTranslations('Privacy');

  return (
    <PrivacySection id="data">
      <DetailsList>
        {COLLECTED_DATA.map(id => (
          <DetailsItem key={id} title={t(`data.${id}.title`)}>
            {t(`data.${id}.text`)}
          </DetailsItem>
        ))}
      </DetailsList>
      <SectionText>{t('basis')}</SectionText>
    </PrivacySection>
  );
}
