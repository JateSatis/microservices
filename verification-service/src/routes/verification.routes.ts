import { Router } from "express";
import {
  submitPassportHandler,
  getVerificationHandler,
} from "../controllers/verification.controller";
import { validatePassportSubmission } from "../middleware/validation.middleware";
import { validateJwt } from "../middleware/validateJwt";

const router = Router();

router.use(validateJwt);

// 6.1 Ввести данные паспорта
router.post("/passport", validatePassportSubmission, submitPassportHandler);

// 6.2 Получить подтверждение
router.get("/passport/:verification_id", getVerificationHandler);

export default router;
