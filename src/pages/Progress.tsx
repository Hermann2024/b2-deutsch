import { useMemo, useRef, useState } from "react";
import { VOCAB } from "../data/vocab";
import { GRAMMAR } from "../data/grammar";
import { READING } from "../data/reading";
import { LISTENING } from "../data/listening";
import { WRITING } from "../data/writing";
import { SPEAKING } from "../data/speaking";
import {
  DAILY_GOAL_XP,
  exportProgress,
  importProgress,
  loadProgress,
  reviewQueueCount,
  todayXp,
  type ProgressState,
} from "../lib/progress";

export function ProgressPage() {
  const [p, setP] = useState<ProgressState>(() => loadProgress());
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  const vocabKnown = Object.values(p.vocabSeen).filter((v) => v.box >= 2).length;
  const daily = todayXp(p);
  const review = reviewQueueCount(p);
  const dailyPct = Math.min(100, Math.round((daily / DAILY_GOAL_XP) * 100));

  const rows = useMemo(
    () => [
      { label: "Vocabulaire maîtrisé", value: vocabKnown, total: VOCAB.length },
      { label: "Grammaire réussie", value: p.grammarCorrect.length, total: GRAMMAR.length },
      { label: "Textes Lesen", value: p.readingDone.length, total: READING.length },
      { label: "Audios Hören", value: p.listeningDone?.length || 0, total: LISTENING.length },
      { label: "Sujets Schreiben", value: p.writingDone.length, total: WRITING.length },
      { label: "Thèmes Sprechen", value: p.speakingDone.length, total: SPEAKING.length },
    ],
    [p, vocabKnown]
  );

  const doExport = () => {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `b2-deutsch-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg("Export téléchargé.");
  };

  const doImport = async (file: File) => {
    try {
      const text = await file.text();
      const next = importProgress(text);
      setP(next);
      setMsg("Import OK — progression restaurée.");
    } catch {
      setMsg("Fichier invalide.");
    }
  };

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Fortschritt</p>
        <h1>Ton progrès</h1>
        <p className="lead">Objectif du jour, file à revoir, export / import.</p>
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
          <strong>{review}</strong>
          <span>à revoir</span>
        </div>
      </div>

      <section className="quiz-card">
        <h3>Objectif quotidien</h3>
        <p className="muted">
          {daily}/{DAILY_GOAL_XP} XP aujourd’hui
          {daily >= DAILY_GOAL_XP ? " · objectif atteint ✓" : ""}
        </p>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${dailyPct}%` }} />
        </div>
      </section>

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

      {p.examScores?.length > 0 && (
        <section className="quiz-card">
          <h3>Ergebnisbogen (simulations)</h3>
          <ul className="checklist">
            {p.examScores.slice(0, 5).map((e) => (
              <li key={e.at}>
                {new Date(e.at).toLocaleDateString("fr-FR")} —{" "}
                <strong>
                  {e.bestanden ? "Bestanden" : "Nicht bestanden"}
                </strong>
                {" · "}
                {e.schriftlich != null
                  ? `Schriftlich ${e.schriftlich}/225`
                  : `${e.score}/${e.max}`}
                {e.muendlich != null ? ` · Mündlich ${e.muendlich}/75` : ""}
                {e.breakdown
                  ? ` (L ${e.breakdown.lesen} · B ${e.breakdown.bausteine} · H ${e.breakdown.horen} · S ${e.breakdown.schreiben})`
                  : ""}
                {" · ~"}
                {e.minutes} min
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.agentHistory?.length > 0 && (
        <section className="quiz-card">
          <h3>Dernières corrections agent</h3>
          <ul className="agent-history">
            {p.agentHistory.slice(0, 8).map((h) => (
              <li key={h.id}>
                <strong>
                  {h.module} · {h.score}/100
                </strong>
                <span className="muted">
                  {" "}
                  {new Date(h.at).toLocaleString("fr-FR")}
                </span>
                <p>{h.summary}</p>
                {h.improved && (
                  <pre className="model-box compact">{h.improved}</pre>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="quiz-card">
        <h3>Sauvegarde</h3>
        <p className="muted">
          Exporte pour changer de téléphone, ou importe un ancien fichier.
        </p>
        <div className="rate-row">
          <button type="button" className="btn primary" onClick={doExport}>
            Exporter JSON
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => fileRef.current?.click()}
          >
            Importer JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void doImport(f);
            }}
          />
        </div>
        {msg && <p className="tip-inline">{msg}</p>}
      </section>

      <section className="tip-box">
        <h3>Objectif B2 densifié</h3>
        <p>
          Chaque semaine : 80 flashcards, 30 grammaire, 3 Lesen, 3 Hören, 2
          Schreiben, 3 Sprechen chronométrés + 1 examen blanc.
        </p>
      </section>
    </div>
  );
}
