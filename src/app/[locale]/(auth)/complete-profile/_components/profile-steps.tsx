'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { useProfileForm } from '@/store/profile-form';
import { saveProfileChanges } from '@/app/[locale]/(core)/dashboard/profile/_actions/save-profile-changes';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

import { BiographyInput } from '@/app/[locale]/(core)/dashboard/profile/_components/biography-input';
import { ImageUploader } from '@/app/[locale]/(core)/dashboard/profile/_components/image-uploader';
import { NameFields } from '@/app/[locale]/(core)/dashboard/profile/_components/name-fields';
import { ResumeUploader } from '@/app/[locale]/(core)/dashboard/profile/_components/resume-uploader';
import {
  SkillsInput,
  addSkill
} from '@/app/[locale]/(core)/dashboard/profile/_components/skills-input';
import { AuthPanel } from '../../_components/auth-screen';
import { ProfileShowcase } from './profile-showcase';
import { StepProgress } from './step-progress';

import { PROFILE_STEPS, SUGGESTED_SKILLS } from '@/config/profile';

const NEXT_PAGE = '/offers';

export function ProfileSteps({ initialResumeName }: { initialResumeName: string | null }) {
  const t = useTranslations('Auth');
  const profileData = useProfileForm();
  const { username, initialUsername, profile, initialProfile } = profileData;

  const router = useRouter();
  const stepNumber = getStepNumber(useSearchParams().get('step'));
  const step = PROFILE_STEPS[stepNumber - 1];
  const isLastStep = stepNumber === PROFILE_STEPS.length;

  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(stepNumber);

  const [resumeName, setResumeName] = useState(initialResumeName);
  const [hasError, setHasError] = useState(false);
  const [isSaving, startSaving] = useTransition();

  // The focused button can disappear with the previous step, and screen readers should
  // read the new title
  useEffect(() => {
    if (shownStep.current !== stepNumber) headingRef.current?.focus();
    shownStep.current = stepNumber;
  }, [stepNumber]);

  // Steps are in the URL, so the back button of the browser returns to the previous one
  const goToStep = (number: number) => {
    setHasError(false);
    window.history.pushState(null, '', `?step=${number}`);
  };

  const goForward = () => {
    if (isLastStep) router.push(NEXT_PAGE);
    else goToStep(stepNumber + 1);
  };

  const handleSkip = () => {
    profileData.setUsername(initialUsername);
    profileData.setProfile(initialProfile);
    goForward();
  };

  // Every step is saved on its own, so leaving the page loses nothing from the previous ones
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    // A skill can be typed in but not added yet
    const typedSkill = new FormData(event.currentTarget).get('skill');
    const newProfile =
      typeof typedSkill === 'string'
        ? { ...profile, skills: addSkill(profile.skills ?? [], typedSkill) }
        : profile;

    const hasChanges = profileData.hasChanges || newProfile.skills !== profile.skills;
    if (!hasChanges) return goForward();

    profileData.setProfile(newProfile);
    setHasError(false);

    startSaving(async () => {
      try {
        await saveProfileChanges({
          username,
          initialUsername,
          profile: newProfile,
          initialProfile
        });
        await profileData.refetch({ query: { disableCookieCache: true } });
        goForward();
      } catch (error) {
        console.error(error);
        setHasError(true);
      }
    });
  };

  return (
    <>
      <AuthPanel
        action={
          <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
            <Link href={NEXT_PAGE}>{t('completeProfile.finishLater')}</Link>
          </Button>
        }
      >
        <StepProgress current={stepNumber} total={PROFILE_STEPS.length} />

        {/* As high as the longest step, so the progress bar and the title stay in place */}
        <form
          key={step}
          onSubmit={handleSubmit}
          className="flex flex-col gap-8 min-h-114 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 motion-safe:duration-300"
        >
          <header className="flex flex-col gap-1.5">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-3xl font-semibold tracking-tight outline-none"
            >
              {t(`completeProfile.steps.${step}.title`)}
            </h1>
            <p className="text-muted-foreground text-pretty">
              {t(`completeProfile.steps.${step}.description`)}
            </p>
          </header>

          {step === 'name' ? <NameFields /> : undefined}

          {step === 'about' ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <p className="text-sm leading-none font-medium">{t('completeProfile.picture')}</p>
                <ImageUploader />
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-sm leading-none font-medium">{t('completeProfile.biography')}</p>
                <BiographyInput />
              </div>
            </div>
          ) : undefined}

          {step === 'skills' ? <SkillsInput suggestions={SUGGESTED_SKILLS} /> : undefined}

          {step === 'resume' ? (
            <ResumeUploader fileName={resumeName} onFileNameChange={setResumeName} />
          ) : undefined}

          <footer className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              {stepNumber > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  disabled={isSaving}
                  onClick={() => goToStep(stepNumber - 1)}
                >
                  {t('completeProfile.back')}
                </Button>
              ) : undefined}

              <Button
                type="button"
                variant="ghost"
                size="lg"
                className="ml-auto text-muted-foreground"
                disabled={isSaving}
                onClick={handleSkip}
              >
                {t('completeProfile.skip')}
              </Button>

              <Button type="submit" size="lg" disabled={isSaving}>
                {isSaving ? <Spinner /> : undefined}
                {isLastStep ? t('completeProfile.finish') : t('completeProfile.continue')}
              </Button>
            </div>

            {hasError ? (
              <p role="alert" className="text-sm text-destructive">
                {t('completeProfile.saveError')}
              </p>
            ) : undefined}
          </footer>
        </form>
      </AuthPanel>

      <ProfileShowcase resumeName={resumeName} />
    </>
  );
}

function getStepNumber(param: string | null) {
  const number = Number(param);
  return Number.isInteger(number) && number >= 1 && number <= PROFILE_STEPS.length ? number : 1;
}
