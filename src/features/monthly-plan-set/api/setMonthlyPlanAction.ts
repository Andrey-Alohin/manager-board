"use server";

import { setMonthlyPlan } from "@/entities/monthly-plans";
import type { ActionResult } from "@/types/app";
import { ROUTES } from "@/utils/config/routes";
import { currentMonthStart } from "@/utils/lib/month";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function setMonthlyPlanAction(
  target: string,
): Promise<ActionResult> {
  const value = Number(target);
  if (!Number.isInteger(value) || value <= 0) {
    return { error: "План має бути цілим числом більше нуля" };
  }
  try {
    const supabase = await createClient();
    await setMonthlyPlan(supabase, currentMonthStart(), value);
    revalidatePath(ROUTES.dashboard);
    return {};
  } catch (e) {
    const error = e instanceof Error ? e.message : "Не вдалося зберегти план";
    return { error };
  }
}
