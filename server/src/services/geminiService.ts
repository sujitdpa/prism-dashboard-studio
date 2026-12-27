import { GoogleGenAI } from '@google/genai';
import { zodToJsonSchema } from 'zod-to-json-schema';
import {
  DashboardPlanSchema,
  type DashboardBrief,
  type DashboardPlan,
  type DashboardSpec,
  type DashboardTab,
  type DatasetProfile,
  type RefineResponse,
} from '../../../shared/src/index.js';
import { config, isGeminiConfigured } from '../config.js';
import {
  buildPlanUserPrompt,
  buildRefineUserPrompt,
  buildTabUserPrompt,
  GENERATE_SYSTEM_INSTRUCTION,
  PLAN_SYSTEM_INSTRUCTION,
  REFINE_CONTRACT,
  REFINE_SYSTEM_INSTRUCTION,
  TAB_SPEC_CONTRACT,
} from './prompts.js';
import {
  generateDemoDashboard,
  generateDemoPlan,
  refineDemoDashboard,
} from './demoFallback.js';
import {
  parseAndValidatePlan,
  parseAndValidateRefine,
  parseAndValidateTab,
} from './validator.js';
import {
  ensureTenDashboardTabs,
  ensureTenPlanTabs,
  materializeSupplementalTab,
} from './tenViewsExpander.js';

function getClient(): GoogleGenAI {
  if (!config.geminiApiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  return new GoogleGenAI({ apiKey: config.geminiApiKey });
}

const UNSUPPORTED_SCHEMA_KEYS = new Set([
  '$schema',
  'additionalProperties',
  'minLength',
  'maxLength',
  'minProperties',
  'maxProperties',
  'uniqueItems',
  'contains',
  'minContains',
  'maxContains',
  'minItems',
  'maxItems',
]);

function buildCleanJsonSchema(
  zodSchema: Parameters<typeof zodToJsonSchema>[0]
): Record<string, unknown> {
  const raw = zodToJsonSchema(zodSchema, { $refStrategy: 'none' }) as Record<string, unknown>;
  const stripUnsupported = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(stripUnsupported);
    if (!node || typeof node !== 'object') return node;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      if (UNSUPPORTED_SCHEMA_KEYS.has(k)) continue;
      out[k] = stripUnsupported(v);
    }
    return out;
  };
  return stripUnsupported(raw) as Record<string, unknown>;
}

function extractTextFromInteraction(interaction: {
  output_text?: string;
  outputs?: Array<{ type?: string; text?: string }>;
}): string {
  if (typeof interaction.output_text === 'string' && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  const outputs = interaction.outputs ?? [];
  const textParts = outputs
    .filter((o) => o && (o.type === 'text' || typeof o.text === 'string'))
    .map((o) => o.text ?? '');
  return textParts.join('\n').trim();
}

function isModelNotFoundError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /\b404\b|not found|is not supported for/i.test(msg);
}

export function isQuotaOrRateLimitError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /\b429\b|RESOURCE_EXHAUSTED|quota|rate[_\s-]?limit|too many requests|PerDay|PerMinute|tokens per min/i.test(
    msg
  );
}

function isAbortError(err: unknown): boolean {
  return err instanceof Error && (err.name === 'AbortError' || /abort|timed out/i.test(err.message));
}

function isSchemaTooComplexError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /\b400\b|INVALID_ARGUMENT|schema/i.test(msg) && !/legacy Interactions API/i.test(msg);
}

const modelCooldownUntil = new Map<string, number>();

