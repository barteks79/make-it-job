CREATE TYPE "public"."language" AS ENUM('en', 'pl');--> statement-breakpoint
ALTER TABLE "post" ADD COLUMN "language" "language" DEFAULT 'en' NOT NULL;--> statement-breakpoint
ALTER TABLE "post" ADD COLUMN "translation" jsonb;