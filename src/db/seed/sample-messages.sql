-- Sample answers from companies, for local work until companies can write from the app.
-- Every application that has no conversation yet gets one, so it can be run again after applying to more offers.
WITH "template" ("variant", "step", "sender", "age", "isRead", "body") AS (
    VALUES
        (0, 1, 'Company', INTERVAL '40 minutes', FALSE, E'Hi,\n\nthank you for applying for the {position} role. We liked your profile and would like to invite you to a 45-minute video call with the team lead.\n\nWould Tuesday at 10:00 or Wednesday at 14:00 work for you? If not, send us a time that suits you better.\n\nBest regards,\n{company} recruitment team'),

        (1, 1, 'Company', INTERVAL '3 days', TRUE, E'Hi,\n\nwe are going through the applications for the {position} role and have two questions for you:\n\n1. When could you start?\n2. Which project from the last year are you most proud of, and what was your part in it?\n\nBest regards,\n{company} recruitment team'),
        (1, 2, 'Candidate', INTERVAL '2 days 5 hours', TRUE, E'Hello,\n\nI could start in a month. The project I am most proud of is a booking app for a local sports club: I built it from the first sketch to the release, and about 300 people use it every week.\n\nI am happy to show you the code.'),
        (1, 3, 'Company', INTERVAL '1 day 2 hours', FALSE, E'Thank you for the quick answer, the booking app sounds great.\n\nPlease send us a link to the code. We will look at it together with the team and come back to you by the end of the week.\n\nBest regards,\n{company} recruitment team'),

        (2, 1, 'Company', INTERVAL '6 days', TRUE, E'Hi,\n\nwe received your application for the {position} role. We read every application ourselves, so it can take us up to two weeks to answer.\n\nIf you want to add anything in the meantime, just reply to this message.\n\nBest regards,\n{company} recruitment team')
),
"subjects" ("variant", "subject") AS (
    VALUES
        (0, 'Invitation to an interview'),
        (1, 'Two questions about your application'),
        (2, 'We received your application')
),
"target" AS (
    SELECT
        "application"."id" AS "applicationId",
        "post"."position",
        "company"."name" AS "company",
        (ROW_NUMBER() OVER (PARTITION BY "application"."userId" ORDER BY "application"."createdAt") - 1) % 3 AS "variant"
    FROM "public"."application"
    JOIN "public"."post" ON "post"."id" = "application"."postId"
    JOIN "public"."company" ON "company"."id" = "post"."companyId"
    WHERE NOT EXISTS (
        SELECT 1 FROM "public"."conversation" WHERE "conversation"."applicationId" = "application"."id"
    )
),
"created" AS (
    INSERT INTO "public"."conversation" ("applicationId", "subject")
    SELECT "applicationId", "subject" FROM "target" JOIN "subjects" USING ("variant")
    RETURNING "id", "applicationId"
)
INSERT INTO "public"."message" ("conversationId", "sender", "body", "readAt", "createdAt")
SELECT
    "created"."id",
    "template"."sender"::"public"."messageSender",
    REPLACE(REPLACE("template"."body", '{position}', "target"."position"), '{company}', "target"."company"),
    CASE WHEN "template"."isRead" THEN NOW() - "template"."age" + INTERVAL '10 minutes' END,
    NOW() - "template"."age"
FROM "created"
JOIN "target" USING ("applicationId")
JOIN "template" USING ("variant");
