export const PASSWORD_LENGTH = { min: 8, max: 100 } as const;

// New accounts go here first, also those created with Google or GitHub
export const COMPLETE_PROFILE_URL = '/complete-profile';

export const SOCIAL_PROVIDERS = { github: 'GitHub', google: 'Google' } as const;

export type SocialProvider = keyof typeof SOCIAL_PROVIDERS;

// Codes that Better Auth adds to the URL as ?error= when an account could not be connected.
// They are also keys of the translations
export const LINK_ERRORS = [
  'access_denied',
  'email_does_not_match',
  'account_already_linked_to_different_user',
  'unable_to_link_account'
] as const;
