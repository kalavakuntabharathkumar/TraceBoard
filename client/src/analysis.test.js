import { describe, expect, test } from "@jest/globals";
function filterFiles(files, query) {
  return files.filter(file => file.path.toLowerCase().includes(query.toLowerCase()));
}
describe("file filtering", () => {
  const files = [{ path: "src/App.jsx" }, { path: "server/index.js" }];
  test("matches without case sensitivity", () => expect(filterFiles(files, "APP")).toHaveLength(1));
  test("returns all files for an empty query", () => expect(filterFiles(files, "")).toHaveLength(2));
  test("returns an empty list when there is no match", () => expect(filterFiles(files, "missing")).toEqual([]));
  test("does not mutate the source list", () => { filterFiles(files, "src"); expect(files).toHaveLength(2); });
});
