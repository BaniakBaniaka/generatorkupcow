// Granice, w jakich gracz może ręcznie korygować modyfikator ceny (w procentach).
export const MODIFIER_MIN = -90;
export const MODIFIER_MAX = 200;
export const MODIFIER_STEP = 10;

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Wyciąga wartość procentową modyfikatora z zapisu w rodzaju "-20%" lub liczby.
export function parseMod(value) {
  if (typeof value === "number") return Math.round(value);
  const match = String(value ?? "0").match(/[-+]?\d+/);
  return match ? Number(match[0]) : 0;
}

// Formatuje modyfikator jako tekst ze znakiem, np. "+10%".
export const formatMod = (mod) => `${mod >= 0 ? "+" : ""}${mod}%`;

// Przelicza cenę rynkową na rzeczywistą po nałożeniu modyfikatora procentowego.
export const realPriceFrom = (marketPrice, mod) => Number(marketPrice) * (1 + Number(mod) / 100);
