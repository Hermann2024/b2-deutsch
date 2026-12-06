import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";

const HomePage = lazy(() =>
  import("./pages/Home").then((m) => ({ default: m.HomePage }))
);
const VocabPage = lazy(() =>
  import("./pages/Vocab").then((m) => ({ default: m.VocabPage }))
);
const GrammarPage = lazy(() =>
  import("./pages/Grammar").then((m) => ({ default: m.GrammarPage }))
);
const ReadingPage = lazy(() =>
  import("./pages/Reading").then((m) => ({ default: m.ReadingPage }))
);
const ListeningPage = lazy(() =>
  import("./pages/Listening").then((m) => ({ default: m.ListeningPage }))
);
const WritingPage = lazy(() =>
  import("./pages/Writing").then((m) => ({ default: m.WritingPage }))
);
const SpeakingPage = lazy(() =>
  import("./pages/Speaking").then((m) => ({ default: m.SpeakingPage }))
);
const ProgressPage = lazy(() =>
  import("./pages/Progress").then((m) => ({ default: m.ProgressPage }))
);
const ExamPage = lazy(() =>
  import("./pages/Exam").then((m) => ({ default: m.ExamPage }))
);

function PageFallback() {
  return (
    <div className="page">
      <p className="lead">Chargement du module…</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="vocab" element={<VocabPage />} />
            <Route path="grammaire" element={<GrammarPage />} />
            <Route path="lesen" element={<ReadingPage />} />
            <Route path="horen" element={<ListeningPage />} />
            <Route path="schreiben" element={<WritingPage />} />
            <Route path="sprechen" element={<SpeakingPage />} />
            <Route path="examen" element={<ExamPage />} />
            <Route path="progres" element={<ProgressPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
