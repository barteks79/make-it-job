import {
  pgTable,
  bigint,
  integer,
  uuid,
  text,
  timestamp,
  boolean,
  jsonb,
  doublePrecision,
  pgEnum,
  unique,
  index,
  date,
  primaryKey
} from 'drizzle-orm/pg-core';

import type { InferSelectModel, InferInsertModel } from 'drizzle-orm';

const timestamps = {
  createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date())
};

export const languageEnum = pgEnum('language', ['en', 'pl']);
export const experienceEnum = pgEnum('experience', ['Junior', 'Mid', 'Senior']);
export const jobTypeEnum = pgEnum('jobType', ['Full time', 'Part-time', 'Freelance', 'Internship']);
export const workTypeEnum = pgEnum('workType', ['Remote', 'On-site', 'Hybrid']);
export const applicationStatusEnum = pgEnum('applicationStatus', [
  'Pending',
  'Accepted',
  'Rejected'
]);
export const planEnum = pgEnum('plan', ['free', 'premium', 'business']);
export const messageSenderEnum = pgEnum('messageSender', ['Company', 'Candidate']);
export const resumeExtensionEnum = pgEnum('resumeExtension', ['.pdf', '.doc', '.docx']);

export type Profile = {
  firstName?: string;
  lastName?: string;
  biography?: string;
  skills?: string[];
};

export const users = pgTable('user', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  email: text('email').unique().notNull(),
  emailVerified: boolean('emailVerified').default(false).notNull(),
  image: text('image'), // object key in the "avatars" bucket
  profile: jsonb('profile').$type<Profile>().default({}).notNull(),
  providerImage: text('providerImage'),
  plan: planEnum('plan').default('free').notNull(),
  ...timestamps
});

export const accounts = pgTable('account', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('userId')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt', { withTimezone: true }),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt', { withTimezone: true }),
  scope: text('scope'),
  idToken: text('idToken'),
  password: text('password'),
  ...timestamps
});

export const sessions = pgTable('session', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('userId')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  token: text('token').notNull().unique(),
  expiresAt: timestamp('expiresAt', { withTimezone: true }).notNull(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  ...timestamps
});

export const verifications = pgTable('verification', {
  id: uuid('id').defaultRandom().primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt', { withTimezone: true }).notNull(),
  ...timestamps
});

// Requests to Better Auth from one IP address to one path. It deletes the old rows itself
export const rateLimits = pgTable('rateLimit', {
  id: uuid('id').defaultRandom().primaryKey(),
  key: text('key').notNull().unique(),
  count: integer('count').notNull(),
  lastRequest: bigint('lastRequest', { mode: 'number' }).notNull() // in milliseconds
});

export const companies = pgTable('company', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull().unique(),
  ownerId: uuid('ownerId').references(() => users.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  description: text('description'),
  image: text('image').unique(), // object key of the logo in the "avatars" bucket
  ...timestamps
});

// The texts and the salary of an offer in its second language
export type PostTranslation = {
  language: (typeof languageEnum.enumValues)[number];
  position: string;
  description: string;
  salary: number;
  information: string[];
  requirements: string[];
};

export const posts = pgTable('post', {
  id: uuid('id').defaultRandom().primaryKey(),
  position: text('position').notNull(),
  companyId: uuid('companyId')
    .references(() => companies.id, { onDelete: 'cascade', onUpdate: 'cascade' })
    .notNull(),
  experience: experienceEnum('experience').notNull(),
  jobType: jobTypeEnum('jobType').notNull(),
  workType: workTypeEnum('workType').notNull(),
  salary: doublePrecision('salary').notNull(), // in the currency of `language`, see SALARY_UNITS
  location: text('location'), // remote offers may not have one
  description: text('description').notNull(),
  tags: text('tags').array().notNull(),
  information: text('information').array().notNull(),
  requirements: text('requirements').array().notNull(),
  language: languageEnum('language').default('en').notNull(), // of the texts and the salary above
  translation: jsonb('translation').$type<PostTranslation>(),
  // Closed offers are hidden from candidates. The row stays, so it still counts towards the plan limit
  closedAt: timestamp('closedAt', { withTimezone: true }),
  ...timestamps
});

// One row for each view. The visitor is a hash for signed in users, which makes it one view a day,
// and a random id for others (record-post-view.ts)
export const postViews = pgTable(
  'post_view',
  {
    postId: uuid('postId')
      .references(() => posts.id, { onDelete: 'cascade', onUpdate: 'cascade' })
      .notNull(),
    viewedOn: date('viewedOn').notNull(), // in UTC
    visitorId: uuid('visitorId').notNull()
  },
  table => [primaryKey({ columns: [table.postId, table.viewedOn, table.visitorId] })]
);

export const bookmarks = pgTable('bookmark', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('userId')
    .references(() => users.id, { onDelete: 'cascade', onUpdate: 'cascade' })
    .notNull(),
  postId: uuid('postId')
    .references(() => posts.id, { onDelete: 'cascade', onUpdate: 'cascade' })
    .notNull(),
  ...timestamps
});

export const applications = pgTable(
  'application',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('userId')
      .references(() => users.id, { onDelete: 'cascade', onUpdate: 'cascade' })
      .notNull(),
    postId: uuid('postId')
      .references(() => posts.id, { onDelete: 'cascade', onUpdate: 'cascade' })
      .notNull(),
    status: applicationStatusEnum('status').default('Pending').notNull(),
    ...timestamps
  },
  table => [
    unique().on(table.userId, table.postId), // one application per offer
    index().on(table.postId)
  ]
);

// The candidate and the company of a conversation come from the application it is about
export const conversations = pgTable(
  'conversation',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    applicationId: uuid('applicationId')
      .references(() => applications.id, { onDelete: 'cascade', onUpdate: 'cascade' })
      .notNull(),
    subject: text('subject').notNull(),
    ...timestamps
  },
  table => [index().on(table.applicationId)]
);

export const messages = pgTable(
  'message',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    conversationId: uuid('conversationId')
      .references(() => conversations.id, { onDelete: 'cascade', onUpdate: 'cascade' })
      .notNull(),
    sender: messageSenderEnum('sender').notNull(),
    body: text('body').notNull(),
    readAt: timestamp('readAt', { withTimezone: true }), // when the other side opened it
    ...timestamps
  },
  table => [index().on(table.conversationId, table.createdAt)]
);

export const resumes = pgTable('resume', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('userId')
    .references(() => users.id, { onDelete: 'cascade', onUpdate: 'cascade' })
    .notNull()
    .unique(), // one resume per user
  fileName: text('fileName').notNull(),
  extension: resumeExtensionEnum('extension').notNull(),
  key: text('key').notNull(), // object key in the "resumes" bucket
  ...timestamps
});

export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;

export type Company = InferSelectModel<typeof companies>;
export type NewCompany = InferInsertModel<typeof companies>;

export type JobPost = InferSelectModel<typeof posts>;
export type NewJobPost = InferInsertModel<typeof posts>;

export type Bookmark = InferSelectModel<typeof bookmarks>;
export type NewBookmark = InferInsertModel<typeof bookmarks>;

export type Application = InferSelectModel<typeof applications>;
export type NewApplication = InferInsertModel<typeof applications>;

export type Conversation = InferSelectModel<typeof conversations>;
export type NewConversation = InferInsertModel<typeof conversations>;

export type Message = InferSelectModel<typeof messages>;
export type NewMessage = InferInsertModel<typeof messages>;

export type Resume = InferSelectModel<typeof resumes>;
export type NewResume = InferInsertModel<typeof resumes>;
