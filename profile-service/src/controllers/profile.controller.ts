import { Request, Response } from "express";
import {
  updatePassport,
  updateEmail,
  updatePhone,
  findProfileByUserId,
  findResumeByUserId,
} from "../services/profile.service";

export const updatePassportData = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { series, number, issued_by, issued_date } = req.body;

    await updatePassport(userId, { series, number, issued_by, issued_date });

    return res.json({ message: "Passport data updated successfully" });
  } catch (error: any) {
    if (error.message === "Profile not found") {
      return res.status(404).json({ error: "Profile not found" });
    }
    return res.status(400).json({ error: error.message || "Invalid data" });
  }
};

export const updateEmailData = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { new_email } = req.body;

    await updateEmail(userId, new_email);

    return res.json({ message: "Email updated successfully" });
  } catch (error) {
    return res.status(400).json({ error: "Invalid email" });
  }
};

export const updatePhoneData = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { phone_number } = req.body;

    await updatePhone(userId, phone_number);

    return res.json({ message: "Phone number updated successfully" });
  } catch (error) {
    return res.status(400).json({ error: "Invalid phone number" });
  }
};

export const getResumeByIdHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = (req as any).user;

    const resume = await findResumeByUserId(id, user.id);

    if (!resume) {
      return res.status(404).json({ error: "Резюме не найдено" });
    }

    return res.json(resume); // Возвращает весь объект + profile.userId
  } catch (error) {
    return res.status(500).json({ error: "Ошибка при получении резюме" });
  }
};
