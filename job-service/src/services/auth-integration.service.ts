import authServiceClient from "../config/auth";
import { JwtPayload } from "jsonwebtoken";
import { verify } from "jsonwebtoken";

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: "candidate" | "employer";
}

export const verifyToken = (token: string): JwtPayload => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET not set");
  return verify(token, secret) as JwtPayload;
};

export const getUserById = async (
  userId: string,
  accessToken: string
): Promise<AuthUser> => {
  try {
    const response = await authServiceClient.get(`/api/auth/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 401) {
      throw new Error("User not found or token invalid");
    }
    console.error("Auth service error:", error.message);
    throw new Error("Auth service unavailable");
  }
};
