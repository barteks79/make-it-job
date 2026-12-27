'use client';

import { useActionState, useState } from 'react';
import { useProfileForm } from '@/store/profile-form';
import { saveProfileChanges } from '../_actions/save-profile-changes';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

import { FormSection, FormSections } from '../../_components/form-section';
import { BiographyInput } from './biography-input';
import { ImageUploader } from './image-uploader';
import { NameFields } from './name-fields';
import { PreviewLayout } from '../../_components/preview-layout';
import { ProfilePreview } from './profile-preview';
import { ResumeUploader } from './resume-uploader';
import { SkillsInput } from './skills-input';

export function ProfileForm({ initialResumeName }: { initialResumeName: string | null }) {
  const profileData = useProfileForm();
  const { username, profile, hasChanges } = profileData;

  const [resumeName, setResumeName] = useState(initialResumeName);

  const [, formAction, isPending] = useActionState(async () => {
    const { initialUsername, initialProfile } = profileData;
    await saveProfileChanges({ username, initialUsername, profile, initialProfile });
    await profileData.refetch({ query: { disableCookieCache: true } });
    toast('Changes were saved');
  }, undefined);

  return (
    <PreviewLayout>
      <form action={formAction}>
        <FormSections>
          <FormSection title="Basics" description="Your picture and the name employers see.">
            <ImageUploader />

            <NameFields />
          </FormSection>

          <FormSection title="Biography" description="A few sentences about you and your work.">
            <BiographyInput />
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
    </PreviewLayout>
  );
}
