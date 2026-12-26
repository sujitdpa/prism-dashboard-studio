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

function extractTextFromInteraction(interaction: { outputs?: Array<{ type?: string; text?: string }> }): string {
  const outputs = interaction.outputs ?? [];
  const textParts = outputs
    .filter((o) => o && (o.type === 'text' || typeof o.text === 'string'))
    .map((o) => o.text ?? '');
  return textParts.join('\n').trim();
}

async function runStructuredInteraction<T>(params: {
  model: string;
  systemInstruction: string;
  input: string;
  jsonSchema: Record<string, unknown>;
  validate: (raw: string) => { ok: true; data: T } | { ok: false; error: string };
}): Promise<T> {
  const ai = getClient();

  const callModel = async (promptInput: string) => {
    // Current @google/genai Interactions API: no deprecated sampling params (temperature/top_p/top_k)
    const response = await ai.interactions.create({
      model: params.model,
      input: promptInput,
      system_instruction: params.systemInstruction,
      response_mime_type: 'application/json',
      response_format: params.jsonSchema,
    });
    return extractTextFromInteraction(response as { outputs?: Array<{ type?: string; text?: string }> });
  };

  const firstRaw = await callModel(params.input);
  const firstCheck = params.validate(firstRaw);
  if (firstCheck.ok) return firstCheck.data;

  // Single targeted auto-repair pass on schema mismatch
  const repairInput = `${params.input}\n\nPREVIOUS OUTPUT FAILED SCHEMA VALIDATION:\n${firstCheck.error}\n\nReturn ONLY corrected JSON strictly matching the schema.`;
  const repairRaw = await callModel(repairInput);
  const repairCheck = params.validate(repairRaw);
  if (repairCheck.ok) return repairCheck.data;

  throw new Error(`Gemini output failed schema validation after repair: ${repairCheck.error}`);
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

  const schema = zodToJsonSchema(DashboardPlanSchema, 'DashboardPlan') as Record<string, unknown>;
  const plan = await runStructuredInteraction({
    model: config.geminiPrimaryModel,
    systemInstruction: PLAN_SYSTEM_INSTRUCTION,
    input: buildPlanUserPrompt(brief, profile),
    jsonSchema: schema,
    validate: parseAndValidatePlan,
  });

  if (brief.preferredTheme !== 'auto') {
    plan.recommendedTheme = brief.preferredTheme;
  }

  return { plan, source: 'gemini', model: config.geminiPrimaryModel };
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

  const schema = zodToJsonSchema(DashboardSpecSchema, 'DashboardSpec') as Record<string, unknown>;
  const dashboard = await runStructuredInteraction({
    model: config.geminiPrimaryModel,
    systemInstruction: GENERATE_SYSTEM_INSTRUCTION,
    input: buildGenerateUserPrompt(brief, plan, profile),
    jsonSchema: schema,
    validate: parseAndValidateDashboard,
  });

  return {
    dashboard: {
      ...dashboard,
      generatedBy: 'gemini',
      model: config.geminiPrimaryModel,
    },
    source: 'gemini',
    model: config.geminiPrimaryModel,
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

  const schema = zodToJsonSchema(RefineResponseSchema, 'RefineResponse') as Record<string, unknown>;
  const model = instruction.length < 80 && /theme|dark|light|compact|spacious|rename|title/i.test(instruction)
    ? config.geminiFastModel
    : config.geminiPrimaryModel;

  const result = await runStructuredInteraction({
    model,
    systemInstruction: REFINE_SYSTEM_INSTRUCTION,
    input: buildRefineUserPrompt(dashboard, instruction, activeTabId, profile),
    jsonSchema: schema,
    validate: parseAndValidateRefine,
  });

  return {
    ...result,
    dashboard: {
      ...result.dashboard,
      generatedBy: 'gemini',
      model,
    },
    source: 'gemini',
    model,
  };
}
