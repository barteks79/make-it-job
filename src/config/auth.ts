export const PASSWORD_LENGTH = { min: 8, max: 100 } as const;

// New accounts go here first, also those created with Google or GitHub
export const COMPLETE_PROFILE_URL = '/complete-profile';

// Links from emails work this long, in seconds
export const RESET_LINK_LIFETIME = 60 * 60; // an hour
export const EMAIL_LINK_LIFETIME = 24 * 60 * 60; // a day

// Emails of each kind for one user or address
export const EMAIL_LIMIT = { max: 5, window: 60 * 60 } as const; // in seconds
export const EMAIL_LIMIT_CODE = 'EMAIL_LIMIT_REACHED';

// Emails of the whole app within 24 hours. Gmail stops at about 500. Links sent after signing up
// have a lower limit, so that a bot creating accounts can't block resetting a password
export const DAILY_EMAIL_LIMIT = { total: 400, verifyEmail: 250 } as const;
export const DAILY_EMAIL_LIMIT_CODE = 'DAILY_EMAIL_LIMIT_REACHED';

// The new address in an email change belongs to another account
export const EMAIL_TAKEN_CODE = 'EMAIL_TAKEN';

// Pages opened by the links, after Better Auth checks them. It adds ?token= or ?error=.
// Whoever asks for an email passes one of them with the language of the page (addLocale)
export const AUTH_LINK_PAGES = {
  resetPassword: '/reset-password',
  verifyEmail: '/verify-email?result=verified',
  // The first link of an email change goes to the current address, the second to the new one
  approveChange: '/verify-email?result=approved',
  confirmChange: '/verify-email?result=changed'
} as const;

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
