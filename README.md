# Forester's Field Kit

Study tools for forestry students, organised by course (formerly LeafID):

- **Dendrology** – tree ID by leaf for the 26 species on the Ontario tree ID list (Mh, Mr, Ms, Mm, Mp, Or, Ow, Ob, Be, Iw, Bw, By, Al, Ew, Bd, Aw, Ab, Elderberry, Am, Bn, Wb, Staghorn sumac, Pl, Pt, Pb, Pd): field guide, leaf key and adaptive photo quiz (details below).
- **Forest Health** – hardwood defect photo quiz. After naming a defect you rate it: minor / moderate / major and AGS / UGS (some ratings depend on a condition, e.g. a dark face scar over 900 cm²). A "rate only" mode (`/quizzes/defects/grade`) names the defect and asks just the rating. Ratings live in `src/data/topics/defects.ts` (code only, not admin-editable); grading answers are stored in `topic_attempt` under the topic id `defects:grade`.
- **Ecology** – midterm review (`/courses/ecology`): forest regions, shade tolerance and silviculture, tree physiology (with a clickable trunk cross-section), reproduction and succession. The final test review (`/courses/ecology/final`) covers site and tree associations, CODIT, crowns and leaves, natural disturbances and renewal.
- **Wildlife** – photo quizzes for Ontario fish, water birds, reptiles and amphibians and forest raptors, a midterm review (`/courses/wildlife`) and a final test review (`/courses/wildlife/final`) with nests, owls, songbirds, species at risk, mammals, tracking and photo ID.
- **Forest Environment** – midterm review (`/courses/forest-environment`) and final exam review (`/courses/forest-environment/final`), with drills for compass, height, basal area and gradient math.
- **Remote Sensing** – midterm review (`/courses/remote-sensing`), with scale and cruise-line drills and a UTM zone explorer. The final test review (`/courses/remote-sensing/final`) adds landforms, wetlands, human-made features, drones and photo ID, and reuses the midterm cards for the material that comes back.

Each review is a `StudyGuide` in `src/data/study/` (flashcards, practice test, sorting and ordering drills) rendered by `StudyGuideTabs`; course-specific drills are passed in as extra tabs. Answers not taken straight from the lecture carry a `check` note that shows as "Check this".

Courses are listed in `src/data/courses.ts`; `/courses` shows them (the old `/quizzes` list redirects there).

