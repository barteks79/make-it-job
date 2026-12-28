-- Until now every salary was in US dollars per year. From now on each language of an offer has its
-- own: "en" in US dollars per year, "pl" in zlotys per month. The old ones are converted once
-- (4.2 zlotys for a dollar, 12 months), so no offer is left without a salary
UPDATE "post" SET "translation" = jsonb_set(
	"translation",
	'{salary}',
	to_jsonb(round(("salary" * CASE WHEN "translation"->>'language' = 'pl' THEN 0.35 ELSE 1 END)::numeric))
) WHERE "translation" IS NOT NULL;--> statement-breakpoint
UPDATE "post" SET "salary" = round(("salary" * CASE WHEN "language" = 'pl' THEN 0.35 ELSE 1 END)::numeric);
