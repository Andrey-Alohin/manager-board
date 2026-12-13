"use server";

import type { ActionResult } from "@/types/app";
import { normalizeEdrpou, normalizePhone } from "@/utils/lib/identity";
import { CreateTurnoverInput } from "../model/types";
import { createClient } from "@/utils/supabase/server";
import { createTurnover } from "@/entities/turnover";
import { revalidatePath } from "next/cache";
import { ROUTES } from "@/utils/config/routes";

function parseCount(v: string): number | null | undefined {
  if (v.trim() === "") return null;
  const n = Number(v);
  return Number.isInteger(n) && n >= 0 ? n : undefined;
}

export async function createTurnoverAction(
  input: CreateTurnoverInput,
): Promise<ActionResult> {
  const isFop = input.client_type === "fop";
  if (!isFop && input.client_type !== "fiz") {
    return { error: "Невідомий тип клієнта" };
  }

  const edrpou = isFop ? normalizeEdrpou(input.edrpou) : null;
  const phone = input.phone.trim() ? normalizePhone(input.phone) : null;
  if (isFop && !edrpou) return { error: "Для ФОП вкажіть ЄДРПОУ (8–10 цифр)" };
  if (!isFop && !phone)
    return { error: "Для фізособи вкажіть телефон: 0501234567" };
  if (input.phone.trim() && !phone) {
    return { error: "Телефон має бути у форматі 0501234567" };
  }

  const category = input.category.trim();
  if (!category) return { error: "Вкажіть категорію" };

  const prevMonthQty = parseCount(input.prev_month_qty);
  const observedQty = parseCount(input.observed_qty);
  const observedDays = parseCount(input.observed_days);

  if (
    prevMonthQty === undefined ||
    observedQty === undefined ||
    observedDays === undefined
  ) {
    return { error: "У полях прогнозу мають бути цілі числа" };
  }
  if (observedQty !== null && (observedDays === null || observedDays < 1)) {
    return { error: "Вкажіть, за скільки днів ці відправки" };
  }
  if (observedDays !== null && observedQty === null) {
    return { error: "Вкажіть кількість відправлень за ці дні" };
  }
  try {
    const supabase = await createClient();
    await createTurnover(supabase, {
      client_type: input.client_type,
      edrpou,
      phone,
      category,
      location_id: input.location_id || null,
      notes: input.notes.trim() || null,
      prev_month_qty: prevMonthQty,
      observed_days: observedDays,
      observed_qty: observedQty,
    });
    revalidatePath(ROUTES.turnover);
    revalidatePath(ROUTES.dashboard);
    return {};
  } catch (e) {
    const error = e instanceof Error ? e.message : "Не вдалось зберегти";
    return { error };
  }
}
