import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { SUPABASE_CONFIG } from "../config/supabase";
import { connection } from "next/server";

export async function createClient() {
  await connection();
  const coockiesStore = await cookies();

  return createServerClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.key, {
    cookies: {
      getAll() {
        return coockiesStore.getAll();
      },
      setAll(coockiesToSet, _headers) {
        try {
          coockiesToSet.forEach(({ name, value, options }) => {
            coockiesStore.set(name, value, options);
          });
        } catch {}
      },
    },
  });
}
