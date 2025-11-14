import { Request, Response } from "express";
import {
  registerUser,
  loginUser,
  findUserInfo,
} from "../services/auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, full_name, role } = req.body;

    const user = await registerUser(email, password, full_name, role);

    return res.status(201).json({
      id: user.id,
      email: user.email,
      full_name: user.fullName,
      role: user.role,
      created_at: user.createdAt.toISOString(),
    });
  } catch (error: any) {
    if (error.code === "P2002") {
      return res
        .status(400)
        .json({ error: "Пользователь с таким email уже существует" });
    }
    return res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const tokens = await loginUser(email, password);

    return res.json(tokens);
  } catch (error: any) {
    if (error.message === "Invalid credentials") {
      return res.status(401).json({ error: "Неверный email или пароль" });
    }
    return res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
};

export const getUserInfo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await findUserInfo(id);
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json(user);
};
