import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: "candidate" | "employer";
}

export const validateJwt = (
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
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET not set");

    const payload = verify(token, secret) as any;
    const user: AuthUser = {
      id: payload.userId,
      email: payload.email,
      fullName: payload.fullName || "",
      role: payload.role,
    };

    (req as any).user = user;
    return next();
  } catch (error) {
    return res.status(401).json({ error: "Неверный или просроченный токен" });
  }
};
