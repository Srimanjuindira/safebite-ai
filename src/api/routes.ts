import express from 'express';
import { requireAuth, AuthedRequest } from '../middleware/auth';
import { apiRateLimiter } from '../middleware/rateLimiter';

const router = express.Router();

// Public health endpoint
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Auth routes
router.post('/auth/login', async (req, res) => {
  // Stubbed login: integrate with Supabase Auth in production
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'email required' });
  // In prod, verify password / OAuth
  res.json({ token: 'TODO: sign token', user: { email } });
});

// Protected example route
router.get('/profile', apiRateLimiter, requireAuth, async (req: AuthedRequest, res) => {
  const uid = req.user?.sub || req.user?.id || 'anonymous';
  res.json({ message: 'profile', uid });
});

// AI Scanner endpoints (stubs)
router.post('/scan', apiRateLimiter, async (req, res) => {
  // Accept image or text input and proxy to server logic in server.ts
  res.json({ ok: true, note: 'Scan endpoint stub - server implementation handles analysis' });
});

router.post('/chat', apiRateLimiter, async (req, res) => {
  res.json({ ok: true, note: 'Chat endpoint stub - forwarded to AI engine' });
});

// Admin-only endpoints (RBAC to be added)
router.post('/admin/alerts', apiRateLimiter, requireAuth, async (req, res) => {
  // TODO: check req.user roles
  res.json({ ok: true, note: 'Admin alert created (stub)' });
});

export default router;
