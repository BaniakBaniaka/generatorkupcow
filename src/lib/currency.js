// Waluta świata gry: 1 złoty korona (zk) = 20 szelągów (ss).
export const SS_PER_ZK = 20;

// Formatuje liczbę w polskiej konwencji, z maksymalnie dwoma miejscami po przecinku.
export function formatNum(n) {
  return Number(n).toLocaleString("pl-PL", { maximumFractionDigits: 2 });
}

// Sprowadza kwotę {zk, ss} do całkowitej liczby szelągów i rozbija ją z powrotem
// na pełne zk + ss, zachowując znak.
function partsFromBuckets(buckets) {
  const zk = Number(buckets?.zk || 0);
  const ss = Number(buckets?.ss || 0);
  const totalSs = Math.round(zk * SS_PER_ZK + ss);
  const abs = Math.abs(totalSs);
  return {
    negative: totalSs < 0,
    zk: Math.floor(abs / SS_PER_ZK),
    ss: abs % SS_PER_ZK,
  };
}

// Zamienia kwotę {zk, ss} na czytelny zapis, np. "3 zk 5 ss" lub "−2 zk".
export function formatBucketsAsZkSs(buckets) {
  const { negative, zk, ss } = partsFromBuckets(buckets);
  const parts = [];
  if (zk) parts.push(`${zk} zk`);
  if (ss) parts.push(`${ss} ss`);
  if (parts.length === 0) parts.push("0");
  return (negative ? "−" : "") + parts.join(" ");
}
