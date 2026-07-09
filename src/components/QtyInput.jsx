import { Minus, Plus } from "lucide-react";

// Pole wyboru ilości z przyciskami +/-. Wartość jest ograniczona do zakresu [0, max].
export default function QtyInput({ value, onChange, max = Infinity }) {
  const current = value || 0;
  const setClamped = (next) => onChange(clampQty(next, max));

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => setClamped(current - 1)}
        className="rounded-xl border border-amber-900/30 p-1 hover:bg-amber-900/5"
        title="Mniej"
      >
        <Minus className="h-4 w-4" />
      </button>
      <input
        inputMode="numeric"
        className="w-20 rounded-xl border border-amber-900/30 bg-amber-50/60 px-2 py-1 text-center [font-variant-numeric:tabular-nums] focus:outline-none focus:ring-2 focus:ring-amber-400"
        value={String(current)}
        onChange={(e) => setClamped(Number(e.target.value))}
      />
      <button
        type="button"
        onClick={() => setClamped(current + 1)}
        className="rounded-xl border border-amber-900/30 p-1 hover:bg-amber-900/5"
        title="Więcej"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function clampQty(value, max) {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(value, max));
}
