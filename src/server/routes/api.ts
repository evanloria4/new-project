import { Router } from 'express';
import { isSupabaseAdminConfigured } from '../lib/supabase';

const apiRouter = Router();

apiRouter.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    supabaseConfigured: isSupabaseAdminConfigured(),
  });
});

// Unknown /api routes return JSON 404 instead of falling through to the SPA.
apiRouter.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

export default apiRouter;
