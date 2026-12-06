import { useMemo, useState } from "react";
import { AgentPanel } from "../components/AgentPanel";
import { VOCAB, VOCAB_TOPICS } from "../data/vocab";
import {
  dueVocabIds,
  loadProgress,
  reviewVocab,
  saveProgress,
} from "../lib/progress";

export function VocabPage() {
  const [topic, setTopic] = useState<string>("Tous");
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);

  const pool = useMemo(() => {
    const progress = loadProgress();
    const filtered =
      topic === "Tous" ? VOCAB : VOCAB.filter((v) => v.topic === topic);
    const due = dueVocabIds(
      progress,
      filtered.map((v) => v.id)
    );
    const map = new Map(filtered.map((v) => [v.id, v]));
    return due.map((id) => map.get(id)!).filter(Boolean);
  }, [topic, tick]);

  const card = pool[index % Math.max(pool.length, 1)];

  const rate = (quality: "again" | "hard" | "good" | "easy") => {
    if (!card) return;
    const next = reviewVocab(loadProgress(), card.id, quality);
    saveProgress(next);
    setFlipped(false);
    setIndex((i) => i + 1);
    setTick((t) => t + 1);
  };

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Vokabeln</p>
        <h1>Flashcards B2</h1>
        <p className="lead">Révision espacée — appuie quand tu as répondu.</p>
      </header>

      <div className="chips">
        <button
          type="button"
          className={`chip ${topic === "Tous" ? "on" : ""}`}
          onClick={() => {
            setTopic("Tous");
            setIndex(0);
            setFlipped(false);
          }}
        >
          Tous
        </button>
        {VOCAB_TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            className={`chip ${topic === t ? "on" : ""}`}
            onClick={() => {
              setTopic(t);
              setIndex(0);
              setFlipped(false);
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {card ? (
        <>
          <button
            type="button"
            className={`flashcard ${flipped ? "flipped" : ""}`}
            onClick={() => setFlipped((f) => !f)}
          >
            <div className="flash-face">
              <span className="flash-label">{flipped ? "Français" : "Deutsch"}</span>
              <strong>{flipped ? card.fr : card.de}</strong>
              {flipped && (
                <p className="flash-ex">
                  {card.example}
                  <br />
                  <em>{card.exampleFr}</em>
                </p>
              )}
              <span className="flash-hint">Toucher pour retourner</span>
            </div>
          </button>

          <div className="rate-row">
            <button type="button" className="btn ghost" onClick={() => rate("again")}>
              Encore
            </button>
            <button type="button" className="btn ghost" onClick={() => rate("hard")}>
              Difficile
            </button>
            <button type="button" className="btn soft" onClick={() => rate("good")}>
              Bien
            </button>
            <button type="button" className="btn primary" onClick={() => rate("easy")}>
              Facile
            </button>
          </div>
          <p className="center muted">
            Carte {(index % pool.length) + 1} / {pool.length} · {card.topic}
          </p>

          <AgentPanel
            module="vocab"
            getText={() =>
              `Wort: ${card.de}\nFR: ${card.fr}\nBeispiel: ${card.example}\n(${card.exampleFr})\nThema: ${card.topic}`
            }
            label="Astuces agent sur ce mot"
            context={{
              correctAnswer: card.de,
              explanation: `Traduction : ${card.fr}. Exemple : ${card.example}`,
            }}
          />
        </>
      ) : (
        <p className="empty">Aucun mot dans ce thème.</p>
      )}
    </div>
  );
}
