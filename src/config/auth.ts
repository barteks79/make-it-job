export const PASSWORD_LENGTH = { min: 8, max: 100 } as const;

export const PASSWORD_LENGTH_ERRORS = {
  min: `Password must be at least ${PASSWORD_LENGTH.min} characters long.`,
  max: `Password must be at most ${PASSWORD_LENGTH.max} characters long.`
} as const;

// New accounts go here first, also those created with Google or GitHub
export const COMPLETE_PROFILE_URL = '/complete-profile';

export const UNKNOWN_AUTH_ERROR = 'Something went wrong. Please try again in a moment.';

export const SOCIAL_PROVIDERS = { github: 'GitHub', google: 'Google' } as const;

export type SocialProvider = keyof typeof SOCIAL_PROVIDERS;

// Codes that Better Auth adds to the URL as ?error= when an account could not be connected
export const LINK_ERRORS: Readonly<Record<string, string>> = {
  access_denied: 'Connecting was cancelled.',
  email_does_not_match:
    'That account uses a different email address. You can connect only accounts with the same email as this one.',
  account_already_linked_to_different_user: 'That account is already connected to another user.',
  unable_to_link_account:
    'The email address of that account is not verified. Verify it with the provider and try again.'
};

export const DEFAULT_LINK_ERROR = 'Something went wrong. Please try again.';
