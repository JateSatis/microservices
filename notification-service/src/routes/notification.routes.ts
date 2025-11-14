import { Router } from "express";
import {
  disablePushHandler,
  enablePushHandler,
  registerDeviceHandler,
  sendNotificationHandler,
} from "../controllers/notification.controller";
import {
  validateDeviceAction,
  validateSendNotification,
} from "../middleware/validation.middleware";
import { validateJwt } from "../middleware/validateJwt";

const router = Router();

router.use(validateJwt);

// 6.1 Отключить
router.post("/disable", validateDeviceAction, disablePushHandler);

// 6.2 Включить
router.post("/enable", validateDeviceAction, enablePushHandler);

// Доп: регистрация (для мобильного приложения)
router.post("/register", validateDeviceAction, registerDeviceHandler);

// 6.3 Отправить (только для админов/системы — в реальности отдельный API-ключ)
router.post("/send", validateSendNotification, sendNotificationHandler);

export default router;
