import { normalizeAnalysis, summarize } from "../src/analysis.js";

describe("analysis helpers", () => {
  test("normalizes file and issue fields", () => {
    const result = normalizeAnalysis({ files: [{ path: "src/a.js", complexity: "4",
      issues: [{ rule: "no-debugger", severity: "high", line: 8 }] }] });
    expect(result[0].complexity).toBe(4);
    expect(result[0].issues[0].severity).toBe("high");
  });
  test("uses safe defaults for missing values", () => {
    const result = normalizeAnalysis({ files: [{}] });
    expect(result[0].path).toBe("file-1");
    expect(result[0].issues).toEqual([]);
  });
  test("downgrades unknown severity", () => {
    const result = normalizeAnalysis({ files: [{ issues: [{ severity: "urgent" }] }] });
    expect(result[0].issues[0].severity).toBe("low");
  });
  test("rejects invalid payloads", () => {
    expect(() => normalizeAnalysis(null)).toThrow(TypeError);
    expect(() => normalizeAnalysis([])).toThrow(TypeError);
  });
  test("calculates summary values", () => {
    const files = normalizeAnalysis({ files: [
      { complexity: 2, issues: [{ severity: "high" }, { severity: "low" }] },
      { complexity: 4, issues: [{ severity: "high" }] }
    ] });
    expect(summarize(files)).toEqual({
      fileCount: 2, issueCount: 3, averageComplexity: 3, bySeverity: { high: 2, low: 1 }
    });
  });
});
