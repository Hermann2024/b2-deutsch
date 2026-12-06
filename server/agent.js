const CONNECTORS = [
  "meiner meinung nach",
  "einerseits",
  "andererseits",
  "deshalb",
  "deswegen",
  "trotzdem",
  "obwohl",
  "außerdem",
  "darüber hinaus",
  "zum beispiel",
  "zusammenfassend",
  "abschließend",
  "im vergleich",
  "jedoch",
  "dennoch",
  "nicht nur",
  "sondern auch",
  "sowohl",
  "als auch",
];

const FORMAL_MARKERS = [
  "sehr geehrte",
  "mit freundlichen grüßen",
  "hiermit",
  "ich bitte sie",
  "vielen dank im voraus",
];

const INFORMAL_MARKERS = ["hallo zusammen", "lg", "was meint ihr", "hi "];

/**
 * Local B2 correction agent (works without API key).
 */
export function localCorrect({ module, text, context = {} }) {
  const raw = String(text || "").trim();
  const lower = raw.toLowerCase();
  const words = raw.split(/\s+/).filter(Boolean);
  const tips = [];
  const strengths = [];
  let score = 50;

  if (!raw) {
    return {
      ok: true,
      mode: "local",
      score: 0,
      summary: "Aucun texte à corriger. Écris d’abord ta réponse.",
      strengths: [],
      corrections: [],
      tips: ["Rédige au moins quelques phrases en allemand."],
      improved: "",
    };
  }

  if (words.length < 25) {
    tips.push("Texte un peu court pour le B2 — vise plutôt 120–180 mots (Schreiben) ou 8–12 phrases (Sprechen).");
    score -= 15;
  } else if (words.length >= 80) {
    strengths.push("Bonne longueur pour un entraînement B2.");
    score += 10;
  }

  const foundConnectors = CONNECTORS.filter((c) => lower.includes(c));
  if (foundConnectors.length >= 2) {
    strengths.push(`Bons connecteurs : ${foundConnectors.slice(0, 4).join(", ")}.`);
    score += 12;
  } else {
    tips.push(
      "Ajoute des connecteurs B2 : meiner Meinung nach, einerseits/andererseits, deshalb, obwohl, außerdem…"
    );
    score -= 8;
  }

  if (module === "schreiben") {
    const type = context.type || "";
    if (type === "E-Mail") {
      const formal = FORMAL_MARKERS.filter((m) => lower.includes(m));
      if (formal.length >= 2) {
        strengths.push("Registre formel d’e-mail respecté.");
        score += 10;
      } else {
        tips.push(
          "Pour une E-Mail formelle : commence par „Sehr geehrte…“ et termine par „Mit freundlichen Grüßen“."
        );
        score -= 10;
      }
      if (/\b(du|dein|dir|dich)\b/i.test(raw) && !/\bsie\b/i.test(raw)) {
        tips.push("Attention au tutoiement : en e-mail formelle, utilise „Sie“.");
        score -= 8;
      }
    }
    if (type === "Forum") {
      if (INFORMAL_MARKERS.some((m) => lower.includes(m)) || lower.startsWith("hallo")) {
        strengths.push("Ton forum adapté (plus direct).");
        score += 6;
      } else {
        tips.push("Dans un forum, tu peux commencer par „Hallo,“ et finir par une question aux autres.");
      }
    }
    if (type === "Stellungnahme") {
      if (!/(meiner meinung nach|ich finde|ich bin der meinung|meiner ansicht)/i.test(raw)) {
        tips.push("Une Stellungnahme doit clairement donner ton avis (Meiner Meinung nach…).");
        score -= 8;
      } else {
        strengths.push("Position personnelle exprimée.");
        score += 8;
      }
      if (!/(einerseits|andererseits|jedoch|allerdings|trotzdem)/i.test(raw)) {
        tips.push("Nuance ton texte : Einerseits … andererseits … / Allerdings …");
        score -= 6;
      }
    }

    const points = Array.isArray(context.points) ? context.points : [];
    if (points.length) {
      tips.push(
        `Vérifie que tu couvres bien les points demandés : ${points.slice(0, 3).join(" · ")}.`
      );
    }
  }

  if (module === "sprechen") {
    tips.push("À l’oral : parle 2–3 min, utilise des exemples concrets, et conclue clairement.");
    if (!/(zum beispiel|beispielsweise|etwa)/i.test(raw)) {
      tips.push("Ajoute un exemple (Zum Beispiel …) — très valorisé à l’oral B2.");
      score -= 5;
    } else {
      strengths.push("Tu as inclus un exemple.");
      score += 6;
    }
  }

  if (module === "grammaire" || module === "lesen" || module === "horen" || module === "vocab") {
    if (context.correctAnswer) {
      strengths.push(`Bonne réponse attendue : ${context.correctAnswer}`);
    }
    if (context.explanation) {
      tips.push(context.explanation);
    }
    if (context.userAnswer && context.correctAnswer && context.userAnswer !== context.correctAnswer) {
      tips.push(
        `Tu as choisi « ${context.userAnswer} ». Compare avec « ${context.correctAnswer} » et retiens la règle.`
      );
      score = 35;
    } else if (context.userAnswer && context.correctAnswer) {
      strengths.push("Réponse correcte — bien joué.");
      score = 90;
    }
  }

  if (/\bweil\b.+\./i.test(raw) && !/weil[^.]+\b(bin|ist|sind|habe|hat|kann|muss|will|soll|darf|möchte)\b/i.test(raw)) {
    tips.push("Rappel : après „weil“, le verbe conjugué va à la fin de la subordonnée.");
  }
  if (/\b(ich denke dass|ich glaube dass)\b/i.test(raw)) {
    tips.push("Après „dass“, le verbe va aussi à la fin.");
  }
  if ((raw.match(/\bi\b/g) || []).length > 2) {
    tips.push("Vérifie les majuscules : en allemand, tous les noms prennent une majuscule.");
  }

  const corrections = [];
  const replacements = [
    [/ich denke das\b/gi, "ich denke, dass"],
    [/zum schluss\b/gi, "abschließend / zusammenfassend"],
    [/in meiner meinung\b/gi, "meiner Meinung nach"],
    [/ich bin einverstanden mit\b/gi, "ich bin mit … einverstanden"],
  ];
  let improved = raw;
  for (const [re, suggestion] of replacements) {
    if (re.test(improved)) {
      corrections.push(`Essaie plutôt : ${suggestion}`);
      improved = improved.replace(re, suggestion);
    }
  }

  score = Math.max(0, Math.min(100, score));

  const summary =
    score >= 75
      ? "Solide pour du B2 — quelques finitions possibles."
      : score >= 50
        ? "Base correcte, mais renforce structure et connecteurs."
        : "À retravailler : structure, longueur et formulations B2.";

  return {
    ok: true,
    mode: "local",
    score,
    summary,
    strengths,
    corrections,
    tips: [...new Set(tips)].slice(0, 8),
    improved: improved !== raw ? improved : "",
    wordCount: words.length,
  };
}

