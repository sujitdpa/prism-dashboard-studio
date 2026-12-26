import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { config } from './config.js';
import { healthRouter } from './routes/health.js';
import { datasetsRouter } from './routes/datasets.js';
import { dashboardsRouter } from './routes/dashboards.js';

export function createApp(options?: { serveStatic?: boolean }): express.Express {
  const app = express();
  const serveStatic = options?.serveStatic ?? !process.env.VERCEL;

  app.set('trust proxy', 1);
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      hsts: process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL),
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
        const isVercel = /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin);
        callback(null, isLocal || isVercel || allowed.includes(origin));
      },
      methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    })
  );
  app.use(express.json({ limit: process.env.VERCEL ? '4mb' : '5mb' }));

  const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: config.aiRateLimitPerMin,
    standardHeaders: true,
    legacyHeaders: false,
    validate: { xForwardedForHeader: false },
    message: { error: 'Rate limit exceeded. Please wait a moment and try again.' },
  });

  app.use('/api/health', healthRouter);
  app.use('/api/datasets', datasetsRouter);
  app.use('/api', aiLimiter, dashboardsRouter);

  // Serve built frontend in standalone Node/Docker mode (Vercel CDN handles static assets)
  if (serveStatic) {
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
  }

  // Structured error handler with safe, actionable diagnostics (never exposes secrets/stacks)
  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    const msg = err?.message || 'Unknown error';
    console.error('[api-error]', msg);

    if (/exceeds maximum|only \.csv|empty|unable to parse|unsupported|must contain|too large/i.test(msg)) {
      res.status(400).json({ error: msg });
      return;
    }
    if (/API_KEY_INVALID|invalid api key|API key not valid/i.test(msg)) {
      res.status(401).json({
        error: 'Invalid GEMINI_API_KEY. Please verify your API key in environment variables and redeploy.',
      });
      return;
    }
    if (/\b429\b|RESOURCE_EXHAUSTED|quota/i.test(msg)) {
      res.status(429).json({
        error: 'Gemini API quota or rate limit exceeded. Please wait a moment and retry.',
      });
      return;
    }
    if (/\b404\b|not found|is not supported for/i.test(msg)) {
      res.status(502).json({
        error: 'Configured Gemini model is unavailable for this API key. Try setting GEMINI_MODEL or removing the override.',
      });
      return;
    }
    if (/failed schema validation/i.test(msg)) {
      res.status(502).json({
        error: msg.slice(0, 320),
      });
      return;
    }
    if (/timed out|timeout|abort/i.test(msg)) {
      res.status(504).json({
        error: msg.slice(0, 260),
      });
      return;
    }

    const sanitized = msg.replace(/AIza[0-9A-Za-z\-_]{20,}/g, '[REDACTED]').slice(0, 260);
    res.status(500).json({
      error: `Server error: ${sanitized}`,
    });
  });

  return app;
}
