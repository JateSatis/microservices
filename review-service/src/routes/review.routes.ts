import { Router } from "express";
import {
  createReviewHandler,
  updateReviewHandler,
} from "../controllers/review.controller";
import {
  validateReviewCreate,
  validateReviewUpdate,
} from "../middleware/validation.middleware";
import { validateJwt } from "../middleware/validateJwt";

const router = Router();

router.use(validateJwt);

router.post("/", validateReviewCreate, createReviewHandler);
router.put("/:id", validateReviewUpdate, updateReviewHandler);

export default router;
