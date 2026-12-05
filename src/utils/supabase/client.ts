import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_CONFIG } from "../config/supabase";
import { Database } from "@/types/database.types";

export const createClient = () => {
  createBrowserClient<Database>(SUPABASE_CONFIG.url, SUPABASE_CONFIG.key);
};
