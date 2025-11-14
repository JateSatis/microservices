import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api/auth", authRoutes);

app.use("*", (req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

export default app;

