import type { ScoreUnit } from "./types";

const scoreUnitNames: Record<ScoreUnit, { singular: string; plural: string }> = {
  points: { singular: "point", plural: "points" },
  reactions: { singular: "reaction", plural: "reactions" },
};

export function describeScoreUnit(score: number, scoreUnit: ScoreUnit = "points"): string {
  const unitNames = scoreUnitNames[scoreUnit];
  return score === 1 ? unitNames.singular : unitNames.plural;
}
