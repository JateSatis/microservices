import { authServiceClient } from "../config/auth";

export interface AuthUser {
  id: string;
  email: string;
}

export const verifyUserEmail = async (
  userId: string,
  email: string,
  token: string
): Promise<boolean> => {
  try {
    const res = await authServiceClient.get("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const user: AuthUser = res.data;
    return user.id === userId && user.email === email;
  } catch {
    return false;
  }
};
