type AuthShowcaseProps = React.PropsWithChildren<{ title: string; description: string }>;

// The second half of the screen. The children are drawn in a box that reaches the edges of
// the panel, so their positions in percent match the lines from <Strands />
export function AuthShowcase({ title, description, children }: AuthShowcaseProps) {
  return (
    <aside className="hidden flex-1 p-3 pl-0 min-w-0 lg:block">
      <div className="relative isolate flex flex-col h-full rounded-2xl bg-sidebar shadow-raised overflow-hidden">
        <div
          aria-hidden
          className="absolute top-1/3 -left-1/4 -z-10 size-3/4 rounded-full bg-primary opacity-15 blur-[7rem] dark:opacity-35"
        />
        <div
          aria-hidden
          className="absolute -right-1/4 -bottom-1/4 -z-10 size-3/5 rounded-full bg-cyan-400 opacity-20 blur-[7rem] dark:opacity-15"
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
