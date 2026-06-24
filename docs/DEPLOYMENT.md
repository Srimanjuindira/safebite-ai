# Deployment Guide

Targets
- Frontend: Vercel (recommended)
- Backend: Render / Fly / Render's Private Services
- Database: Supabase Postgres

Environment variables
- `GEMINI_API_KEY` — Vertex AI key
- `DATABASE_URL` — Postgres connection string
- `SUPABASE_*` — optional Supabase keys
- `JWT_SECRET` — secret for signing tokens

CI/CD
- The repository includes `.github/workflows/ci-build.yml` to build the project.
- Use `deploy-docs.yml` to publish docs to GitHub Pages.

Steps (quick)
1. Provision Supabase project and configure `DATABASE_URL`.
2. Add repo secrets on GitHub: `DATABASE_URL`, `GEMINI_API_KEY`, `JWT_SECRET`.
3. Connect frontend to Vercel and set same env vars in Vercel project settings.
4. Deploy backend to Render and set environment variables there.

Notes
- For high throughput AI calls, configure Google Cloud quotas, billing, and model selection.
- Use Cloud Storage for images; store URLs in DB.
