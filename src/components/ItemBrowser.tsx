type Item = { id: string; label: string; meta?: string; done?: boolean; wrong?: boolean };

type Props = {
  items: Item[];
  currentId: string;
  onChange: (id: string) => void;
  filter: "all" | "todo" | "done" | "review" | "random";
  onFilter: (f: Props["filter"]) => void;
  showReview?: boolean;
};

export function ItemBrowser({
  items,
  currentId,
  onChange,
  filter,
  onFilter,
  showReview = false,
}: Props) {
  const idx = Math.max(
    0,
    items.findIndex((x) => x.id === currentId)
  );
  const current = items[idx];

  const go = (delta: number) => {
    if (!items.length) return;
    const next = (idx + delta + items.length) % items.length;
    onChange(items[next].id);
  };

  return (
    <div className="item-browser">
      <div className="chips filter-chips">
        {(
          [
            ["all", "Tous"],
            ["todo", "À faire"],
            ["done", "Faits"],
            ...(showReview ? ([["review", "À revoir"]] as const) : []),
            ["random", "Aléa"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            className={`chip ${filter === k ? "on" : ""}`}
            onClick={() => onFilter(k)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="item-browser-row">
        <button type="button" className="btn ghost" onClick={() => go(-1)} aria-label="Précédent">
          ←
        </button>
        <label className="item-select-wrap">
          <span className="sr-only">Choisir un exercice</span>
          <select
            className="item-select"
            value={currentId}
            onChange={(e) => onChange(e.target.value)}
          >
            {items.map((it, i) => (
              <option key={it.id} value={it.id}>
                {i + 1}. {it.label}
                {it.done ? " ✓" : ""}
                {it.wrong ? " !" : ""}
                {it.meta ? ` — ${it.meta}` : ""}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn ghost" onClick={() => go(1)} aria-label="Suivant">
          →
        </button>
      </div>
      {current && (
        <p className="muted item-browser-meta">
          {idx + 1}/{items.length}
          {current.done ? " · fait" : " · à faire"}
          {current.wrong ? " · à revoir" : ""}
        </p>
      )}
    </div>
  );
}