export function parseRetryDelayMs(err: unknown): number {
  const msg = err instanceof Error ? err.message : String(err);
  const match = msg.match(/retry(?:\s+in|Delay["']?\s*[:=]\s*["']?)\s*(\d+(?:\.\d+)?)\s*s/i);
  if (match?.[1]) {
    const ms = Math.ceil(Number(match[1]) * 1000);
    if (Number.isFinite(ms) && ms > 0) return Math.min(ms, 5 * 60_000);
  }
  return 60_000;
}

export function recordModelCooldown(model: string, durationMs: number): void {
  modelCooldownUntil.set(model, Date.now() + Math.max(1_000, durationMs));
}

export function resetModelCooldowns(): void {
  modelCooldownUntil.clear();
}

export function buildModelCandidates(
  primary: string,
  secondary?: string,
  freePool: string[] = config.geminiFreeFallbackModels
): string[] {
  const ordered = Array.from(
    new Set([primary, secondary, ...freePool].filter((m): m is string => Boolean(m && m.trim())))
  );
  const now = Date.now();
  const available = ordered.filter((m) => (modelCooldownUntil.get(m) ?? 0) <= now);
  return available.length > 0 ? available : ordered;
}

// Keep total serverless runtime safely inside Vercel's 60s maxDuration.
const TOTAL_BUDGET_MS = 50_000;
const REPAIR_CUTOFF_MS = 24_000;

async function callInteractionsJson(params: {
  ai: GoogleGenAI;
  model: string;
  systemInstruction: string;
  input: string;
  jsonSchema?: Record<string, unknown>;
  thinkingLevel: 'minimal' | 'low';
  maxOutputTokens: number;
  timeoutMs: number;
}): Promise<string> {
  const createWithMode = async (withSchema: boolean) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Math.max(5_000, params.timeoutMs));
    try {
      const interaction = await params.ai.interactions.create(
        {
          model: params.model,
          input: params.input,
          system_instruction: params.systemInstruction,
          generation_config: {
            thinking_level: params.thinkingLevel,
            max_output_tokens: params.maxOutputTokens,
          },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            ...(withSchema && params.jsonSchema ? { schema: params.jsonSchema } : {}),
          },
        },
        { signal: controller.signal }
      );
      return extractTextFromInteraction(
        interaction as { output_text?: string; outputs?: Array<{ type?: string; text?: string }> }
      );
    } finally {
      clearTimeout(timer);
    }
  };

  if (!params.jsonSchema) {
    return createWithMode(false);
  }

  try {
    return await createWithMode(true);
  } catch (err) {
    if (isSchemaTooComplexError(err)) {
      return createWithMode(false);
    }
    throw err;
  }
}

