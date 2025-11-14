import { Request, Response } from "express";
import { createReview, updateReview } from "../services/review.service";

export const createReviewHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    if (user.role !== "candidate") {
      return res
        .status(403)
        .json({ error: "Только кандидаты могут оставлять отзывы" });
    }

    const review = await createReview(
      user.id,
      req.body,
      req.headers.authorization!.split(" ")[1]
    );

    return res.status(201).json({
      id: review.id,
      job_id: review.jobId,
      rating: review.rating,
      comment: review.comment,
      author_id: review.authorId,
      created_at: review.createdAt.toISOString(),
    });
  } catch (error: any) {
    if (error.message === "JOB_NOT_FOUND") {
      return res.status(404).json({ error: "Вакансия не найдена" });
    }
    if (error.message === "FORBIDDEN") {
      return res
        .status(403)
        .json({ error: "Вы не откликались на эту вакансию" });
    }
    if (error.code === "P2002") {
      // Unique constraint failed
      return res
        .status(409)
        .json({ error: "Отзыв на эту вакансию уже существует" });
    }
    return res.status(500).json({ error: "Ошибка при создании отзыва" });
  }
};

export const updateReviewHandler = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = (req as any).user;

    const review = await updateReview(id, user.id, req.body);
    return res.json({
      id: review.id,
      job_id: review.jobId,
      rating: review.rating,
      comment: review.comment,
      updated_at: review.updatedAt.toISOString(),
    });
  } catch (error: any) {
    if (error.message === "NOT_FOUND_OR_FORBIDDEN") {
      return res
        .status(403)
        .json({ error: "Нет прав на редактирование этого отзыва" });
    }
    return res.status(500).json({ error: "Ошибка при обновлении отзыва" });
  }
};
