# Getting Started

1. Clone the repo:

```bash
git clone https://github.com/Srimanjuindira/safebite-ai.git
cd safebite-ai
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` from the example and update values:

```bash
copy .env.example .env
# Edit .env
```

4. Run locally in dev mode:

```bash
npm run dev
```

5. If you have a Gemini API key, paste into `.env` as `GEMINI_API_KEY` and restart.

6. Production build:

```bash
npm run build
npm start
```

Troubleshooting
- If the app reports `fallbackMode` on `/api/health`, ensure `GEMINI_API_KEY` is set correctly and not the placeholder `MY_GEMINI_API_KEY`.
- If ports conflict, check `netstat -ano` and stop the conflicting process.
