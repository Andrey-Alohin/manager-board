const supabaseURL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseURL || !supabaseKey) {
  throw new Error("Відсутня змінна оточення");
}

export const SUPABASE_CONFIG = {
  url: supabaseURL,
  key: supabaseKey,
} as const;
