'use client';

import { useTranslations } from 'next-intl';
import { useProfileForm } from '@/store/profile-form';

import { TagsInput, addTag } from '@/components/custom/tags-input';
import { PROFILE_LIMITS } from '@/config/profile';

type SkillsInputProps = {
  suggestions?: Readonly<string[]>; // skills that can be added with one click
};

export function SkillsInput({ suggestions }: SkillsInputProps) {
  const t = useTranslations('Profile');
  const { profile, setProfile } = useProfileForm();

  return (
    <TagsInput
      tags={profile.skills ?? []}
      onTagsChange={skills => setProfile({ ...profile, skills })}
      maxTags={PROFILE_LIMITS.skills}
      suggestions={suggestions}
      suggestionsLabel={t('skills.suggestions')}
      aria-label={t('skills.add')}
      name="skill"
      maxLength={PROFILE_LIMITS.skill}
      placeholder={t('skills.placeholder')}
    />
  );
}

export function addSkill(skills: string[], skill: string) {
  return addTag(skills, skill, PROFILE_LIMITS.skills);
}
