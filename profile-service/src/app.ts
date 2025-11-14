import express from "express";
import cors from "cors";
import profileRoutes from "./routes/profile.routes";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api/profile", profileRoutes);

app.use("*", (req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

export default app;
