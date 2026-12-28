import { z } from 'zod';
import { COMPANY_TEXT_LIMITS } from '@/config/company';
import { errorMessage } from '@/lib/error-message';
import { requiredText } from '@/lib/text-schema';

export const companySchema = z.object({
  name: requiredText(errorMessage('companyNameRequired'), COMPANY_TEXT_LIMITS.name),
  description: requiredText(
    errorMessage('companyDescriptionRequired'),
    COMPANY_TEXT_LIMITS.description
  ),
  logo: z.string().max(255).nullable().optional() // key of a new file, null removes the logo
});

export type TCompany = z.infer<typeof companySchema>;
