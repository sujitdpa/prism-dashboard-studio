import { Router } from 'express';
import { config, isGeminiConfigured } from '../config.js';
import { datasetStore } from '../services/datasetStore.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  const configured = isGeminiConfigured();
  res.json({
    ok: true,
    geminiConfigured: configured,
    mode: configured ? 'live' : 'demo',
    primaryModel: config.geminiPrimaryModel,
    fastModel: config.geminiFastModel,
    maxUploadBytes: config.maxUploadBytes,
    rawModeMaxRows: config.rawModeMaxRows,
    activeDatasets: datasetStore.stats().count,
  });
});
