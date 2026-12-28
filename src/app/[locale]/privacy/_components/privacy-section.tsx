import { useTranslations } from 'next-intl';
import type { PrivacySection as SectionId } from '@/config/privacy';

export function PrivacySection({ id, children }: React.PropsWithChildren<{ id: SectionId }>) {
  const t = useTranslations('Privacy.sections');
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flex flex-col gap-6 scroll-mt-24 leading-relaxed"
    >
      <h2
        id={headingId}
        className="font-display text-2xl font-medium tracking-[-0.03em] text-balance md:text-3xl"
      >
        {t(id)}
      </h2>
      {children}
    </section>
  );
}

export function SectionText({ children }: React.PropsWithChildren) {
  return <p className="max-w-2xl text-muted-foreground text-pretty">{children}</p>;
}
