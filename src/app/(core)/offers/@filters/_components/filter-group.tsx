import { useId } from 'react';

export function FilterGroup({
  label,
  children
}: {
  label: 'Job Type' | 'Work Type' | 'Experience' | 'Post Date' | 'Annual Salary (USD)';
  children: React.ReactNode;
}) {
  const labelId = useId();

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="flex flex-col gap-2 px-5 pt-3.5 pb-4 border-b last:border-none"
    >
      <h3 id={labelId} className="text-xs font-medium text-muted-foreground">
        {label}
      </h3>
      {children}
    </div>
  );
}
