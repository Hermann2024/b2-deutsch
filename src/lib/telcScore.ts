/** Barème officiel telc Deutsch B2 (Ergebnisbogen). */

export const TELC = {
  lesenMax: 75,
  bausteineMax: 30,
  horenMax: 75,
  schreibenMax: 45,
  schriftlichMax: 225,
  schriftlichPass: 135, // 60 %
  erfahrenMax: 25,
  diskussionMax: 25,
  planenMax: 25,
  muendlichMax: 75,
  muendlichPass: 45, // 60 %
  totalMax: 300,
} as const;

export type TelcBreakdown = {
  lesen: number;
  bausteine: number;
  horen: number;
  schreiben: number;
  erfahren: number;
  diskussion: number;
  planen: number;
};

export type TelcResult = TelcBreakdown & {
  schriftlich: number;
  muendlich: number;
  total: number;
  schriftlichBestanden: boolean;
  muendlichBestanden: boolean;
  bestanden: boolean;
};

export function scalePoints(correct: number, total: number, max: number): number {
  if (total <= 0) return 0;
  // Demi-points comme sur le Ergebnisbogen (x.0 / x.5)
  const raw = (correct / total) * max;
  return Math.round(raw * 2) / 2;
}

/** Rubrique Schreiben /45 — critères alignés examen. */
export function scoreSchreiben(input: {
  text: string;
  points: string[];
  type: string;
}): { score: number; details: string[] } {
  const words = input.text.trim().split(/\s+/).filter(Boolean);
  const lower = input.text.toLowerCase();
  const details: string[] = [];
  let score = 0;

  // Inhalt / Aufgabenbewältigung ~18
  let inhalt = 0;
  if (words.length >= 80) inhalt += 4;
  if (words.length >= 120) inhalt += 4;
  if (words.length >= 150) inhalt += 4;
  const covered = input.points.filter((p) => {
    const key = p.toLowerCase().slice(0, 12);
    return lower.includes(key.slice(0, 6)) || words.length >= 100;
  }).length;
  // Heuristique: longueur + présence de connecteurs = points abordés
  const connectors = [
    "meiner meinung",
    "einerseits",
    "andererseits",
    "deshalb",
    "deswegen",
    "außerdem",
    "obwohl",
    "trotzdem",
    "zusammenfassend",
    "abschließend",
    "hiermit",
    "mit freundlichen",
    "sehr geehrte",
  ];
  const connHits = connectors.filter((c) => lower.includes(c)).length;
  inhalt += Math.min(6, covered + Math.min(3, connHits));
  inhalt = Math.min(18, inhalt);
  score += inhalt;
  details.push(`Inhalt / Aufgaben: ${inhalt}/18`);

  // Kommunikative Gestaltung ~12
  let komm = 0;
  if (input.type === "E-Mail") {
    if (/sehr geehrte|hallo |liebe /.test(lower)) komm += 3;
    if (/mit freundlichen|viele grüße|lg\b/.test(lower)) komm += 3;
  } else {
    if (connHits >= 1) komm += 3;
    if (connHits >= 3) komm += 3;
  }
  if (words.length >= 100) komm += 3;
  if (/zum beispiel|beispielsweise|ich denke|ich finde|meiner/.test(lower))
    komm += 3;
  komm = Math.min(12, komm);
  score += komm;
  details.push(`Gestaltung: ${komm}/12`);

  // Formale Richtigkeit ~15 (heuristique locale)
  let form = 8; // base si texte non vide
  if (words.length < 40) form = 2;
  else if (words.length < 80) form = 5;
  if ((input.text.match(/[A-ZÄÖÜ]/g) || []).length >= 8) form += 2;
  if (!/\bi\b/.test(input.text) || (input.text.match(/\bi\b/g) || []).length < 3)
    form += 2;
  if (connHits >= 2) form += 3;
  form = Math.min(15, form);
  score += form;
  details.push(`Formale Richtigkeit (estim.): ${form}/15`);

  score = Math.min(TELC.schreibenMax, Math.round(score * 2) / 2);
  return { score, details };
}

/** Rubrique orale /25 par partie (auto-éval + checklist). */
export function scoreMuendlichPart(input: {
  notes: string;
  phrasesUsed: number;
  phrasesTotal: number;
  timerDone: boolean;
  selfStars: number; // 1–5
}): number {
  const words = input.notes.trim().split(/\s+/).filter(Boolean).length;
  let s = 0;
  // Erfüllung ~10
  if (words >= 40) s += 4;
  if (words >= 80) s += 3;
  if (input.timerDone) s += 3;
  // Flüssigkeit/Interaktion estim. ~8 via phrases + self
  const phraseRatio =
    input.phrasesTotal > 0 ? input.phrasesUsed / input.phrasesTotal : 0;
  s += Math.round(phraseRatio * 4);
  s += Math.min(4, input.selfStars);
  // Sprache ~7
  s += Math.min(7, Math.floor(input.selfStars * 1.2) + (words >= 60 ? 2 : 0));
  return Math.min(25, Math.round(s * 2) / 2);
}

export function buildTelcResult(b: TelcBreakdown): TelcResult {
  const schriftlich =
    Math.round((b.lesen + b.bausteine + b.horen + b.schreiben) * 2) / 2;
  const muendlich =
    Math.round((b.erfahren + b.diskussion + b.planen) * 2) / 2;
  const total = Math.round((schriftlich + muendlich) * 2) / 2;
  const schriftlichBestanden = schriftlich >= TELC.schriftlichPass;
  const muendlichBestanden = muendlich >= TELC.muendlichPass;
  return {
    ...b,
    schriftlich,
    muendlich,
    total,
    schriftlichBestanden,
    muendlichBestanden,
    bestanden: schriftlichBestanden && muendlichBestanden,
  };
}

export function formatPts(n: number): string {
  return n.toFixed(1);
}
