import LogoutButton from "@/components/LogoutButton/LogoutButton";
import UserBar from "@/entities/user/ui/UserBar";
import { SidebarNav } from "@/widgets/sidebar/ui/SidebarNav";
import { ReactNode, Suspense } from "react";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100 md:flex-row">
      <aside className="flex flex-col gap-4 border-b border-neutral-800 bg-neutral-900/60 p-4 md:w-60 md:justify-between md:border-b-0 md:border-r">
        <div className="space-y-4 md:space-y-6">
          <Suspense fallback={<div className="h-10" />}>
            <UserBar />
          </Suspense>
          <SidebarNav />
        </div>

        <LogoutButton />
      </aside>

      <main className="flex-1 p-4 md:p-4">{children}</main>
    </div>
  );
}
