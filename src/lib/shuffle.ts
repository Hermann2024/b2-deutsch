/** Fisher–Yates shuffle (copy). */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Shuffle MCQ options and remap correct index. */
export function shuffleMcq<T extends { options: string[]; correct: number }>(
  q: T
): T {
  const indexed = q.options.map((opt, i) => ({ opt, i }));
  const mixed = shuffle(indexed);
  return {
    ...q,
    options: mixed.map((x) => x.opt),
    correct: mixed.findIndex((x) => x.i === q.correct),
  };
}
