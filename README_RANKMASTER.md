# APPSC RankMaster AI — interactive preparation workspace

A responsive browser-based preparation app for APPSC Group 1 and Group 2.

## Included modules

- Dashboard and topic-wise preparation progress
- Syllabus Explorer for Group 1 Prelims/Mains and Group 2 Screening/Mains/CPT
- Topic status tracking and Telugu/English personal notes
- MCQ practice with five difficulty levels, search and exam filters
- Add-your-own question editor
- Timed mock tests with saved scoring and attempt history
- 500-question-per-level subtopic batch planner
- Current-affairs notebook with date, category, source URL and summary
- Revision queue
- Mains answer-writing drafts, word count and self-review checklist
- Daily study planner, daily hour goal and 25-minute focus timer
- Analytics and JSON export/restore
- Installable PWA shell with static asset caching

## Run locally

From the project root run:

```bash
python -m http.server 8080
```

Open http://localhost:8080.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy-pages.yml` publishes the repository root to GitHub Pages and requests Pages enablement. If GitHub rejects that due to account or repository permissions, open **Settings → Pages**, choose **GitHub Actions** as the build source, then rerun the workflow.

## Important limitations

This static release stores notes, progress, user-created questions, current affairs, mock results and planner data in browser localStorage. Data is private to that browser/device and does not sync to other devices. This is not yet a secure multi-user production SaaS: secure registration/login, email verification, password reset, cloud database and cross-device sync are not implemented.

Current affairs are entered manually; no live news feed is connected. AI question generation and AI Mains evaluation are not active in the static deployment and require a secure backend. Never put AI provider API keys in frontend code.

The starter MCQs are practice samples, not verified official APPSC previous-year questions. The syllabus JSON is a navigation index prepared from the supplied PDFs, not a certified verbatim transcription. Confirm the applicable syllabus and amendments against the latest APPSC notification.
