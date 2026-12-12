import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function UserBar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-neutral-400">
        Робоче місце
      </p>
      <p className="mt-1 truncate text-sm font-medium text-neutral-200">
        {user.email}
      </p>
    </div>
  );
}
