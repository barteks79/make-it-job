import { useTranslations } from 'next-intl';
import { env } from '@/env';
import { DATA_CONTROLLER } from '@/config/privacy';
import { PrivacySection, SectionText } from './privacy-section';
import { TextLink } from './text-link';

export function ControllerSection() {
  const t = useTranslations('Privacy.controller');
  // The account that sends emails, so everyone who has got one knows this address. It is not in the
  // code, and without it the page links to GitHub
  const email = env.GMAIL_MAIL;

  return (
    <PrivacySection id="controller">
      <SectionText>
        {t('text', { name: DATA_CONTROLLER.name })}{' '}
        {email
          ? t.rich('contactEmail', {
              email,
              link: chunks => <TextLink href={`mailto:${email}`}>{chunks}</TextLink>
            })
          : t.rich('contactProfile', {
              link: chunks => <TextLink href={DATA_CONTROLLER.profile}>{chunks}</TextLink>
            })}
      </SectionText>
    </PrivacySection>
  );
}
