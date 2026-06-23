# CI Setup for SafeBite AI

This project includes a GitHub Actions workflow to build the frontend and server (`.github/workflows/ci-build.yml`).

To enable building with Gemini enabled in CI, add the `GEMINI_API_KEY` secret in your repository settings:

1. Go to your GitHub repository > Settings > Secrets and variables > Actions > New repository secret.
2. Add `GEMINI_API_KEY` with the API key value from Google Cloud Console.

Notes:
- Never commit your `.env` file into Git. The repo `.gitignore` already excludes `.env*`.
- For local development, copy `.env.example` to `.env` and set `GEMINI_API_KEY` locally.
