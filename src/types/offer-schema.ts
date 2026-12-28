import { z } from 'zod';
import { EXPERIENCES, JOB_TYPES, OFFER_LIMITS, WORK_TYPES } from '@/config/offer-form';
import { errorMessage } from '@/lib/error-message';
import { routing, type AppLocale } from '@/i18n/routing';

const SALARY_ERROR = errorMessage('salaryRange', OFFER_LIMITS.minSalary, OFFER_LIMITS.maxSalary);

// Written separately in each language of the offer
const offerTexts = z.object({
  position: requiredText(errorMessage('positionRequired'), OFFER_LIMITS.position),
  description: requiredText(errorMessage('descriptionRequired'), OFFER_LIMITS.description),
  information: lines(errorMessage('responsibilityRequired')),
  requirements: lines(errorMessage('requirementRequired'))
});

export type TOfferTextsInput = z.input<typeof offerTexts>;
export type TOfferTexts = z.output<typeof offerTexts>;

const offerFields = z.object({
  languages: z.array(z.enum(routing.locales)).min(1, errorMessage('languageRequired')),
  experience: z.enum(EXPERIENCES, errorMessage('experienceRequired')),
  jobType: z.enum(JOB_TYPES, errorMessage('jobTypeRequired')),
  workType: z.enum(WORK_TYPES, errorMessage('workTypeRequired')),
  location: optionalText(OFFER_LIMITS.location),
  salary: z
    .string()
    .transform(parseSalary)
    .pipe(
      z
        .number(SALARY_ERROR)
        .min(OFFER_LIMITS.minSalary, SALARY_ERROR)
        .max(OFFER_LIMITS.maxSalary, SALARY_ERROR)
    ),
  tags: z
    .array(z.string().trim().min(1).max(OFFER_LIMITS.tag))
    .min(1, errorMessage('tagRequired'))
    .max(OFFER_LIMITS.tags, errorMessage('tooManyTags', OFFER_LIMITS.tags))
    .transform(tags => [...new Set(tags)]),
  companyLogo: z.string().max(255).nullable().optional(), // key of a new file, null removes the logo
  companyName: optionalText(OFFER_LIMITS.companyName),
  companyDescription: optionalText(OFFER_LIMITS.companyDescription)
});

type OfferSchemaOptions = {
  needsCompany: boolean; // the company is described once, together with its first offer
  languages: unknown; // chosen in the form, only their texts are checked and saved
};

export function createOfferSchema({ needsCompany, languages }: OfferSchemaOptions) {
  const textsIn = (language: AppLocale) =>
    (Array.isArray(languages) && languages.includes(language)
      ? offerTexts
      : z.unknown().transform(() => undefined)) as z.ZodType<
      TOfferTexts | undefined,
      TOfferTextsInput
    >;

  const fields = offerFields.extend({
    texts: z.object({ en: textsIn('en'), pl: textsIn('pl') })
  });

  const schema = needsCompany
    ? fields.extend({
        companyName: requiredText(errorMessage('companyNameRequired'), OFFER_LIMITS.companyName),
        companyDescription: requiredText(
          errorMessage('companyDescriptionRequired'),
          OFFER_LIMITS.companyDescription
        )
      })
    : fields;

  return schema.refine(({ workType, location }) => workType === 'Remote' || location !== '', {
    path: ['location'],
    error: errorMessage('cityRequired'),
    // Checked also when other fields are not filled in yet, so all errors show up at once
    when: ({ value }) =>
      offerFields.pick({ workType: true, location: true }).safeParse(value).success
  });
}

export type TOfferInput = z.input<ReturnType<typeof createOfferSchema>>;
export type TOffer = z.output<ReturnType<typeof createOfferSchema>>;

function requiredText(error: string, maxLength: number) {
  return optionalText(maxLength).min(1, error);
}

function optionalText(maxLength: number) {
  return z.string().trim().max(maxLength, errorMessage('textTooLong', maxLength));
}

function lines(error: string) {
  return z
    .string()
    .transform(splitLines)
    .refine(items => items.length > 0, error)
    .refine(
      items => items.length <= OFFER_LIMITS.lines,
      errorMessage('tooManyLines', OFFER_LIMITS.lines)
    )
    .refine(
      items => items.every(item => item.length <= OFFER_LIMITS.line),
      errorMessage('lineTooLong', OFFER_LIMITS.line)
    );
}

// "85 000", "85,000" and "$85000" are all the same salary
export function parseSalary(value: string) {
  const digits = value.replace(/[\s,$]/g, '');
  return /^\d+$/.test(digits) ? Number(digits) : NaN;
}

// One item per line, without the bullets that come with a pasted list
export function splitLines(value: string) {
  const items = value.split('\n').map(line => line.replace(/^\s*[-–•*]\s+/, '').trim());
  return [...new Set(items.filter(Boolean))];
}
