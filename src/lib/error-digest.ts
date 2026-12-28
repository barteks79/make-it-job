// The number that finds the error in the logs of the server. Errors from the browser don't have it
export function getErrorDigest(error: unknown) {
  return error instanceof Error && 'digest' in error ? String(error.digest) : undefined;
}
