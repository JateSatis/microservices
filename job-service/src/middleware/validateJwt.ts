import { Request, Response, NextFunction } from "express";
import { verifyToken, getUserById } from "../services/auth-integration.service";

export const validateJwt = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Требуется авторизация" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = verifyToken(token);
    const user = await getUserById(payload.userId, token);

    (req as any).user = user;
    next();
    return;
  } catch (error: any) {
    if (
      error.message.includes("invalid signature") ||
      error.message.includes("jwt expired")
    ) {
      return res.status(401).json({ error: "Неверный или просроченный токен" });
    }
    if (error.message === "User not found or token invalid") {
      return res.status(401).json({ error: "Пользователь не найден" });
    }
    return res.status(401).json({ error: "Не удалось проверить авторизацию" });
  }
};
