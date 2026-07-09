import { Coins } from "lucide-react";
import { formatNum } from "../lib/currency";

// Wspólny „bąbelek” z ikoną monety – używany do prezentacji kwot i cen.
export function CoinBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-900/30 bg-amber-100/60 px-2 py-0.5 text-sm text-amber-900">
      <Coins className="h-4 w-4" /> {children}
    </span>
  );
}

// Bąbelek prezentujący pojedynczą cenę wraz z jej jednostką (zk / ss).
export function CoinPrice({ value, unit }) {
  return (
    <CoinBadge>
      {formatNum(value)} {unit}
    </CoinBadge>
  );
}
