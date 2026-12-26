import { config, isGeminiConfigured } from './config.js';
import { createApp } from './app.js';

const app = createApp({ serveStatic: true });

app.listen(config.port, () => {
  const mode = isGeminiConfigured()
    ? `LIVE (${config.geminiPrimaryModel})`
    : 'DEMO FALLBACK (set GEMINI_API_KEY for live Gemini)';
  console.log(`Prism Dashboard API listening on http://127.0.0.1:${config.port} — ${mode}`);
});
