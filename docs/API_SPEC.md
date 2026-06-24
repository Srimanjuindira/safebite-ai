# API Specification (High-level)

Base: `/api`

Endpoints

- `GET /api/health` — returns service health and AI status

- `POST /api/auth/login` — exchange credentials for JWT (stub)
  - body: `{ email }`
  - response: `{ token, user }`

- `GET /api/profile` — protected, return user profile

- `POST /api/scan` — analyze image/text input
  - body: `{ image?: string, textInput?: string, profile?: object }`
  - response: `{ result, isFallback }`

- `POST /api/chat` — conversational assistant
  - body: `{ messages: [{role, content}], userProfile?, currentProductContext? }`

- `POST /api/reports` — submit a food safety report
  - body: `{ photo, description, location, productDetails? }`

- `GET /api/alerts` — public safety alerts and recalls

Security
- Auth protected endpoints use `Authorization: Bearer <token>`
- Rate limiting and input validation recommended

Integration
- AI backend is proxied through `server.ts` which uses either Gemini client or local fallback.
