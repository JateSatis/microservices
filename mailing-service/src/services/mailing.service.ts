import prisma from "../config/database";
import { verifyUserEmail } from "./auth-integration.service";

export const unsubscribe = async (
  userId: string,
  email: string,
  categories: string[],
  token: string
) => {
  // 1. Проверяем: это действительно тот пользователь?
  const isValid = await verifyUserEmail(userId, email, token);
  if (!isValid) throw new Error("USER_NOT_FOUND");

  // 2. Получаем или создаём запись
  let subscription = await prisma.subscription.findFirst({
    where: { userId, email },
  });

  if (!subscription) {
    subscription = await prisma.subscription.create({
      data: { userId, email, categories, active: true },
    });
  }

  // 3. Отключаем указанные категории (если уже отключены — ок)
  const newCategories = subscription.categories.filter(
    (cat) => !categories.includes(cat)
  );
  const isActive = newCategories.length > 0;

  return prisma.subscription.update({
    where: { id: subscription.id },
    data: {
      categories: newCategories,
      active: isActive,
    },
    select: { email: true, active: true, categories: true },
  });
};

export const subscribe = async (
  userId: string,
  email: string,
  categories: string[],
  token: string
) => {
  const isValid = await verifyUserEmail(userId, email, token);
  if (!isValid) throw new Error("USER_NOT_FOUND");

  let subscription = await prisma.subscription.findFirst({
    where: { userId, email },
  });

  if (subscription) {
    // Проверка на дубли: если все категории уже есть — конфликт
    const alreadyHasAll = categories.every((cat) =>
      subscription.categories.includes(cat)
    );
    if (alreadyHasAll && subscription.active)
      throw new Error("ALREADY_SUBSCRIBED");

    const mergedCategories = [
      ...new Set([...subscription.categories, ...categories]),
    ];
    return prisma.subscription.update({
      where: { id: subscription.id },
      data: { categories: mergedCategories, active: true },
      select: { email: true, active: true, categories: true },
    });
  }

  return prisma.subscription.create({
    data: { userId, email, categories, active: true },
    select: { email: true, active: true, categories: true },
  });
};

// Заглушка: возвращает «успешно поставлено в очередь»
export const sendMail = async (
  to: string,
  subject: string,
  template_id?: string,
  variables?: Record<string, any>
) => {
  // Здесь будет ваша реализация (SendGrid, SMTP и т.д.)
  // Сейчас — просто имитация

  const messageId = `mail-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;

  console.log(`📧 [MAILING-SERVICE] Отправка письма (заглушка):`);
  console.log(`   To: ${to}`);
  console.log(`   Subject: ${subject}`);
  console.log(`   Template: ${template_id || "none"}`);
  console.log(`   Message-ID: ${messageId}`);

  return {
    message_id: messageId,
    status: "queued",
    sent_at: null,
  };
};
