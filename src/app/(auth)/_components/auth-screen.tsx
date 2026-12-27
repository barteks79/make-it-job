import Link from 'next/link';

type AuthScreenProps = React.PropsWithChildren<{
  title: string;
  description: string;
  switchPage: { question: string; label: string; href: string };
}>;

export function AuthScreen({ title, description, switchPage, children }: AuthScreenProps) {
  return (
    <main className="flex flex-col w-full px-5 py-6 overflow-y-auto scrollbar-thin sm:px-10 lg:w-[45%] lg:shrink-0">
      <Link href="/" className="self-start text-2xl font-flavors">
        MakeITJob
      </Link>

      <div className="flex flex-col gap-8 w-full max-w-sm m-auto py-10">
        <header className="flex flex-col gap-1.5">
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="text-muted-foreground text-pretty">{description}</p>
        </header>

        {children}

        <p className="text-sm text-muted-foreground">
          {switchPage.question}{' '}
          <Link
            className="rounded-sm font-medium text-foreground underline underline-offset-4 decoration-input hover:decoration-foreground"
            href={switchPage.href}
          >
            {switchPage.label}
          </Link>
        </p>
      </div>
    </main>
  );
}
