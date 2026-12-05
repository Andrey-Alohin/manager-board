import { createBrowserClient } from "@supabase/ssr";
import type {Database} from ``
import { SUPABASE_CONFIG } from "../config/supabase";

export const createClient = () => {
  createBrowserClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.key);
};
