export type RankInput = {
  id: string;
  points: number;
  quizzes_completed: number;
  created_at: string;
};

/**
 * Leaderboard order (same for every student, computed from stored data):
 * 1. Higher total points first.
 * 2. Tie: more diagnostics passed first.
 * 3. Still tied: the student who joined earlier first.
 * 4. Final fallback: student id, so the order is always stable.
 * Only students with a score (points > 0) are ranked. One row per student.
 */
export function rankStudents<T extends RankInput>(
  rows: T[],
): Array<T & { rank: number }> {
  const unique = new Map<string, T>();
  for (const row of rows)
    if (row.points > 0 && !unique.has(row.id)) unique.set(row.id, row);
  return [...unique.values()]
    .sort(
      (a, b) =>
        b.points - a.points ||
        b.quizzes_completed - a.quizzes_completed ||
        a.created_at.localeCompare(b.created_at) ||
        a.id.localeCompare(b.id),
    )
    .map((row, index) => ({ ...row, rank: index + 1 }));
}
