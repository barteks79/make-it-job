import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { AuthScreen } from '../_components/auth-screen';
import { AuthShowcase } from '../_components/auth-showcase';
import { ContinueWithSeparator } from '../_components/continue-with-separator';
import { SocialButtons } from '../_components/social-buttons';
import { ApplicationPath } from './_components/application-path';
import { SignUpForm } from './_components/sign-up-form';
import { createPageMetadata } from '@/lib/page-metadata';

export const generateMetadata = createPageMetadata({
  title: 'Auth.signUp.title',
  description: 'Auth.signUp.text'
});

export default function SignUpPage() {
  const t = useTranslations('Auth');

  return (
    <>
      <AuthScreen
        title={t('signUp.title')}
        description={t('signUp.text')}
        switchPage={{ question: t('signUp.question'), label: t('signUp.switch'), href: '/sign-in' }}
      >
        <div className="flex flex-col gap-5">
          <SocialButtons />
          <ContinueWithSeparator />
          <SignUpForm />
          <p className="text-sm text-muted-foreground">
            {t.rich('signUp.privacy', {
              link: chunks => (
                <Link
                  href="/privacy"
                  className="rounded-sm underline underline-offset-4 decoration-input hover:text-foreground hover:decoration-foreground"
                >
                  {chunks}
                </Link>
              )
            })}
          </p>
        </div>
      </AuthScreen>

      <AuthShowcase title={t('signUp.showcaseTitle')} description={t('signUp.showcaseText')}>
        <ApplicationPath />
      </AuthShowcase>
    </>
  );
}
