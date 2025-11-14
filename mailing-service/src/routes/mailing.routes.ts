import { Router } from "express";
import {
  unsubscribeHandler,
  subscribeHandler,
  sendMailHandler,
} from "../controllers/mailing.controller";
import {
  validateSubscription,
  validateSendMail,
} from "../middleware/validation.middleware";
import { validateJwt } from "../middleware/validateJwt";

const router = Router();

router.use(validateJwt);

router.post("/unsubscribe", validateSubscription, unsubscribeHandler);

router.post("/subscribe", validateSubscription, subscribeHandler);

router.post("/send", validateSendMail, sendMailHandler);

export default router;
