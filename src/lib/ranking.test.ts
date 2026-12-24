import { describe, expect, it } from "vitest";
import { rankStudents } from "./ranking";

const s = (
  id: string,
  points: number,
  quizzes = 0,
  created_at = "2026-01-01",
) => ({ id, points, quizzes_completed: quizzes, created_at });

describe("rankStudents", () => {
  it("ranks every scored student from highest to lowest, including the last", () => {
    const rows = Array.from({ length: 10 }, (_, i) => s(`u${i}`, (i + 1) * 10));
    const ranked = rankStudents(rows);
    expect(ranked).toHaveLength(10);
    expect(ranked[0]).toMatchObject({ id: "u9", rank: 1 });
    expect(ranked[9]).toMatchObject({ id: "u0", rank: 10 });
  });
  it("excludes students with no score", () => {
    expect(rankStudents([s("a", 0), s("b", 5)]).map((r) => r.id)).toEqual([
      "b",
    ]);
  });
  it("breaks ties by quizzes passed, then earlier join date", () => {
    const ranked = rankStudents([
      s("late", 50, 1, "2026-03-01"),
      s("early", 50, 1, "2026-02-01"),
      s("quiz", 50, 2, "2026-04-01"),
    ]);
    expect(ranked.map((r) => r.id)).toEqual(["quiz", "early", "late"]);
  });
  it("never lists the same student twice", () => {
    expect(rankStudents([s("a", 10), s("a", 10)])).toHaveLength(1);
  });
});
