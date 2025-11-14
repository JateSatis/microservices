import { Request, Response } from "express";
import {
  createJob,
  updateJob,
  deleteJob,
  getJobById,
  searchJobs,
} from "../services/job.service";

export const createJobHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const job = await createJob(req.body, user);
    return res.status(201).json({
      id: job.id,
      message: "Job created successfully",
    });
  } catch (error: any) {
    if (error.code === "P2003") {
      return res.status(403).json({ error: "Нет доступа к этой вакансии" });
    }
    return res.status(500).json({ error: "Ошибка при создании вакансии" });
  }
};

export const updateJobHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = (req as any).user;
    const job = await updateJob(id, req.body, user.id);
    return res.json({
      id: job.id,
      message: "Job updated successfully",
    });
  } catch (error: any) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Вакансия не найдена" });
    }
    if (error.code === "P2003") {
      return res.status(403).json({ error: "Нет доступа к этой вакансии" });
    }
    return res.status(500).json({ error: "Ошибка при обновлении вакансии" });
  }
};

export const patchJobHandler = updateJobHandler;

export const deleteJobHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = (req as any).user;
    await deleteJob(id, user.id);
    return res.json({ message: "Job deleted successfully" });
  } catch (error: any) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Вакансия не найдена" });
    }
    if (error.code === "P2003") {
      return res.status(403).json({ error: "Нет доступа к этой вакансии" });
    }
    return res.status(500).json({ error: "Ошибка при удалении вакансии" });
  }
};

export const searchJobsHandler = async (req: Request, res: Response) => {
  try {
    const {
      query,
      location,
      employment_type,
      salary_from,
      salary_to,
      page,
      limit,
    } = req.query;
    const result = await searchJobs(
      query as string | undefined,
      location as string | undefined,
      employment_type as string | undefined,
      salary_from ? parseInt(salary_from as string, 10) : undefined,
      salary_to ? parseInt(salary_to as string, 10) : undefined,
      page ? parseInt(page.toString()) : undefined,
      limit ? parseInt(limit.toString()) : undefined
    );
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: "Ошибка при поиске вакансий" });
  }
};
