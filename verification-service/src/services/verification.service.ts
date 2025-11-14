import prisma from "../config/database";
import { submitToExternalService } from "../config/external";

export const submitPassportVerification = async (
  userId: string,
  data: {
    first_name: string;
    last_name: string;
    middle_name?: string;
    series: string;
    number: string;
    issued_by: string;
    issued_date: Date;
    citizenship: string;
  }
) => {
  // 1. Проверяем: нет ли активной верификации (pending или verified)
  const active = await prisma.verification.findFirst({
    where: { userId, status: { in: ["pending", "verified"] } },
  });
  if (active) throw new Error("ALREADY_ACTIVE");

  // 2. Отправляем во внешний сервис (заглушка)
  const externalResult = await submitToExternalService({
    firstName: data.first_name,
    lastName: data.last_name,
    middleName: data.middle_name,
    series: data.series,
    number: data.number,
    issuedBy: data.issued_by,
    issuedDate: data.issued_date.toISOString().split("T")[0],
    citizenship: data.citizenship,
  });

  if (!externalResult.success) {
    throw new Error("EXTERNAL_ERROR:" + externalResult.error);
  }

  // 3. Создаём запись (внешний ID — для отслеживания)
  const verif = await prisma.verification.create({
    data: {
      userId,
      status: "pending",
      firstName: data.first_name,
      lastName: data.last_name,
      middleName: data.middle_name,
      series: data.series,
      number: data.number,
      issuedBy: data.issued_by,
      issuedDate: data.issued_date,
      citizenship: data.citizenship,
      externalId: externalResult.externalId,
    },
    select: { id: true, status: true },
  });

  // 4. Имитируем асинхронную проверку (в реальности — webhook или polling)
  // Для демо — сразу "одобряем" через 1 сек (без сохранения в БД, только для GET)
  // В продакшене: отдельный worker или webhook от внешнего сервиса
  setTimeout(async () => {
    try {
      const result = Math.random() > 0.1 ? "verified" : "rejected";
      if (result === "verified") {
        await prisma.verification.update({
          where: { id: verif.id },
          data: { status: "verified", verifiedAt: new Date() },
        });
      } else {
        await prisma.verification.update({
          where: { id: verif.id },
          data: {
            status: "rejected",
            rejectedAt: new Date(),
            rejectionReason: "Паспорт недействителен или не найден в базе МВД",
          },
        });
      }
    } catch (e) {
      console.error("Failed to update verification status", e);
    }
  }, 1000);

  return verif;
};

export const getVerificationById = async (
  verificationId: string,
  userId: string
) => {
  const verif = await prisma.verification.findUnique({
    where: { id: verificationId },
  });
  if (!verif) throw new Error("NOT_FOUND");
  if (verif.userId !== userId) throw new Error("FORBIDDEN");
  return verif;
};
