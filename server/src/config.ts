import 'dotenv/config';

export interface ServerConfig {
  port: number;
  geminiApiKey: string | undefined;
  geminiPrimaryModel: string;
  geminiFastModel: string;
  geminiFreeFallbackModels: string[];
  maxUploadBytes: number;
  datasetTtlMs: number;
  maxDatasetsInMemory: number;
  aiRateLimitPerMin: number;
  corsOrigin: string | string[];
  rawModeMaxBytes: number;
  rawModeMaxRows: number;
}

const rawOrigin = process.env.CORS_ORIGIN?.trim();
const rawFallbacks = process.env.GEMINI_FALLBACK_MODELS?.trim();
const DEFAULT_FREE_GEMINI_FALLBACKS = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.6-flash',
  'gemini-2.5-flash-lite',
];

export const config: ServerConfig = {
  port: Number(process.env.PORT || 3001),
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim() || undefined,
  geminiPrimaryModel: process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite',
  geminiFastModel: process.env.GEMINI_FAST_MODEL?.trim() || 'gemini-3.5-flash-lite',
  geminiFreeFallbackModels: rawFallbacks
    ? rawFallbacks.split(',').map((s) => s.trim()).filter(Boolean)
    : DEFAULT_FREE_GEMINI_FALLBACKS,
  maxUploadBytes: process.env.VERCEL ? 4 * 1024 * 1024 : 10 * 1024 * 1024, // 4 MB on Vercel serverless, 10 MB standalone
  datasetTtlMs: 2 * 60 * 60 * 1000, // 2 hours
  maxDatasetsInMemory: 25,
  aiRateLimitPerMin: Number(process.env.AI_RATE_LIMIT_PER_MIN || 30),
  corsOrigin: rawOrigin ? rawOrigin.split(',').map((s) => s.trim()) : ['http://localhost:5173', 'http://127.0.0.1:5173'],
  rawModeMaxBytes: 250 * 1024, // 250 KB
  rawModeMaxRows: 500,
};

export function isGeminiConfigured(): boolean {
  return Boolean(config.geminiApiKey);
}
