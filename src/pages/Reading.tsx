import { useEffect, useMemo, useState } from "react";
import { AgentPanel } from "../components/AgentPanel";
import { ItemBrowser } from "../components/ItemBrowser";
import { READING } from "../data/reading";
import {
  loadProgress,
  markQuizItem,
  saveProgress,
} from "../lib/progress";
import { shuffle, shuffleMcq } from "../lib/shuffle";

type Filter = "all" | "todo" | "done" | "review" | "random";

export function ReadingPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [seed, setSeed] = useState(0);
  const progress = loadProgress();

  const pool = useMemo(() => {
    let list = [...READING];
    if (filter === "todo") list = list.filter((r) => !progress.readingDone.includes(r.id));
    if (filter === "done") list = list.filter((r) => progress.readingDone.includes(r.id));
    if (filter === "review")
      list = list.filter((r) => (progress.readingWrong || []).includes(r.id));
    if (filter === "random") list = shuffle(list);
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, seed]);

  const [id, setId] = useState(pool[0]?.id || READING[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const text = READING.find((r) => r.id === id) || READING[0];

  const questions = useMemo(
    () => text.questions.map((q) => shuffleMcq(q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [text.id, seed]
  );

  useEffect(() => {
    if (!pool.find((x) => x.id === id) && pool[0]) setId(pool[0].id);
  }, [pool, id]);

  const changeText = (nextId: string) => {
    setId(nextId);
    setAnswers({});
    setSubmitted(false);
  };

  const onFilter = (f: Filter) => {
    setFilter(f);
    setSeed((s) => s + 1);
    setAnswers({});
    setSubmitted(false);
  };

  const submit = () => {
    setSubmitted(true);
    const allOk = questions.every((q) => answers[q.id] === q.correct);
    saveProgress(markQuizItem(loadProgress(), "reading", text.id, allOk));
  };

  const score = questions.filter((q) => answers[q.id] === q.correct).length;

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Lesen</p>
        <h1>Compréhension écrite</h1>
        <p className="lead">Lis le texte, puis réponds — options mélangées.</p>
      </header>

      <ItemBrowser
        items={pool.map((r) => ({
          id: r.id,
          label: r.title,
          done: progress.readingDone.includes(r.id),
          wrong: (progress.readingWrong || []).includes(r.id),
        }))}
        currentId={id}
        onChange={changeText}
        filter={filter}
        onFilter={onFilter}
        showReview
      />

      <article className="reading-card">
        <h2>{text.title}</h2>
        <p className="reading-body">{text.text}</p>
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
          disabled={questions.some((q) => answers[q.id] === undefined)}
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
            module="lesen"
            label="Analyser mes erreurs (agent)"
            getText={() =>
              questions
                .map((q, i) => {
                  const mine = q.options[answers[q.id]];
                  const good = q.options[q.correct];
                  return `${i + 1}. ${q.question}\nMa réponse: ${mine}\nCorrect: ${good}`;
                })
                .join("\n\n")
            }
            context={{
              title: text.title,
              explanation: `Texte: ${text.title}. Score ${score}/${questions.length}.`,
            }}
          />
        </>
      )}
    </div>
  );
}
