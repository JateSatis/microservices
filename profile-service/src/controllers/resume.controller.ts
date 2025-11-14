import { Request, Response } from "express";
import {
  createResume,
  updateResume,
  deleteResume,
} from "../services/resume.service";

export const createResumeHandler = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const resume = await createResume(userId, req.body);

    return res.status(201).json({
      id: resume.id,
      message: "Resume created successfully",
    });
  } catch (error) {
    return res.status(400).json({ error: "Invalid resume data" });
  }
};

export const updateResumeHandler = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    await updateResume(userId, id, req.body);

    return res.json({ message: "Resume updated successfully" });
  } catch (error: any) {
    if (error.message === "Resume not found") {
      return res.status(404).json({ error: "Resume not found" });
    }
    return res.status(400).json({ error: "Invalid data" });
  }
};

export const deleteResumeHandler = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    await deleteResume(userId, id);

    return res.json({ message: "Resume deleted successfully" });
  } catch (error: any) {
    if (error.message === "Resume not found") {
      return res.status(404).json({ error: "Resume not found" });
    }
    return res.status(401).json({ error: "Unauthorized" });
  }
};

