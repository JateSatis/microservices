import express from "express";
import cors from "cors";
import jobRoutes from "./rpites/job.routes";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api/jobs", jobRoutes);

app.use("*", (req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

export default app;