function parseJsonLoose(content) {
  try {
    return JSON.parse(content);
  } catch {
    const match = String(content).match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("Invalid JSON from model");
  }
}

export async function llmCorrect(payload) {
  const key =
    process.env.CORRECT_API_KEY ||
    process.env.OPENAI_API_KEY ||
    process.env.GROQ_API_KEY;
  if (!key) return null;

  const base =
    process.env.CORRECT_API_URL ||
    (process.env.GROQ_API_KEY && !process.env.OPENAI_API_KEY
      ? "https://api.groq.com/openai/v1"
      : "https://api.openai.com/v1");
  const model =
    process.env.CORRECT_MODEL ||
    (process.env.GROQ_API_KEY && !process.env.OPENAI_API_KEY
      ? "llama-3.3-70b-versatile"
      : "gpt-4o-mini");

  const { module, text, context = {} } = payload;
  const system = `Tu es un examinateur Goethe/telc Deutsch B2 bienveillant.
Réponds en FRANÇAIS, concis et actionnable.
Retourne UNIQUEMENT un JSON valide avec exactement ces clés:
{"score":0-100,"summary":"...","strengths":["..."],"corrections":["..."],"tips":["..."],"improved":"version allemande améliorée courte ou vide"}
Module: ${module}. Contexte: ${JSON.stringify(context).slice(0, 1200)}`;

  const body = {
    model,
    temperature: 0.3,
    messages: [
      { role: "system", content: system },
      { role: "user", content: String(text || "").slice(0, 4000) || "(pas de texte)" },
    ],
  };

  // Groq/OpenAI json mode when available
  body.response_format = { type: "json_object" };

  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    // retry without response_format (some models reject it)
    const retryBody = { ...body };
    delete retryBody.response_format;
    const retry = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(retryBody),
    });
    if (!retry.ok) {
      const err = await retry.text();
      throw new Error(`LLM error ${retry.status}: ${err.slice(0, 300)}`);
    }
    const data = await retry.json();
    const content = data.choices?.[0]?.message?.content || "{}";
    const parsed = parseJsonLoose(content);
    return normalizeLlm(parsed);
  }

  const data = await res.json();
  const content = data.choices?.[0]?.message?.content || "{}";
  const parsed = parseJsonLoose(content);
  return normalizeLlm(parsed);
}

function normalizeLlm(parsed) {
  return {
    ok: true,
    mode: "llm",
    score: Number(parsed.score) || 0,
    summary: parsed.summary || "",
    strengths: parsed.strengths || [],
    corrections: parsed.corrections || [],
    tips: parsed.tips || [],
    improved: parsed.improved || "",
  };
}
