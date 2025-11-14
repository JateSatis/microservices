// profile-service/src/services/profile.service.ts
import prisma from "../config/database";
import { validatePassport } from "./resume.service"; // временно — перенесём валидацию позже

export const updatePassport = async (
  userId: string,
  data: {
    series: string;
    number: string;
    issued_by: string;
    issued_date: string;
  }
) => {
  // Вложенная функция — по ТЗ!
  const isValid = validatePassport(data);
  if (!isValid) {
    throw new Error("Invalid passport data");
  }

  const profile = await prisma.profile.findUnique({
    where: { userId },
    include: { passport: true },
  });
  if (!profile) {
    throw new Error("Profile not found");
  }
  if (profile.passport) {
    return await prisma.passport.update({
      where: { profileId: profile.id },
      data,
    });
  } else {
    return await prisma.passport.create({
      data: {
        ...data,
        issuedBy: data.issued_by,
        issuedDate: data.issued_date,
        profile: { connect: { id: profile.id } },
      },
    });
  }
};

export const updateEmail = async (userId: string, email: string) => {
  const profile = await prisma.profile.upsert({
    where: { userId },
    update: { email },
    create: { userId, email },
  });
  return profile;
};

export const updatePhone = async (userId: string, phone: string) => {
  const profile = await prisma.profile.upsert({
    where: { userId },
    update: { phone },
    create: { userId, phone },
  });
  return profile;
};

export const findProfileByUserId = async (userId: string) => {
  return await prisma.profile.findUnique({
    where: { userId },
  });
};

export const findResumeByUserId = async (resumeId: string, userId: string) => {
  return await prisma.resume.findFirst({
    where: { id: resumeId, profile: { userId } },
    include: { profile: { select: { userId: true } } },
  });
};
