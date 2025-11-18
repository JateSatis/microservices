import { Router } from "express";
import {
  submitApplicationHandler,
  acceptApplicationHandler,
	getMyApplicationsHandler,
} from "../controllers/application.controller";
import {
  validateApplicationCreate,
  validateAcceptApplication,
} from "../middleware/validation.middleware";
import { validateJwt } from "../middleware/validateJwt";

const router = Router();

// router.use(validateJwt);

router.post("/", validateApplicationCreate, submitApplicationHandler);

router.post("/:id/accept", validateAcceptApplication, acceptApplicationHandler);

router.get("/me", getMyApplicationsHandler);

export default router;
