import { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play } from "lucide-react";
import { AgentPanel } from "../components/AgentPanel";
import { LISTENING } from "../data/listening";
import { loadProgress, markDone, saveProgress } from "../lib/progress";

export function ListeningPage() {
  const [id, setId] = useState(LISTENING[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showScript, setShowScript] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const item = LISTENING.find((x) => x.id === id)!;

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
      setShowScript(true);
      return;
    }
    stop();
    const u = new SpeechSynthesisUtterance(item.script);
    u.lang = "de-DE";
    u.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const de = voices.find((v) => v.lang.startsWith("de"));
    if (de) u.voice = de;
    u.onend = () => setSpeaking(false);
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
    setShowScript(false);
  };

  const submit = () => {
    setSubmitted(true);
    const allOk = item.questions.every((q) => answers[q.id] === q.correct);
    saveProgress(
      markDone(loadProgress(), "listeningDone", item.id, allOk ? 12 : 4)
    );
  };

  const score = item.questions.filter((q) => answers[q.id] === q.correct).length;

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Hören</p>
        <h1>Compréhension orale</h1>
        <p className="lead">
          Écoute (synthèse vocale DE), puis réponds — comme à l’examen.
        </p>
      </header>

      <div className="chips">
        {LISTENING.map((h) => (
          <button
            key={h.id}
            type="button"
            className={`chip ${id === h.id ? "on" : ""}`}
            onClick={() => change(h.id)}
          >
            {h.title}
          </button>
        ))}
      </div>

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
          <button
            type="button"
            className="btn ghost"
            onClick={() => setShowScript((s) => !s)}
          >
            {showScript ? "Masquer le script" : "Voir le script"}
          </button>
        </div>

        {showScript && <pre className="model-box">{item.script}</pre>}
      </article>

      <div className="quiz-stack">
        {item.questions.map((q, qi) => (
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
          disabled={item.questions.some((q) => answers[q.id] === undefined)}
          onClick={submit}
        >
          Corriger
        </button>
      ) : (
        <>
          <div className="result-banner">
            Score : {score}/{item.questions.length}
          </div>
          <AgentPanel
            module="horen"
            label="Analyser mes erreurs (agent)"
            getText={() =>
              `Script:\n${item.script}\n\n` +
              item.questions
                .map((q, i) => {
                  const mine = q.options[answers[q.id]];
                  const good = q.options[q.correct];
                  return `${i + 1}. ${q.question}\nMa réponse: ${mine}\nCorrect: ${good}`;
                })
                .join("\n\n")
            }
            context={{
              title: item.title,
              explanation: `Audio ${item.title}. Score ${score}/${item.questions.length}.`,
            }}
          />
        </>
      )}
    </div>
  );
}
