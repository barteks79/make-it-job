import { AuthScreen } from '../_components/auth-screen';
import { AuthShowcase } from '../_components/auth-showcase';
import { ContinueWithSeparator } from '../_components/continue-with-separator';
import { SocialButtons } from '../_components/social-buttons';
import { ApplicationPath } from './_components/application-path';
import { SignUpForm } from './_components/sign-up-form';

export default function SignUpPage() {
  return (
    <>
      <AuthScreen
        title="Create an account"
        description="Apply for jobs and post up to one offer for free."
        switchPage={{ question: 'Already have an account?', label: 'Sign in', href: '/sign-in' }}
      >
        <div className="flex flex-col gap-5">
          <SocialButtons />
          <ContinueWithSeparator />
          <SignUpForm />
        </div>
      </AuthScreen>

      <AuthShowcase
        title="One profile for every application"
        description="Fill it in once, then follow every answer in one place."
      >
        <ApplicationPath />
      </AuthShowcase>
    </>
  );
}
