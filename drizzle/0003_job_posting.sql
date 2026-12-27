CREATE TYPE "public"."plan" AS ENUM('free', 'premium', 'business');--> statement-breakpoint
ALTER TABLE "post" ADD COLUMN "location" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "plan" "plan" DEFAULT 'free' NOT NULL;--> statement-breakpoint
-- Every offer was shown with this location before the column existed
UPDATE "post" SET "location" = 'Toronto, Canada';
