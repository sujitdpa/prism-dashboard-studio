import { GoogleGenAI } from '@google/genai';
import { zodToJsonSchema } from 'zod-to-json-schema';
import {
  DashboardPlanSchema,
  DashboardSpecSchema,
  RefineResponseSchema,
  type DashboardBrief,
  type DashboardPlan,
  type DashboardSpec,
  type DatasetProfile,
  type RefineResponse,
} from '../../../shared/src/index.js';
import { config, isGeminiConfigured } from '../config.js';
import {
  buildGenerateUserPrompt,
  buildPlanUserPrompt,
  buildRefineUserPrompt,
  GENERATE_SYSTEM_INSTRUCTION,
  PLAN_SYSTEM_INSTRUCTION,
  REFINE_SYSTEM_INSTRUCTION,
} from './prompts.js';
import {
  generateDemoDashboard,
  generateDemoPlan,
  refineDemoDashboard,
} from './demoFallback.js';
import {
  parseAndValidateDashboard,
  parseAndValidatePlan,
  parseAndValidateRefine,
} from './validator.js';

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

/**
 * Unwraps zod-to-json-schema's `{ $ref, definitions, $schema }` wrapper and removes
 * keywords unsupported or overly restrictive in Gemini Interactions API JSON schemas.
 */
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

function isSchemaTooComplexError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /\b400\b|INVALID_ARGUMENT|schema/i.test(msg) && !/legacy Interactions API/i.test(msg);
}

async function callInteractionsJson(params: {
  ai: GoogleGenAI;
  model: string;
  systemInstruction: string;
  input: string;
  jsonSchema: Record<string, unknown>;
  enforceSchema: boolean;
}): Promise<string> {
  // Modern @google/genai >= 2.0/3.x Interactions API:
  // mime_type and schema live inside response_format (no legacy response_mime_type, no sampling params).
  const createWithMode = async (withSchema: boolean) => {
    const promptInput = withSchema
      ? params.input
      : `${params.input}\n\nReturn ONLY a single valid JSON object strictly matching this JSON Schema:\n${JSON.stringify(params.jsonSchema)}`;

    const interaction = await params.ai.interactions.create({
      model: params.model,
      input: promptInput,
      system_instruction: params.systemInstruction,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        ...(withSchema ? { schema: params.jsonSchema } : {}),
      },
    });
    return extractTextFromInteraction(
      interaction as { output_text?: string; outputs?: Array<{ type?: string; text?: string }> }
    );
  };

  if (!params.enforceSchema) {
    return createWithMode(false);
  }

  try {
    return await createWithMode(true);
  } catch (err) {
    if (isSchemaTooComplexError(err)) {
      console.warn(`[gemini] Enforced schema rejected for ${params.model}; retrying with JSON mode + prompt schema`);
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
  jsonSchema: Record<string, unknown>;
  enforceSchema: boolean;
  validate: (raw: string) => { ok: true; data: T } | { ok: false; error: string };
}): Promise<{ data: T; usedModel: string }> {
  const ai = getClient();
  const candidates = Array.from(
    new Set(
      [params.model, params.fallbackModel, 'gemini-3.6-flash', 'gemini-3.5-flash-lite'].filter(Boolean)
    )
  ) as string[];

  let lastError: unknown;

  for (const candidate of candidates) {
    try {
      const firstRaw = await callInteractionsJson({
        ai,
        model: candidate,
        systemInstruction: params.systemInstruction,
        input: params.input,
        jsonSchema: params.jsonSchema,
        enforceSchema: params.enforceSchema,
      });

      const firstCheck = params.validate(firstRaw);
      if (firstCheck.ok) return { data: firstCheck.data, usedModel: candidate };

      // Single targeted auto-repair pass on schema mismatch
      const repairInput = `${params.input}\n\nPREVIOUS OUTPUT FAILED SCHEMA VALIDATION:\n${firstCheck.error}\n\nFix every listed issue and return ONLY corrected JSON.`;
      const repairRaw = await callInteractionsJson({
        ai,
        model: candidate,
        systemInstruction: params.systemInstruction,
        input: repairInput,
        jsonSchema: params.jsonSchema,
        enforceSchema: params.enforceSchema,
      });
      const repairCheck = params.validate(repairRaw);
      if (repairCheck.ok) return { data: repairCheck.data, usedModel: candidate };

      throw new Error(`Gemini output failed schema validation: ${repairCheck.error}`);
    } catch (err) {
      lastError = err;
      if (isModelNotFoundError(err)) {
        continue;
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
  const { data: plan, usedModel } = await runStructuredInteraction({
    model: config.geminiPrimaryModel,
    systemInstruction: PLAN_SYSTEM_INSTRUCTION,
    input: buildPlanUserPrompt(brief, profile),
    jsonSchema: schema,
    enforceSchema: true,
    validate: parseAndValidatePlan,
  });

  if (brief.preferredTheme !== 'auto') {
    plan.recommendedTheme = brief.preferredTheme;
  }

  return { plan, source: 'gemini', model: usedModel };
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

  const schema = buildCleanJsonSchema(DashboardSpecSchema);
  const { data: dashboard, usedModel } = await runStructuredInteraction({
    model: config.geminiPrimaryModel,
    systemInstruction: GENERATE_SYSTEM_INSTRUCTION,
    input: buildGenerateUserPrompt(brief, plan, profile),
    jsonSchema: schema,
    // Complex 15-variant discriminated union: use JSON mode + schema contract + Zod validation/auto-repair
    enforceSchema: false,
    validate: parseAndValidateDashboard,
  });

  return {
    dashboard: {
      ...dashboard,
      generatedBy: 'gemini',
      model: usedModel,
    },
    source: 'gemini',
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

  const schema = buildCleanJsonSchema(RefineResponseSchema);
  const preferredModel =
    instruction.length < 80 && /theme|dark|light|compact|spacious|rename|title/i.test(instruction)
      ? config.geminiFastModel
      : config.geminiPrimaryModel;

  const { data: result, usedModel } = await runStructuredInteraction({
    model: preferredModel,
    fallbackModel: config.geminiPrimaryModel,
    systemInstruction: REFINE_SYSTEM_INSTRUCTION,
    input: buildRefineUserPrompt(dashboard, instruction, activeTabId, profile),
    jsonSchema: schema,
    enforceSchema: false,
    validate: parseAndValidateRefine,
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
}
