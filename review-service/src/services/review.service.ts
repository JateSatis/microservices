import prisma from "../config/database";
import { jobExists, hasAppliedToJob } from "./validation.service";

export const createReview = async (
  authorId: string,
  data: {
    job_id: string;
    rating: number;
    comment: string;
    is_anonymous?: boolean;
  },
  accessToken: string
) => {
  const exists = await jobExists(data.job_id, accessToken);
  if (!exists) throw new Error("JOB_NOT_FOUND");

  const applied = await hasAppliedToJob(authorId, data.job_id, accessToken);
  if (!applied) throw new Error("FORBIDDEN");

  const review = await prisma.review.create({
    data: {
      jobId: data.job_id,
      authorId,
      rating: data.rating,
      comment: data.comment,
      isAnonymous: data.is_anonymous || false,
    },
    select: {
      id: true,
      jobId: true,
      rating: true,
      comment: true,
      authorId: true,
      createdAt: true,
    },
  });

  return review;
};

export const updateReview = async (
  reviewId: string,
  authorId: string,
  data: { rating?: number; comment?: string; is_anonymous?: boolean }
) => {
  const review = await prisma.review.findUnique({
    where: { id: reviewId, authorId },
  });
  if (!review) throw new Error("NOT_FOUND_OR_FORBIDDEN");

  const updated = await prisma.review.update({
    where: { id: reviewId },
    data: {
      rating: data.rating,
      comment: data.comment,
      isAnonymous: data.is_anonymous,
    },
    select: {
      id: true,
      jobId: true,
      rating: true,
      comment: true,
      updatedAt: true,
    },
  });

  return updated;
};
