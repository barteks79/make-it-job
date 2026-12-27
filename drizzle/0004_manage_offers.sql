CREATE TABLE "post_view" (
	"postId" uuid NOT NULL,
	"viewedOn" date NOT NULL,
	"visitorId" uuid NOT NULL,
	CONSTRAINT "post_view_postId_viewedOn_visitorId_pk" PRIMARY KEY("postId","viewedOn","visitorId")
);
--> statement-breakpoint
ALTER TABLE "post" ADD COLUMN "closedAt" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "post_view" ADD CONSTRAINT "post_view_postId_post_id_fk" FOREIGN KEY ("postId") REFERENCES "public"."post"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
CREATE INDEX "application_postId_index" ON "application" USING btree ("postId");