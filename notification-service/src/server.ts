import dotenv from "dotenv";
import app from "./app";

dotenv.config();
const PORT = parseInt(process.env.PORT || "3008");

app.listen(PORT, "0.0.0.0", () =>
  console.log(`✅ Notification Service запущен на порту ${PORT}`)
);
