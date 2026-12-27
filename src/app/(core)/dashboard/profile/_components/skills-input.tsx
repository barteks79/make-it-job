'use client';

import { useState } from 'react';
import { useProfileForm } from '@/store/profile-form';

import { PlusIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PROFILE_LIMITS } from '@/config/profile';

type SkillsInputProps = {
  suggestions?: Readonly<string[]>; // skills that can be added with one click
};

export function SkillsInput({ suggestions = [] }: SkillsInputProps) {
  const { profile, setProfile } = useProfileForm();
  const [skill, setSkill] = useState('');

  const skills = profile.skills ?? [];

  const unusedSuggestions = suggestions.filter(name => !hasSkill(skills, name));

  const handleAdd = () => {
    setProfile({ ...profile, skills: addSkill(skills, skill) });
    setSkill('');
  };

  const handleRemove = (name: string) =>
    setProfile({ ...profile, skills: skills.filter(item => item !== name) });

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Input
          aria-label="Add a skill"
          value={skill}
          onChange={e => setSkill(e.target.value)}
          onKeyDown={e => {
            if (e.key !== 'Enter' && e.key !== ',') return;
            e.preventDefault(); // Enter would submit the whole form
            handleAdd();
          }}
          name="skill"
          maxLength={PROFILE_LIMITS.skill}
          autoComplete="off"
          enterKeyHint="done"
          placeholder="Type a skill and press Enter"
          className="pr-16 md:text-sm"
        />

        {skill.trim() ? (
          <Button
            onClick={handleAdd}
            type="button"
            variant="secondary"
            size="sm"
            className="absolute right-1.5 top-1.5 h-6"
          >
            Add
          </Button>
        ) : undefined}
      </div>

      {skills.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5">
          {skills.map(name => (
            <li
              key={name}
              className="flex items-center h-7 max-w-full pl-3 pr-1 gap-1 rounded-full text-sm bg-secondary shadow-raised"
            >
              <span className="truncate">{name}</span>
              <button
                onClick={() => handleRemove(name)}
                type="button"
                aria-label={`Remove ${name}`}
                className="grid place-items-center size-5 shrink-0 rounded-full text-muted-foreground outline-none transition-colors cursor-pointer hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <XIcon aria-hidden="true" className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      ) : undefined}

      {unusedSuggestions.length > 0 ? (
        <ul aria-label="Suggested skills" className="flex flex-wrap gap-1.5">
          {unusedSuggestions.map(name => (
            <li key={name}>
              <button
                onClick={() => setProfile({ ...profile, skills: addSkill(skills, name) })}
                type="button"
                aria-label={`Add ${name}`}
                className="flex items-center gap-1 h-7 px-2.5 rounded-full border border-dashed border-input text-sm text-muted-foreground outline-none transition-colors cursor-pointer hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <PlusIcon aria-hidden="true" className="size-3" />
                {name}
              </button>
            </li>
          ))}
        </ul>
      ) : undefined}
    </div>
  );
}

function hasSkill(skills: string[], name: string) {
  return skills.some(item => item.toLowerCase() === name.toLowerCase());
}

export function addSkill(skills: string[], skill: string) {
  const name = skill.trim();
  const isFull = skills.length >= PROFILE_LIMITS.skills;

  return name && !isFull && !hasSkill(skills, name) ? [...skills, name] : skills;
}
