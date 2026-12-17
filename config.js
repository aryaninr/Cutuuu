// Cutuuu public config — NO secrets here, ever.
// The Gemini API key lives only on the server (Vercel env var GEMINI_API_KEY).
// chatEndpoint points to the serverless function in /api/chat.js.
// On GitHub Pages there is no server, so the companion automatically
// falls back to its preloaded caring answers.
window.CUTUUU_CONFIG = {
  chatEndpoint: "/api/chat"
};
