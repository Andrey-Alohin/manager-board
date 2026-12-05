"use client";

import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="w-full text-center rounded-lg border border-neutral-800 px-3 py-2 text-sm text-neutral-300 transition hover:bg-red-500 hover:text-white"
    >
      Вийти
    </button>
  );
}
