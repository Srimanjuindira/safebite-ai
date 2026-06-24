# Security Checklist

This file summarizes security best practices for SafeBite AI.

Secrets
- Do not commit `.env` or secrets. `.gitignore` already excludes `.env*`.
- Use GitHub Secrets for CI workflows (e.g. `GEMINI_API_KEY`, `DATABASE_URL`, `JWT_SECRET`).

Authentication
- Use Supabase Auth or OAuth for user sign-in.
- Issue JWTs signed with a strong `JWT_SECRET` for server-to-server calls.

API Hardening
- Rate-limit public endpoints (example: `src/middleware/rateLimiter.ts`).
- Validate input size and types for uploads (image size limits).
- Use HTTPS in production (Vercel/Render provide TLS by default).

Data Protection
- Encrypt database connections via TLS.
- Avoid storing raw base64 images in DB — use object storage (Supabase Storage or S3).

Monitoring
- Enable audit logs for admin actions.
- Monitor API usage and suspicious patterns.

Testing
- Add unit and integration tests for critical flows (scan, chat, report).
