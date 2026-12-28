import { useTranslations } from 'next-intl';
import { CompanyMark } from '@/components/custom/company-mark';

type CompanyPreviewProps = {
  name: string;
  description: string;
  logo: string | null | undefined;
};

// The parts of an offer that come from the company
export function CompanyPreview({ name, description, logo }: CompanyPreviewProps) {
  const t = useTranslations('MyCompanies');
  const company = name || t('preview.name');

  return (
    <aside
      aria-label={t('preview.label')}
      className="flex flex-col rounded-xl bg-card shadow-raised @4xl:sticky @4xl:top-6"
    >
      <p className="px-5 py-3 border-b text-sm text-muted-foreground">{t('preview.title')}</p>

      <div className="flex items-center gap-3.5 p-5">
        <CompanyMark name={company} logo={logo} className="size-12 text-lg rounded-xl" />
        <div className="flex flex-col min-w-0">
          <p className="text-lg font-semibold tracking-tight">{t('preview.position')}</p>
          <p className="text-sm text-muted-foreground wrap-anywhere">{company}</p>
        </div>
      </div>

      <section className="flex flex-col gap-2.5 px-5 py-4 border-t">
        <h2 className="text-sm font-medium wrap-anywhere">{t('preview.about', { company })}</h2>
        <p className="text-sm text-muted-foreground text-pretty wrap-anywhere">
          {description || t('preview.description')}
        </p>
      </section>
    </aside>
  );
}
