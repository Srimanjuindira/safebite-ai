# Technologies

- Frontend
  - React (v19) with Vite
  - TailwindCSS for styling
  - TypeScript for type safety

- Backend
  - Node.js + Express
  - `@google/genai` integration for Gemini/Vertex AI
  - Optional Supabase/Postgres persistence

- Dev tooling
  - Vite for frontend bundling
  - esbuild for server bundling
  - GitHub Actions for CI and docs publishing

Security & secrets
- Keep `GEMINI_API_KEY` and Supabase keys out of source control. Use GitHub Secrets for CI.
