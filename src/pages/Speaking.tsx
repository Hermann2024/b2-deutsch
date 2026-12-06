import { useEffect, useMemo, useState } from "react";
import { AgentPanel } from "../components/AgentPanel";
import { ItemBrowser } from "../components/ItemBrowser";
import { SPEAKING } from "../data/speaking";
import { loadProgress, markDone, saveProgress } from "../lib/progress";
import { shuffle } from "../lib/shuffle";

type Filter = "all" | "todo" | "done" | "review" | "random";

export function SpeakingPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [seed, setSeed] = useState(0);
  const progress = loadProgress();

  const pool = useMemo(() => {
    let list = [...SPEAKING];
    if (filter === "todo") list = list.filter((s) => !progress.speakingDone.includes(s.id));
    if (filter === "done") list = list.filter((s) => progress.speakingDone.includes(s.id));
    if (filter === "random") list = shuffle(list);
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, seed]);

  const [id, setId] = useState(pool[0]?.id || SPEAKING[0].id);
  const [seconds, setSeconds] = useState(0);
  const [target, setTarget] = useState(180);
  const [mode, setMode] = useState<"up" | "down">("down");
  const [running, setRunning] = useState(false);
  const [notes, setNotes] = useState("");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [doneIds, setDoneIds] = useState(() => loadProgress().speakingDone);

  const topic = SPEAKING.find((s) => s.id === id) || SPEAKING[0];
  const done = doneIds.includes(id);

  useEffect(() => {
    if (!pool.find((x) => x.id === id) && pool[0]) setId(pool[0].id);
  }, [pool, id]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setSeconds((s) => {
        if (mode === "up") return s + 1;
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, mode]);

  const display = mode === "down" ? seconds : seconds;
  const mm = String(Math.floor(display / 60)).padStart(2, "0");
  const ss = String(display % 60).padStart(2, "0");
  const phrasesChecked = topic.phrases.filter((ph) => checked[ph.de]).length;

  const resetTimer = () => {
    setRunning(false);
    setSeconds(mode === "down" ? target : 0);
  };

  const change = (nextId: string) => {
    setId(nextId);
    setNotes("");
    setChecked({});
    setMode("down");
    setSeconds(target);
    setRunning(false);
  };

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Sprechen</p>
        <h1>Expression orale</h1>
        <p className="lead">
          Timer monologue (compte à rebours) + checklist des phrases utiles.
        </p>
      </header>

      <ItemBrowser
        items={pool.map((s) => ({
          id: s.id,
          label: s.titleFr,
          meta: s.title,
          done: doneIds.includes(s.id),
        }))}
        currentId={id}
        onChange={change}
        filter={filter}
        onFilter={(f) => {
          setFilter(f);
          setSeed((x) => x + 1);
        }}
      />

      <article className="quiz-card">
        <h2>{topic.title}</h2>
        <p className="muted">{topic.titleFr}</p>
        <p className="tip-inline">{topic.tip}</p>

        <div className="chips">
          {[
            [120, "2 min"],
            [180, "3 min"],
            [240, "4 min"],
          ].map(([sec, label]) => (
            <button
              key={sec}
              type="button"
              className={`chip ${target === sec && mode === "down" ? "on" : ""}`}
              onClick={() => {
                setMode("down");
                setTarget(Number(sec));
                setSeconds(Number(sec));
                setRunning(false);
              }}
            >
              {label as string}
            </button>
          ))}
          <button
            type="button"
            className={`chip ${mode === "up" ? "on" : ""}`}
            onClick={() => {
              setMode("up");
              setSeconds(0);
              setRunning(false);
            }}
          >
            Chrono +
          </button>
        </div>

        <div className="timer">
          <strong className={mode === "down" && seconds <= 30 && running ? "timer-warn" : ""}>
            {mm}:{ss}
          </strong>
          <div className="rate-row">
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                if (!running && mode === "down" && seconds === 0) setSeconds(target);
                setRunning((r) => !r);
              }}
            >
              {running ? "Pause" : "Démarrer monologue"}
            </button>
            <button type="button" className="btn ghost" onClick={resetTimer}>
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

        <h3>
          Phrases utiles{" "}
          <span className="muted">
            ({phrasesChecked}/{topic.phrases.length} utilisées)
          </span>
        </h3>
        <ul className="phrase-list checkable">
          {topic.phrases.map((ph) => (
            <li key={ph.de}>
              <label className="phrase-check">
                <input
                  type="checkbox"
                  checked={!!checked[ph.de]}
                  onChange={(e) =>
                    setChecked((c) => ({ ...c, [ph.de]: e.target.checked }))
                  }
                />
                <span>
                  <strong>{ph.de}</strong>
                  <span className="muted"> — {ph.fr}</span>
                </span>
              </label>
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
            phrasesUsed: topic.phrases.filter((p) => checked[p.de]).map((p) => p.de),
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
