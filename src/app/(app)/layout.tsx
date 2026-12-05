import LogoutButton from "@/components/LogoutButton/LogoutButton";
import UserBar from "@/components/UserBar/UserBar";
import Link from "next/link";
import { ReactNode, Suspense } from "react";

async function AuthenticatedShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-neutral-950 text-neutral-100">
      <aside className="flex w-60 flex-col justify-between border-r border-neutral-800 bg-neutral-900/60 p-4">
        <div className="space-y-6">
          <Suspense
            fallback={
              <div>
                <p className="text-sm text-center">
                  Завантажуємо данні користувача...
                </p>
              </div>
            }
          >
            <UserBar />
          </Suspense>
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

        <LogoutButton />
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
