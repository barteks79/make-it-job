'use client';

import { useActionState, useState } from 'react';
import { useProfileForm } from '@/store/profile-form';
import { saveProfileChanges } from '../_actions/save-profile-changes';

import { toast } from 'sonner';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import { FormSection, FormSections } from '../../_components/form-section';
import { ImageUploader } from './image-uploader';
import { ProfileLayout } from './profile-layout';
import { ProfilePreview } from './profile-preview';
import { ResumeUploader } from './resume-uploader';
import { SkillsInput } from './skills-input';

export function ProfileForm({ initialResumeName }: { initialResumeName: string | null }) {
  const profileData = useProfileForm();
  const { username, setUsername, profile, setProfile, hasChanges } = profileData;

  const [resumeName, setResumeName] = useState(initialResumeName);

  const [, formAction, isPending] = useActionState(async () => {
    const { initialUsername, initialProfile } = profileData;
    await saveProfileChanges({ username, initialUsername, profile, initialProfile });
    await profileData.refetch({ query: { disableCookieCache: true } });
    toast('Changes were saved');
  }, undefined);

  return (
    <ProfileLayout>
      <form action={formAction}>
        <FormSections>
          <FormSection title="Basics" description="Your picture and the name employers see.">
            <ImageUploader />

            <div className="flex flex-col gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                className="md:text-sm"
                required
              />
            </div>

            {/* The names have no place in the database yet, so they can't be edited */}
            <div className="grid @md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="first-name">First name</Label>
                <Input id="first-name" placeholder="Coming soon" className="md:text-sm" disabled />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="last-name">Last name</Label>
                <Input id="last-name" placeholder="Coming soon" className="md:text-sm" disabled />
              </div>
            </div>
          </FormSection>

          <FormSection title="Biography" description="A few sentences about you and your work.">
            <Textarea
              aria-label="Biography"
              className="min-h-28 resize-none"
              placeholder="Tell us about yourself"
              value={profile.biography ?? ''}
              onChange={e => setProfile({ ...profile, biography: e.target.value })}
            />
          </FormSection>

          <FormSection title="Skills" description="Technologies and tools you work with.">
            <SkillsInput />
          </FormSection>

          <FormSection title="Resume" description="Saved as soon as you upload it.">
            <ResumeUploader fileName={resumeName} onFileNameChange={setResumeName} />
          </FormSection>

          {/* The line stays above the bar while the sections scroll under it */}
          <footer className="sticky bottom-0 -mt-[0.5px] flex justify-between items-center gap-4 px-4 @md:px-6 py-3 rounded-b-xl border-t bg-card">
            <p aria-live="polite" className="text-sm text-muted-foreground">
              {hasChanges ? 'You have unsaved changes' : 'Everything is saved'}
            </p>

            <Button type="submit" disabled={isPending || !hasChanges}>
              {isPending ? 'Saving...' : 'Save changes'}
            </Button>
          </footer>
        </FormSections>
      </form>

      <ProfilePreview resumeName={resumeName} />
    </ProfileLayout>
  );
}
