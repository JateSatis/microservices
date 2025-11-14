import { Request, Response } from "express";
import {
  submitPassportVerification,
  getVerificationById,
} from "../services/verification.service";

export const submitPassportHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const verif = await submitPassportVerification(user.id, req.body);
    return res.status(202).json({
      verification_id: verif.id,
      status: verif.status,
      message: "Verification request submitted successfully",
    });
  } catch (error: any) {
    if (error.message === "ALREADY_ACTIVE") {
      return res
        .status(409)
        .json({ error: "Уже существует активная проверка" });
    }
    if (error.message.startsWith("EXTERNAL_ERROR:")) {
      return res.status(422).json({
        error: error.message.replace("EXTERNAL_ERROR:", ""),
      });
    }
    return res.status(500).json({ error: "Ошибка при отправке данных" });
  }
};

export const getVerificationHandler = async (req: Request, res: Response) => {
  try {
    const { verification_id } = req.params;
    const user = (req as any).user;

    const verif = await getVerificationById(verification_id, user.id);

    if (verif.status === "verified") {
      return res.json({
        verification_id: verif.id,
        status: "verified",
        verified_at: verif.verifiedAt?.toISOString(),
        details: {
          first_name: verif.firstName,
          last_name: verif.lastName,
          citizenship: verif.citizenship,
          passport_valid: true,
          matches_registry: true,
        },
      });
    } else if (verif.status === "rejected") {
      return res.json({
        verification_id: verif.id,
        status: "rejected",
        reason: verif.rejectionReason || "Неизвестная ошибка",
      });
    } else {
      // pending
      return res.json({
        verification_id: verif.id,
        status: "pending",
        message: "Проверка в процессе",
      });
    }
  } catch (error: any) {
    if (error.message === "NOT_FOUND") {
      return res.status(404).json({ error: "Верификация не найдена" });
    }
    if (error.message === "FORBIDDEN") {
      return res.status(403).json({ error: "Нет доступа к этой верификации" });
    }
    return res.status(500).json({ error: "Ошибка при получении данных" });
  }
};
