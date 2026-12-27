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
export type ProfileStep = {
  id: 'name' | 'about' | 'skills' | 'resume';
  title: string;
  description: string;
};

export const PROFILE_STEPS: Readonly<ProfileStep[]> = [
  {
    id: 'name',
    title: "What's your name?",
    description: 'Employers see it at the top of your profile.'
  },
  {
    id: 'about',
    title: 'Tell them about you',
    description: 'A picture and a few sentences about what you do.'
  },
  {
    id: 'skills',
    title: 'What do you work with?',
    description: 'Add the technologies and tools you know best.'
  },
  {
    id: 'resume',
    title: 'Add your resume',
    description: 'Upload it once and keep it on your profile.'
  }
];
