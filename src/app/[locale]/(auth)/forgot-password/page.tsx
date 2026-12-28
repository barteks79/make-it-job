import { OffersShowcase } from '../_components/offers-showcase';
import { ForgotPassword } from './_components/forgot-password';
import { createPageMetadata } from '@/lib/page-metadata';

export const generateMetadata = createPageMetadata({
  title: 'Auth.resetPassword.requestTitle',
  description: 'Auth.resetPassword.requestText'
});

export default function ForgotPasswordPage() {
  return (
    <>
      <ForgotPassword />
      <OffersShowcase />
    </>
  );
}
