// Zwraca losową liczbę całkowitą z przedziału [min, max] (włącznie).
export const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Losuje `count` różnych elementów z tablicy (odpowiednik random.sample w Pythonie).
export function sample(array, count) {
  const pool = [...array];
  const picked = [];
  for (let i = 0; i < count && pool.length > 0; i += 1) {
    const idx = randInt(0, pool.length - 1);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}
