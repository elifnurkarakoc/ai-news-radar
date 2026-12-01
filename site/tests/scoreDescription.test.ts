import { describe, expect, it } from "vitest";
import { describeScoreUnit } from "../src/scoreDescription";

describe("describeScoreUnit", () => {
  it("uses reactions for reaction scores and points otherwise, with singular forms", () => {
    expect(describeScoreUnit(18, "reactions")).toBe("reactions");
    expect(describeScoreUnit(1, "reactions")).toBe("reaction");
    expect(describeScoreUnit(120, "points")).toBe("points");
    expect(describeScoreUnit(1)).toBe("point");
  });
});
