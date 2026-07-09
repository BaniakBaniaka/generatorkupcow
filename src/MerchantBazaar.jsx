import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { RefreshCcw, Scale, Coins, ShoppingCart, PackageSearch } from "lucide-react";

import leftPOV from "./assets/leftpov.png";
import rightPOV from "./assets/rightpov.png";

import Section from "./components/Section";
import ParchmentTable from "./components/ParchmentTable";
import QtyInput from "./components/QtyInput";
import PriceWithModifier from "./components/PriceWithModifier";
import { CoinBadge, CoinPrice } from "./components/Coin";

import { generateMerchant, rollMerchantCash } from "./lib/merchant";
import { SS_PER_ZK, formatNum, formatBucketsAsZkSs } from "./lib/currency";
import { clamp, parseMod, realPriceFrom, MODIFIER_MIN, MODIFIER_MAX } from "./lib/pricing";
import { sectionAnimation } from "./lib/animations";

const MotionHeader = motion.header;

// Sumuje wartość transakcji w rozbiciu na waluty (zk / ss).
// `items` to oferty, `quantities` mapuje indeks oferty na ilość, `mods` na modyfikator.
function computeTotals(items, quantities, mods) {
  return items.reduce(
    (totals, item, idx) => {
      const qty = Number(quantities[idx] || 0);
      const mod = Number(mods[idx] ?? parseMod(item.modifierDisplay));
      const value = qty * realPriceFrom(item.marketPrice, mod);
      totals[item.priceUnit] += value;
      return totals;
    },
    { zk: 0, ss: 0 },
  );
}

const bucketsToSs = (b) => Math.round(Number(b.zk || 0) * SS_PER_ZK + Number(b.ss || 0));

