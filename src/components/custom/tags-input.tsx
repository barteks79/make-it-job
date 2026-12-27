'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { PlusIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type TagsInputProps = {
  tags: string[];
  onTagsChange: (tags: string[]) => void;
  maxTags: number;
  suggestions?: Readonly<string[]>; // tags that can be added with one click
  suggestionsLabel?: string;
} & Omit<React.ComponentProps<typeof Input>, 'value' | 'onChange' | 'onKeyDown' | 'className'>;

export function TagsInput({
  tags,
  onTagsChange,
  maxTags,
  suggestions = [],
  suggestionsLabel,
  ...inputProps
}: TagsInputProps) {
  const t = useTranslations('Common');
  const [typedTag, setTypedTag] = useState('');

  const unusedSuggestions = suggestions.filter(name => !hasTag(tags, name));

  const handleAdd = () => {
    onTagsChange(addTag(tags, typedTag, maxTags));
    setTypedTag('');
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Input
          value={typedTag}
          onChange={e => setTypedTag(e.target.value)}
          onKeyDown={e => {
            if (e.key !== 'Enter' && e.key !== ',') return;
            e.preventDefault(); // Enter would submit the whole form
            handleAdd();
          }}
          autoComplete="off"
          enterKeyHint="done"
          className="pr-16 md:text-sm"
          {...inputProps}
        />

        {typedTag.trim() ? (
          <Button
            onClick={handleAdd}
            type="button"
            variant="secondary"
            size="sm"
            className="absolute right-1.5 top-1.5 h-6"
          >
            {t('add')}
          </Button>
        ) : undefined}
      </div>

      {tags.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5">
          {tags.map(name => (
            <li
              key={name}
              className="flex items-center h-7 max-w-full pl-3 pr-1 gap-1 rounded-full text-sm bg-secondary shadow-raised"
            >
              <span className="truncate">{name}</span>
              <button
                onClick={() => onTagsChange(tags.filter(item => item !== name))}
                type="button"
                aria-label={t('removeTag', { name })}
                className="grid place-items-center size-5 shrink-0 rounded-full text-muted-foreground outline-none transition-colors cursor-pointer hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <XIcon aria-hidden="true" className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      ) : undefined}

      {unusedSuggestions.length > 0 ? (
        <ul aria-label={suggestionsLabel} className="flex flex-wrap gap-1.5">
          {unusedSuggestions.map(name => (
            <li key={name}>
              <button
                onClick={() => onTagsChange(addTag(tags, name, maxTags))}
                type="button"
                aria-label={t('addTag', { name })}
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

function hasTag(tags: string[], name: string) {
  return tags.some(item => item.toLowerCase() === name.toLowerCase());
}

export function addTag(tags: string[], typedTag: string, maxTags: number) {
  const name = typedTag.trim();
  const isFull = tags.length >= maxTags;

  return name && !isFull && !hasTag(tags, name) ? [...tags, name] : tags;
}
