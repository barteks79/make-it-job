import { z } from 'zod';
import { EXPERIENCES, JOB_TYPES, OFFER_LIMITS, WORK_TYPES } from '@/config/offer-form';
import { formatSalary } from '@/lib/utils';

const SALARY_ERROR = `Enter a yearly salary between ${formatSalary(OFFER_LIMITS.minSalary)} and ${formatSalary(OFFER_LIMITS.maxSalary)}.`;

const offerFields = z.object({
  position: requiredText('Enter the position.', OFFER_LIMITS.position),
  experience: z.enum(EXPERIENCES, 'Choose the experience level.'),
  jobType: z.enum(JOB_TYPES, 'Choose the job type.'),
  workType: z.enum(WORK_TYPES, 'Choose the work type.'),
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
  description: requiredText('Describe the job in a few sentences.', OFFER_LIMITS.description),
  tags: z
    .array(z.string().trim().min(1).max(OFFER_LIMITS.tag))
    .min(1, 'Add at least one technology.')
    .max(OFFER_LIMITS.tags, `Add up to ${OFFER_LIMITS.tags} technologies.`)
    .transform(tags => [...new Set(tags)]),
  information: lines('Add at least one responsibility.'),
  requirements: lines('Add at least one requirement.'),
  companyName: optionalText(OFFER_LIMITS.companyName),
  companyDescription: optionalText(OFFER_LIMITS.companyDescription)
});

// The company is described once, together with its first offer
export function createOfferSchema({ needsCompany }: { needsCompany: boolean }) {
  const schema = needsCompany
    ? offerFields.extend({
        companyName: requiredText('Enter the name of your company.', OFFER_LIMITS.companyName),
        companyDescription: requiredText(
          'Say what your company does.',
          OFFER_LIMITS.companyDescription
        )
      })
    : offerFields;

  return schema.refine(({ workType, location }) => workType === 'Remote' || location !== '', {
    path: ['location'],
    error: 'Enter the city, or choose remote work.',
    // Checked also when other fields are not filled in yet, so all errors show up at once
    when: ({ value }) =>
      offerFields.pick({ workType: true, location: true }).safeParse(value).success
  });
}

export type TOfferInput = z.input<typeof offerFields>;
export type TOffer = z.output<typeof offerFields>;

function requiredText(error: string, maxLength: number) {
  return optionalText(maxLength).min(1, error);
}

function optionalText(maxLength: number) {
  return z.string().trim().max(maxLength, `Use up to ${maxLength} characters.`);
}

function lines(error: string) {
  return z
    .string()
    .transform(splitLines)
    .refine(items => items.length > 0, error)
    .refine(items => items.length <= OFFER_LIMITS.lines, `Add up to ${OFFER_LIMITS.lines} lines.`)
    .refine(
      items => items.every(item => item.length <= OFFER_LIMITS.line),
      `Each line can have up to ${OFFER_LIMITS.line} characters.`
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
