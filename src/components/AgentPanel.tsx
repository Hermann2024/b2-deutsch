import { useState } from "react";
import { Sparkles } from "lucide-react";
import { askAgent, type AgentResult } from "../lib/correctApi";
import { loadProgress, pushAgentHistory, saveProgress } from "../lib/progress";

type Props = {
  module: string;
  getText: () => string;
  context?: Record<string, unknown>;
  label?: string;
  minChars?: number;
};

export function AgentPanel({
  module,
  getText,
  context,
  label = "Corriger avec l’agent",
  minChars = 1,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AgentResult | null>(null);

  const run = async () => {
    const text = getText().trim();
    if (text.length < minChars) {
      setError("Écris un peu plus avant de demander une correction.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await askAgent({ module, text, context });
      setResult(data);
      saveProgress(
        pushAgentHistory(loadProgress(), {
          module,
          score: data.score,
          summary: data.summary,
          improved: data.improved,
          mode: data.mode,
        })
      );
    } catch {
      setError("L’agent ne répond pas. Réessaie dans un instant.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="agent-panel">
      <button
        type="button"
        className="btn primary"
        onClick={run}
        disabled={loading}
      >
        <Sparkles size={16} />
        {loading ? "Correction…" : label}
      </button>
      {error && <p className="agent-error">{error}</p>}
      {result && (
        <div className="agent-result">
          <div className="agent-score">
            <strong>{result.score}/100</strong>
            <span>{result.summary}</span>
            {result.mode && (
              <em className="agent-mode">
                {result.mode === "llm" ? "IA" : "Agent B2"}
              </em>
            )}
          </div>
          {result.strengths?.length > 0 && (
            <div>
              <h4>Points forts</h4>
              <ul>
                {result.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {result.corrections?.length > 0 && (
            <div>
              <h4>Corrections</h4>
              <ul>
                {result.corrections.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {result.tips?.length > 0 && (
            <div>
              <h4>Conseils</h4>
              <ul>
                {result.tips.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {result.improved && (
            <div>
              <h4>Version améliorée</h4>
              <pre className="model-box">{result.improved}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
