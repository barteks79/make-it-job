type AuthShowcaseProps = React.PropsWithChildren<{ title: string; description: string }>;

// The second half of the screen. The children are drawn in a box that reaches the edges of
// the panel, so their positions in percent match the lines from <Strands />
export function AuthShowcase({ title, description, children }: AuthShowcaseProps) {
  return (
    <aside className="hidden flex-1 p-3 pl-0 min-w-0 lg:block">
      <div className="relative isolate flex flex-col h-full rounded-2xl bg-sidebar shadow-raised overflow-hidden">
        {/* Gradients and not blurred shapes, because a blur is computed again in every frame of
            the animation above it */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-15 bg-[radial-gradient(60%_65%_at_12%_72%,var(--color-primary),--alpha(var(--color-primary)/55%)_35%,--alpha(var(--color-primary)/15%)_70%,transparent)] dark:opacity-50"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-25 bg-[radial-gradient(55%_50%_at_95%_100%,var(--color-cyan-400),--alpha(var(--color-cyan-400)/50%)_35%,--alpha(var(--color-cyan-400)/12%)_70%,transparent)] dark:opacity-15"
        />

        <header className="flex flex-col gap-1.5 px-10 pt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-balance">{title}</h2>
          <p className="max-w-md text-muted-foreground text-pretty">{description}</p>
        </header>

        <div className="relative flex-1 min-h-0">{children}</div>
      </div>
    </aside>
  );
}
