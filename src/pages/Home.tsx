import { Link } from "react-router-dom";
import {
  BookOpen,
  ClipboardCheck,
  Flame,
  Headphones,
  MessageCircle,
  PenLine,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { useMemo } from "react";
import { VOCAB } from "../data/vocab";
import { GRAMMAR } from "../data/grammar";
import { READING } from "../data/reading";
import { LISTENING } from "../data/listening";
import { WRITING } from "../data/writing";
import { SPEAKING } from "../data/speaking";
import {
  DAILY_GOAL_XP,
  dailyGoalReached,
  loadProgress,
  reviewQueueCount,
  todayXp,
} from "../lib/progress";

const MODULES = [
  {
    to: "/vocab",
    title: "Vokabeln",
    fr: "Vocabulaire B2",
    icon: Sparkles,
    count: `${VOCAB.length} mots`,
  },
  {
    to: "/grammaire",
    title: "Grammatik",
    fr: "Exercices corrigés",
    icon: BookOpen,
    count: `${GRAMMAR.length} questions`,
  },
  {
    to: "/lesen",
    title: "Lesen",
    fr: "Compréhension écrite",
    icon: BookOpen,
    count: `${READING.length} textes`,
  },
  {
    to: "/horen",
    title: "Hören",
    fr: "Compréhension orale",
    icon: Headphones,
    count: `${LISTENING.length} audios`,
  },
  {
    to: "/schreiben",
    title: "Schreiben",
    fr: "Expression écrite",
    icon: PenLine,
    count: `${WRITING.length} sujets`,
  },
  {
    to: "/sprechen",
    title: "Sprechen",
    fr: "Expression orale",
    icon: MessageCircle,
    count: `${SPEAKING.length} thèmes`,
  },
  {
    to: "/examen",
    title: "Examen",
    fr: "Simulation 45 min",
    icon: ClipboardCheck,
    count: "Lesen · Hören · Gram",
  },
  {
    to: "/progres",
    title: "Fortschritt",
    fr: "Ton suivi",
    icon: Trophy,
    count: "XP & série",
  },
];

export function HomePage() {
  const p = useMemo(() => loadProgress(), []);
  const done =
    p.grammarCorrect.length +
    p.readingDone.length +
    (p.listeningDone?.length || 0) +
    p.writingDone.length +
    p.speakingDone.length;
  const daily = todayXp(p);
  const review = reviewQueueCount(p);
  const goalOk = dailyGoalReached(p);

  return (
    <div className="page">
      <section className="hero-panel">
        <p className="eyebrow">Bereit für B2?</p>
        <h1>Entraîne-toi comme à l’examen</h1>
        <p className="lead">
          Pack dense Goethe / telc : vocabulaire, grammaire, Lesen, Hören,
          Schreiben, Sprechen + examen blanc.
        </p>
        <div className="stat-row">
          <div className="stat">
            <Flame size={16} />
            <strong>{p.streak}</strong>
            <span>jours</span>
          </div>
          <div className="stat">
            <Zap size={16} />
            <strong>{p.xp}</strong>
            <span>XP</span>
          </div>
          <div className="stat">
            <Trophy size={16} />
            <strong>{done}</strong>
            <span>faits</span>
          </div>
        </div>
      </section>

      <section className="quiz-card compact home-goal">
        <h3>Aujourd’hui</h3>
        <p className="muted">
          {daily}/{DAILY_GOAL_XP} XP
          {goalOk ? " · objectif atteint ✓" : " · objectif du jour"}
          {review > 0 ? ` · ${review} à revoir` : ""}
        </p>
        <div className="bar">
          <div
            className="bar-fill"
            style={{
              width: `${Math.min(100, Math.round((daily / DAILY_GOAL_XP) * 100))}%`,
            }}
          />
        </div>
        <div className="rate-row" style={{ marginTop: "0.75rem" }}>
          <Link className="btn primary" to="/examen">
            Examen blanc
          </Link>
          {review > 0 ? (
            <Link className="btn ghost" to="/grammaire">
              Revoir erreurs →
            </Link>
          ) : (
            <Link className="btn ghost" to="/vocab">
              Vocabulaire →
            </Link>
          )}
        </div>
      </section>

      <section className="module-grid">
        {MODULES.map((m) => (
          <Link key={m.to} to={m.to} className="module-card">
            <m.icon size={22} />
            <div>
              <h2>{m.title}</h2>
              <p>{m.fr}</p>
              <span className="meta">{m.count}</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="tip-box">
        <h3>Conseil du jour</h3>
        <p>
          Session dense : 15 flashcards → 8 grammaire → 1 Lesen → 1 Hören. Une
          fois par semaine : examen blanc 45 min.
        </p>
      </section>
    </div>
  );
}
