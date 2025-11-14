// Имитация внешнего API (МВД, банк и т.д.)
export const submitToExternalService = async (data: {
  firstName: string;
  lastName: string;
  middleName?: string;
  series: string;
  number: string;
  issuedBy: string;
  issuedDate: string;
  citizenship: string;
}): Promise<{ success: boolean; externalId?: string; error?: string }> => {
  // ✅ Имитируем задержку (реальный вызов — сетевой)
  await new Promise((resolve) => setTimeout(resolve, 300));

  // ✅ Для демо: 80% — успех, 20% — ошибка
  const isSuccess = Math.random() > 0.2;

  if (isSuccess) {
    return {
      success: true,
      externalId: `ext-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
  } else {
    return {
      success: false,
      error: "Паспорт недействителен или не найден в базе МВД",
    };
  }
};
