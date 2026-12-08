import { Router } from "express";
import Analysis from "../models/Analysis.js";
import { normalizeAnalysis, summarize } from "../analysis.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const rows = await Analysis.find().sort({ createdAt: -1 }).select("name summary createdAt");
    res.json(rows);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const name = String(req.body?.name || "").trim();
    if (!name) return res.status(400).json({ error: "A report name is required" });
    const files = normalizeAnalysis(req.body);
    const report = await Analysis.create({ name, files, summary: summarize(files) });
    res.status(201).json(report);
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const report = await Analysis.findById(req.params.id);
    if (!report) return res.status(404).json({ error: "Report not found" });
    res.json(report);
  } catch (error) {
    if (error.name === "CastError") return res.status(400).json({ error: "Invalid report id" });
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const report = await Analysis.findByIdAndDelete(req.params.id);
    if (!report) return res.status(404).json({ error: "Report not found" });
    res.status(204).end();
  } catch (error) { next(error); }
});

export default router;
