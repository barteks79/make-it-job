-- Sample candidates and views for offers posted by users, for local work with a single account.
-- Can be run again after posting another offer, candidates don't apply twice.
INSERT INTO "public"."user" ("name", "email", "profile")
VALUES
    ('maya', 'maya@example.com', '{"firstName":"Maya","lastName":"Lindqvist","biography":"Frontend developer with four years in product teams. I care about accessible interfaces and fast pages.","skills":["React","TypeScript","Next.js","Tailwind CSS"]}'),
    ('tomasz.w', 'tomasz@example.com', '{"firstName":"Tomasz","lastName":"Wilk","biography":"Fullstack developer. I moved from banking to startups two years ago and stayed.","skills":["Node.js","PostgreSQL","Docker"]}'),
    ('priya', 'priya@example.com', '{"firstName":"Priya","lastName":"Nair","biography":"I design and build small tools for big teams.","skills":["Figma","React","JavaScript"]}'),
    ('oliver', 'oliver@example.com', '{"skills":["Python","SQL","AWS"]}'),
    ('sofia', 'sofia@example.com', '{"firstName":"Sofia","lastName":"Marino"}')
ON CONFLICT ("email") DO NOTHING;

INSERT INTO "public"."application" ("userId", "postId", "createdAt")
SELECT "candidate"."id", "post"."id", NOW() - "candidate"."age"
FROM (
    SELECT "user"."id", "sample"."age"
    FROM "public"."user"
    JOIN (
        VALUES
            ('maya@example.com', INTERVAL '3 hours'),
            ('tomasz@example.com', INTERVAL '1 day 4 hours'),
            ('priya@example.com', INTERVAL '3 days'),
            ('oliver@example.com', INTERVAL '6 days'),
            ('sofia@example.com', INTERVAL '11 days')
    ) AS "sample" ("email", "age") USING ("email")
) AS "candidate"
CROSS JOIN "public"."post"
JOIN "public"."company" ON "company"."id" = "post"."companyId"
WHERE "company"."ownerId" IS NOT NULL
ON CONFLICT DO NOTHING;

-- Between 1 and 12 views on each of the last 30 days, unless the offer already has views from earlier days
INSERT INTO "public"."post_view" ("postId", "viewedOn", "visitorId")
SELECT "post"."id", (NOW() AT TIME ZONE 'UTC')::date - "day", gen_random_uuid()
FROM "public"."post"
JOIN "public"."company" ON "company"."id" = "post"."companyId"
CROSS JOIN generate_series(0, 29) AS "day"
CROSS JOIN LATERAL generate_series(1, 1 + ("day" * 7 + 3) % 12) AS "visitor"
WHERE "company"."ownerId" IS NOT NULL
    AND NOT EXISTS (
        SELECT 1 FROM "public"."post_view"
        WHERE "post_view"."postId" = "post"."id"
            AND "post_view"."viewedOn" < (NOW() AT TIME ZONE 'UTC')::date
    );
