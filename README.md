# ABLE™ — My 20-Day English Learning Journey
A lightweight bilingual English learning portal for **any learner**, regardless of age or class. This is a static Git-ready website, not an application server. No database, no accounts, no teacher/student JSON uploads, no passwords in plaintext.

## Publish
Extract the **Git-ready ZIP**; upload its contents (not the ZIP itself) into a Git repository. The root contains index.html. Configure static hosting from that root with HTTPS, for example GitHub Pages. Keep the directory structure. The site does not need a build command. The local source can be reviewed using `python -m http.server 8765 --bind 127.0.0.1` **only from a copy of the Git-ready folder that has no private/ directory**. Open http://127.0.0.1:8765/ in a browser. Opening index.html using file:// does not reliably load JSON or support the encrypted report flow.

## Learner and teacher experience
- Learners choose a day, then Watch, Play & learn, Apply, or Review. Logo returns home.
- The developer adds the YouTube Share URL to the day's videoUrl in days.json. A blank URL intentionally shows Coming soon. Videos and Google Forms open separately and require internet.
- Learners choose My Learning Mirror and paste a private code once per visit. The website fetches encrypted feedback JSON, decrypts it locally using Web Crypto, and displays it. They choose a day if multiple reviews exist. The expected answer and optional hint are revealed by choice. The learner self-assesses; no upload is required. Reflections are not automatically sent or retained after leaving the page.
- Teachers click Teacher review in the footer, paste their separate private code and choose from available day reports. The dashboard is read-only. It requires no JSON uploads, edits or technical knowledge.
- The celebration board uses learner aliases (King L01 etc.) instead of real names for a public repository. A teacher can tell a learner their own alias privately. Approved non-identifying nicknames are also possible.
- Device-only practice stars are not submission evidence.

## Developer workflow
All lesson and recognition content is JSON driven:
- days.json — day title, lesson topic, videoUrl, activityUrl, formUrl, unlocked, notebookPrompt, modelAnswer.
- recognition.json — approved aliases and encouraging messages by day.
- activities/ — one self-contained HTML file for each game. Add its path to days.json. Keep logo/back links relative.
- data/private/Lxx.json and T01.json — **encrypted** JSON envelopes. Safe to include in Git, provided the secret codes are never included.
- tools/build-private-json.mjs — developer-only local encryption script (Node.js 18+; no packages).

For Day 2 and later:
1. Edit days.json. Set videoUrl to a YouTube Share link, activityUrl to the HTML path, formUrl to the Google Form, unlocked to true. You do not need to change index.html.
2. Add the relevant daily game file to activities/.
3. Update recognition.json using approved aliases and bilingual encouragement after reviewing submissions.
4. Extract the separate developer-only ZIP alongside your Git-ready files, so that there is a local private/ directory. Do **not** upload this directory. It contains the individual learner records, the teacher report, the private learner ID key and private access codes. It is ignored by ordinary Git add, but manually uploading files can bypass that protection.
5. Add the next day's individual feedback JSON under private/learners/L01/Day02.json etc. Preserve the same learnerId. Place the next aggregate teacher-report JSON at private/reports/Day02.json. Use Day01.json as a template. The teacher report may include actual class/section labels if relevant; the product itself has no grade restriction.
6. Run `node tools/build-private-json.mjs` in the repository folder. It regenerates encrypted JSON for pupils and the teacher. Existing access codes are reused; back them up securely. Commit only the public files, including updated encrypted envelopes, days.json and recognition.json. Never commit private/, access-codes.json, plaintext feedback, names mapping, or the developer-only ZIP.
7. Share only the appropriate code from private/access-codes.json with the intended recipient. Use the private/learner-id-key.json mapping to identify the correct learner. Use T01 for the teacher. A code acts like a private key; anyone possessing a code can decrypt that vault. Keep codes long and random as generated, not simple passwords. Do not put codes in a URL, a public message, repository, or source file. On a shared device, close the tab or sign out after review.

## Security and limitations
The portal is static. The access code isn't a real server-side account login; it unlocks ciphertext in the browser (AES-128-GCM with independently generated random keys and fresh IVs). Git hosting can be public; the encrypted files are publicly retrievable but unreadable without their codes. IDs and the number of vaults are visible. This is not a substitute for a production access-management system. A stolen code can decrypt current and previously saved ciphertext made with that key; if compromised, generate a new code and re-encrypt for future use, but historical copies cannot be revoked. Keep the code list and plaintext records offline or in controlled storage. If a learner is using a shared device, do not save their code in the browser. This package does not transmit codes or decrypted data back to the host. Google Forms remain separate; the developer manually imports/reviews results. Individual learning reflections are not automatically recorded for the teacher. School authorization, suitable data handling and secure code delivery remain essential.

Day 1 contains the existing Google Form and game; no YouTube URL has been supplied yet. Later days are placeholders until you add the resources.
