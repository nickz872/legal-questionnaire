# Private questionnaire — React edition

React, TypeScript, Vite and Supabase. Public source only; private questions are fetched after authentication and membership checks. No analytics or administrative keys.

## Deployment
1. Replace the previous static files in the repository root with the contents of this archive. Preserve the `src` directory structure. Remove obsolete `app.js` and `style.css`.
2. In Vercel, select Vite, root directory `.` (repository root), build command `npm run build`, output directory `dist`, Node 22.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Vercel Environment Variables. Never use a service-role key. Redeploy the latest commit.
4. In Supabase Auth URL Configuration, set the actual production URL as Site URL and an exact allowed redirect URL. Configure custom SMTP for external recipients and the magic-link email template. Sign-in uses PKCE; open the email link in the browser that requested it.
5. Verify the existing tables and RLS policies before use: questionnaire_members (user_id, role), questionnaire_questions (id, question), questionnaire_responses (attorney_id, answers, comments, submitted). Verified email allowlist membership must be enforced by the backend. The frontend does not enforce database authorization.

## Local development
Copy `.env.example` to `.env.local`, enter publishable configuration, run `npm install`, then `npm run dev`. Run `npm run build` to type-check and build. Commit the generated package-lock.json after reviewing dependencies and running npm audit. The archive has pinned direct versions but no lockfile because npm registry access was unavailable during creation.

## Release gate
Do not use real legal information until tested: unauthorized and anonymous access denied; authorized attorney can save and reload drafts; client cannot see drafts; client cannot modify responses; final submission is immutable; client sees submitted response; sign-out works; email links work; production domain is correct. Test with dummy data first. Draft autosave is debounced and may not finish if the tab closes; use Save draft and wait for confirmation. Avoid simultaneous editing in multiple tabs. Session tokens are persisted by the Supabase SDK in browser storage; use trusted devices and sign out. Print/PDF uses the browser print dialog. The heading is generic to keep case details out of public source; private case metadata can be added to the backend later.

## Integrity
Run `sha256sum -c SHA256SUMS.txt` from the project root. Checksums verify files against this manifest, not authenticity or confidentiality.
