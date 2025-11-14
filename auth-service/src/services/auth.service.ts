import prisma from "../config/database";
import { hashPassword, comparePassword } from "./password.service";
import { sign } from "jsonwebtoken";
import { UserRole } from "../models/User";
import { User } from "@prisma/client";

export const registerUser = async (
  email: string,
  password: string,
  fullName: string,
  role: UserRole
): Promise<Omit<User, "password">> => {
  const hashedPassword = await hashPassword(password);
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      fullName,
      role,
    },
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
      createdAt: true,
    },
  });
  return user;
};

export const loginUser = async (
  email: string,
  password: string
): Promise<{ access_token: string; expires_in: number }> => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await comparePassword(password, user.password))) {
    throw new Error("Invalid credentials");
  }
  const { JWT_SECRET = "secret", JWT_EXPIRES_IN = "3600" } = process.env;
  const expiresIn = parseInt(JWT_EXPIRES_IN, 10);

  const accessToken = sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn }
  );
  return {
    access_token: accessToken,
    expires_in: expiresIn,
  };
};

export const findUserInfo = async (userId: string) => {
  return await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, role: true },
  });
};
