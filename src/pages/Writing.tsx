import { useState } from "react";
import { AgentPanel } from "../components/AgentPanel";
import { WRITING } from "../data/writing";
import { loadProgress, markDone, saveProgress } from "../lib/progress";

export function WritingPage() {
  const [id, setId] = useState(WRITING[0].id);
  const [draft, setDraft] = useState("");
  const [showModel, setShowModel] = useState(false);
  const [doneIds, setDoneIds] = useState(() => loadProgress().writingDone);
  const prompt = WRITING.find((w) => w.id === id)!;
  const done = doneIds.includes(id);

  const mark = () => {
    const next = markDone(loadProgress(), "writingDone", id, 10);
    saveProgress(next);
    setDoneIds(next.writingDone);
  };

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Schreiben</p>
        <h1>Expression écrite</h1>
        <p className="lead">Sujets type examen + phrases utiles + début modèle.</p>
      </header>

      <div className="chips">
        {WRITING.map((w) => (
          <button
            key={w.id}
            type="button"
            className={`chip ${id === w.id ? "on" : ""}`}
            onClick={() => {
              setId(w.id);
              setDraft("");
              setShowModel(false);
            }}
          >
            {w.type}
          </button>
        ))}
      </div>

      <article className="quiz-card">
        <span className="tag">{prompt.type}</span>
        <h2>{prompt.title}</h2>
        <p className="muted">{prompt.titleFr}</p>
        <p>{prompt.situation}</p>
        <ul className="checklist">
          {prompt.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <h3>Phrases utiles</h3>
        <ul className="phrase-list">
          {prompt.usefulPhrases.map((ph) => (
            <li key={ph.de}>
              <strong>{ph.de}</strong>
              <span>{ph.fr}</span>
            </li>
          ))}
        </ul>

        <label className="field-label" htmlFor="draft">
          Ton brouillon
        </label>
        <textarea
          id="draft"
          className="draft"
          rows={10}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Schreib hier deinen Text…"
        />
        <p className="muted">{draft.trim().split(/\s+/).filter(Boolean).length} mots</p>

        <div className="rate-row">
          <button
            type="button"
            className="btn ghost"
            onClick={() => setShowModel((s) => !s)}
          >
            {showModel ? "Masquer le modèle" : "Voir un début modèle"}
          </button>
          <button
            type="button"
            className="btn primary"
            onClick={mark}
            disabled={done || draft.trim().split(/\s+/).filter(Boolean).length < 40}
          >
            {done ? "Marqué comme fait ✓" : "Marquer comme fait"}
          </button>
        </div>

        {showModel && (
          <pre className="model-box">{prompt.modelStart}</pre>
        )}

        <AgentPanel
          module="schreiben"
          getText={() => draft}
          minChars={40}
          label="Corriger mon texte (agent)"
          context={{
            type: prompt.type,
            title: prompt.title,
            situation: prompt.situation,
            points: prompt.points,
          }}
        />
      </article>
    </div>
  );
}
