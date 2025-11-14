import { Router } from "express";
import {
  createJobHandler,
  updateJobHandler,
  patchJobHandler,
  deleteJobHandler,
  searchJobsHandler,
} from "../controllers/job.controller";
import {
  validateJobCreate,
  validateJobSearch,
} from "../middleware/validation.middleware";
import { validateJwt } from "../middleware/validateJwt";
import { requireRole } from "../middleware/requireRole";

const router = Router();

router.get("/search", validateJobSearch, searchJobsHandler);

router.use(validateJwt, requireRole("employer"));

router.post("/", validateJobCreate, createJobHandler);
router.put("/:id", validateJobCreate, updateJobHandler);
router.patch("/:id", validateJobCreate, patchJobHandler);
router.delete("/:id", deleteJobHandler);

export default router;
