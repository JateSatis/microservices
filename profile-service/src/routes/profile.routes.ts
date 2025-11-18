import { Router } from "express";
import { body } from "express-validator";
import { authenticate } from "../middleware/auth.middleware";
import {
  updatePassportData,
  updateEmailData,
  updatePhoneData,
	getResumeByIdHandler,
} from "../controllers/profile.controller";
import {
  createResumeHandler,
  updateResumeHandler,
  deleteResumeHandler,
} from "../controllers/resume.controller";

const router = Router();

router.put(
  "/passport",
  authenticate,
  body("series").notEmpty(),
  body("number").notEmpty(),
  body("issued_by").notEmpty(),
  body("issued_date").isISO8601(),
  updatePassportData
);

router.put(
  "/email",
  authenticate,
  body("new_email").isEmail(),
  updateEmailData
);

router.put(
  "/phone",
  authenticate,
  body("phone_number").isString(),
  updatePhoneData
);

router.post("/resumes", authenticate, createResumeHandler);
router.patch("/resumes/:id", authenticate, updateResumeHandler);
router.delete("/resumes/:id", authenticate, deleteResumeHandler);

router.get("/resumes/:id", getResumeByIdHandler);

export default router;
