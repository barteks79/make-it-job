export const ACTIVITY_DAYS = 30; // shown on the charts of views and applications

// A random id, so that one person opening an offer many times a day is one view
export const VISITOR_COOKIE = 'visitor';
export const VISITOR_COOKIE_LIFETIME = 365 * 24 * 60 * 60; // in seconds

export const SUBJECT_MAX_LENGTH = 120; // characters

// Keys of the translations, which hold the texts
export const MESSAGE_TEMPLATES = ['interview', 'questions', 'rejection'] as const;
export type MessageTemplate = (typeof MESSAGE_TEMPLATES)[number];

export const OFFER_STATES = ['all', 'open', 'closed'] as const;
export type OfferStateFilter = (typeof OFFER_STATES)[number];
