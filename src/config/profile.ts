export const PROFILE_LIMITS = {
  username: 50, // characters
  name: 50,
  biography: 2000,
  skill: 50,
  skills: 50 // number of skills
} as const;

export const SUGGESTED_SKILLS: Readonly<string[]> = [
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'SQL',
  'Docker',
  'AWS',
  'Git',
  'Figma'
];

// Steps of the page shown after creating an account
export const PROFILE_STEPS = ['name', 'about', 'skills', 'resume'] as const;
