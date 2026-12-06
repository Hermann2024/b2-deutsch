const KEY = "b2-deutsch-progress-v1";

export type ProgressState = {
  vocabSeen: Record<string, { box: number; next: number }>;
  grammarCorrect: string[];
  grammarWrong: string[];
  readingDone: string[];
  listeningDone: string[];
  writingDone: string[];
  speakingDone: string[];
  streak: number;
  lastDay: string;
  xp: number;
};

const empty = (): ProgressState => ({
  vocabSeen: {},
  grammarCorrect: [],
  grammarWrong: [],
  readingDone: [],
  listeningDone: [],
  writingDone: [],
  speakingDone: [],
  streak: 0,
  lastDay: "",
  xp: 0,
});

function today() {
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
  return touchStreak({ ...state, xp: state.xp + amount });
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

export function markDone(
  state: ProgressState,
  kind: "readingDone" | "listeningDone" | "writingDone" | "speakingDone",
  id: string,
  xp = 8
): ProgressState {
  if (state[kind].includes(id)) return state;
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
