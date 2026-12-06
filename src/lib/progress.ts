const KEY = "b2-deutsch-progress-v1";

export const DAILY_GOAL_MINUTES = 25;
export const DAILY_GOAL_XP = 40;

export type AgentHistoryItem = {
  id: string;
  at: number;
  module: string;
  score: number;
  summary: string;
  improved?: string;
  mode?: string;
};

export type ProgressState = {
  vocabSeen: Record<string, { box: number; next: number }>;
  grammarCorrect: string[];
  grammarWrong: string[];
  readingDone: string[];
  readingWrong: string[];
  listeningDone: string[];
  listeningWrong: string[];
  writingDone: string[];
  speakingDone: string[];
  streak: number;
  lastDay: string;
  xp: number;
  dailyXp: Record<string, number>;
  agentHistory: AgentHistoryItem[];
  examScores: {
    at: number;
    score: number;
    max: number;
    minutes: number;
    bestanden?: boolean;
    schriftlich?: number;
    muendlich?: number;
    breakdown?: {
      lesen: number;
      bausteine: number;
      horen: number;
      schreiben: number;
      erfahren: number;
      diskussion: number;
      planen: number;
    };
  }[];
};

const empty = (): ProgressState => ({
  vocabSeen: {},
  grammarCorrect: [],
  grammarWrong: [],
  readingDone: [],
  readingWrong: [],
  listeningDone: [],
  listeningWrong: [],
  writingDone: [],
  speakingDone: [],
  streak: 0,
  lastDay: "",
  xp: 0,
  dailyXp: {},
  agentHistory: [],
  examScores: [],
});

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

export function saveProgress(state: ProgressState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function exportProgress(): string {
  return JSON.stringify(
    { version: 1, exportedAt: new Date().toISOString(), data: loadProgress() },
    null,
    2
  );
}

export function importProgress(json: string): ProgressState {
  const parsed = JSON.parse(json);
  const data = parsed?.data ?? parsed;
  const next = { ...empty(), ...data };
  saveProgress(next);
  return next;
}

export function touchStreak(state: ProgressState): ProgressState {
  const d = today();
  if (state.lastDay === d) return state;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const y = yesterday.toISOString().slice(0, 10);
  const streak = state.lastDay === y ? state.streak + 1 : 1;
  return { ...state, streak, lastDay: d };
}

export function addXp(state: ProgressState, amount: number): ProgressState {
  const d = today();
  const dailyXp = { ...state.dailyXp, [d]: (state.dailyXp[d] || 0) + amount };
  return touchStreak({ ...state, xp: state.xp + amount, dailyXp });
}

export function todayXp(state: ProgressState): number {
  return state.dailyXp[today()] || 0;
}

export function dailyGoalReached(state: ProgressState): boolean {
  return todayXp(state) >= DAILY_GOAL_XP;
}

/** Leitner-ish: box 0..4, intervals in days */
const INTERVALS = [0, 1, 3, 7, 14];

export function reviewVocab(
  state: ProgressState,
  id: string,
  quality: "again" | "hard" | "good" | "easy"
): ProgressState {
  const prev = state.vocabSeen[id] || { box: 0, next: 0 };
  let box = prev.box;
  if (quality === "again") box = 0;
  else if (quality === "hard") box = Math.max(0, box);
  else if (quality === "good") box = Math.min(4, box + 1);
  else box = Math.min(4, box + 2);

  const days = INTERVALS[box] ?? 14;
  const next = Date.now() + days * 24 * 60 * 60 * 1000;
  const nextState = {
    ...state,
    vocabSeen: { ...state.vocabSeen, [id]: { box, next } },
  };
  return addXp(nextState, quality === "again" ? 1 : 3);
}

export function markGrammar(
  state: ProgressState,
  id: string,
  ok: boolean
): ProgressState {
  const correct = new Set(state.grammarCorrect);
  const wrong = new Set(state.grammarWrong);
  if (ok) {
    correct.add(id);
    wrong.delete(id);
  } else {
    wrong.add(id);
    correct.delete(id);
  }
  return addXp(
    {
      ...state,
      grammarCorrect: [...correct],
      grammarWrong: [...wrong],
    },
    ok ? 5 : 1
  );
}

export function markQuizItem(
  state: ProgressState,
  kind: "reading" | "listening",
  id: string,
  allOk: boolean,
  xpOk = 12,
  xpPartial = 4
): ProgressState {
  const doneKey = kind === "reading" ? "readingDone" : "listeningDone";
  const wrongKey = kind === "reading" ? "readingWrong" : "listeningWrong";
  const done = new Set(state[doneKey]);
  const wrong = new Set(state[wrongKey]);
  done.add(id);
  if (allOk) wrong.delete(id);
  else wrong.add(id);
  return addXp(
    {
      ...state,
      [doneKey]: [...done],
      [wrongKey]: [...wrong],
    },
    allOk ? xpOk : xpPartial
  );
}

export function markDone(
  state: ProgressState,
  kind: "readingDone" | "listeningDone" | "writingDone" | "speakingDone",
  id: string,
  xp = 8
): ProgressState {
  if (state[kind].includes(id)) return addXp(state, 1);
  return addXp({ ...state, [kind]: [...state[kind], id] }, xp);
}

export function dueVocabIds(state: ProgressState, allIds: string[]): string[] {
  const now = Date.now();
  const due = allIds.filter((id) => {
    const v = state.vocabSeen[id];
    if (!v) return true;
    return v.next <= now;
  });
  return due.length ? due : allIds;
}

export function pushAgentHistory(
  state: ProgressState,
  item: Omit<AgentHistoryItem, "id" | "at">
): ProgressState {
  const entry: AgentHistoryItem = {
    ...item,
    id: `a${Date.now()}`,
    at: Date.now(),
  };
  const agentHistory = [entry, ...(state.agentHistory || [])].slice(0, 30);
  return { ...state, agentHistory };
}

export function pushExamScore(
  state: ProgressState,
  entry: {
    score: number;
    max: number;
    minutes: number;
    bestanden?: boolean;
    schriftlich?: number;
    muendlich?: number;
    breakdown?: {
      lesen: number;
      bausteine: number;
      horen: number;
      schreiben: number;
      erfahren: number;
      diskussion: number;
      planen: number;
    };
  }
): ProgressState {
  const examScores = [{ at: Date.now(), ...entry }, ...(state.examScores || [])].slice(
    0,
    20
  );
  const xp = entry.bestanden
    ? 50
    : Math.round((entry.score / Math.max(entry.max, 1)) * 30);
  return addXp({ ...state, examScores }, xp);
}

export function reviewQueueCount(state: ProgressState): number {
  return (
    (state.grammarWrong?.length || 0) +
    (state.readingWrong?.length || 0) +
    (state.listeningWrong?.length || 0)
  );
}
