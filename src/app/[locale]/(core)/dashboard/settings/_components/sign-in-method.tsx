import { useTranslations } from 'next-intl';
import { CheckIcon } from 'lucide-react';

type SignInMethodProps = React.PropsWithChildren<{
  icon: React.ReactNode;
  name: string;
  description: string;
  isActive: boolean;
}>;

export function SignInMethod({ icon, name, description, isActive, children }: SignInMethodProps) {
  const t = useTranslations('Settings');

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3.5">
      <span className="flex items-center justify-center size-9 shrink-0 rounded-lg bg-raised shadow-raised [&_svg]:size-4">
        {icon}
      </span>

      <div className="flex flex-col flex-1 gap-0.5 min-w-44">
        <h3 className="flex items-center gap-1.5 text-sm font-medium">
          {name}
          {isActive ? (
            <CheckIcon
              role="img"
              aria-label={t('methods.connected')}
              className="size-3.5 text-emerald-600 dark:text-emerald-400"
            />
          ) : undefined}
        </h3>
        <p className="text-sm text-muted-foreground text-pretty">{description}</p>
      </div>

      <div className="flex items-center gap-2 pl-13 @lg:pl-0">{children}</div>
    </li>
  );
}
