import { CoinPrice } from "./Coin";
import { formatMod, realPriceFrom, MODIFIER_STEP } from "../lib/pricing";

// Komórka „Cena rzeczywista”: cena po modyfikatorze + stepper pozwalający graczowi
// korygować modyfikator w krokach co MODIFIER_STEP procent.
export default function PriceWithModifier({ marketPrice, priceUnit, mod, onChange }) {
  const price = realPriceFrom(marketPrice, mod);

  return (
    <div className="flex items-center gap-2">
      <CoinPrice value={price} unit={priceUnit} />
      <div className="ml-1 inline-flex items-center rounded-lg border border-amber-900/30 bg-amber-100/60">
        <button
          type="button"
          onClick={() => onChange(-MODIFIER_STEP)}
          className="px-1.5 py-0.5 text-xs hover:bg-amber-900/10"
          title="Mniejszy modyfikator"
        >
          −
        </button>
        <span className="px-1.5 text-xs w-12 text-center">{formatMod(mod)}</span>
        <button
          type="button"
          onClick={() => onChange(+MODIFIER_STEP)}
          className="px-1.5 py-0.5 text-xs hover:bg-amber-900/10"
          title="Większy modyfikator"
        >
          +
        </button>
      </div>
    </div>
  );
}
