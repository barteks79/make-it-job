import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields } from 'better-auth/client/plugins';
import type { auth } from './index';

export const authClient = createAuthClient({
  // Coming back to the tab would read the session again, and wake up a sleeping database
  sessionOptions: { refetchOnWindowFocus: false },
  plugins: [inferAdditionalFields<typeof auth>()]
});
