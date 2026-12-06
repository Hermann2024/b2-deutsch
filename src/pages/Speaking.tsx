import { useEffect, useState } from "react";
import { AgentPanel } from "../components/AgentPanel";
import { SPEAKING } from "../data/speaking";
import { loadProgress, markDone, saveProgress } from "../lib/progress";

export function SpeakingPage() {
  const [id, setId] = useState(SPEAKING[0].id);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [notes, setNotes] = useState("");
  const [doneIds, setDoneIds] = useState(() => loadProgress().speakingDone);
  const topic = SPEAKING.find((s) => s.id === id)!;
  const done = doneIds.includes(id);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Sprechen</p>
        <h1>Expression orale</h1>
        <p className="lead">Monologue + dialogue + timer d’entraînement.</p>
      </header>

      <div className="chips">
        {SPEAKING.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`chip ${id === s.id ? "on" : ""}`}
            onClick={() => {
              setId(s.id);
              setSeconds(0);
              setRunning(false);
              setNotes("");
            }}
          >
            {s.titleFr}
          </button>
        ))}
      </div>

      <article className="quiz-card">
        <h2>{topic.title}</h2>
        <p className="muted">{topic.titleFr}</p>
        <p className="tip-inline">{topic.tip}</p>

        <div className="timer">
          <strong>
            {mm}:{ss}
          </strong>
          <div className="rate-row">
            <button
              type="button"
              className="btn primary"
              onClick={() => setRunning((r) => !r)}
            >
              {running ? "Pause" : "Démarrer"}
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setRunning(false);
                setSeconds(0);
              }}
            >
              Reset
            </button>
          </div>
        </div>

        <h3>Monologue</h3>
        <ol className="checklist numbered">
          {topic.monologue.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>

        <h3>Dialogue</h3>
        <ul className="checklist">
          {topic.dialogue.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>

        <h3>Phrases utiles</h3>
        <ul className="phrase-list">
          {topic.phrases.map((ph) => (
            <li key={ph.de}>
              <strong>{ph.de}</strong>
              <span>{ph.fr}</span>
            </li>
          ))}
        </ul>

        <label className="field-label" htmlFor="speak-notes">
          Notes / ce que tu dirais (en allemand)
        </label>
        <textarea
          id="speak-notes"
          className="draft"
          rows={6}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Schreib auf, was du sagen würdest…"
        />

        <AgentPanel
          module="sprechen"
          getText={() => notes}
          minChars={20}
          label="Corriger mon oral (agent)"
          context={{
            title: topic.title,
            monologue: topic.monologue,
            tip: topic.tip,
          }}
        />

        <button
          type="button"
          className="btn primary block"
          disabled={done}
          onClick={() => {
            const next = markDone(loadProgress(), "speakingDone", id, 10);
            saveProgress(next);
            setDoneIds(next.speakingDone);
          }}
        >
          {done ? "Thème travaillé ✓" : "Marquer comme travaillé"}
        </button>
      </article>
    </div>
  );
}
