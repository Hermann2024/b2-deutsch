import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/Home";
import { VocabPage } from "./pages/Vocab";
import { GrammarPage } from "./pages/Grammar";
import { ReadingPage } from "./pages/Reading";
import { ListeningPage } from "./pages/Listening";
import { WritingPage } from "./pages/Writing";
import { SpeakingPage } from "./pages/Speaking";
import { ProgressPage } from "./pages/Progress";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="vocab" element={<VocabPage />} />
          <Route path="grammaire" element={<GrammarPage />} />
          <Route path="lesen" element={<ReadingPage />} />
          <Route path="horen" element={<ListeningPage />} />
          <Route path="schreiben" element={<WritingPage />} />
          <Route path="sprechen" element={<SpeakingPage />} />
          <Route path="progres" element={<ProgressPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
