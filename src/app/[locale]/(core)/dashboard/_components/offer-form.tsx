'use client';

import { useState, useTransition } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import {
  useForm,
  useWatch,
  type Control,
  type FieldErrors,
  type FieldPath,
  type Resolver
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

import { AlertCircleIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { TagsInput, addTag } from '@/components/custom/tags-input';
import { FormSection, FormSections } from './form-section';
import { PreviewLayout } from './preview-layout';
import { OfferPreview } from './offer-preview';
import { CompanyField, type OfferCompany } from './company-field';
import { LanguageField, LanguageTabs } from './offer-languages';

import {
  EMPTY_TEXTS,
  EXPERIENCES,
  JOB_TYPES,
  OFFER_LIMITS,
  SUGGESTED_TAGS,
  WORK_TYPES
} from '@/config/offer-form';
import { EXAMPLE_SALARY } from '@/config/salary';
import { parseSalary, toLocalSalary, toYearlyDollars } from '@/lib/salary';
import { createOfferSchema, type TOfferInput } from '@/types/offer-schema';
import { useErrorMessage } from '@/hooks/use-error-message';
import { OptionLabel, type OptionLabelProps } from '@/components/custom/option-label';
import type { AppLocale } from '@/i18n/routing';

export type SaveOfferError = { message: string; field?: keyof TOfferInput };

type OfferFormProps = {
  companies: OfferCompany[]; // to choose from, at least one
  savedOffer?: TOfferInput;
  // Opens another page when the offer is saved, so only errors come back
  saveOffer: (values: TOfferInput) => Promise<{ error: SaveOfferError }>;
  labels: { submit: string; pending: string; error: string };
  footer: React.ReactNode;
};

export function OfferForm({ companies, savedOffer, saveOffer, labels, footer }: OfferFormProps) {
  const t = useTranslations('OfferForm');
  const getMessage = useErrorMessage();
  const locale = useLocale();
  const format = useFormatter();
  const [isPending, startTransition] = useTransition();

  // The only company is chosen from the start
  const getCompanyId = (chosenId: string) => (companies.length === 1 ? companies[0].id : chosenId);

  const form = useForm<TOfferInput>({
    // `raw` keeps the values as they were typed, the server parses them again
    resolver: (values, context, options) => {
      const schema = createOfferSchema(values.languages);
      const resolve = zodResolver(schema, undefined, { raw: true }) as Resolver<TOfferInput>;
      return resolve({ ...values, companyId: getCompanyId(values.companyId) }, context, options);
    },
    defaultValues: savedOffer ?? {
      companyId: '',
      languages: [locale],
      texts: EMPTY_TEXTS,
      location: '',
      salary: '',
      tags: []
    }
  });

  const { control, formState } = form;
  const languages = useWatch({ control, name: 'languages' });
  const companyId = getCompanyId(useWatch({ control, name: 'companyId' }));

  // With two languages one of them is open in the tabs, together with its preview
  const [openedLanguage, setOpenedLanguage] = useState<AppLocale>(locale);
  const language = languages.includes(openedLanguage) ? openedLanguage : languages[0];

  // The salary is typed once, the way the first language of the offer shows it
  const [salaryLanguage, otherLanguage] = languages;
  const yearlySalary = toYearlyDollars(
    parseSalary(useWatch({ control, name: 'salary' })),
    salaryLanguage
  );

  const languageTabs =
    languages.length > 1 ? (
      <LanguageTabs
        languages={languages}
        selected={language}
        onSelect={setOpenedLanguage}
        errors={formState.errors.texts}
      />
    ) : undefined;

  // Another first language has another currency, the typed amount stays worth the same
  function convertSalary(newLanguage: AppLocale) {
    const salary = yearlySalary
      ? String(toLocalSalary(yearlySalary, newLanguage))
      : form.getValues('salary');
    form.setValue('salary', salary, { shouldValidate: formState.isSubmitted });
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    // A technology can be typed in but not added yet
    const typedTag = new FormData(event.currentTarget).get('tags');
    if (typeof typedTag === 'string')
      form.setValue('tags', addTag(form.getValues('tags'), typedTag, OFFER_LIMITS.tags));

    return form.handleSubmit(onSubmit, handleInvalid)(event);
  }

  // Errors in the closed tab would stay out of sight
  function handleInvalid({ texts }: FieldErrors<TOfferInput>) {
    const invalidLanguage = languages.find(value => texts?.[value]);
    if (invalidLanguage && !texts?.[language]) setOpenedLanguage(invalidLanguage);
  }

  function onSubmit(values: TOfferInput) {
    startTransition(async () => {
      const { error } = await saveOffer(values);
      form.setError(error.field ?? 'root', { message: error.message }, { shouldFocus: true });
    });
  }

  return (
    <PreviewLayout>
      <Form {...form}>
        <form onSubmit={handleSubmit} noValidate>
          <FormSections>
            <FormSection title={t('company.title')} description={t('company.description')}>
              <CompanyField control={control} companies={companies} />
            </FormSection>

            <FormSection title={t('language.title')} description={t('language.description')}>
              <LanguageField control={control} onAdd={setOpenedLanguage} onFirstChange={convertSalary} />
            </FormSection>

            <FormSection title={t('position.title')} description={t('position.description')}>
              {languageTabs}
              <TextField
                key={`position-${language}`}
                control={control}
                name={`texts.${language}.position`}
                lang={language}
                label={t('position.title')}
                maxLength={OFFER_LIMITS.position}
                placeholder={t('position.placeholder')}
              />
              <TextAreaField
                key={`description-${language}`}
                control={control}
                name={`texts.${language}.description`}
                lang={language}
                label={t('position.summary')}
                maxLength={OFFER_LIMITS.description}
                placeholder={t('position.summaryPlaceholder')}
              />
            </FormSection>

            <FormSection title={t('conditions.title')} description={t('conditions.description')}>
              <div className="grid items-start gap-4 @md:grid-cols-2">
                <TextField
                  control={control}
                  name="salary"
                  label={t(`conditions.salary.${salaryLanguage}`)}
                  description={
                    otherLanguage && yearlySalary
                      ? t(`conditions.otherSalary.${otherLanguage}`, {
                          amount: toLocalSalary(yearlySalary, otherLanguage)
                        })
                      : undefined
                  }
                  inputMode="numeric"
                  placeholder={format.number(toLocalSalary(EXAMPLE_SALARY, salaryLanguage))}
                />
                <SelectField
                  control={control}
                  name="experience"
                  label={t('conditions.experience')}
                  options={EXPERIENCES}
                />
                <SelectField
                  control={control}
                  name="jobType"
                  label={t('conditions.jobType')}
                  options={JOB_TYPES}
                />
                <SelectField
                  control={control}
                  name="workType"
                  label={t('conditions.workType')}
                  options={WORK_TYPES}
                />
              </div>
              <TextField
                control={control}
                name="location"
                label={t('conditions.location')}
                description={t('conditions.locationHint')}
                maxLength={OFFER_LIMITS.location}
                placeholder={t('conditions.locationPlaceholder')}
              />
            </FormSection>

            <FormSection title={t('stack.title')} description={t('stack.description')}>
              <FormField
                control={control}
                name="tags"
                render={({ field: { value, onChange, ref, onBlur, name } }) => (
                  <FormItem>
                    <FormControl>
                      <TagsInput
                        ref={ref}
                        tags={value}
                        onTagsChange={onChange}
                        onBlur={onBlur}
                        maxTags={OFFER_LIMITS.tags}
                        suggestions={SUGGESTED_TAGS}
                        suggestionsLabel={t('stack.suggestions')}
                        aria-label={t('stack.add')}
                        name={name}
                        maxLength={OFFER_LIMITS.tag}
                        placeholder={t('stack.placeholder')}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </FormSection>

            <FormSection title={t('details.title')} description={t('details.description')}>
              {languageTabs}
              <TextAreaField
                key={`information-${language}`}
                control={control}
                name={`texts.${language}.information`}
                lang={language}
                label={t('details.responsibilities')}
                placeholder={t('details.responsibilitiesPlaceholder')}
              />
              <TextAreaField
                key={`requirements-${language}`}
                control={control}
                name={`texts.${language}.requirements`}
                lang={language}
                label={t('details.requirements')}
                placeholder={t('details.requirementsPlaceholder')}
              />
            </FormSection>

            {/* The line stays above the bar while the sections scroll under it */}
            <footer className="sticky bottom-0 -mt-[0.5px] flex flex-col gap-3 px-4 @md:px-6 py-3 rounded-b-xl border-t bg-card">
              {formState.errors.root ? (
                <Alert variant="destructive">
                  <AlertCircleIcon />
                  <AlertTitle>{labels.error}</AlertTitle>
                  <AlertDescription>{getMessage(formState.errors.root.message)}</AlertDescription>
                </Alert>
              ) : undefined}

              <div className="flex justify-between items-center gap-4">
                {footer}

                <Button type="submit" disabled={isPending}>
                  {isPending ? labels.pending : labels.submit}
                </Button>
              </div>
            </footer>
          </FormSections>
        </form>
      </Form>

      <OfferPreview
        control={control}
        company={companies.find(({ id }) => id === companyId)}
        language={language}
        yearlySalary={yearlySalary}
      />
    </PreviewLayout>
  );
}

type FieldProps = {
  control: Control<TOfferInput>;
  // Fields that hold one text
  name: Exclude<
    FieldPath<TOfferInput>,
    | 'companyId'
    | 'tags'
    | `tags.${number}`
    | 'languages'
    | `languages.${number}`
    | 'texts'
    | `texts.${AppLocale}`
  >;
  label: string;
};

function TextField({
  control,
  name,
  label,
  description,
  ...props
}: FieldProps & { description?: string } & Omit<React.ComponentProps<typeof Input>, 'name'>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input className="md:text-sm" {...props} {...field} />
          </FormControl>
          {description ? <FormDescription>{description}</FormDescription> : undefined}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function TextAreaField({
  control,
  name,
  label,
  ...props
}: FieldProps & Omit<React.ComponentProps<typeof Textarea>, 'name'>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Textarea className="min-h-20 resize-none" {...props} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function SelectField({
  control,
  name,
  label,
  options
}: FieldProps & { options: Readonly<string[]> }) {
  const t = useTranslations('OfferForm');

  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur, ref } }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <Select value={value ?? ''} onValueChange={onChange}>
            <FormControl>
              <SelectTrigger ref={ref} onBlur={onBlur} className="w-full rounded-lg">
                <SelectValue placeholder={t('choose')} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {options.map(option => (
                <SelectItem key={option} value={option}>
                  <OptionLabel {...({ group: name, value: option } as OptionLabelProps)} />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
