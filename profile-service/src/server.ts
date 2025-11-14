import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = parseInt(process.env.PORT || "3002");

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Profile Service запущен на порту ${PORT}`);
});
