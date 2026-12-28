import { Link } from '@/i18n/navigation';

const LINK_CLASS_NAME =
  'rounded-sm text-foreground underline underline-offset-4 decoration-input outline-none transition-colors hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50';

type TextLinkProps = React.PropsWithChildren<{ href: string }>;

// For links inside of sentences. Addresses starting with "/" are pages of the app
export function TextLink({ href, children }: TextLinkProps) {
  return href.startsWith('/') ? (
    <Link href={href} prefetch={false} className={LINK_CLASS_NAME}>
      {children}
    </Link>
  ) : (
    <a href={href} className={LINK_CLASS_NAME}>
      {children}
    </a>
  );
}
