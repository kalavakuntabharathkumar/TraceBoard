import express from "express";
import cors from "cors";
import analysisRoutes from "./routes/analyses.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/analyses", analysisRoutes);
app.use((error, _req, res, _next) => {
  console.error(error.message);
  res.status(500).json({ error: "An unexpected server error occurred" });
});
export default app;
