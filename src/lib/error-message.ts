import type { Messages } from 'next-intl';

export type ErrorKey = keyof Messages['Errors'];

const SEPARATOR = ':';

// Schemas and Server Actions don't know the language of the page, so instead of a text they give a key from
// "Errors" in the translations, with the limits that go into the text ("textTooLong:80")
export function errorMessage(key: ErrorKey, ...limits: number[]) {
  return [key, ...limits].join(SEPARATOR);
}

export function parseErrorMessage(message: string) {
  const [key, limit, maxLimit] = message.split(SEPARATOR);
  return { key: key as ErrorKey, values: { limit: Number(limit), maxLimit: Number(maxLimit) } };
}
