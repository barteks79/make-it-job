// Terms with their descriptions, side by side on wider screens
export function DetailsList({ children }: React.PropsWithChildren) {
  return <dl className="flex flex-col border-y divide-y divide-border">{children}</dl>;
}

export function DetailsItem({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <div className="grid gap-x-8 gap-y-1.5 py-4 md:grid-cols-[13rem_minmax(0,1fr)]">
      <dt className="font-medium text-pretty">{title}</dt>
      <dd className="text-muted-foreground text-pretty">{children}</dd>
    </div>
  );
}
