import express from "express";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { llmCorrect, localCorrect } from "./agent.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DIST = join(ROOT, "dist");
const PORT = Number(process.env.PORT || 4173);

const app = express();
app.use(express.json({ limit: "120kb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    app: "b2-deutsch",
    agent:
      process.env.CORRECT_API_KEY ||
      process.env.OPENAI_API_KEY ||
      process.env.GROQ_API_KEY
        ? "llm+local"
        : "local",
  });
});

app.post("/api/agent/correct", async (req, res) => {
  try {
    const module = String(req.body?.module || "schreiben");
    const text = String(req.body?.text || "");
    const context = req.body?.context || {};

    let result = null;
    let llmError = "";
    try {
      result = await llmCorrect({ module, text, context });
    } catch (err) {
      llmError = err.message || String(err);
      console.error("LLM correct failed, fallback local:", llmError);
    }
    if (!result) {
      result = localCorrect({ module, text, context });
      if (llmError) result.llmError = llmError.slice(0, 180);
    }
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: "Correction impossible" });
  }
});

if (existsSync(DIST)) {
  app.use(express.static(DIST, { index: false, maxAge: "1h" }));
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(join(DIST, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res.status(503).send("Build missing. Run npm run build.");
  });
}

app.listen(PORT, () => {
  console.log(`B2 Deutsch on http://localhost:${PORT}`);
});
