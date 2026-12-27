'use client';

import { useTransition } from 'react';
import { useForm, type Control, type FieldPath } from 'react-hook-form';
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

import {
  EXPERIENCES,
  JOB_TYPES,
  OFFER_LIMITS,
  SUGGESTED_TAGS,
  WORK_TYPES
} from '@/config/offer-form';
import { createOfferSchema, type TOfferInput } from '@/types/offer-schema';

export type SaveOfferError = { message: string; field?: keyof TOfferInput };

type OfferFormProps = {
  companyName: string | undefined; // without a company the form also asks about it
  savedOffer?: TOfferInput;
  // Opens another page when the offer is saved, so only errors come back
  saveOffer: (values: TOfferInput) => Promise<{ error: SaveOfferError }>;
  labels: { submit: string; pending: string; error: string };
  footer: React.ReactNode;
};

export function OfferForm({
  companyName,
  savedOffer,
  saveOffer,
  labels,
  footer
}: OfferFormProps) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<TOfferInput>({
    // `raw` keeps the values as they were typed, the server parses them again
    resolver: zodResolver(createOfferSchema({ needsCompany: !companyName }), undefined, {
      raw: true
    }),
    defaultValues: savedOffer ?? {
      position: '',
      location: '',
      salary: '',
      description: '',
      tags: [],
      information: '',
      requirements: '',
      companyName: '',
      companyDescription: ''
    }
  });

  const { control, formState } = form;

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    // A technology can be typed in but not added yet
    const typedTag = new FormData(event.currentTarget).get('tags');
    if (typeof typedTag === 'string')
      form.setValue('tags', addTag(form.getValues('tags'), typedTag, OFFER_LIMITS.tags));

    return form.handleSubmit(onSubmit)(event);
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
            {companyName ? undefined : (
              <FormSection
                title="Your company"
                description="Only this time. Your next offers will use it too."
              >
                <TextField
                  control={control}
                  name="companyName"
                  label="Name"
                  maxLength={OFFER_LIMITS.companyName}
                  placeholder="Enter the name of your company"
                  autoComplete="organization"
                />
                <TextAreaField
                  control={control}
                  name="companyDescription"
                  label="About the company"
                  maxLength={OFFER_LIMITS.companyDescription}
                  placeholder="What you do and who you do it for"
                />
              </FormSection>
            )}

            <FormSection title="Position" description="What candidates see first on the list.">
              <TextField
                control={control}
                name="position"
                label="Position"
                maxLength={OFFER_LIMITS.position}
                placeholder="Frontend Developer"
              />
              <TextAreaField
                control={control}
                name="description"
                label="Short description"
                maxLength={OFFER_LIMITS.description}
                placeholder="What the person will work on, in one or two sentences"
              />
            </FormSection>

            <FormSection title="Conditions" description="Every offer has to show its salary.">
              <div className="grid items-start gap-4 @md:grid-cols-2">
                <TextField
                  control={control}
                  name="salary"
                  label="Annual salary in US dollars"
                  inputMode="numeric"
                  placeholder="85,000"
                />
                <SelectField
                  control={control}
                  name="experience"
                  label="Experience"
                  options={EXPERIENCES}
                />
                <SelectField control={control} name="jobType" label="Job type" options={JOB_TYPES} />
                <SelectField
                  control={control}
                  name="workType"
                  label="Work type"
                  options={WORK_TYPES}
                />
              </div>
              <TextField
                control={control}
                name="location"
                label="Location"
                description="Can be left empty for remote work."
                maxLength={OFFER_LIMITS.location}
                placeholder="Warsaw, Poland"
              />
            </FormSection>

            <FormSection title="Stack" description="Technologies the person will work with.">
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
                        suggestionsLabel="Suggested technologies"
                        aria-label="Add a technology"
                        name={name}
                        maxLength={OFFER_LIMITS.tag}
                        placeholder="Type a technology and press Enter"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </FormSection>

            <FormSection title="Details" description="Put every item on its own line.">
              <TextAreaField
                control={control}
                name="information"
                label="Responsibilities"
                placeholder={'Build new features\nReview code of the team'}
              />
              <TextAreaField
                control={control}
                name="requirements"
                label="Requirements"
                placeholder={'2 years of experience with React\nGood English'}
              />
            </FormSection>

            {/* The line stays above the bar while the sections scroll under it */}
            <footer className="sticky bottom-0 -mt-[0.5px] flex flex-col gap-3 px-4 @md:px-6 py-3 rounded-b-xl border-t bg-card">
              {formState.errors.root ? (
                <Alert variant="destructive">
                  <AlertCircleIcon />
                  <AlertTitle>{labels.error}</AlertTitle>
                  <AlertDescription>{formState.errors.root.message}</AlertDescription>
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

      <OfferPreview control={control} companyName={companyName} />
    </PreviewLayout>
  );
}

type FieldProps = {
  control: Control<TOfferInput>;
  name: Exclude<FieldPath<TOfferInput>, 'tags' | `tags.${number}`>;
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
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {options.map(option => (
                <SelectItem key={option} value={option}>
                  {option}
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