- **Learn** – field guide per species: key leaf features, field clues, look-alikes with "how to tell them apart" tips, and photos.
- **Practice** – photo quiz in 10-question rounds. Species you get wrong (or haven't seen) come up more often, wrong options are drawn from look-alikes and your own past mix-ups, and every answer is explained. Up to three progressive hints per question.
- **Progress** – accuracy, mastery per species and group, most-confused pairs, and personalised suggestions for what to study next.
- **Community** – upload your own leaf photos. Other users identify them blind (before seeing your claim). A photo is verified as soon as one other person agrees with the uploader (if people disagree, it waits until 70% of all IDs, including the uploader's, match); verified photos join everyone's quiz. Admins can approve their own uploads immediately.
- **Reporting photos** – every photo in the quiz, field guide and community review has a "Report photo" link (wrong tree, not a leaf, poor quality, inappropriate, other). Each person can report a photo once; guests can report too.
- **Admin dashboard** (`/admin`) – a **Reports** tab lists reported photos with their reasons; admins can pull a photo down (built-in photos are hidden and can be restored, community uploads are removed) or dismiss the reports. Also: activity chart and stats, hardest species and most common mix-ups across all learners, user management (make/remove admin, ban with reason, delete with all data), photo moderation (approve as a species, reject, reset votes, delete — admin decisions are final), and email status with a test-send button.
- **No account needed** – visitors get a guest session automatically and can use everything: practice, progress, uploads and votes. Signing up or signing in later (email or Discord) moves all of it to the account. Guests whose session ended without uploading or voting are cleaned up daily.
- **Accounts** – email + password (with verification and password reset by email) or Discord login.
- **Account page** (`/account`) – change display name and email, change or set a password, link/unlink Discord, see signed-in devices and sign them out, and delete the account with all its data.

Mobile-first, with light and dark themes (follows the device by default; toggle in the header).

## Stack

- [Next.js 16](https://nextjs.org) (App Router, server actions)
- [Better Auth](https://better-auth.com) – email + password accounts, admin plugin for roles and bans
- [Hostinger Mail API SDK](https://github.com/hostinger/mail-api-typescript-sdk) (`@hostinger/mail-sdk`) – verification and password-reset emails
- MySQL / MariaDB via `mysql2` – connection set with `MYSQL_*` in `.env.local`; uploaded photos are stored in the database too (`submission_image` table), so redeploys never lose them

Database tables (Better Auth's and the app's) are created automatically on server start (`src/instrumentation.ts`).

## Getting started

```bash
npm install
cp .env.example .env.local   # then set BETTER_AUTH_SECRET and the MYSQL_* connection
npm run dev
```

Open http://localhost:3000 and create an account.

### Becoming an admin

Put your email in `ADMIN_EMAILS` in `.env.local` (comma-separate several) and restart. Matching accounts are promoted on server start, and new sign-ups with those emails become admins automatically. Admins see an **Admin** button in the header; from the dashboard they can promote other users.

### Client IP behind a proxy

Better Auth rate-limits sign-in per visitor IP. On hosts like Hostinger the app sits behind a proxy, so the IP arrives in a header. Open **Admin → Overview → Client IP detection** on the live site to see which headers arrive, then set `IP_ADDRESS_HEADERS` (e.g. `x-real-ip`) or, if `x-forwarded-for` lists several addresses, `TRUSTED_PROXIES` to your host's proxy addresses. Until then Better Auth logs a warning and every visitor shares one rate-limit bucket.

### Discord login

1. Create an application at https://discord.com/developers/applications and open **OAuth2**.
2. Add the redirect `<BETTER_AUTH_URL>/api/auth/callback/discord` (e.g. `http://localhost:3000/api/auth/callback/discord` locally, and your real domain in production).
3. Copy the client ID and secret into `DISCORD_CLIENT_ID` and `DISCORD_CLIENT_SECRET` in `.env.local` and restart. The "Continue with Discord" button appears once both are set.

### Email (Hostinger)

1. In Hostinger's email panel, create a Mail API token for the mailbox to send from (e.g. `no-reply@yourdomain`).
2. Set `HOSTINGER_MAIL_TOKEN` in `.env.local`. `HOSTINGER_MAILBOX_ID` is optional — without it the first mailbox the token can manage is used. `MAIL_FROM_NAME` sets the sender name.
3. Set `BETTER_AUTH_URL` to the public site URL so links in emails work.
4. Restart, then use **Admin → Email → Send me a test email**.

With a token set, new accounts must confirm their email before they can sign in. Without one (local development), verification is not required and emails are printed to the server log instead — copy reset links from there.

For production: `npm run build && npm start`, and set `BETTER_AUTH_URL` to the public URL. The database must already exist (tables are created on first start). Everything the app saves — accounts, progress and uploaded photos — lives in MySQL, so the app folder can be replaced on every deploy.

## Project layout

| Path | What |
| --- | --- |
| `src/data/species.ts` | Starting species content (codes, traits, key features, look-alike tips); copied into the database on start |
| `src/lib/leaf.ts` | Reading, seeding and admin editing of species (`getLeaf()` on the server, `useLeaf()` in the browser) |
| `src/data/image-credits.json` | Attribution for every library photo |
| `public/leaves/<code>/` | Library photos (Wikimedia Commons, CC/PD licensed) |
| `src/lib/quiz.ts` | Adaptive question selection and hints |
| `src/lib/progress.ts` | Attempt history → mastery, confusions, streaks |
| `src/lib/suggestions.ts` | "How to improve" suggestions |
| `src/lib/community.ts` | Uploads, voting, consensus rules and moderation |
| `src/lib/mail.ts` | Hostinger Mail sending and email templates |
| `src/lib/admin.ts` | Dashboard stats and user listing |
| `src/lib/guests.ts` | Moving guest data to a new account; guest cleanup |
| `src/app/admin/` | Admin dashboard pages and server actions |
| `src/data/topics/` | Starting content for the extra quizzes (fish, hardwood defects); copied into the database on start |
| `public/quizzes/<topic>/` | Their photos, one per slide of the original deck (`07.webp` = slide 7) |
| `src/lib/topic-quiz.ts` | Adaptive questions and progress for the extra quizzes |
| `src/lib/topics.ts` | Reading, seeding and admin editing of the extra quizzes' content |
| `slides/` | The original PowerPoint decks (kept out of `public/` because the notes hold the answers) |
| `scripts/fetch-images.mjs` | Downloads/attributes photos from Wikimedia Commons |

## Photos

Library photos come from Wikimedia Commons; each photo's author and license are shown under it in the field guide and quiz. To add more:

```bash
node scripts/fetch-images.mjs --add Pt "File:Some photo.jpg"   # add specific Commons files
node scripts/fetch-images.mjs --prune                          # after deleting files, drop their credits
```

## Editable content

Leaf species and groups are stored in the database (`leaf_species`, `leaf_group`) and admins edit them under **Admin → Species**. `src/data/species.ts` is only the starting content: missing species and groups are copied in on each start, but existing rows are never overwritten, so admin edits survive restarts and redeploys. Species and group ids can't be changed because answers, uploads and votes refer to them.

## Extra quizzes

Fish species ID and hardwood defect ID live at `/quizzes`. Their text (names, tips, groups, look-alikes) is stored in the database (`quiz_topic`, `quiz_item`) and admins edit it under **Admin → Quizzes**, with a "Reset to original" per item.

`src/data/topics/` is only the starting content: on each start, missing topics, items and groups are copied in and photo lists are refreshed, but text already in the database is never overwritten. To add a topic, copy `fish.ts`, list it in `src/data/topics/index.ts`, and put its photos in `public/quizzes/<id>/`. Item ids are stored with each answer, so don't rename one after people have practised it.
