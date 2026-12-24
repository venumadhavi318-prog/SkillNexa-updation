import { describe, expect, it } from "vitest";
import { courses, coursesFor, educationBranches } from "./catalog";

describe("coursesFor", () => {
  it("gives every supported education and branch its own courses", () => {
    for (const [education, branches] of Object.entries(educationBranches))
      for (const branch of branches)
        expect(coursesFor(education, branch).length).toBeGreaterThan(0);
  });
  it("does not force programming on BBA or Civil", () => {
    expect(coursesFor("Degree", "BBA").some((c) => c.id === "python")).toBe(
      false,
    );
    expect(coursesFor("B.Tech", "Civil").map((c) => c.id)).toContain(
      "cad-civil",
    );
  });
  it("shows electronics for ECE and AI for CSM", () => {
    expect(coursesFor("B.Tech", "ECE").map((c) => c.id)).toContain("embedded");
    expect(coursesFor("B.Tech", "CSM").map((c) => c.id)).toContain("ml");
  });
  it("has no duplicate course ids", () => {
    expect(new Set(courses.map((c) => c.id)).size).toBe(courses.length);
  });
});
