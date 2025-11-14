import dotenv from "dotenv";
import app from "./app";

dotenv.config();
const PORT = parseInt(process.env.PORT || "3005");

app.listen(PORT, "0.0.0.0", () =>
  console.log(`✅ Review Service запущен на порту ${PORT}`)
);
