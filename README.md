# ABLE™ — English Made Simple (open learning)
Static, bilingual, learner-centred 20-day English journey. No accounts, access codes, registration, teacher dashboard, server, build step, learner database, or personalised feedback files.

## Use this clean package as a replacement
Extract into a fresh directory and upload the **contents** (index.html and folders at root) to your Git-hosted static website. Do not just overlay the old folder: remove previous access.js, teacher-review.html, data/private/, private/, tools/build-private-json.mjs and any other old private learner report/key files from the published project. Do not upload private data from earlier packages. If previously committed, removing files from the new version does not remove Git history; review any past publication separately.

Local review: serve the folder with `python -m http.server 8765` and open http://localhost:8765/ . Relative JSON fetches require static HTTP hosting.

## Learner journey
1. Choose a released day, then choose Watch, Play & learn, Apply, or Review.
2. Videos open on YouTube. The learning check opens Google Forms, when available. The Apply page also offers notebook practice and a voluntary device-only practice star.
3. My Learning Mirror allows learners to reveal each sample answer, compare it with their own notebook and reflect. Each question is revealed on demand. Examples are not actual student submissions. Reflections are transient; they are neither submitted nor saved.
4. The celebration board shows the verified number of participants in recognition.json and, optionally, approved public nicknames. Day 1 count is 7. No actual student names, scores, or answers are included.
5. Only practice stars are stored locally, not identity or assessment responses. The site itself does not collect personal data. External Google Forms and YouTube are separate services. Google Forms file upload may require signing in; consider an optional notebook-only route.

## Developer workflow
- days.json is the daily lesson catalogue. For each new lesson, fill in videoUrl (YouTube share URL), activityUrl (e.g. activities/day-03.html), formUrl (Google Form link), mirrorUrl (e.g. mirrors/day-03.json), notebookPrompt and set unlocked to true once ready. No changes to the homepage are needed. A blank URL displays a coming-soon message.
- activities/: put each daily self-contained HTML game here. Preserve relative navigation to ../index.html.
- mirrors/: a JSON file per day. Copy the structure from Day 1 or 2. Fields: day, title, goal, questions (array of objects with question, hindi, model, meaning, tip).
- recognition.json: manually update participation count and encouraging message by day. Optional names list must contain only approved, non-identifying public nicknames, not codes or actual learner details. Do not publish individual performance.
- Day 1 Google Form link is retained from the earlier project. Day 2 game and mirror are enabled for review. The YouTube URLs for both days and Day 2 form URL remain blank because they were not supplied. Days 3–20 remain unreleased placeholders. To postpone Day 2, set its unlocked flag false.
