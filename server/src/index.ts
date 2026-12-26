import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { config, isGeminiConfigured } from './config.js';
import { healthRouter } from './routes/health.js';
import { datasetsRouter } from './routes/datasets.js';
import { dashboardsRouter } from './routes/dashboards.js';

const app = express();

app.set('trust proxy', 1);
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    hsts: process.env.NODE_ENV === 'production',
  })
);
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }
      const allowed = Array.isArray(config.corsOrigin) ? config.corsOrigin : [config.corsOrigin];
      const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
      callback(null, isLocal || allowed.includes(origin));
    },
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  })
);
app.use(express.json({ limit: '5mb' }));

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: config.aiRateLimitPerMin,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Rate limit exceeded. Please wait a moment and try again.' },
});

app.use('/api/health', healthRouter);
app.use('/api/datasets', datasetsRouter);
app.use('/api', aiLimiter, dashboardsRouter);

// Serve built frontend in production
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const candidateDist = path.resolve(currentDir, '../../../dist');
if (fs.existsSync(candidateDist)) {
  app.use(express.static(candidateDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      next();
      return;
    }
    res.sendFile(path.join(candidateDist, 'index.html'));
  });
}

// Structured error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const status =
    /exceeds maximum|only \.csv|empty|unable to parse|unsupported|must contain/i.test(err.message)
      ? 400
      : 500;
  console.error('[api-error]', err.message);
  res.status(status).json({
    error: status === 400 ? err.message : 'An unexpected server error occurred. Please retry.',
    detail: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

app.listen(config.port, () => {
  const mode = isGeminiConfigured() ? `LIVE (${config.geminiPrimaryModel})` : 'DEMO FALLBACK (set GEMINI_API_KEY for live Gemini)';
  console.log(`Prism Dashboard API listening on http://127.0.0.1:${config.port} — ${mode}`);
});
