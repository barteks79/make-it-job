import Link from 'next/link';

import { GeistPixelSquare } from 'geist/font/pixel';

import { Button } from '@/components/ui/button';
import { FloatingNavigation } from '@/components/custom/floating-navigation';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col flex-1 overflow-y-auto">
      <FloatingNavigation />

      <main className="flex flex-col flex-1 justify-center items-center gap-6 px-4 py-20 text-center">
        <p
          aria-hidden
          className={`text-8xl leading-none text-primary md:text-9xl dark:text-ribbon-end ${GeistPixelSquare.className}`}
        >
          404
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          This page doesn’t exist yet
        </h1>
        <p className="max-w-sm text-muted-foreground text-pretty">
          The address may be wrong, or we haven’t built it. The job offers are here, though.
        </p>
        <Button asChild size="lg">
          <Link href="/offers">Browse offers</Link>
        </Button>
      </main>
    </div>
  );
}
