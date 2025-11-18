import prisma from "../config/database";
import { userExists } from "./auth-integration.service";

// 6.1/6.2: вкл/выкл push
export const togglePush = async (
  userId: string,
  deviceId: string,
  enable: boolean,
  token: string
) => {
  // Проверяем: существует ли устройство у пользователя
  const device = await prisma.device.findFirst({
    where: { userId, deviceId },
  });
  if (!device) throw new Error("DEVICE_NOT_FOUND");

  return prisma.device.update({
    where: { id: device.id },
    data: { pushEnabled: enable },
    select: { userId: true, deviceId: true, pushEnabled: true },
  });
};

// Утилита: зарегистрировать устройство (можно вызывать при первом открытии приложения)
export const registerDevice = async (userId: string, deviceId: string) => {
  return prisma.device.upsert({
    where: { userId_deviceId: { userId, deviceId } },
    create: { userId, deviceId, pushEnabled: true },
    update: { pushEnabled: true },
    select: { userId: true, deviceId: true, pushEnabled: true },
  });
};

// 6.3: отправка (заглушка)
export const sendPushNotification = async (
  userId: string,
  title: string,
  body: string,
  token: string,
  type?: string,
  data?: Record<string, any>
) => {
  // 1. Проверяем: существует ли пользователь
  const exists = await userExists(userId, token);
  if (!exists) throw new Error("USER_NOT_FOUND");

  // 2. Проверяем: есть ли активные устройства
  const devices = await prisma.device.findMany({
    where: { userId, pushEnabled: true },
  });

  if (devices.length === 0) {
    console.warn(`[NOTIFICATION-SERVICE] No active devices for user ${userId}`);
    return {
      notification_id: `notif-${Date.now()}`,
      status: "no_devices",
      sent_at: new Date().toISOString(),
    };
  }

  // 3. Заглушка отправки
  const notificationId = `notif-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
  console.log(`🔔 [NOTIFICATION-SERVICE] Отправка push (заглушка):`);
  console.log(`   To user: ${userId}`);
  console.log(`   Title: ${title}`);
  console.log(`   Body: ${body}`);
  console.log(`   Devices: ${devices.length}`);
  console.log(`   Notification-ID: ${notificationId}`);

  return {
    notification_id: notificationId,
    status: "sent",
    sent_at: new Date().toISOString(),
  };
};
