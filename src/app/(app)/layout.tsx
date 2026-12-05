import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ReactNode, Suspense } from "react";
import { LogoutButton } from "@/components/LogoutButton";

// export const dynamic = "force-dynamic";

async function AuthenticatedShell({ children }: { children: ReactNode }) {
  const cookie = await cookies();
  //   const supabase = createClient(cookie);
  //   const {
  //     data: { user },
  //   } = await supabase.auth.getUser();

  //   if (!user) {
  //     redirect("/login");
  //   }

  return (
    <div className="flex min-h-screen bg-neutral-950 text-neutral-100">
      <aside className="flex w-60 flex-col justify-between border-r border-neutral-800 bg-neutral-900/60 p-4">
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-neutral-400">
              Робоче місце
            </p>
            <p className="mt-1 truncate text-sm font-medium text-neutral-200">
              {/* {user.email} */} емайл
            </p>
          </div>

          <nav className="flex flex-col gap-1 text-sm">
            <Link
              href="/dashboard"
              className="rounded-lg px-3 py-2 text-neutral-300 transition hover:bg-neutral-800 hover:text-white"
            >
              Дашборд
            </Link>
            <Link
              href="/turnover"
              className="rounded-lg px-3 py-2 text-neutral-300 transition hover:bg-neutral-800 hover:text-white"
            >
              Пошук та оберт
            </Link>
            <Link
              href="/locations"
              className="rounded-lg px-3 py-2 text-neutral-300 transition hover:bg-neutral-800 hover:text-white"
            >
              Групи та локації
            </Link>
          </nav>
        </div>

        {/* <LogoutButton /> */}
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-neutral-950 text-sm text-neutral-400">
          Завантаження робочого місця...
        </div>
      }
    >
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}
