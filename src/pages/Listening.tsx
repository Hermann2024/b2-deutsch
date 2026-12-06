import { useEffect, useMemo, useRef, useState } from "react";
import { Headphones, Pause, Play } from "lucide-react";
import { AgentPanel } from "../components/AgentPanel";
import { ItemBrowser } from "../components/ItemBrowser";
import { LISTENING } from "../data/listening";
import {
  loadProgress,
  markQuizItem,
  saveProgress,
} from "../lib/progress";
import { shuffle, shuffleMcq } from "../lib/shuffle";

type Filter = "all" | "todo" | "done" | "review" | "random";

export function ListeningPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [seed, setSeed] = useState(0);
  const progress = loadProgress();

  const pool = useMemo(() => {
    let list = [...LISTENING];
    if (filter === "todo") list = list.filter((h) => !progress.listeningDone.includes(h.id));
    if (filter === "done") list = list.filter((h) => progress.listeningDone.includes(h.id));
    if (filter === "review")
      list = list.filter((h) => (progress.listeningWrong || []).includes(h.id));
    if (filter === "random") list = shuffle(list);
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, seed]);

  const [id, setId] = useState(pool[0]?.id || LISTENING[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [listened, setListened] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [rate, setRate] = useState(0.92);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const item = LISTENING.find((x) => x.id === id) || LISTENING[0];

  const questions = useMemo(
    () => item.questions.map((q) => shuffleMcq(q)),
    // reshuffle when item changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item.id, seed]
  );

  useEffect(() => {
    if (!pool.find((x) => x.id === id) && pool[0]) setId(pool[0].id);
  }, [pool, id]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const stop = () => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  };

  const play = () => {
    if (!window.speechSynthesis) {
      setListened(true);
      return;
    }
    stop();
    const u = new SpeechSynthesisUtterance(item.script);
    u.lang = "de-DE";
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const de = voices.find((v) => v.lang.startsWith("de"));
    if (de) u.voice = de;
    u.onend = () => {
      setSpeaking(false);
      setListened(true);
    };
    u.onerror = () => setSpeaking(false);
    utterRef.current = u;
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const change = (nextId: string) => {
    stop();
    setId(nextId);
    setAnswers({});
    setSubmitted(false);
    setListened(false);
  };

  const onFilter = (f: Filter) => {
    setFilter(f);
    setSeed((s) => s + 1);
    setAnswers({});
    setSubmitted(false);
    setListened(false);
  };

  const submit = () => {
    setSubmitted(true);
    const allOk = questions.every((q) => answers[q.id] === q.correct);
    saveProgress(markQuizItem(loadProgress(), "listening", item.id, allOk));
  };

  const score = questions.filter((q) => answers[q.id] === q.correct).length;

  const browserItems = pool.map((h) => ({
    id: h.id,
    label: h.title,
    meta: h.type,
    done: progress.listeningDone.includes(h.id),
    wrong: (progress.listeningWrong || []).includes(h.id),
  }));

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Hören</p>
        <h1>Compréhension orale</h1>
        <p className="lead">
          Écoute d’abord — le script reste masqué jusqu’à la correction (comme à
          l’examen).
        </p>
      </header>

      <ItemBrowser
        items={browserItems}
        currentId={id}
        onChange={change}
        filter={filter}
        onFilter={onFilter}
        showReview
      />

      <article className="quiz-card">
        <span className="tag">
          <Headphones size={12} style={{ marginRight: 6 }} />
          {item.type}
        </span>
        <h2>{item.title}</h2>
        <p className="muted">{item.titleFr}</p>

        <div className="rate-row" style={{ marginTop: "0.8rem" }}>
          <button
            type="button"
            className="btn primary"
            onClick={speaking ? stop : play}
          >
            {speaking ? (
              <>
                <Pause size={16} /> Pause
              </>
            ) : (
              <>
                <Play size={16} /> Écouter (DE)
              </>
            )}
          </button>
          <div className="chips">
            {[
              [0.75, "Lent"],
              [0.92, "Normal"],
              [1.05, "Rapide"],
            ].map(([r, label]) => (
              <button
                key={String(r)}
                type="button"
                className={`chip ${rate === r ? "on" : ""}`}
                onClick={() => setRate(Number(r))}
              >
                {label as string}
              </button>
            ))}
          </div>
        </div>

        {!submitted && (
          <p className="tip-inline">
            {listened
              ? "Tu as écouté — réponds sans lire le script."
              : "Écoute au moins une fois avant de répondre."}
          </p>
        )}

        {submitted && (
          <>
            <h3>Script</h3>
            <pre className="model-box">{item.script}</pre>
          </>
        )}
      </article>

      <div className="quiz-stack">
        {questions.map((q, qi) => (
          <article key={q.id} className="quiz-card compact">
            <h3>
              {qi + 1}. {q.question}
            </h3>
            <p className="muted">{q.questionFr}</p>
            <div className="options">
              {q.options.map((opt, oi) => {
                let cls = "option";
                if (submitted) {
                  if (oi === q.correct) cls += " correct";
                  else if (answers[q.id] === oi) cls += " wrong";
                } else if (answers[q.id] === oi) cls += " selected";
                return (
                  <button
                    key={`${q.id}-${oi}`}
                    type="button"
                    className={cls}
                    onClick={() =>
                      !submitted && setAnswers((a) => ({ ...a, [q.id]: oi }))
                    }
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      {!submitted ? (
        <button
          type="button"
          className="btn primary block"
          disabled={
            !listened || questions.some((q) => answers[q.id] === undefined)
          }
          onClick={submit}
        >
          Corriger
        </button>
      ) : (
        <>
          <div className="result-banner">
            Score : {score}/{questions.length}
          </div>
          <AgentPanel
            module="horen"
            label="Analyser mes erreurs (agent)"
            getText={() =>
              `Script:\n${item.script}\n\n` +
              questions
                .map((q, i) => {
                  const mine = q.options[answers[q.id]];
                  const good = q.options[q.correct];
                  return `${i + 1}. ${q.question}\nMa réponse: ${mine}\nCorrect: ${good}`;
                })
                .join("\n\n")
            }
            context={{
              title: item.title,
              explanation: `Audio ${item.title}. Score ${score}/${questions.length}.`,
            }}
          />
        </>
      )}
    </div>
  );
}
