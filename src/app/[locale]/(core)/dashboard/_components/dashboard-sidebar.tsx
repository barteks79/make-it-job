import { useTranslations } from 'next-intl';
import {
  BriefcaseBusiness,
  Building2,
  ChartNoAxesColumn,
  ClipboardList,
  Inbox,
  Plus,
  User,
  Settings
} from 'lucide-react';
import { SidebarLink } from './sidebar-link';

export function DashboardSidebar() {
  const t = useTranslations('Navigation');

  return (
    <aside className="sticky left-0 top-0 hidden flex-col gap-6 p-4 w-65 shrink-0 bg-sidebar border-r h-full md:flex">
      <section className="flex flex-col gap-2">
        <h3 className="pl-2 text-xs font-medium text-muted-foreground">{t('dashboard')}</h3>

        <ul className="flex flex-col gap-1">
          <SidebarLink href="/dashboard/applications">
            <BriefcaseBusiness className="size-3.5" />
            {t('applications')}
          </SidebarLink>

          <SidebarLink href="/dashboard/inbox">
            <Inbox className="size-3.5" />
            {t('inbox')}
          </SidebarLink>

          <SidebarLink href="/dashboard/my-offers">
            <ClipboardList className="size-3.5" />
            {t('myOffers')}
          </SidebarLink>

          <SidebarLink href="/dashboard/new-offer">
            <Plus className="size-3.5" />
            {t('newOffer')}
          </SidebarLink>

          <SidebarLink href="/dashboard/my-companies">
            <Building2 className="size-3.5" />
            {t('myCompanies')}
          </SidebarLink>
        </ul>
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="pl-2 text-xs font-medium text-muted-foreground">{t('account')}</h3>

        <ul className="flex flex-col gap-1 h-full">
          <SidebarLink href="/dashboard/profile">
            <User className="size-3.5" />
            {t('profile')}
          </SidebarLink>

          <SidebarLink href="/dashboard/usage">
            <ChartNoAxesColumn className="size-3.5" />
            {t('usage')}
          </SidebarLink>

          <SidebarLink href="/dashboard/settings">
            <Settings className="size-3.5" />
            {t('settings')}
          </SidebarLink>
        </ul>
      </section>
    </aside>
  );
}
