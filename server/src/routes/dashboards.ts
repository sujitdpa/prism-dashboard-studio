import { Router } from 'express';
import { z } from 'zod';
import {
  DashboardBriefSchema,
  DashboardPlanSchema,
  RefineRequestSchema,
} from '../../../shared/src/index.js';
import { datasetStore } from '../services/datasetStore.js';
import {
  createDashboardPlan,
  generateFullDashboard,
  refineExistingDashboard,
} from '../services/geminiService.js';

export const dashboardsRouter = Router();

const GenerateBodySchema = z.object({
  brief: DashboardBriefSchema,
  plan: DashboardPlanSchema,
});

dashboardsRouter.post('/plan', async (req, res, next) => {
  try {
    const parsed = DashboardBriefSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid dashboard brief.',
        details: parsed.error.flatten(),
      });
      return;
    }
    const profile = parsed.data.datasetId
      ? datasetStore.get(parsed.data.datasetId)?.profile
      : undefined;
    const result = await createDashboardPlan(parsed.data, profile);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

dashboardsRouter.post('/dashboards/generate', async (req, res, next) => {
  try {
    const parsed = GenerateBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid generation request.',
        details: parsed.error.flatten(),
      });
      return;
    }
    const profile = parsed.data.brief.datasetId
      ? datasetStore.get(parsed.data.brief.datasetId)?.profile
      : undefined;
    const result = await generateFullDashboard(parsed.data.brief, parsed.data.plan, profile);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

dashboardsRouter.post('/dashboards/refine', async (req, res, next) => {
  try {
    const parsed = RefineRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid refinement request.',
        details: parsed.error.flatten(),
      });
      return;
    }
    const dsId = parsed.data.datasetId || parsed.data.dashboard.dataSource.datasetId;
    const profile = dsId ? datasetStore.get(dsId)?.profile : undefined;
    const result = await refineExistingDashboard(
      parsed.data.dashboard,
      parsed.data.instruction,
      parsed.data.activeTabId,
      profile
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
});
