import { Request, Response } from "express";
import {
  submitApplication,
  acceptApplication,
  findMyApplications,
} from "../services/application.service";

export const submitApplicationHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const app = await submitApplication(
      user.id,
      req.body,
      req.headers.authorization!.split(" ")[1]
    );
    return res.status(201).json({
      id: app.id,
      message: "Application submitted successfully",
      status: app.status,
    });
  } catch (error: any) {
    if (error.message === "RESUME_NOT_FOUND") {
      return res.status(404).json({ error: "Резюме не найдено" });
    }
    if (error.message === "JOB_NOT_FOUND") {
      return res.status(404).json({ error: "Вакансия не найдена" });
    }
    return res.status(500).json({ error: "Ошибка при создании отклика" });
  }
};

export const acceptApplicationHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = (req as any).user;
    const app = await acceptApplication(
      id,
      user.id,
      req.headers.authorization!.split(" ")[1],
      req.body.comment
    );
    return res.json({
      id: app.id,
      status: app.status,
      message: "Application accepted successfully",
    });
  } catch (error: any) {
    if (error.message === "NOT_FOUND") {
      return res.status(404).json({ error: "Отклик не найден" });
    }
    if (error.message === "FORBIDDEN") {
      return res
        .status(403)
        .json({ error: "Нет прав на управление этой вакансией" });
    }
    if (error.message === "ALREADY_PROCESSED") {
      return res.status(409).json({ error: "Отклик уже обработан" });
    }
    if (error.message === "JOB_NOT_FOUND") {
      return res.status(404).json({ error: "Вакансия не найдена" });
    }
    return res.status(500).json({ error: "Ошибка при принятии отклика" });
  }
};

export const getMyApplicationsHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { job_id } = req.query;

    const where: any = { candidateId: user.id };
    if (job_id) where.jobId = job_id as string;

    const apps = await findMyApplications(where);

    res.json(apps);
  } catch (error) {
    res.status(500).json({ error: "Ошибка при получении откликов" });
  }
};
