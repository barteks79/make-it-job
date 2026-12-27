export const ACTIVITY_DAYS = 30; // shown on the charts of views and applications

// A random id, so that one person opening an offer many times a day is one view
export const VISITOR_COOKIE = 'visitor';
export const VISITOR_COOKIE_LIFETIME = 365 * 24 * 60 * 60; // in seconds

export const SUBJECT_MAX_LENGTH = 120; // characters

export type MessageTemplate = { label: string; subject: string; body: string };

// {name}, {position} and {company} are filled in for the chosen candidate
export const MESSAGE_TEMPLATES: Readonly<MessageTemplate[]> = [
  {
    label: 'Interview',
    subject: 'Invitation to an interview',
    body: 'Hi {name},\n\nthank you for applying for the {position} role. We liked your profile and would like to invite you to a short video call.\n\nWhich days and hours suit you best next week?\n\nBest regards,\n{company}'
  },
  {
    label: 'Questions',
    subject: 'A few questions about your application',
    body: 'Hi {name},\n\nthank you for applying for the {position} role. Before we go further, we would like to know:\n\n1. When could you start?\n2. Which of your projects are you most proud of?\n\nBest regards,\n{company}'
  },
  {
    label: 'Rejection',
    subject: 'Your application',
    body: 'Hi {name},\n\nthank you for your interest in the {position} role and the time you put into applying. This time we decided to go on with other candidates.\n\nWe wish you good luck and hope you will apply to us again.\n\nBest regards,\n{company}'
  }
];

export type OfferStateFilter = 'all' | 'open' | 'closed';

export const OFFER_STATES: Readonly<{ value: OfferStateFilter; label: string }[]> = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' }
];
