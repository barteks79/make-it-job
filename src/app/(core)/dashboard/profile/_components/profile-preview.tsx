'use client';

import { useProfileForm } from '@/store/profile-form';

import { FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { UserAvatar } from '@/components/custom/user-avatar';
import type { Profile } from '@/db/schema';

export function ProfilePreview({ resumeName }: { resumeName: string | null }) {
  const { image, username, profile } = useProfileForm();

  const fullName = getFullName(profile);
  const biography = profile.biography?.trim();
  const skills = profile.skills ?? [];

  return (
    <aside
      aria-label="Profile preview"
      className="flex flex-col rounded-xl bg-card shadow-raised @4xl:sticky @4xl:top-6"
    >
      <p className="px-5 py-3 border-b text-sm text-muted-foreground">Preview for employers</p>

      <div className="flex flex-col gap-4 p-5">
        <UserAvatar src={image} alt="Profile picture" className="size-20" />

        <div className="flex flex-col gap-1.5">
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold tracking-tight wrap-anywhere">
              {fullName || username.trim() || 'Your username'}
            </h2>
            {fullName ? (
              <p className="text-sm text-muted-foreground wrap-anywhere">{username.trim()}</p>
            ) : undefined}
          </div>
          <p className="text-sm text-muted-foreground text-pretty whitespace-pre-line wrap-anywhere">
            {biography || 'Your biography will show up here.'}
          </p>
        </div>
      </div>

      <PreviewSection title="Skills">
        {skills.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {skills.map(skill => (
              <li key={skill} className="flex min-w-0">
                <Badge
                  variant="outline"
                  className="block max-w-full truncate font-normal bg-secondary"
                >
                  {skill}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No skills added yet.</p>
        )}
      </PreviewSection>

      <PreviewSection title="Resume">
        {resumeName ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileText aria-hidden="true" className="size-4 shrink-0" />
            <span className="truncate">{resumeName}</span>
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">No resume added yet.</p>
        )}
      </PreviewSection>
    </aside>
  );
}

function PreviewSection({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <section className="flex flex-col gap-2.5 px-5 py-4 border-t">
      <h3 className="text-sm font-medium">{title}</h3>
      {children}
    </section>
  );
}

function getFullName({ firstName, lastName }: Profile) {
  return [firstName?.trim(), lastName?.trim()].filter(Boolean).join(' ');
}
