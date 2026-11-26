# APPSC RankMaster AI — full interactive starter

This project now includes a browser-based interactive learning workspace for APPSC Group 1 and Group 2. It provides a dashboard, syllabus explorer, topic notes and progress tracking, bilingual MCQ practice, question creation, timed mock tests, 500-question batch planning, current-affairs notebook, revision queue, Mains answer-writing drafts, study planner, focus timer, analytics and JSON backup/restore.

## Run locally

Run `python -m http.server 8080` from this folder and open `http://localhost:8080`.

## Publish directly with GitHub Pages (recommended)

1. Open your repository settings: https://github.com/21P31A04H5/21P31A04H5/settings/pages
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select **main** as the branch and **/(root)** as the folder, then click **Save**.
4. The profile repository uses the root Pages address: https://21P31A04H5.github.io/

This branch-based publishing route does not need a GitHub Actions runner. An optional manual Actions workflow is also included, but is not required for the recommended setup.

## Data model and feature limitations

The static hosted release stores notes, progress, question bank additions, plans, affairs and mock-test results in local browser storage. That means data is private to the browser/device and does not sync to another device. It is not a secure multi-user SaaS and does not yet include real account registration, email verification, password reset or cloud database.

Current affairs are entered manually; no automated live news feed is wired. AI question generation and AI Mains marking need the FastAPI backend and server-side model credentials; they are not active in the static Pages deployment. Do not place API keys in frontend code. Starter MCQs are practice examples and are not official APPSC PYQs. The syllabus JSON is a navigation index based on the four supplied PDFs, not a certified verbatim transcription; check the latest APPSC notification for applicable amendments.
