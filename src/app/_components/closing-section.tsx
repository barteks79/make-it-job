import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { AccountButton } from './account-button';
import { SignalRibbon } from './signal-ribbon';

export function ClosingSection() {
  return (
    <section className="relative isolate flex flex-col items-center gap-8 px-4 pt-60 pb-28 text-center md:pt-88 md:pb-40">
      <SignalRibbon shape="closing" className="absolute inset-x-0 top-0 -z-10 h-64 md:h-96" />

      <h2 className="max-w-4xl text-5xl font-semibold tracking-[-0.045em] text-balance md:text-7xl">
        One profile for every application.
      </h2>
      <p className="max-w-md text-lg text-muted-foreground text-pretty">
        Applying is free and has no limits. You can look around before you create an account.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <AccountButton />
        <Button asChild size="lg" variant="outline">
          <Link href="/offers">Browse offers</Link>
        </Button>
      </div>
    </section>
  );
}
