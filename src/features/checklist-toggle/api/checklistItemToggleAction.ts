"use server";

import { setChecklistItemCompleted } from "@/entities/turnover";
import type { ActionResult } from "@/types/app";
import { ROUTES } from "@/utils/config/routes";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function toggleChecklistItemAction(
  id: string,
  isCompleted: boolean,
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    await setChecklistItemCompleted(supabase, id, isCompleted);
    return {};
  } catch (e) {
    const error = e instanceof Error ? e.message : "Не вдалося оновити пункт";
    return { error };
  } finally {
    revalidatePath(ROUTES.turnover);
    revalidatePath(ROUTES.dashboard);
  }
}
