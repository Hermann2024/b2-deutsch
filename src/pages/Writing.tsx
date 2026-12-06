import { useEffect, useMemo, useState } from "react";
import { AgentPanel } from "../components/AgentPanel";
import { ItemBrowser } from "../components/ItemBrowser";
import { WRITING } from "../data/writing";
import { loadProgress, markDone, saveProgress } from "../lib/progress";
import { shuffle } from "../lib/shuffle";

type Filter = "all" | "todo" | "done" | "review" | "random";

const DRAFT_MAX_WORDS = 1000;

function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** Keep at most `max` words; trailing space after a full word is preserved. */
function clampToWords(text: string, max: number) {
  if (countWords(text) <= max) return text;
  const parts = text.trimStart().split(/(\s+)/);
  let words = 0;
  let out = "";
  for (const part of parts) {
    if (/^\s+$/.test(part)) {
      if (words > 0) out += part;
      continue;
    }
    if (!part) continue;
    if (words >= max) break;
    out += part;
    words += 1;
  }
  return out;
}

export function WritingPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [typeFilter, setTypeFilter] = useState<"Tous" | "Forum" | "E-Mail" | "Stellungnahme">("Tous");
  const [seed, setSeed] = useState(0);
  const progress = loadProgress();

  const pool = useMemo(() => {
    let list = [...WRITING];
    if (typeFilter !== "Tous") list = list.filter((w) => w.type === typeFilter);
    if (filter === "todo") list = list.filter((w) => !progress.writingDone.includes(w.id));
    if (filter === "done") list = list.filter((w) => progress.writingDone.includes(w.id));
    if (filter === "random") list = shuffle(list);
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, typeFilter, seed]);

  const [id, setId] = useState(pool[0]?.id || WRITING[0].id);
  const [draft, setDraft] = useState("");
  const [showModel, setShowModel] = useState(false);
  const [doneIds, setDoneIds] = useState(() => loadProgress().writingDone);

  const prompt = WRITING.find((w) => w.id === id) || WRITING[0];
  const done = doneIds.includes(id);
  const words = countWords(draft);
  const atLimit = words >= DRAFT_MAX_WORDS;

  useEffect(() => {
    if (!pool.find((x) => x.id === id) && pool[0]) setId(pool[0].id);
  }, [pool, id]);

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
        <p className="lead">Sujets type examen + phrases utiles + agent.</p>
      </header>

      <div className="chips">
        {(["Tous", "Forum", "E-Mail", "Stellungnahme"] as const).map((t) => (
          <button
            key={t}
            type="button"
            className={`chip ${typeFilter === t ? "on" : ""}`}
            onClick={() => {
              setTypeFilter(t);
              setSeed((s) => s + 1);
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <ItemBrowser
        items={pool.map((w) => ({
          id: w.id,
          label: w.titleFr,
          meta: w.type,
          done: doneIds.includes(w.id),
        }))}
        currentId={id}
        onChange={(nextId) => {
          setId(nextId);
          setDraft("");
          setShowModel(false);
        }}
        filter={filter}
        onFilter={(f) => {
          setFilter(f);
          setSeed((s) => s + 1);
        }}
      />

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

        <div className="draft-head">
          <label className="field-label" htmlFor="draft">
            Brouillon
          </label>
          <p
            className={`draft-count ${atLimit ? "at-limit" : words >= 150 ? "ok" : ""}`}
            aria-live="polite"
          >
            {words} / {DRAFT_MAX_WORDS} mots
            {words >= 150 && words < DRAFT_MAX_WORDS ? " · longueur B2 OK" : ""}
            {atLimit ? " · limite atteinte" : words < 150 ? " · vise ~150–180" : ""}
          </p>
        </div>
        <textarea
          id="draft"
          className="draft draft-xl"
          rows={18}
          value={draft}
          onChange={(e) => setDraft(clampToWords(e.target.value, DRAFT_MAX_WORDS))}
          placeholder="Schreib hier deinen Text… (bis 1000 Wörter)"
          maxLength={12000}
        />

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
            disabled={done || words < 40}
          >
            {done ? "Marqué comme fait ✓" : "Marquer comme fait"}
          </button>
        </div>

        {showModel && <pre className="model-box">{prompt.modelStart}</pre>}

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
