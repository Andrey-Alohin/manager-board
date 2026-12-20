"use server";

import { saveSnapshot } from "@/entities/snapshot";
import { ActionResult } from "@/types/app";
import { ROUTES } from "@/utils/config/routes";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

type Input = { value: string; isPercent: boolean; note: string };

export async function saveSnapshotAction(input: Input): Promise<ActionResult> {
  const value = Number(input.value.trim().replace(",", "."));
  if (input.value.trim() === "" || !Number.isFinite(value) || value <= 0) {
    return { error: "Вкажіть число не менше нуля" };
  }
  try {
    const supabase = await createClient();
    await saveSnapshot(
      supabase,
      value,
      input.isPercent,
      input.note.trim() || undefined,
    );
    revalidatePath(ROUTES.dashboard);
    return {};
  } catch (e) {
    const error = e instanceof Error ? e.message : "Не вдалося зберегти знімок";
    return { error };
  }
}
