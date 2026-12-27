import { cn } from '@/lib/utils';

type FormSectionProps = React.PropsWithChildren<{
  title: string;
  description?: string;
  className?: string;
}>;

// Holds the sections of a dashboard page. The sections adjust to its width, not to the screen
export function FormSections({
  children,
  className
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={cn(
        '@container flex flex-col rounded-xl bg-card shadow-raised divide-y divide-border',
        className
      )}
    >
      {children}
    </div>
  );
}

export function FormSection({ title, description, className, children }: FormSectionProps) {
  return (
    <section className="grid gap-x-8 gap-y-4 px-4 @md:px-6 py-5 @md:py-6 @2xl:grid-cols-[11rem_minmax(0,1fr)]">
      <header className="flex flex-col gap-1">
        <h2 className="text-sm font-medium">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground text-pretty">{description}</p>
        ) : undefined}
      </header>

      <div className={cn('flex flex-col gap-4 min-w-0', className)}>{children}</div>
    </section>
  );
}
