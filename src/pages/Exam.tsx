import {
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { GRAMMAR } from "../data/grammar";
import { LISTENING } from "../data/listening";
import { READING } from "../data/reading";
import { SPEAKING } from "../data/speaking";
import { WRITING } from "../data/writing";
import { loadProgress, pushExamScore, saveProgress } from "../lib/progress";
import { shuffle, shuffleMcq } from "../lib/shuffle";
import {
  TELC,
  buildTelcResult,
  formatPts,
  scalePoints,
  scoreMuendlichPart,
  scoreSchreiben,
} from "../lib/telcScore";

type Phase =
  | "intro"
  | "lesen"
  | "bausteine"
  | "horen"
  | "schreiben"
  | "erfahren"
  | "diskussion"
  | "planen"
  | "done";

/** Durée indicative entraînement (écrit ~100 min + oral ~20 min). */
const EXAM_SECONDS = 120 * 60;

const PHASES: { id: Phase; label: string }[] = [
  { id: "lesen", label: "Lesen" },
  { id: "bausteine", label: "Bausteine" },
  { id: "horen", label: "Hören" },
  { id: "schreiben", label: "Schreiben" },
  { id: "erfahren", label: "Erfahrungen" },
  { id: "diskussion", label: "Diskussion" },
  { id: "planen", label: "Planen" },
];

function Stars({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`chip ${value >= n ? "on" : ""}`}
          onClick={() => onChange(n)}
        >
          {n}★
        </button>
      ))}
    </div>
  );
}

