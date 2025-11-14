import { authServiceClient } from "src/config/auth";

// Проверка: существует ли пользователь (для отправки уведомлений)
export const userExists = async (
  userId: string,
  token: string
): Promise<boolean> => {
  try {
    await authServiceClient.get(`/api/auth/users/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return true;
  } catch {
    return false;
  }
};
