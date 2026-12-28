# MakeITJob - Website for IT developers looking for jobs

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/landing-light.webp" />
  <img src="docs/screenshots/landing-dark.webp" alt="Landing page with a job finder written as one sentence" />
</picture>

A job board for the IT industry. Candidates browse offers, apply and follow the answers in one place, companies post their own offers.

## ✨ Features

- **Offers** as a table or cards, with filters by job type, work type, experience, salary and post date, and a resizable details panel.
- **Applications** with their status and an **inbox** for messages from companies.
- **Bookmarks** for offers to come back to.
- **Public profile** with a picture, skills and a resume, next to a live preview of what employers see.
- **Posting offers** with a live preview, plan limits and a page that shows how much of the plan is used.
- **Companies** with a name, logo and description shared by all their offers: one on the Free and Premium plans, up to three on Business.
- **Managing own offers**: views and applications on a chart, applicants with their profile and resume, accepting or rejecting them, messages, editing and closing an offer.
- **Accounts** with email and password, Google or GitHub, and a short profile setup after signing up.
- **Emails** in both languages with links to reset a password, confirm an address and change it.
- **English and Polish** interface, with salaries in US dollars a year or zlotys a month, offers written in one or both languages and a filter by offer language.
- Dark and light theme, and a layout that works on phones.

## 📸 Screenshots

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/offers-light.webp" />
  <img src="docs/screenshots/offers-dark.webp" alt="Offers with filters and the details of a chosen offer" />
</picture>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/offers-cards.webp" alt="Offers as cards" /><p align="center">Offers as cards</p></td>
    <td width="50%"><img src="docs/screenshots/applications.webp" alt="Applications" /><p align="center">Applications</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/inbox.webp" alt="Inbox" /><p align="center">Inbox</p></td>
    <td width="50%"><img src="docs/screenshots/profile.webp" alt="Public profile" /><p align="center">Public profile</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/new-offer.webp" alt="Posting an offer" /><p align="center">Posting an offer</p></td>
    <td width="50%"><img src="docs/screenshots/plans.webp" alt="Plans" /><p align="center">Plans</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/pricing.webp" alt="Pricing page" /><p align="center">Pricing page</p></td>
    <td width="50%"><img src="docs/screenshots/sign-in.webp" alt="Signing in" /><p align="center">Signing in</p></td>
  </tr>
</table>

#### On a phone

<p align="center">
  <img src="docs/screenshots/phone-landing.webp" alt="Landing page on a phone" width="30%" />
  <img src="docs/screenshots/phone-offers.webp" alt="Offers on a phone" width="30%" />
  <img src="docs/screenshots/phone-inbox.webp" alt="Inbox on a phone" width="30%" />
</p>

## 💻 Tech Stack

<div>
  
  ![Next.js Badge](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=fff&style=flat)
  ![React Badge](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=000&style=flat)
  ![TypeScript Badge](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=flat)
  ![PostgreSQL Badge](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=fff&style=flat)
  ![Neon Badge](https://img.shields.io/badge/Neon-34D59A?logo=neon&logoColor=000&style=flat)
  ![Drizzle Badge](https://img.shields.io/badge/Drizzle-C5F74F?logo=drizzle&logoColor=000&style=flat)
  ![Better Auth Badge](https://img.shields.io/badge/Better%20Auth-FFF?logo=betterauth&logoColor=000&style=flat)
  ![Tailwind CSS Badge](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=fff&style=flat)
  ![shadcn/ui Badge](https://img.shields.io/badge/shadcn%2Fui-000?logo=shadcnui&logoColor=fff&style=flat)
  
</div>

## ⚙️ Installation

> [!WARNING]  
> Application is still in **development**. Some features might not be available or might not work as intended.



#### Follow these steps to run the app on your local environment.

  *You must install* `Node.js`, `Git` *and* `Docker Desktop` *before running scripts below.*
  
  1. Clone the Repository 

     ```bash
     
     git clone https://github.com/barteks79/make-it-job.git
     
     ```
    
  2. Install Dependencies

     ```bash
     
     npm install
     
     ```

  3. Copy `.env.example` to `.env.development.local` and fill it in

     ```env

     # Database
     DATABASE_URL=postgresql://postgres:password@localhost:5432/make-it-job
     POSTGRES_PASSWORD=password
     POSTGRES_DB=make-it-job

     # Storage, optional: needed to upload files (Neon Console > "dev" branch > Connect > Storage)
     AWS_ENDPOINT_URL_S3=
     AWS_REGION=
     AWS_ACCESS_KEY_ID=
     AWS_SECRET_ACCESS_KEY=

     # Auth (the secret is any long random text)
     BETTER_AUTH_SECRET=
     BETTER_AUTH_URL=http://localhost:3000

     # OAuth, optional: needed to sign in with Google and GitHub
     GOOGLE_CLIENT_ID=
     GOOGLE_CLIENT_SECRET=
     GITHUB_CLIENT_ID=
     GITHUB_CLIENT_SECRET=

     # Emails, optional: a Gmail account and its app password (https://myaccount.google.com/apppasswords)
     GMAIL_MAIL=
     GMAIL_PASSWORD=

     ```

  4. Open `Docker Desktop` and run:

     ```bash

     docker compose up -d

     ```

  5. Create the tables and fill them with sample data

     ```bash

     npm run db:migrate
     npm run db:seed

     ```

  6. Start the app

     ```bash

     npm run dev

     ```
     
  7. Visit [http://localhost:3000](http://localhost:3000) in your browser.

#### Database and file storage

  - Variables are described and checked in `src/env.ts`, so the app does not start when a required one is missing or wrong.
    In server code use `env` from `@/env` instead of `process.env`.
  - `npm run dev`, `npm run db:migrate`, `npm run db:seed` and Docker read `.env.development.local`.
  - `npm run build` and `npm start` read `.env.production.local`, so on your computer they also use the production database.
    To migrate that database, run `npm run db:migrate:prod`. Sample data never goes there.
  - The online version uses [Neon](https://neon.com): Postgres and Object Storage from the `production` branch.
    In `.env.production.local` set `DATABASE_URL` to the pooled connection string and `DATABASE_URL_UNPOOLED` to the direct one, which is used by migrations.
  - Local development uses Postgres from Docker and files from the `dev` branch in Neon, so they never mix with the online version.
  - Both branches have two buckets: `avatars` (public, with company logos under `logos/`) and `resumes` (private).
  - `npm run db:seed` also sends the logos of the sample companies from `src/db/seed/logos` to the storage.
    Without the storage variables it skips them and the companies show the first letter of their name.
  - Emails go through Gmail, which allows about 500 a day. Without the `GMAIL_*` variables `npm run dev` prints them in the terminal,
    so their links still work, and `npm start` hides everything that needs an email. The app stops at 400 a day (`DAILY_EMAIL_LIMIT`).
  - The sample offers have no owner who could answer. To try out the inbox, apply to a few of them and run `npm run db:seed:messages`,
    which adds a sample answer to every application without one. Use it only on the local database.
  - To try out managing offers with a single account, post an offer and run `npm run db:seed:applicants`, which adds
    sample candidates and views to offers posted by users. Use it only on the local database.
  - Every account starts on the Free plan. Payments are not built, so changing the plan on the Usage or Pricing page works right away
    and costs nothing.
  - After changing `src/db/schema.ts`, run `npm run db:generate` to create a migration and `npm run db:migrate` to apply it.
