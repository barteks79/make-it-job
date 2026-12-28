import { useTranslations } from 'next-intl';
import { RETENTION_RULES } from '@/config/privacy';
import { DetailsItem, DetailsList } from './details-list';
import { PrivacySection } from './privacy-section';
import { TextLink } from './text-link';

export function RetentionSection() {
  const t = useTranslations('Privacy.retention');

  return (
    <PrivacySection id="retention">
      <DetailsList>
        {RETENTION_RULES.map(id => (
          <DetailsItem key={id} title={t(`${id}.title`)}>
            {t.rich(`${id}.text`, {
              link: chunks => <TextLink href="/dashboard/settings">{chunks}</TextLink>
            })}
          </DetailsItem>
        ))}
      </DetailsList>
    </PrivacySection>
  );
}
