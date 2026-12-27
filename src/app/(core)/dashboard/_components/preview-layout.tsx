// The form with its preview, which goes below the form when there is no room next to it
export function PreviewLayout({ children }: React.PropsWithChildren) {
  return (
    <div className="@container max-w-6xl">
      <div className="grid items-start gap-6 @4xl:grid-cols-[minmax(0,1fr)_20rem]">{children}</div>
    </div>
  );
}
