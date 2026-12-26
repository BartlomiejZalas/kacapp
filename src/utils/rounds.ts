/**
 * Dzieli materiał na rundy o podobnej wielkości, najwyżej `maxPerRound` pozycji każda.
 * Rundy są wyrównane (22 → 6, 6, 5, 5), żeby ostatnia nie zostawała z jedną pozycją,
 * jak przy cięciu „po sześć do końca” (13 → 6, 6, 1).
 */
export const splitIntoRounds = <T,>(items: T[], maxPerRound: number): T[][] => {
  if (items.length === 0 || maxPerRound < 1) return [];
  const roundCount = Math.ceil(items.length / maxPerRound);
  const rounds: T[][] = [];
  let start = 0;
  for (let i = 0; i < roundCount; i++) {
    const size = Math.ceil((items.length - start) / (roundCount - i));
    rounds.push(items.slice(start, start + size));
    start += size;
  }
  return rounds;
};
