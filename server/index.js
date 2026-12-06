import express from "express";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DIST = join(ROOT, "dist");
const PORT = Number(process.env.PORT || 4173);

const app = express();

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "b2-deutsch" });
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
