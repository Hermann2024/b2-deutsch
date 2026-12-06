import { useMemo, useState } from "react";
import { AgentPanel } from "../components/AgentPanel";
import { GRAMMAR, GRAMMAR_TOPICS } from "../data/grammar";
import { loadProgress, markGrammar, saveProgress } from "../lib/progress";
import { shuffle, shuffleMcq } from "../lib/shuffle";

type Mode = "all" | "review" | "random";

export function GrammarPage() {
  const [topic, setTopic] = useState<string>("Tous");
  const [mode, setMode] = useState<Mode>("all");
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [tick, setTick] = useState(0);

  const questions = useMemo(() => {
    const progress = loadProgress();
    let list =
      topic === "Tous" ? [...GRAMMAR] : GRAMMAR.filter((q) => q.topic === topic);
    if (mode === "review") {
      list = list.filter((q) => progress.grammarWrong.includes(q.id));
      if (!list.length) list = [...GRAMMAR].filter((q) => progress.grammarWrong.includes(q.id));
    }
    if (mode === "random") list = shuffle(list);
    else {
      list.sort((a, b) => {
        const aw = progress.grammarWrong.includes(a.id) ? -1 : 0;
        const bw = progress.grammarWrong.includes(b.id) ? -1 : 0;
        return aw - bw;
      });
    }
    return list.map((q) => shuffleMcq(q));
  }, [topic, mode, tick]);

  const q = questions[index % Math.max(questions.length, 1)];

  const choose = (i: number) => {
    if (picked !== null || !q) return;
    setPicked(i);
    const ok = i === q.correct;
    saveProgress(markGrammar(loadProgress(), q.id, ok));
  };

  const next = () => {
    setPicked(null);
    setIndex((i) => i + 1);
    setTick((t) => t + 1);
  };

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Grammatik</p>
        <h1>Exercices B2</h1>
        <p className="lead">
          Options mélangées — filtre « À revoir » pour tes erreurs.
        </p>
      </header>

      <div className="chips">
        {(
          [
            ["all", "Suite"],
            ["review", "À revoir"],
            ["random", "Aléa"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            className={`chip ${mode === k ? "on" : ""}`}
            onClick={() => {
              setMode(k);
              setIndex(0);
              setPicked(null);
              setTick((t) => t + 1);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="chips">
        <button
          type="button"
          className={`chip ${topic === "Tous" ? "on" : ""}`}
          onClick={() => {
            setTopic("Tous");
            setIndex(0);
            setPicked(null);
          }}
        >
          Tous
        </button>
        {GRAMMAR_TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            className={`chip ${topic === t ? "on" : ""}`}
            onClick={() => {
              setTopic(t);
              setIndex(0);
              setPicked(null);
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {q ? (
        <article className="quiz-card">
          <span className="tag">{q.topic}</span>
          <p className="muted">
            {index % questions.length + 1}/{questions.length}
          </p>
          <h2>{q.prompt}</h2>
          <p className="muted">{q.promptFr}</p>
          <div className="options">
            {q.options.map((opt, i) => {
              let cls = "option";
              if (picked !== null) {
                if (i === q.correct) cls += " correct";
                else if (i === picked) cls += " wrong";
              }
              return (
                <button
                  key={`${q.id}-${i}`}
                  type="button"
                  className={cls}
                  onClick={() => choose(i)}
                  disabled={picked !== null}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="explain">
              <p>{q.explanation}</p>
              <AgentPanel
                module="grammaire"
                getText={() =>
                  `Frage: ${q.prompt}\nMeine Antwort: ${q.options[picked]}\nRichtig: ${q.options[q.correct]}\nErklärung: ${q.explanation}`
                }
                label="Expliquer avec l’agent"
                context={{
                  userAnswer: q.options[picked],
                  correctAnswer: q.options[q.correct],
                  explanation: q.explanation,
                  topic: q.topic,
                }}
              />
              <button type="button" className="btn primary" onClick={next}>
                Suivant →
              </button>
            </div>
          )}
        </article>
      ) : (
        <p className="lead">Aucune question dans ce filtre — bravo !</p>
      )}
    </div>
  );
}
