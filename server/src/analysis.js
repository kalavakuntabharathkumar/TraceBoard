const allowedSeverities = new Set(["low", "medium", "high", "critical"]);

export function normalizeAnalysis(payload) {
  if (!payload || typeof payload !== "object") {
    throw new TypeError("Analysis payload must be an object");
  }
  const files = Array.isArray(payload.files) ? payload.files : [];
  return files.map((file, index) => {
    const issues = Array.isArray(file.issues) ? file.issues : [];
    return {
      path: String(file.path || `file-${index + 1}`),
      complexity: Math.max(0, Number(file.complexity) || 0),
      issues: issues.map(issue => ({
        rule: String(issue.rule || "unspecified"),
        message: String(issue.message || ""),
        severity: allowedSeverities.has(issue.severity) ? issue.severity : "low",
        line: Math.max(0, Number(issue.line) || 0)
      }))
    };
  });
}

export function summarize(files) {
  const summary = { fileCount: files.length, issueCount: 0, averageComplexity: 0, bySeverity: {} };
  let complexityTotal = 0;
  for (const file of files) {
    complexityTotal += file.complexity;
    for (const issue of file.issues) {
      summary.issueCount += 1;
      summary.bySeverity[issue.severity] = (summary.bySeverity[issue.severity] || 0) + 1;
    }
  }
  summary.averageComplexity = files.length ? Number((complexityTotal / files.length).toFixed(2)) : 0;
  return summary;
}
