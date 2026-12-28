import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { ApplyButton } from './apply-button';

type OfferButtonProps = React.ComponentProps<typeof ApplyButton> & { isOwn: boolean };

// The main button of an offer. Its owner can't apply for it, so they go to its applicants instead
export function OfferButton({ isOwn, ...props }: OfferButtonProps) {
  const t = useTranslations('Offers');

  if (!isOwn) return <ApplyButton {...props} />;

  return (
    <Button asChild variant="outline" size={props.size} className={props.className}>
      <Link href={`/dashboard/my-offers/${props.post.id}`}>{t('manage')}</Link>
    </Button>
  );
}
