import { useTranslations } from 'next-intl';
export function ContinueWithSeparator() {
  const t = useTranslations('Auth');

  return (
    <p className="flex items-center gap-3 text-sm text-muted-foreground before:flex-1 before:border-t before:border-border after:flex-1 after:border-t after:border-border">
      {t('orWithEmail')}
    </p>
  );
}
