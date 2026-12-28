import { useTranslations } from 'next-intl';
import { CompanyForm } from '../../_components/company-form';
import { addCompany } from '../../my-companies/_actions/add-company';

// An offer needs a company, so the first one is added here and the form of the offer opens right after
export function FirstCompany() {
  const t = useTranslations('MyCompanies');

  return (
    <section aria-labelledby="first-company" className="flex flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h2 id="first-company" className="text-lg font-semibold tracking-tight">
          {t('first.title')}
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground text-pretty">{t('first.text')}</p>
      </header>

      <CompanyForm
        saveCompany={addCompany.bind(null, 'offer')}
        labels={{ submit: t('first.submit'), pending: t('new.pending'), error: t('new.error') }}
      />
    </section>
  );
}
