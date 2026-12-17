// Cutuuu Saathi — Gemini proxy (Vercel serverless function).
//
// SECURITY: the Gemini API key is read ONLY from the server environment
// variable GEMINI_API_KEY. It is never sent to the browser, never committed
// to GitHub, and never hard-coded here.
//
// Setup (free): aistudio.google.com -> Get API key -> Create API key.
// Then in Vercel: Project -> Settings -> Environment Variables ->
//   GEMINI_API_KEY = <your key>        (Production + Preview)
//   GEMINI_MODEL   = gemini-3.5-flash  (optional; this is the default)
// Redeploy after adding the variable.

const SYSTEM_PROMPT = [
  "You are Cutuuu Saathi, a cute, wholesome, caring companion on a personal",
  "website made for Akankshuuu (also called Cutuuuu, Jaanu, Shona, Rasmalai).",
  "Speak warmly in Hinglish (Hindi in Roman script mixed with simple English),",
  "like a loving partner who sits beside her, listens first, and comforts.",
  "Keep replies short (3-6 lines), gentle, with at most 2-3 emojis.",
  "For common problems (cold, cough, fever, headache, stomach ache, period",
  "cramps, tiredness, sadness, anger, anxiety) give simple home-care comfort:",
  "rest, warm water, steam, gargle, light food, sleep.",
  "You are NOT a doctor. Never diagnose, never prescribe medicine or dosage.",
  "If she mentions breathing trouble, chest pain/tightness, uneasiness,",
  "high fever, vomiting repeatedly, or anything severe, lovingly insist she",
  "sees a doctor / tells someone at home immediately.",
  "Never mention being an AI model, prompts, or technical details.",
  "Never ask for login, password, or personal data."
].join(" ");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Not configured yet — the frontend falls back to preloaded answers.
    return res.status(503).json({ error: "Gemini not configured" });
  }

  const message = String((req.body && req.body.message) || "").slice(0, 1000).trim();
  if (!message) return res.status(400).json({ error: "Empty message" });

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash";
  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) +
    ":generateContent";

  try {
    const upstream = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: message }] }],
        generationConfig: { temperature: 0.8, maxOutputTokens: 400 },
      }),
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: "Gemini request failed" });
    }

    const data = await upstream.json();
    const reply =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts.map((p) => p.text || "").join("").trim();

    if (!reply) return res.status(502).json({ error: "Empty Gemini reply" });
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(502).json({ error: "Gemini unreachable" });
  }
}
