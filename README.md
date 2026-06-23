# SafeBite AI
SafeBite AI — Food Safety & Nutrition assistant

SafeBite AI helps users scan food labels, detect allergens, and receive personalized nutrition and safety guidance. It ships as a full-stack React + Express app with optional Supabase persistence and Google Gemini (Vertex AI) integration for advanced analysis.

Key Features
- Food label OCR and ingredient parsing
- Personalized "Health Twin" profiles (allergies, diabetes, hypertension)
- Fallback local analyzer for offline/dev use
- Chat assistant for ingredient explanations and diet advice

Quick Links
- Docs: [Project Docs](./docs)
- CI: `.github/workflows/ci-build.yml`
- CI -> Pages deploy: `.github/workflows/deploy-docs.yml`

Tech summary
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- AI: Google Gemini via `@google/genai` (optional)
- Persistence: Supabase/Postgres (optional)

Run locally (dev)
1. Install dependencies:

```bash
npm install
```

2. Copy environment example and edit secrets:

```bash
copy .env.example .env
# Edit .env and set GEMINI_API_KEY, SUPABASE_* values as needed
```

3. Start dev server (with HMR):

```bash
npm run dev
```

Run production build

```bash
npm run build
npm start
```

Environment variables
- `GEMINI_API_KEY` — set to your Vertex AI / Gemini API key to enable real AI analysis. Leave default to use the local fallback generator.
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — optional Supabase configuration for persistence.
- `PORT` — server port (default 3000).

Docs and GitHub Pages
This repository includes a `docs/` folder and a GitHub Actions workflow that publishes `docs/` to GitHub Pages (see `.github/workflows/deploy-docs.yml`). To view a friendly project site, enable GitHub Pages or wait for the workflow to run after push to `main`.

Contributing
- See `CONTRIBUTING.md` for contribution guidelines and issue templates.

Support and Security
- Do NOT commit `.env` or secret keys. Use repository secrets for CI (`GEMINI_API_KEY`).

More docs
- Overview: `docs/overview.md`
- Technology details: `docs/tech.md`
- Getting started: `docs/getting-started.md`

