export const ACTIVITY_DAYS = 30; // shown on the charts of views and applications

export const SUBJECT_MAX_LENGTH = 120; // characters

// Keys of the translations, which hold the texts
export const MESSAGE_TEMPLATES = ['interview', 'questions', 'rejection'] as const;
export type MessageTemplate = (typeof MESSAGE_TEMPLATES)[number];

export const OFFER_STATES = ['all', 'open', 'closed'] as const;
export type OfferStateFilter = (typeof OFFER_STATES)[number];
