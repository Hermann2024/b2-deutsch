import { useEffect, useMemo, useState } from "react";
import { GRAMMAR } from "../data/grammar";
import { LISTENING } from "../data/listening";
import { READING } from "../data/reading";
import {
  loadProgress,
  pushExamScore,
  saveProgress,
} from "../lib/progress";
import { shuffle, shuffleMcq } from "../lib/shuffle";

type Phase = "intro" | "lesen" | "horen" | "grammatik" | "done";

const EXAM_SECONDS = 45 * 60;

export function ExamPage() {
  const pack = useMemo(() => {
    const reading = shuffle(READING)[0];
    const listening = shuffle(LISTENING)[0];
    const grammar = shuffle(GRAMMAR).slice(0, 8).map((q) => shuffleMcq(q));
    return {
      reading: {
        ...reading,
        questions: reading.questions.map((q) => shuffleMcq(q)),
      },
      listening: {
        ...listening,
        questions: listening.questions.map((q) => shuffleMcq(q)),
      },
      grammar,
    };
  }, []);

  const [phase, setPhase] = useState<Phase>("intro");
  const [left, setLeft] = useState(EXAM_SECONDS);
  const [running, setRunning] = useState(false);
  const [readAns, setReadAns] = useState<Record<string, number>>({});
  const [listenAns, setListenAns] = useState<Record<string, number>>({});
  const [gramAns, setGramAns] = useState<Record<string, number>>({});
  const [listened, setListened] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!running || phase === "intro" || phase === "done") return;
    const t = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          setPhase("done");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, phase]);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  const start = () => {
    setPhase("lesen");
    setRunning(true);
    setLeft(EXAM_SECONDS);
  };

  const playListen = () => {
    window.speechSynthesis?.cancel();
    const u = new SpeechSynthesisUtterance(pack.listening.script);
    u.lang = "de-DE";
    u.rate = 0.92;
    u.onend = () => {
      setSpeaking(false);
      setListened(true);
    };
    setSpeaking(true);
    window.speechSynthesis?.speak(u);
  };

  const scoreLesen = pack.reading.questions.filter(
    (q) => readAns[q.id] === q.correct
  ).length;
  const scoreHoren = pack.listening.questions.filter(
    (q) => listenAns[q.id] === q.correct
  ).length;
  const scoreGram = pack.grammar.filter((q) => gramAns[q.id] === q.correct).length;
  const total =
    pack.reading.questions.length +
    pack.listening.questions.length +
    pack.grammar.length;
  const scored = scoreLesen + scoreHoren + scoreGram;

  const finish = () => {
    setRunning(false);
    setPhase("done");
    const minutes = Math.round((EXAM_SECONDS - left) / 60);
    saveProgress(pushExamScore(loadProgress(), scored, total, minutes));
  };

  if (phase === "intro") {
    return (
      <div className="page">
        <header className="page-head">
          <p className="eyebrow">Prüfungssimulation</p>
          <h1>Examen blanc</h1>
          <p className="lead">
            45 min · 1 texte Lesen · 1 audio Hören (script masqué) · 8 grammaire.
            Options mélangées.
          </p>
        </header>
        <article className="quiz-card">
          <ul className="checklist">
            <li>Pas de pause chronomètre entre les parties (tu changes quand tu veux).</li>
            <li>Hören : écoute avant de répondre, pas de script.</li>
            <li>Le score final est enregistré dans Progrès.</li>
          </ul>
          <button type="button" className="btn primary block" onClick={start}>
            Démarrer l’examen →
          </button>
        </article>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="exam-bar">
        <strong className={left < 300 ? "timer-warn" : ""}>
          {mm}:{ss}
        </strong>
        <div className="chips">
          {(
            [
              ["lesen", "Lesen"],
              ["horen", "Hören"],
              ["grammatik", "Grammatik"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              className={`chip ${phase === k ? "on" : ""}`}
              onClick={() => setPhase(k)}
            >
              {label}
            </button>
          ))}
        </div>
        <button type="button" className="btn primary" onClick={finish}>
          Terminer
        </button>
      </div>

      {phase === "lesen" && (
        <>
          <article className="reading-card">
            <h2>{pack.reading.title}</h2>
            <p className="reading-body">{pack.reading.text}</p>
          </article>
          <div className="quiz-stack">
            {pack.reading.questions.map((q, qi) => (
              <article key={q.id} className="quiz-card compact">
                <h3>
                  {qi + 1}. {q.question}
                </h3>
                <div className="options">
                  {q.options.map((opt, oi) => (
                    <button
                      key={`${q.id}-${oi}`}
                      type="button"
                      className={`option ${readAns[q.id] === oi ? "selected" : ""}`}
                      onClick={() => setReadAns((a) => ({ ...a, [q.id]: oi }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="btn primary block"
            onClick={() => setPhase("horen")}
          >
            Passer à Hören →
          </button>
        </>
      )}

      {phase === "horen" && (
        <>
          <article className="quiz-card">
            <h2>{pack.listening.title}</h2>
            <p className="muted">{pack.listening.titleFr}</p>
            <button
              type="button"
              className="btn primary"
              onClick={speaking ? () => window.speechSynthesis?.cancel() : playListen}
            >
              {speaking ? "Stop" : "Écouter (DE)"}
            </button>
            <p className="tip-inline">Script masqué jusqu’à la fin de l’examen.</p>
          </article>
          <div className="quiz-stack">
            {pack.listening.questions.map((q, qi) => (
              <article key={q.id} className="quiz-card compact">
                <h3>
                  {qi + 1}. {q.question}
                </h3>
                <div className="options">
                  {q.options.map((opt, oi) => (
                    <button
                      key={`${q.id}-${oi}`}
                      type="button"
                      className={`option ${listenAns[q.id] === oi ? "selected" : ""}`}
                      onClick={() =>
                        listened && setListenAns((a) => ({ ...a, [q.id]: oi }))
                      }
                      disabled={!listened}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="btn primary block"
            onClick={() => setPhase("grammatik")}
          >
            Passer à Grammatik →
          </button>
        </>
      )}

      {phase === "grammatik" && (
        <>
          <div className="quiz-stack">
            {pack.grammar.map((q, qi) => (
              <article key={q.id} className="quiz-card compact">
                <span className="tag">{q.topic}</span>
                <h3>
                  {qi + 1}. {q.prompt}
                </h3>
                <div className="options">
                  {q.options.map((opt, oi) => (
                    <button
                      key={`${q.id}-${oi}`}
                      type="button"
                      className={`option ${gramAns[q.id] === oi ? "selected" : ""}`}
                      onClick={() => setGramAns((a) => ({ ...a, [q.id]: oi }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <button type="button" className="btn primary block" onClick={finish}>
            Voir le score →
          </button>
        </>
      )}

      {phase === "done" && (
        <article className="quiz-card">
          <h2>Résultat</h2>
          <div className="result-banner">
            {scored}/{total} ({Math.round((scored / total) * 100)}%)
          </div>
          <ul className="checklist">
            <li>
              Lesen : {scoreLesen}/{pack.reading.questions.length}
            </li>
            <li>
              Hören : {scoreHoren}/{pack.listening.questions.length}
            </li>
            <li>
              Grammatik : {scoreGram}/{pack.grammar.length}
            </li>
          </ul>
          <h3>Script Hören</h3>
          <pre className="model-box">{pack.listening.script}</pre>
          <button
            type="button"
            className="btn ghost block"
            onClick={() => window.location.reload()}
          >
            Nouvel examen
          </button>
        </article>
      )}
    </div>
  );
}
