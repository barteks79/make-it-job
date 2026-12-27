import type { User } from '@/db/schema';

// First and last name when the candidate added them, otherwise the username
export function getCandidateName({ name, profile }: Pick<User, 'name' | 'profile'>) {
  const fullName = [profile.firstName?.trim(), profile.lastName?.trim()].filter(Boolean).join(' ');
  return fullName || name;
}