export default function MerchantBazaar() {
  const [data, setData] = useState(() => generateMerchant());
  const [merchantCash, setMerchantCash] = useState(rollMerchantCash);

  // Ilości wybrane przez gracza: `buyQty` – co kupuje od kupca (forSell),
  // `sellQty` – co sprzedaje kupcowi (buyOffers).
  const [buyQty, setBuyQty] = useState({});
  const [sellQty, setSellQty] = useState({});

  // Modyfikatory cen edytowane przez gracza, osobno dla każdej sekcji.
  const [modsSell, setModsSell] = useState([]);
  const [modsBuy, setModsBuy] = useState([]);

  // Po każdym wygenerowaniu nowego targu ustaw modyfikatory na wartości startowe.
  useEffect(() => {
    setModsSell(data.forSell.map((g) => parseMod(g.modifierDisplay)));
    setModsBuy(data.buyOffers.map((g) => parseMod(g.modifierDisplay)));
  }, [data]);

  const refresh = () => {
    setData(generateMerchant());
    setMerchantCash(rollMerchantCash());
    setBuyQty({});
    setSellQty({});
  };

  const changeMod = (setMods, idx, delta) =>
    setMods((arr) => {
      const next = [...arr];
      next[idx] = clamp(Number(next[idx] ?? 0) + delta, MODIFIER_MIN, MODIFIER_MAX);
      return next;
    });

  // Kwota do zapłaty kupcowi za jego towary.
  const payTotals = useMemo(() => computeTotals(data.forSell, buyQty, modsSell), [data, buyQty, modsSell]);

  // Kwota, jaką kupiec zapłaci graczowi za jego towary.
  const receiveTotals = useMemo(
    () => computeTotals(data.buyOffers, sellQty, modsBuy),
    [data, sellQty, modsBuy],
  );

  // Bilans transakcji (należność − zapłata), wyrażony w zk dla formattera.
  const netTotals = useMemo(
    () => ({ zk: (bucketsToSs(receiveTotals) - bucketsToSs(payTotals)) / SS_PER_ZK, ss: 0 }),
    [receiveTotals, payTotals],
  );

  // Łączna waga towarów kupowanych od kupca.
  const totalWeightBuy = useMemo(
    () => data.forSell.reduce((w, item, idx) => w + (item.weight || 0) * (buyQty[idx] || 0), 0),
    [data, buyQty],
  );

  return (
    <div className="relative">
      {/* Tło – pełny ekran */}
      <div
        aria-hidden
        className="fixed inset-0 z-0"
        style={{
          backgroundColor: "#5b3b2a",
          backgroundImage: "repeating-linear-gradient(90deg, #6b442c 0 180px, #734a31 180px 184px)",
        }}
      />
      <div
        aria-hidden
        className="fixed inset-0 z-[1] bg-[radial-gradient(70%_60%_at_50%_50%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.45)_100%)]"
      />

      {/* Obrazy POV po bokach – ponad tłem, pod interfejsem */}
      <img
        src={leftPOV}
        alt=""
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none fixed left-0 bottom-[-8vh] hidden lg:block h-[125vh] max-w-none object-contain z-[2] drop-shadow-[0_16px_24px_rgba(0,0,0,0.6)]"
      />
      <img
        src={rightPOV}
        alt=""
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none fixed right-0 bottom-[-8vh] hidden lg:block h-[125vh] max-w-none object-contain z-[2] drop-shadow-[0_16px_24px_rgba(0,0,0,0.6)]"
      />

      {/* Blok centralny – interfejs na środku */}
      <main className="relative z-[10] flex min-h-screen w-screen items-center justify-center px-3 sm:px-6">
        <div className="w-full max-w-6xl p-4 md:p-8">
          <MotionHeader
            variants={sectionAnimation}
            initial="hidden"
            animate="show"
            className="mb-6 rounded-3xl border border-amber-900/40 bg-gradient-to-b from-amber-100 to-amber-50 p-5 shadow"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl text-amber-950 drop-shadow-sm">
                  Generator Kupców
                </h1>
                <p className="mt-1 text-amber-900/80">
                  „Kupię wszystko, za pół ceny” ~kupiec z Arabii
                </p>
              </div>
              <button
                onClick={refresh}
                className="inline-flex items-center gap-2 rounded-2xl border border-amber-900/40 bg-amber-100/50 px-3 py-2 text-amber-900 hover:bg-amber-200/60"
              >
                <RefreshCcw className="h-4 w-4" /> Odśwież
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-amber-900">
              <div className="inline-flex items-center gap-2 rounded-xl border border-amber-900/30 bg-amber-100/70 px-3 py-1.5">
                <Scale className="h-4 w-4" /> Waga karawany kupca: {formatNum(data.totalWeight)} kg
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-amber-900/30 bg-amber-100/70 px-3 py-1.5">
                <Coins className="h-4 w-4" /> Gotówka kupca: {formatNum(merchantCash)} zk
              </div>
              <CoinBadge>{formatBucketsAsZkSs(netTotals)}</CoinBadge>
            </div>
          </MotionHeader>

          {/* Kupiec sprzedaje graczowi */}
          <Section title="Kupiec oferuje" icon={<PackageSearch className="h-5 w-5" />}>
            <ParchmentTable
              columns={[
                "Towar",
                "Cena rynkowa (za sztukę)",
                "Cena rzeczywista",
                "Dostępność",
                "Transakcja",
              ]}
              rows={data.forSell.map((g, idx) => [
                <GoodName name={g.name} unit={g.unit} />,
                <CoinPrice value={g.marketPrice} unit={g.priceUnit} />,
                <PriceWithModifier
                  marketPrice={g.marketPrice}
                  priceUnit={g.priceUnit}
                  mod={Number(modsSell[idx] ?? parseMod(g.modifierDisplay))}
                  onChange={(delta) => changeMod(setModsSell, idx, delta)}
                />,
                formatNum(g.quantity),
                <QtyInput
                  value={buyQty[idx] || 0}
                  onChange={(v) => setBuyQty((s) => ({ ...s, [idx]: v }))}
                  max={g.quantity}
                />,
              ])}
              footer={
                <div className="flex flex-wrap items-center justify-end gap-3">
                  <span className="text-sm">Waga zakupów: {formatNum(totalWeightBuy)} kg</span>
                  <span className="ml-2 flex items-center gap-2 text-sm">
                    Do zapłaty kupcowi: <CoinBadge>{formatBucketsAsZkSs(payTotals)}</CoinBadge>
                  </span>
                </div>
              }
            />
          </Section>

          {/* Gracz sprzedaje kupcowi */}
          <div className="h-6" />
          <Section title="Kupiec chce kupić" icon={<ShoppingCart className="h-5 w-5" />}>
            <ParchmentTable
              columns={[
                "Towar",
                "Cena rynkowa (maksymalna)",
                "Cena rzeczywista (maks.)",
                "Ilość",
                "Transakcja",
              ]}
              rows={data.buyOffers.map((g, idx) => [
                <GoodName name={g.name} unit={g.unit} />,
                <CoinPrice value={g.marketPrice} unit={g.priceUnit} />,
                <PriceWithModifier
                  marketPrice={g.marketPrice}
                  priceUnit={g.priceUnit}
                  mod={Number(modsBuy[idx] ?? parseMod(g.modifierDisplay))}
                  onChange={(delta) => changeMod(setModsBuy, idx, delta)}
                />,
                formatNum(g.quantity),
                <QtyInput
                  value={sellQty[idx] || 0}
                  onChange={(v) => setSellQty((s) => ({ ...s, [idx]: v }))}
                  max={g.quantity}
                />,
              ])}
              footer={
                <div className="flex flex-wrap items-center justify-end gap-3">
                  <span className="text-sm">Należność dla Ciebie:</span>
                  <CoinBadge>{formatBucketsAsZkSs(receiveTotals)}</CoinBadge>
                </div>
              }
            />
          </Section>

          <footer className="mt-8 text-center text-xs text-amber-800/80">
            <p>© Karczma „Sen o Moksymilianie”. Interfejs inspirowany pergaminem i Lochportem.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

// Nazwa towaru z jednostką handlową pod spodem.
function GoodName({ name, unit }) {
  return (
    <div className="flex flex-col">
      <span className="font-medium">{name}</span>
      <span className="text-xs text-amber-900/70">{unit}</span>
    </div>
  );
}
