import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_CONFIG } from "../config/supabase";

export const createClient = () => {
  createBrowserClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.key);
};
