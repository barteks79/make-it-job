import { z } from 'zod';
import { PROFILE_LIMITS } from '@/config/profile';

export const UsernameSchema = z.string().regex(/\S/).max(PROFILE_LIMITS.username);

// Values are saved as they were typed, otherwise the form would see a difference after saving
export const ProfileSchema = z.object({
  firstName: z.string().max(PROFILE_LIMITS.name).optional(),
  lastName: z.string().max(PROFILE_LIMITS.name).optional(),
  biography: z.string().max(PROFILE_LIMITS.biography).optional(),
  skills: z
    .array(z.string().min(1).max(PROFILE_LIMITS.skill))
    .max(PROFILE_LIMITS.skills)
    .optional()
});

export type ProfileInput = z.infer<typeof ProfileSchema>;
