import { Link } from '@/i18n/navigation';
import { Logo } from '@/components/custom/logo';

type AuthScreenProps = React.PropsWithChildren<{
  title: string;
  description: React.ReactNode;
  switchPage?: { question?: string; label: string; href: string };
}>;

export function AuthScreen({ title, description, switchPage, children }: AuthScreenProps) {
  return (
    <AuthPanel>
      <header className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-muted-foreground text-pretty">{description}</p>
      </header>

      {children}

      {switchPage ? (
        <p className="text-sm text-muted-foreground">
          {switchPage.question ? `${switchPage.question} ` : undefined}
          <Link
            className="rounded-sm font-medium text-foreground underline underline-offset-4 decoration-input hover:decoration-foreground"
            href={switchPage.href}
          >
            {switchPage.label}
          </Link>
        </p>
      ) : undefined}
    </AuthPanel>
  );
}

// The first half of the screen. `action` goes to its top right corner
export function AuthPanel({
  action,
  children
}: React.PropsWithChildren<{ action?: React.ReactNode }>) {
  return (
    <main className="flex flex-col w-full px-5 py-6 overflow-y-auto scrollbar-thin sm:px-10 lg:w-[45%] lg:shrink-0">
      <div className="flex justify-between items-center gap-4">
        <Link href="/" className="rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
          <Logo size="lg" />
        </Link>
        {action}
      </div>

      <div className="flex flex-col gap-8 w-full max-w-sm m-auto py-10">{children}</div>
    </main>
  );
}
