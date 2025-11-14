// profile-service/src/services/resume.service.ts
import prisma from "../config/database";

export const validatePassport = (data: any): boolean => {
  const { series, number, issued_by, issued_date } = data;
  return !!(series && number && issued_by && issued_date);
};

export const createResume = async (
  userId: string,
  data: {
    title: string;
    position?: string;
    skills: string[];
    experience?: any;
    education?: any;
    description?: string;
  }
) => {
  const profile = await prisma.profile.findUnique({ where: { userId } });
  if (!profile) {
    throw new Error("Profile not found");
  }

  return await prisma.resume.create({
    data: {
      ...data,
      profile: { connect: { id: profile.id } },
    },
  });
};

export const updateResume = async (
  userId: string,
  resumeId: string,
  data: Partial<{
    title: string;
    position: string;
    skills: string[];
    experience: any;
    education: any;
    description: string;
  }>
) => {
  const resume = await prisma.resume.findFirst({
    where: { id: resumeId, profile: { userId } },
  });

  if (!resume) {
    throw new Error("Resume not found");
  }

  return await prisma.resume.update({
    where: { id: resumeId },
    data,
  });
};

export const deleteResume = async (userId: string, resumeId: string) => {
  const resume = await prisma.resume.findFirst({
    where: { id: resumeId, profile: { userId } },
  });

  if (!resume) {
    throw new Error("Resume not found");
  }

  await prisma.resume.delete({ where: { id: resumeId } });
};
