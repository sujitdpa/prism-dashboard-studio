import { beforeEach, describe, expect, it } from 'vitest';
import {
  buildModelCandidates,
  isQuotaOrRateLimitError,
  parseRetryDelayMs,
  recordModelCooldown,
  resetModelCooldowns,
} from '../services/geminiService.js';

describe('gemini quota & rate-limit free-tier fallback', () => {
  beforeEach(() => {
    resetModelCooldowns();
  });

  it('detects 429, RESOURCE_EXHAUSTED, quota, and rate-limit errors accurately', () => {
    expect(isQuotaOrRateLimitError(new Error('429 Too Many Requests'))).toBe(true);
    expect(isQuotaOrRateLimitError(new Error('RESOURCE_EXHAUSTED: quota exceeded for metric'))).toBe(true);
    expect(isQuotaOrRateLimitError(new Error('Rate limit reached for tokens per min'))).toBe(true);
    expect(isQuotaOrRateLimitError(new Error('GenerateRequestsPerDayPerProjectPerModel-FreeTier'))).toBe(true);
    expect(isQuotaOrRateLimitError(new Error('401 API_KEY_INVALID'))).toBe(false);
    expect(isQuotaOrRateLimitError(new Error('Unexpected JSON syntax error'))).toBe(false);
  });

  it('parses retry delay hints safely and defaults to 60s', () => {
    expect(parseRetryDelayMs(new Error('Please retry in 12.5s'))).toBe(12500);
    expect(parseRetryDelayMs(new Error('retryDelay: "42s"'))).toBe(42000);
    expect(parseRetryDelayMs(new Error('retry in 9999s'))).toBe(5 * 60_000);
    expect(parseRetryDelayMs(new Error('429 quota exceeded'))).toBe(60_000);
  });

  it('skips cooled-down models and rotates through free Gemini fallback pool', () => {
    const pool = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.6-flash', 'gemini-2.5-flash-lite'];
    expect(buildModelCandidates('gemini-3.8-flash', 'gemini-3.5-flash-lite', pool)).toEqual([
      'gemini-3.8-flash',
      'gemini-3.5-flash-lite',
      'gemini-3.1-flash-lite',
      'gemini-3.6-flash',
      'gemini-2.5-flash-lite',
    ]);

    recordModelCooldown('gemini-3.8-flash', 60_000);
    recordModelCooldown('gemini-3.5-flash-lite', 60_000);
    expect(buildModelCandidates('gemini-3.8-flash', 'gemini-3.5-flash-lite', pool)).toEqual([
      'gemini-3.1-flash-lite',
      'gemini-3.6-flash',
      'gemini-2.5-flash-lite',
    ]);

    // If every model is cooled down, still returns ordered list instead of empty array
    recordModelCooldown('gemini-3.1-flash-lite', 60_000);
    recordModelCooldown('gemini-3.6-flash', 60_000);
    recordModelCooldown('gemini-2.5-flash-lite', 60_000);
    expect(buildModelCandidates('gemini-3.5-flash-lite', undefined, pool).length).toBe(4);
  });
});
