import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  rule: { type: String, required: true },
  message: { type: String, default: "" },
  severity: { type: String, enum: ["low", "medium", "high", "critical"], default: "low" },
  line: { type: Number, default: 0 }
}, { _id: false });

const fileSchema = new mongoose.Schema({
  path: { type: String, required: true },
  complexity: { type: Number, default: 0 },
  issues: [issueSchema]
}, { _id: false });

const analysisSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  files: [fileSchema],
  summary: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });

export default mongoose.model("Analysis", analysisSchema);
