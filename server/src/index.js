import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

const port = Number(process.env.PORT || 4000);
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/traceboard";

mongoose.connect(mongoUri)
  .then(() => app.listen(port, () => console.log(`TraceBoard API listening on ${port}`)))
  .catch(error => {
    console.error("Could not connect to MongoDB:", error.message);
    process.exit(1);
  });
