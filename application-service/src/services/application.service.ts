import prisma from "../config/database";
import {
  validateJobOwnership,
  validateResumeOwnership,
} from "./external-validation.service";
import { AuthUser } from "../middleware/validateJwt";
import { jobServiceClient, profileServiceClient } from "../config/services";

export const submitApplication = async (
  userId: string,
  data: { job_id: string; resume_id: string; cover_letter?: string },
  accessToken: string
) => {
  const resumeExists = await validateResumeOwnership(
    data.resume_id,
    userId,
    accessToken
  );
  if (!resumeExists) throw new Error("RESUME_NOT_FOUND");

  try {
    await jobServiceClient.get(`/api/jobs/${data.job_id}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  } catch (error: any) {
    if (error.response?.status === 404) throw new Error("JOB_NOT_FOUND");
    throw error;
  }

  const app = await prisma.application.create({
    data: {
      jobId: data.job_id,
      resumeId: data.resume_id,
      candidateId: userId,
      coverLetter: data.cover_letter || null,
      status: "pending",
    },
    select: { id: true, status: true },
  });

  return app;
};

export const acceptApplication = async (
  applicationId: string,
  employerId: string,
  accessToken: string,
  comment?: string
) => {
  const app = await prisma.application.findUnique({
    where: { id: applicationId },
  });
  if (!app) throw new Error("NOT_FOUND");

  if (app.status !== "pending") throw new Error("ALREADY_PROCESSED");

  const { exists, owned } = await validateJobOwnership(
    app.jobId,
    employerId,
    accessToken
  );
  if (!exists) throw new Error("JOB_NOT_FOUND");
  if (!owned) throw new Error("FORBIDDEN");

  const updated = await prisma.application.update({
    where: { id: applicationId },
    data: { status: "accepted", comment: comment || null },
    select: { id: true, status: true },
  });

  return updated;
};

export const findMyApplications = async (where: any) => {
  return await prisma.application.findMany({
    where,
    select: { id: true, jobId: true, status: true, appliedAt: true },
  });
};
