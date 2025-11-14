import { Request, Response } from "express";
import {
  togglePush,
  registerDevice,
  sendPushNotification,
} from "../services/notification.service";

export const disablePushHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { device_id } = req.body;

    const result = await togglePush(
      user.id,
      device_id,
      false,
      req.headers.authorization!.split(" ")[1]
    );
    return res.json({
      user_id: result.userId,
      device_id: result.deviceId,
      push_enabled: result.pushEnabled,
      message: "Push notifications disabled successfully",
    });
  } catch (error: any) {
    if (error.message === "DEVICE_NOT_FOUND") {
      return res.status(404).json({ error: "Устройство не найдено" });
    }
    return res.status(500).json({ error: "Ошибка при отключении уведомлений" });
  }
};

export const enablePushHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { device_id } = req.body;

    const result = await togglePush(
      user.id,
      device_id,
      true,
      req.headers.authorization!.split(" ")[1]
    );
    return res.json({
      user_id: result.userId,
      device_id: result.deviceId,
      push_enabled: result.pushEnabled,
      message: "Push notifications enabled successfully",
    });
  } catch (error: any) {
    if (error.message === "DEVICE_NOT_FOUND") {
      return res.status(404).json({ error: "Устройство не найдено" });
    }
    return res.status(500).json({ error: "Ошибка при включении уведомлений" });
  }
};

// Доп: регистрация устройства (для мобильного приложения)
export const registerDeviceHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { device_id } = req.body;
    const result = await registerDevice(user.id, device_id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Ошибка при регистрации устройства" });
  }
};

export const sendNotificationHandler = async (req: Request, res: Response) => {
  try {
    const { user_id, title, body, type, data } = req.body;
    const result = await sendPushNotification(
      user_id,
      title,
      body,
      req.headers.authorization!.split(" ")[1],
      type,
      data
    );
    return res.status(202).json(result);
  } catch (error: any) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "Пользователь не найден" });
    }
    return res.status(500).json({ error: "Ошибка при отправке уведомления" });
  }
};
