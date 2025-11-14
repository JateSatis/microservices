import { Router } from "express";
import { register, login, getUserInfo } from "../controllers/auth.controller";
import {
  validateRegister,
  validateLogin,
} from "../middleware/validation.middleware";

const router = Router();

router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.get("/users/:id", async (req, res) => getUserInfo);

export default router;
