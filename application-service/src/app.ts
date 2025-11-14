import express from "express";
import cors from "cors";
import applicationRoutes from "./routes/application.routes";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use("/api/applications", applicationRoutes);

app.use("*", (req, res) => res.status(404).json({ error: "Not found" }));
export default app;
