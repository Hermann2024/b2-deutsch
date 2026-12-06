import { useMemo } from "react";
import { VOCAB } from "../data/vocab";
import { GRAMMAR } from "../data/grammar";
import { READING } from "../data/reading";
import { LISTENING } from "../data/listening";
import { WRITING } from "../data/writing";
import { SPEAKING } from "../data/speaking";
import { loadProgress } from "../lib/progress";

export function ProgressPage() {
  const p = useMemo(() => loadProgress(), []);
  const vocabKnown = Object.values(p.vocabSeen).filter((v) => v.box >= 2).length;

  const rows = [
    {
      label: "Vocabulaire maîtrisé",
      value: vocabKnown,
      total: VOCAB.length,
    },
    {
      label: "Grammaire réussie",
      value: p.grammarCorrect.length,
      total: GRAMMAR.length,
    },
    {
      label: "Textes Lesen",
      value: p.readingDone.length,
      total: READING.length,
    },
    {
      label: "Audios Hören",
      value: p.listeningDone?.length || 0,
      total: LISTENING.length,
    },
    {
      label: "Sujets Schreiben",
      value: p.writingDone.length,
      total: WRITING.length,
    },
    {
      label: "Thèmes Sprechen",
      value: p.speakingDone.length,
      total: SPEAKING.length,
    },
  ];

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Fortschritt</p>
        <h1>Ton progrès</h1>
        <p className="lead">Tout est sauvegardé sur cet appareil.</p>
      </header>

      <div className="stat-row big">
        <div className="stat">
          <strong>{p.xp}</strong>
          <span>XP</span>
        </div>
        <div className="stat">
          <strong>{p.streak}</strong>
          <span>jours de suite</span>
        </div>
        <div className="stat">
          <strong>{p.grammarWrong.length}</strong>
          <span>à revoir (gram.)</span>
        </div>
      </div>

      <div className="progress-list">
        {rows.map((r) => {
          const pct = Math.round((r.value / Math.max(r.total, 1)) * 100);
          return (
            <div key={r.label} className="progress-row">
              <div className="progress-meta">
                <span>{r.label}</span>
                <span>
                  {r.value}/{r.total}
                </span>
              </div>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <section className="tip-box">
        <h3>Objectif B2 densifié</h3>
        <p>
          Chaque semaine : 80 flashcards, 30 grammaire, 3 Lesen, 3 Hören, 2
          Schreiben, 3 Sprechen chronométrés.
        </p>
      </section>
    </div>
  );
}
