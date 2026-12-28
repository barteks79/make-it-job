'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';

import { AlertCircleIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CompanyPreview } from './company-preview';
import { FormSection, FormSections } from './form-section';
import { LogoField } from './logo-field';
import { PreviewLayout } from './preview-layout';

import { COMPANY_TEXT_LIMITS } from '@/config/company';
import { companySchema, type TCompany } from '@/types/company-schema';
import { useErrorMessage } from '@/hooks/use-error-message';

export type SaveCompanyError = { message: string; field?: keyof TCompany };

type CompanyFormProps = {
  company?: { name: string; description: string | null; logo: string | null };
  // Opens another page when the company is saved, so only errors come back
  saveCompany: (values: TCompany) => Promise<{ error: SaveCompanyError }>;
  labels: { submit: string; pending: string; error: string };
  footer?: React.ReactNode;
};

export function CompanyForm({ company, saveCompany, labels, footer }: CompanyFormProps) {
  const t = useTranslations('MyCompanies');
  const getMessage = useErrorMessage();
  const [isPending, startTransition] = useTransition();
  const [isUploading, setIsUploading] = useState(false);

  const form = useForm<TCompany>({
    resolver: zodResolver(companySchema),
    defaultValues: { name: company?.name ?? '', description: company?.description ?? '' }
  });

  const { control, formState } = form;
  const { name = '', description = '', logo: newLogo } = useWatch({ control });
  const logo = newLogo === undefined ? company?.logo : newLogo;

  function onSubmit(values: TCompany) {
    startTransition(async () => {
      const { error } = await saveCompany(values);
      form.setError(error.field ?? 'root', { message: error.message }, { shouldFocus: true });
    });
  }

  return (
    <PreviewLayout>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FormSections>
            <FormSection title={t('logo.title')} description={t('logo.description')}>
              <LogoField
                companyName={name}
                logo={logo}
                onLogoChange={value => form.setValue('logo', value)}
                onUploadingChange={setIsUploading}
              />
            </FormSection>

            <FormSection title={t('about.title')} description={t('about.description')}>
              <FormField
                control={control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('about.name')}</FormLabel>
                    <FormControl>
                      <Input
                        className="md:text-sm"
                        maxLength={COMPANY_TEXT_LIMITS.name}
                        placeholder={t('about.namePlaceholder')}
                        autoComplete="organization"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('about.text')}</FormLabel>
                    <FormControl>
                      <Textarea
                        className="min-h-32 resize-none"
                        maxLength={COMPANY_TEXT_LIMITS.description}
                        placeholder={t('about.textPlaceholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </FormSection>

            <footer className="flex flex-col gap-3 px-4 @md:px-6 py-3">
              {formState.errors.root ? (
                <Alert variant="destructive">
                  <AlertCircleIcon />
                  <AlertTitle>{labels.error}</AlertTitle>
                  <AlertDescription>{getMessage(formState.errors.root.message)}</AlertDescription>
                </Alert>
              ) : undefined}

              <div className="flex items-center gap-4">
                {footer}

                <Button type="submit" disabled={isPending || isUploading} className="ml-auto">
                  {isPending ? labels.pending : labels.submit}
                </Button>
              </div>
            </footer>
          </FormSections>
        </form>
      </Form>

      <CompanyPreview name={name.trim()} description={description.trim()} logo={logo} />
    </PreviewLayout>
  );
}
