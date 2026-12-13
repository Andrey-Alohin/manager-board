"use server";

import { createLocation } from "@/entities/locations";
import { ActionResult } from "@/types/app";
import { ROUTES } from "@/utils/config/routes";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function createLocationAction(input: {
  name: string;
  region: string;
}): Promise<ActionResult> {
  const name = input.name.trim();
  if (!name) return { error: "Вкажіть назву" };

  try {
    const supabase = await createClient();
    await createLocation(supabase, {
      name,
      region: input.region.trim() || null,
    });
    revalidatePath(ROUTES.locations);
    return {};
  } catch (e) {
    const error =
      e instanceof Error ? e.message : "Не вдалося створити локацію";
    return { error };
  }
}
