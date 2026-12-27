export const JOB_TAGS = [
  'Backend Developer',
  'Frontend Developer',
  'Data Scientist',
  'UI Designer',
  'Software Engineer',
  'Cloud Engineer',
  'DevOps Engineer'
] as const;

export type JobTag = (typeof JOB_TAGS)[number];
