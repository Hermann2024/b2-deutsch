export type AgentResult = {
  ok: boolean;
  mode?: "local" | "llm";
  score: number;
  summary: string;
  strengths: string[];
  corrections: string[];
  tips: string[];
  improved?: string;
  wordCount?: number;
  error?: string;
};

export async function askAgent(payload: {
  module: string;
  text: string;
  context?: Record<string, unknown>;
}): Promise<AgentResult> {
  const res = await fetch("/api/agent/correct", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error("Agent indisponible");
  }
  return res.json();
}
