import Image from 'next/image';
import { getCompanyLogo } from '@/lib/storage/get-company-logo';
import { cn } from '@/lib/utils';

type CompanyMarkProps = {
  name: string;
  logo?: string | null; // object key in the storage
  className?: string;
};

// The first letter of the name stands in for a missing logo
export function CompanyMark({ name, logo, className }: CompanyMarkProps) {
  const src = getCompanyLogo(logo);
  if (src) return <CompanyLogo src={src} className={className} />;

  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid place-items-center size-9 shrink-0 rounded-lg text-sm font-semibold text-foreground bg-raised shadow-raised select-none',
        className
      )}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

// White in both themes, because most logos are made for a light background. The white ends 1px before
// the edge, otherwise it shows through the rounded corners as a light line around dark logos
export function CompanyLogo({ src, className }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative block size-9 shrink-0 rounded-lg shadow-raised overflow-hidden select-none before:absolute before:inset-px before:rounded-[inherit] before:bg-white dark:shadow-none',
        className
      )}
    >
      <Image src={src} alt="" fill sizes="80px" className="object-contain" />
    </span>
  );
}
