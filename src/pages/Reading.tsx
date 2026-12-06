import { useState } from "react";
import { AgentPanel } from "../components/AgentPanel";
import { READING } from "../data/reading";
import { loadProgress, markDone, saveProgress } from "../lib/progress";

export function ReadingPage() {
  const [id, setId] = useState(READING[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const text = READING.find((r) => r.id === id)!;

  const select = (qid: string, oi: number) => {
    if (submitted) return;
    setAnswers((a) => ({ ...a, [qid]: oi }));
  };

  const submit = () => {
    setSubmitted(true);
    const allOk = text.questions.every((q) => answers[q.id] === q.correct);
    if (allOk) {
      saveProgress(markDone(loadProgress(), "readingDone", text.id, 12));
    } else {
      saveProgress(markDone(loadProgress(), "readingDone", text.id, 4));
    }
  };

  const changeText = (nextId: string) => {
    setId(nextId);
    setAnswers({});
    setSubmitted(false);
  };

  const score = text.questions.filter((q) => answers[q.id] === q.correct).length;

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Lesen</p>
        <h1>Compréhension écrite</h1>
        <p className="lead">Lis le texte, puis réponds aux questions.</p>
      </header>

      <div className="chips">
        {READING.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`chip ${id === r.id ? "on" : ""}`}
            onClick={() => changeText(r.id)}
          >
            {r.title}
          </button>
        ))}
      </div>

      <article className="reading-card">
        <h2>{text.title}</h2>
        <p className="reading-body">{text.text}</p>
      </article>

      <div className="quiz-stack">
        {text.questions.map((q, qi) => (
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
                    key={opt}
                    type="button"
                    className={cls}
                    onClick={() => select(q.id, oi)}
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
          disabled={text.questions.some((q) => answers[q.id] === undefined)}
          onClick={submit}
        >
          Corriger
        </button>
      ) : (
        <>
          <div className="result-banner">
            Score : {score}/{text.questions.length}
          </div>
          <AgentPanel
            module="lesen"
            label="Analyser mes erreurs (agent)"
            getText={() =>
              text.questions
                .map((q, i) => {
                  const mine = q.options[answers[q.id]];
                  const good = q.options[q.correct];
                  return `${i + 1}. ${q.question}\nMa réponse: ${mine}\nCorrect: ${good}`;
                })
                .join("\n\n")
            }
            context={{
              title: text.title,
              explanation: `Texte: ${text.title}. Score ${score}/${text.questions.length}.`,
            }}
          />
        </>
      )}
    </div>
  );
}