async function runStructuredInteraction<T>(params: {
  model: string;
  fallbackModel?: string;
  systemInstruction: string;
  input: string;
  jsonSchema?: Record<string, unknown>;
  thinkingLevel: 'minimal' | 'low';
  maxOutputTokens: number;
  budgetMs?: number;
  validate: (raw: string) => { ok: true; data: T } | { ok: false; error: string };
}): Promise<{ data: T; usedModel: string }> {
  const ai = getClient();
  const startedAt = Date.now();
  const budgetMs = params.budgetMs ?? TOTAL_BUDGET_MS;
  const candidates = buildModelCandidates(params.model, params.fallbackModel);

  let lastError: unknown;

  for (let i = 0; i < candidates.length; i++) {
    const candidate = candidates[i];
    const hasNext = i < candidates.length - 1;
    const remaining = budgetMs - (Date.now() - startedAt);
    if (remaining < 4_000) break;

    // Reserve time for a fast free fallback model if the primary model is slower than flash-lite
    const callTimeout =
      hasNext && !candidate.includes('flash-lite')
        ? Math.min(remaining, 22_000)
        : remaining;

    try {
      const firstRaw = await callInteractionsJson({
        ai,
        model: candidate,
        systemInstruction: params.systemInstruction,
        input: params.input,
        jsonSchema: params.jsonSchema,
        thinkingLevel: params.thinkingLevel,
        maxOutputTokens: params.maxOutputTokens,
        timeoutMs: callTimeout,
      });

      const firstCheck = params.validate(firstRaw);
      if (firstCheck.ok) return { data: firstCheck.data, usedModel: candidate };

      const elapsed = Date.now() - startedAt;
      if (elapsed > Math.min(REPAIR_CUTOFF_MS, budgetMs - 8_000)) {
        throw new Error(`Gemini output failed schema validation: ${firstCheck.error}`);
      }

      const repairInput = `${params.input}\n\nPREVIOUS OUTPUT FAILED SCHEMA VALIDATION:\n${firstCheck.error}\n\nFix every listed issue and return ONLY corrected JSON.`;
      const repairRaw = await callInteractionsJson({
        ai,
        model: candidate,
        systemInstruction: params.systemInstruction,
        input: repairInput,
        jsonSchema: params.jsonSchema,
        thinkingLevel: 'minimal',
        maxOutputTokens: params.maxOutputTokens,
        timeoutMs: budgetMs - elapsed,
      });
      const repairCheck = params.validate(repairRaw);
      if (repairCheck.ok) return { data: repairCheck.data, usedModel: candidate };

      throw new Error(`Gemini output failed schema validation: ${repairCheck.error}`);
    } catch (err) {
      lastError = err;
      if (isModelNotFoundError(err)) {
        recordModelCooldown(candidate, 10 * 60_000);
        if (hasNext) {
          console.warn(`[gemini] ${candidate} unavailable; falling back to ${candidates[i + 1]}`);
        }
        continue;
      }
      if (isQuotaOrRateLimitError(err)) {
        const cooldownMs = parseRetryDelayMs(err);
        recordModelCooldown(candidate, cooldownMs);
        if (hasNext) {
          console.warn(
            `[gemini] ${candidate} hit quota/rate limit (cooling ${Math.round(cooldownMs / 1000)}s); switching to free Gemini fallback ${candidates[i + 1]}`
          );
          continue;
        }
        throw err;
      }
      if (isAbortError(err) && hasNext && budgetMs - (Date.now() - startedAt) >= 10_000) {
        console.warn(`[gemini] ${candidate} timed out; falling back to ${candidates[i + 1]}`);
        continue;
      }
      if (isAbortError(err)) {
        throw new Error(
          `Gemini request timed out on ${candidate}. Try fewer tabs/metrics or set GEMINI_MODEL=gemini-3.5-flash-lite for faster responses.`
        );
      }
      throw err;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Unable to reach any supported Gemini model.');
}

export async function createDashboardPlan(
  brief: DashboardBrief,
  profile?: DatasetProfile
): Promise<{ plan: DashboardPlan; source: 'gemini' | 'demo'; model: string }> {
  if (!isGeminiConfigured()) {
    return {
      plan: generateDemoPlan(brief, profile),
      source: 'demo',
      model: 'demo-fallback',
    };
  }

  const schema = buildCleanJsonSchema(DashboardPlanSchema);
  try {
    const { data: rawPlan, usedModel } = await runStructuredInteraction({
      model: config.geminiFastModel,
      fallbackModel: config.geminiPrimaryModel,
      systemInstruction: PLAN_SYSTEM_INSTRUCTION,
      input: buildPlanUserPrompt(brief, profile),
      jsonSchema: schema,
      thinkingLevel: 'minimal',
      maxOutputTokens: 8192,
      validate: parseAndValidatePlan,
    });

    if (brief.preferredTheme !== 'auto') {
      rawPlan.recommendedTheme = brief.preferredTheme;
    }

    const plan = ensureTenPlanTabs(rawPlan, brief);
    return { plan, source: 'gemini', model: usedModel };
  } catch (err) {
    if (isQuotaOrRateLimitError(err)) {
      console.warn('[gemini] All free Gemini models quota-limited during plan; falling back to Demo Architect');
      return {
        plan: generateDemoPlan(brief, profile),
        source: 'demo',
        model: 'demo-quota-fallback',
      };
    }
    throw err;
  }
}

export async function generateFullDashboard(
  brief: DashboardBrief,
  plan: DashboardPlan,
  profile?: DatasetProfile
): Promise<{ dashboard: DashboardSpec; source: 'gemini' | 'demo'; model: string }> {
  if (!isGeminiConfigured()) {
    return {
      dashboard: generateDemoDashboard(brief, plan, profile),
      source: 'demo',
      model: 'demo-fallback',
    };
  }

  // Generate tabs in two parallel batches of 5 to avoid burst 429 limits on 10-view generations.
  const tabResults: Array<{ data: DashboardTab; usedModel: string; fallback?: boolean }> = [];
  const batchSize = 5;
  for (let start = 0; start < plan.tabs.length; start += batchSize) {
    const slice = plan.tabs.slice(start, start + batchSize);
    const batch = await Promise.all(
      slice.map(async (planTab, offset) => {
        try {
          return await runStructuredInteraction<DashboardTab>({
            model: config.geminiPrimaryModel,
            fallbackModel: config.geminiFastModel,
            systemInstruction: `${GENERATE_SYSTEM_INSTRUCTION}\n\n${TAB_SPEC_CONTRACT}`,
            input: buildTabUserPrompt(brief, plan, planTab, profile, start + offset === 0),
            thinkingLevel: 'minimal',
            maxOutputTokens: 6144,
            budgetMs: TOTAL_BUDGET_MS,
            validate: (raw) => parseAndValidateTab(raw, planTab),
          });
        } catch (err) {
          console.warn(
            `[gemini] tab "${planTab.id}" failed (${err instanceof Error ? err.message : String(err)}); using domain preset fallback`
          );
          return {
            data: materializeSupplementalTab(planTab, plan.title, brief.context),
            usedModel: isQuotaOrRateLimitError(err) ? 'demo-quota-fallback' : config.geminiPrimaryModel,
            fallback: true,
          };
        }
      })
    );
    tabResults.push(...batch);
  }

  const now = new Date().toISOString();
  const anyLiveGemini = tabResults.some((r) => !r.fallback);
  const usedModel =
    tabResults.find((r) => !r.fallback)?.usedModel ||
    (tabResults.every((r) => r.usedModel === 'demo-quota-fallback')
      ? 'demo-quota-fallback'
      : config.geminiPrimaryModel);
  const datasets: Record<string, Record<string, unknown>[]> = profile?.sampleRows?.length
    ? { records: profile.sampleRows.slice(0, 200) }
    : {};

  const dashboard: DashboardSpec = ensureTenDashboardTabs({
    schemaVersion: '1.0',
    id: `dash_${Date.now().toString(36)}`,
    createdAt: now,
    updatedAt: now,
    title: plan.title,
    subtitle: plan.subtitle,
    themeId: plan.recommendedTheme,
    layoutArchetype: plan.layoutArchetype,
    density: plan.density,
    brief,
    dataSource: profile
      ? {
          type: 'dataset',
          datasetId: profile.id,
          datasetName: profile.filename,
          rowCount: profile.rowCount,
          mode: profile.mode,
        }
      : { type: 'synthetic' },
    datasets,
    globalFilters: plan.filters,
    tabs: tabResults.map((r) => r.data),
    generatedBy: anyLiveGemini ? 'gemini' : 'demo',
    model: usedModel,
  });

  return {
    dashboard,
    source: anyLiveGemini ? 'gemini' : 'demo',
    model: usedModel,
  };
}

export async function refineExistingDashboard(
  dashboard: DashboardSpec,
  instruction: string,
  activeTabId: string,
  profile?: DatasetProfile
): Promise<RefineResponse> {
  if (!isGeminiConfigured()) {
    return refineDemoDashboard(dashboard, instruction, activeTabId);
  }

  const preferredModel =
    instruction.length < 100 && /theme|dark|light|compact|spacious|rename|title/i.test(instruction)
      ? config.geminiFastModel
      : config.geminiPrimaryModel;

  try {
    const { data: result, usedModel } = await runStructuredInteraction({
      model: preferredModel,
      fallbackModel: config.geminiFastModel,
      systemInstruction: `${REFINE_SYSTEM_INSTRUCTION}\n\n${REFINE_CONTRACT}`,
      input: buildRefineUserPrompt(dashboard, instruction, activeTabId, profile),
      thinkingLevel: 'minimal',
      maxOutputTokens: 12288,
      validate: (raw) => parseAndValidateRefine(raw, dashboard),
    });

    return {
      ...result,
      dashboard: {
        ...result.dashboard,
        generatedBy: 'gemini',
        model: usedModel,
      },
      source: 'gemini',
      model: usedModel,
    };
  } catch (err) {
    if (isQuotaOrRateLimitError(err)) {
      console.warn('[gemini] All free Gemini models quota-limited during refine; falling back to Demo Architect');
      const demo = refineDemoDashboard(dashboard, instruction, activeTabId);
      return {
        ...demo,
        summary: `${demo.summary} (Gemini quota limit reached — applied via Demo Architect fallback.)`,
        model: 'demo-quota-fallback',
      };
    }
    throw err;
  }
}
