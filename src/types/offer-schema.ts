import { z } from 'zod';
import { EXPERIENCES, JOB_TYPES, OFFER_LIMITS, WORK_TYPES } from '@/config/offer-form';
import { SALARY_UNITS } from '@/config/salary';
import { errorMessage } from '@/lib/error-message';
import { parseSalary } from '@/lib/salary';
import { optionalText, requiredText } from '@/lib/text-schema';
import { routing, type AppLocale } from '@/i18n/routing';

// Written separately in each language of the offer, also the salary
const createOfferTexts = (language: AppLocale) =>
  z.object({
    position: requiredText(errorMessage('positionRequired'), OFFER_LIMITS.position),
    description: requiredText(errorMessage('descriptionRequired'), OFFER_LIMITS.description),
    salary: salaryIn(language),
    information: lines(errorMessage('responsibilityRequired')),
    requirements: lines(errorMessage('requirementRequired'))
  });

type OfferTexts = ReturnType<typeof createOfferTexts>;
export type TOfferTextsInput = z.input<OfferTexts>;
export type TOfferTexts = z.output<OfferTexts>;

const offerFields = z.object({
  companyId: z.uuid(errorMessage('companyRequired')),
  languages: z.array(z.enum(routing.locales)).min(1, errorMessage('languageRequired')),
  experience: z.enum(EXPERIENCES, errorMessage('experienceRequired')),
  jobType: z.enum(JOB_TYPES, errorMessage('jobTypeRequired')),
  workType: z.enum(WORK_TYPES, errorMessage('workTypeRequired')),
  location: optionalText(OFFER_LIMITS.location),
  tags: z
    .array(z.string().trim().min(1).max(OFFER_LIMITS.tag))
    .min(1, errorMessage('tagRequired'))
    .max(OFFER_LIMITS.tags, errorMessage('tooManyTags', OFFER_LIMITS.tags))
    .transform(tags => [...new Set(tags)])
});

// `languages` are chosen in the form, only their texts are checked and saved.
export function createOfferSchema(languages: unknown) {
  const textsIn = (language: AppLocale) =>
    (Array.isArray(languages) && languages.includes(language)
      ? createOfferTexts(language)
      : z.unknown().transform(() => undefined)) as z.ZodType<
      TOfferTexts | undefined,
      TOfferTextsInput
    >;

  return offerFields
    .extend({ texts: z.object({ en: textsIn('en'), pl: textsIn('pl') }) })
    .refine(({ workType, location }) => workType === 'Remote' || location !== '', {
      path: ['location'],
      error: errorMessage('cityRequired'),
      // Checked also when other fields are not filled in yet, so all errors show up at once
      when: ({ value }) =>
        offerFields.pick({ workType: true, location: true }).safeParse(value).success
    });
}

export type TOfferInput = z.input<ReturnType<typeof createOfferSchema>>;
export type TOffer = z.output<ReturnType<typeof createOfferSchema>>;

// In the currency of the language
function salaryIn(language: AppLocale) {
  const { currency, min, max } = SALARY_UNITS[language];
  const error = errorMessage(`salaryRange${currency}`, min, max);

  return z.string().transform(parseSalary).pipe(z.number(error).min(min, error).max(max, error));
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

// One item per line, without the bullets that come with a pasted list
export function splitLines(value: string) {
  const items = value.split('\n').map(line => line.replace(/^\s*[-–•*]\s+/, '').trim());
  return [...new Set(items.filter(Boolean))];
}
