import { GOODS } from "../data/goods";
import { randInt, sample } from "./random";

// Modyfikatory ceny dnia, którymi targ „psuje” lub „podbija” cenę rynkową.
const PRICE_MODIFIERS = [
  { factor: 0.8, display: "-20%" },
  { factor: 0.9, display: "-10%" },
  { factor: 1, display: "+0%" },
  { factor: 1.1, display: "+10%" },
  { factor: 1.2, display: "+20%" },
];

const ITEMS_PER_SIDE = 6;
const MERCHANT_CASH_MIN = 500;
const MERCHANT_CASH_MAX = 2000;

// Dostępna ilość towaru: suma pięciu rzutów kością k20 (zakres 5–100).
const rollQuantity = () => Array.from({ length: 5 }, () => randInt(1, 20)).reduce((a, b) => a + b, 0);

const randomModifier = () => PRICE_MODIFIERS[randInt(0, PRICE_MODIFIERS.length - 1)];

// Buduje pojedynczą ofertę: cena rynkowa + losowy modyfikator dnia + dostępna ilość.
function makeOffer(good) {
  const modifier = randomModifier();
  return {
    name: good.name,
    unit: good.unit,
    priceUnit: good.priceUnit,
    marketPrice: good.price,
    modifierDisplay: modifier.display,
    realPrice: good.price * modifier.factor,
    quantity: rollQuantity(),
    weight: good.weight,
  };
}

// Losowa gotówka, jaką kupiec ma przy sobie (500–2000 zk).
export const rollMerchantCash = () => randInt(MERCHANT_CASH_MIN, MERCHANT_CASH_MAX);

/**
 * Generuje aktualny stan targu (odpowiednik odpowiedzi backendu).
 * Losuje 12 różnych towarów: pierwsza połowa to oferta kupca, druga to jego zapotrzebowanie.
 * @returns {{ forSell: object[], buyOffers: object[], totalWeight: number }}
 */
export function generateMerchant() {
  const chosen = sample(GOODS, ITEMS_PER_SIDE * 2);

  const forSell = chosen.slice(0, ITEMS_PER_SIDE).map(makeOffer);
  const buyOffers = chosen.slice(ITEMS_PER_SIDE).map(makeOffer);

  const totalWeight = forSell.reduce((sum, item) => sum + item.weight * item.quantity, 0);

  return { forSell, buyOffers, totalWeight };
}