export function ExamPage() {
  const pack = useMemo(() => {
    const readings = shuffle(READING).slice(0, 3).map((r) => ({
      ...r,
      questions: r.questions.map((q) => shuffleMcq(q)),
    }));
    const listenings = shuffle(LISTENING).slice(0, 3).map((h) => ({
      ...h,
      questions: h.questions.map((q) => shuffleMcq(q)),
    }));
    const grammar = shuffle(GRAMMAR).slice(0, 15).map((q) => shuffleMcq(q));
    const writing = shuffle(WRITING)[0];
    const speaking = shuffle(SPEAKING)[0];
    return { readings, listenings, grammar, writing, speaking };
  }, []);

  const lesenQ = useMemo(
    () => pack.readings.flatMap((r) => r.questions.map((q) => ({ ...q, textId: r.id }))),
    [pack.readings]
  );
  const horenQ = useMemo(
    () =>
      pack.listenings.flatMap((h) =>
        h.questions.map((q) => ({ ...q, audioId: h.id }))
      ),
    [pack.listenings]
  );

  const [phase, setPhase] = useState<Phase>("intro");
  const [left, setLeft] = useState(EXAM_SECONDS);
  const [running, setRunning] = useState(false);
  const [readAns, setReadAns] = useState<Record<string, number>>({});
  const [gramAns, setGramAns] = useState<Record<string, number>>({});
  const [listenAns, setListenAns] = useState<Record<string, number>>({});
  const [listenedIds, setListenedIds] = useState<Record<string, boolean>>({});
  const [audioPlaying, setAudioPlaying] = useState<string | null>(null);
  const [writeText, setWriteText] = useState("");
  const [oralNotes, setOralNotes] = useState({
    erfahren: "",
    diskussion: "",
    planen: "",
  });
  const [oralStars, setOralStars] = useState({
    erfahren: 3,
    diskussion: 3,
    planen: 3,
  });
  const [oralPhrases, setOralPhrases] = useState<Record<string, boolean>>({});
  const [oralTimers, setOralTimers] = useState({
    erfahren: false,
    diskussion: false,
    planen: false,
  });
  const [result, setResult] = useState<ReturnType<typeof buildTelcResult> | null>(
    null
  );
  const [schreibDetails, setSchreibDetails] = useState<string[]>([]);

  useEffect(() => {
    if (!running || phase === "intro" || phase === "done") return;
    const t = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          finish();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, phase]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  const start = () => {
    setPhase("lesen");
    setRunning(true);
    setLeft(EXAM_SECONDS);
    setResult(null);
  };

  const playAudio = (id: string, script: string) => {
    window.speechSynthesis?.cancel();
    const u = new SpeechSynthesisUtterance(script);
    u.lang = "de-DE";
    u.rate = 0.92;
    u.onend = () => {
      setAudioPlaying(null);
      setListenedIds((x) => ({ ...x, [id]: true }));
    };
    setAudioPlaying(id);
    window.speechSynthesis?.speak(u);
  };

  const finish = () => {
    setRunning(false);
    window.speechSynthesis?.cancel();

    const lesenOk = lesenQ.filter((q) => readAns[q.id] === q.correct).length;
    const gramOk = pack.grammar.filter((q) => gramAns[q.id] === q.correct).length;
    const horenOk = horenQ.filter((q) => listenAns[q.id] === q.correct).length;

    const lesen = scalePoints(lesenOk, lesenQ.length, TELC.lesenMax);
    const bausteine = scalePoints(gramOk, pack.grammar.length, TELC.bausteineMax);
    const horen = scalePoints(horenOk, horenQ.length, TELC.horenMax);

    const schreib = scoreSchreiben({
      text: writeText,
      points: pack.writing.points,
      type: pack.writing.type,
    });
    setSchreibDetails(schreib.details);

    const phraseTotal = pack.speaking.phrases.length;
    const phraseUsed = pack.speaking.phrases.filter((p) => oralPhrases[p.de]).length;

    const erfahren = scoreMuendlichPart({
      notes: oralNotes.erfahren,
      phrasesUsed: phraseUsed,
      phrasesTotal: phraseTotal,
      timerDone: oralTimers.erfahren,
      selfStars: oralStars.erfahren,
    });
    const diskussion = scoreMuendlichPart({
      notes: oralNotes.diskussion,
      phrasesUsed: phraseUsed,
      phrasesTotal: phraseTotal,
      timerDone: oralTimers.diskussion,
      selfStars: oralStars.diskussion,
    });
    const planen = scoreMuendlichPart({
      notes: oralNotes.planen,
      phrasesUsed: phraseUsed,
      phrasesTotal: phraseTotal,
      timerDone: oralTimers.planen,
      selfStars: oralStars.planen,
    });

    const telc = buildTelcResult({
      lesen,
      bausteine,
      horen,
      schreiben: schreib.score,
      erfahren,
      diskussion,
      planen,
    });
    setResult(telc);
    setPhase("done");

    const minutes = Math.round((EXAM_SECONDS - left) / 60);
    saveProgress(
      pushExamScore(loadProgress(), {
        score: telc.total,
        max: TELC.totalMax,
        minutes,
        bestanden: telc.bestanden,
        schriftlich: telc.schriftlich,
        muendlich: telc.muendlich,
        breakdown: {
          lesen: telc.lesen,
          bausteine: telc.bausteine,
          horen: telc.horen,
          schreiben: telc.schreiben,
          erfahren: telc.erfahren,
          diskussion: telc.diskussion,
          planen: telc.planen,
        },
      })
    );
  };

  if (phase === "intro") {
    return (
      <div className="page">
        <header className="page-head">
          <p className="eyebrow">telc Deutsch B2</p>
          <h1>Ergebnisbogen — simulation</h1>
          <p className="lead">
            Même structure et barème que l’examen officiel. Pour réussir : au
            moins <strong>135/225</strong> à l’écrit et <strong>45/75</strong> à
            l’oral (60 % dans chaque partie).
          </p>
        </header>
        <article className="quiz-card">
          <h3>Schriftliche Prüfung — {TELC.schriftlichMax} Punkte</h3>
          <ul className="checklist">
            <li>Leseverstehen — {TELC.lesenMax} P. (3 textes)</li>
            <li>Sprachbausteine — {TELC.bausteineMax} P. (15 items)</li>
            <li>Hörverstehen — {TELC.horenMax} P. (3 audios, script masqué)</li>
            <li>Schriftlicher Ausdruck — {TELC.schreibenMax} P.</li>
          </ul>
          <h3>Mündliche Prüfung — {TELC.muendlichMax} Punkte</h3>
          <ul className="checklist">
            <li>Über Erfahrungen sprechen — {TELC.erfahrenMax} P.</li>
            <li>Diskussion — {TELC.diskussionMax} P.</li>
            <li>Gemeinsam etwas planen — {TELC.planenMax} P.</li>
          </ul>
          <p className="muted">
            Chrono entraînement : ~120 min. Tu peux changer de partie à tout
            moment.
          </p>
          <button type="button" className="btn primary block" onClick={start}>
            Prüfung starten →
          </button>
        </article>
      </div>
    );
  }

  return (
    <div className="page">
      {phase !== "done" && (
        <div className="exam-bar">
          <strong className={left < 600 ? "timer-warn" : ""}>
            {mm}:{ss}
          </strong>
          <div className="chips exam-phase-chips">
            {PHASES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`chip ${phase === p.id ? "on" : ""}`}
                onClick={() => setPhase(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button type="button" className="btn primary" onClick={finish}>
            Auswerten
          </button>
        </div>
      )}

      {phase === "lesen" && (
        <>
          <header className="page-head">
            <p className="eyebrow">Leseverstehen · /{TELC.lesenMax}</p>
            <h1>Compréhension écrite</h1>
          </header>
          {pack.readings.map((text) => (
            <div key={text.id}>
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
                    <div className="options">
                      {q.options.map((opt, oi) => (
                        <button
                          key={`${q.id}-${oi}`}
                          type="button"
                          className={`option ${readAns[q.id] === oi ? "selected" : ""}`}
                          onClick={() =>
                            setReadAns((a) => ({ ...a, [q.id]: oi }))
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn primary block"
            onClick={() => setPhase("bausteine")}
          >
            Weiter: Sprachbausteine →
          </button>
        </>
      )}

      {phase === "bausteine" && (
        <>
          <header className="page-head">
            <p className="eyebrow">Sprachbausteine · /{TELC.bausteineMax}</p>
            <h1>Éléments linguistiques</h1>
          </header>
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
          <button
            type="button"
            className="btn primary block"
            onClick={() => setPhase("horen")}
          >
            Weiter: Hörverstehen →
          </button>
        </>
      )}

      {phase === "horen" && (
        <>
          <header className="page-head">
            <p className="eyebrow">Hörverstehen · /{TELC.horenMax}</p>
            <h1>Compréhension orale</h1>
            <p className="lead">Script masqué jusqu’à l’évaluation finale.</p>
          </header>
          {pack.listenings.map((item) => (
            <div key={item.id}>
              <article className="quiz-card">
                <span className="tag">{item.type}</span>
                <h2>{item.title}</h2>
                <button
                  type="button"
                  className="btn primary"
                  onClick={() =>
                    audioPlaying === item.id
                      ? window.speechSynthesis?.cancel()
                      : playAudio(item.id, item.script)
                  }
                >
                  {audioPlaying === item.id ? "Stop" : "Anhören (DE)"}
                </button>
              </article>
              <div className="quiz-stack">
                {item.questions.map((q, qi) => (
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
                          disabled={!listenedIds[item.id]}
                          onClick={() =>
                            setListenAns((a) => ({ ...a, [q.id]: oi }))
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn primary block"
            onClick={() => setPhase("schreiben")}
          >
            Weiter: Schriftlicher Ausdruck →
          </button>
        </>
      )}

      {phase === "schreiben" && (
        <>
          <header className="page-head">
            <p className="eyebrow">Schriftlicher Ausdruck · /{TELC.schreibenMax}</p>
            <h1>{pack.writing.title}</h1>
            <p className="muted">{pack.writing.titleFr}</p>
          </header>
          <article className="quiz-card">
            <span className="tag">{pack.writing.type}</span>
            <p>{pack.writing.situation}</p>
            <ul className="checklist">
              {pack.writing.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <textarea
              className="draft"
              rows={12}
              value={writeText}
              onChange={(e) => setWriteText(e.target.value)}
              placeholder="Schreiben Sie hier Ihren Text (ca. 150–180 Wörter)…"
            />
            <p className="muted">
              {writeText.trim().split(/\s+/).filter(Boolean).length} Wörter
            </p>
          </article>
          <button
            type="button"
            className="btn primary block"
            onClick={() => setPhase("erfahren")}
          >
            Weiter: Mündliche Prüfung →
          </button>
        </>
      )}

      {(phase === "erfahren" || phase === "diskussion" || phase === "planen") && (
        <OralPart
          phase={phase}
          speaking={pack.speaking}
          notes={oralNotes[phase]}
          setNotes={(t) => setOralNotes((o) => ({ ...o, [phase]: t }))}
          stars={oralStars[phase]}
          setStars={(n) => setOralStars((o) => ({ ...o, [phase]: n }))}
          phrases={oralPhrases}
          setPhrases={setOralPhrases}
          timerDone={oralTimers[phase]}
          markTimer={() =>
            setOralTimers((o) => ({ ...o, [phase]: true }))
          }
          onNext={() => {
            if (phase === "erfahren") setPhase("diskussion");
            else if (phase === "diskussion") setPhase("planen");
            else finish();
          }}
        />
      )}

      {phase === "done" && result && (
        <Ergebnisbogen
          result={result}
          schreibDetails={schreibDetails}
          onRetry={() => window.location.reload()}
        />
      )}
    </div>
  );
}

function OralPart({
  phase,
  speaking,
  notes,
  setNotes,
  stars,
  setStars,
  phrases,
  setPhrases,
  timerDone,
  markTimer,
  onNext,
}: {
  phase: "erfahren" | "diskussion" | "planen";
  speaking: (typeof SPEAKING)[0];
  notes: string;
  setNotes: (t: string) => void;
  stars: number;
  setStars: (n: number) => void;
  phrases: Record<string, boolean>;
  setPhrases: Dispatch<SetStateAction<Record<string, boolean>>>;
  timerDone: boolean;
  markTimer: () => void;
  onNext: () => void;
}) {
  const titles = {
    erfahren: {
      de: "Über Erfahrungen sprechen",
      fr: "Parler d’expériences",
      prompts: speaking.monologue,
    },
    diskussion: {
      de: "Diskussion",
      fr: "Discussion",
      prompts: speaking.dialogue,
    },
    planen: {
      de: "Gemeinsam etwas planen",
      fr: "Planifier ensemble",
      prompts: [
        "Plant gemeinsam eine konkrete Aktion zum Thema.",
        ...speaking.dialogue.slice(0, 2),
        "Einigt euch auf Ort, Zeit und Aufgaben.",
      ],
    },
  }[phase];

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">
          Mündlich · {titles.de} · /{TELC.erfahrenMax}
        </p>
        <h1>{titles.fr}</h1>
        <p className="muted">
          Thema: {speaking.title} — {speaking.titleFr}
        </p>
      </header>
      <article className="quiz-card">
        <ol className="checklist numbered">
          {titles.prompts.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
        <p className="tip-inline">{speaking.tip}</p>
        <h3>Phrases utiles (coche ce que tu as utilisé)</h3>
        <ul className="phrase-list checkable">
          {speaking.phrases.map((ph) => (
            <li key={ph.de}>
              <label className="phrase-check">
                <input
                  type="checkbox"
                  checked={!!phrases[ph.de]}
                  onChange={(e) =>
                    setPhrases((c) => ({ ...c, [ph.de]: e.target.checked }))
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
        <label className="field-label">Notizen / was du gesagt hast</label>
        <textarea
          className="draft"
          rows={6}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Stichpunkte auf Deutsch…"
        />
        <p className="muted">Auto-évaluation (clarté / fluidité) :</p>
        <Stars value={stars} onChange={setStars} />
        <div className="rate-row" style={{ marginTop: "0.75rem" }}>
          <button
            type="button"
            className={`btn ${timerDone ? "ghost" : "primary"}`}
            onClick={markTimer}
          >
            {timerDone ? "Temps oral OK ✓" : "Marquer temps oral fait (~2–3 min)"}
          </button>
        </div>
      </article>
      <button type="button" className="btn primary block" onClick={onNext}>
        {phase === "planen" ? "Ergebnisbogen anzeigen →" : "Nächste mündliche Aufgabe →"}
      </button>
    </>
  );
}

function Ergebnisbogen({
  result,
  schreibDetails,
  onRetry,
}: {
  result: ReturnType<typeof buildTelcResult>;
  schreibDetails: string[];
  onRetry: () => void;
}) {
  const row = (label: string, pts: number, max: number) => (
    <div className="ergebnis-row">
      <span>{label}</span>
      <strong>
        {formatPts(pts)} / {formatPts(max)}
      </strong>
    </div>
  );

  return (
    <article className="ergebnisbogen">
      <p className="eyebrow">telc</p>
      <h1>ERGEBNISBOGEN DEUTSCH B2</h1>
      <div
        className={`ergebnis-verdict ${result.bestanden ? "pass" : "fail"}`}
      >
        {result.bestanden ? "Bestanden" : "Nicht bestanden"}
      </div>

      <section>
        <h2>Schriftliche Prüfung</h2>
        {row("Leseverstehen", result.lesen, TELC.lesenMax)}
        {row("Sprachbausteine", result.bausteine, TELC.bausteineMax)}
        {row("Hörverstehen", result.horen, TELC.horenMax)}
        {row("Schriftlicher Ausdruck", result.schreiben, TELC.schreibenMax)}
        <div className="ergebnis-row total">
          <span>Gesamtergebnis Schriftlich</span>
          <strong>
            {formatPts(result.schriftlich)} / {formatPts(TELC.schriftlichMax)}
          </strong>
        </div>
        <p className="muted">
          Bestehen ab {TELC.schriftlichPass} P. —{" "}
          {result.schriftlichBestanden ? "erreicht ✓" : "nicht erreicht"}
        </p>
        {schreibDetails.length > 0 && (
          <ul className="checklist">
            {schreibDetails.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Mündliche Prüfung</h2>
        {row("Über Erfahrungen sprechen", result.erfahren, TELC.erfahrenMax)}
        {row("Diskussion", result.diskussion, TELC.diskussionMax)}
        {row("Gemeinsam etwas planen", result.planen, TELC.planenMax)}
        <div className="ergebnis-row total">
          <span>Gesamtergebnis Mündlich</span>
          <strong>
            {formatPts(result.muendlich)} / {formatPts(TELC.muendlichMax)}
          </strong>
        </div>
        <p className="muted">
          Bestehen ab {TELC.muendlichPass} P. —{" "}
          {result.muendlichBestanden ? "erreicht ✓" : "nicht erreicht"}
        </p>
      </section>

      <p className="tip-inline">
        Um die Prüfung zu bestehen, müssen sowohl in der Schriftlichen als auch
        in der Mündlichen Prüfung jeweils 60 % erreicht werden (
        {TELC.schriftlichPass} + {TELC.muendlichPass} Punkte).
      </p>

      <button type="button" className="btn primary block" onClick={onRetry}>
        Neue Simulation
      </button>
    </article>
  );
}
