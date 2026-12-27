# MakeITJob - Website for IT developers looking for jobs

<img src="/public/images/offers-fullscreen.jpg" />

## 💻 Tech Stack

<div>
  
  ![Next.js Badge](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=fff&style=flat)
  ![PostgreSQL Badge](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=fff&style=flat)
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

  3. Set up variables in `.env` file

     ```env

     # Database
     DATABASE_URL=postgresql://postgres:password@localhost:5432/make-it-job
     POSTGRES_PASSWORD=password
     POSTGRES_DB=make-it-job

     # Storage (Neon Console > "dev" branch > Connect > Storage)
     AWS_ENDPOINT_URL_S3=
     AWS_REGION=
     AWS_ACCESS_KEY_ID=
     AWS_SECRET_ACCESS_KEY=

     # Auth
     BETTER_AUTH_SECRET=
     BETTER_AUTH_URL=

     # OAuth
     GOOGLE_CLIENT_ID=
     GOOGLE_CLIENT_SECRET=
     GITHUB_CLIENT_ID=
     GITHUB_CLIENT_SECRET=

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
     
  7. Visit <a src="http://localhost:3000">http://localhost:3000</a> in your browser.

#### Database and file storage

  - The online version uses [Neon](https://neon.com): Postgres and Object Storage from the `production` branch.
    Set `DATABASE_URL` to the pooled connection string and `DATABASE_URL_UNPOOLED` to the direct one, which is used by migrations.
  - Local development uses Postgres from Docker and files from the `dev` branch in Neon, so they never mix with the online version.
  - Both branches have two buckets: `avatars` (public) and `resumes` (private).
  - Companies can't write messages from the app yet. To try out the inbox, apply to a few offers and run `npm run db:seed:messages`,
    which adds a sample answer to every application without one. Use it only on the local database.
  - Every account is on the Free plan until payments are built. To try out the limits of another plan on the local database, run
    `UPDATE "user" SET "plan" = 'premium' WHERE "email" = '...';` (`free`, `premium` or `business`).
  - After changing `src/db/schema.ts`, run `npm run db:generate` to create a migration and `npm run db:migrate` to apply it.
     


      
