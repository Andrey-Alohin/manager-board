import { Suspense } from "react";
import { UserBar } from "@/entities/user";
import { SidebarNav } from "./SidebarNav";
import { LogoutButton } from "@/features/logout";

export function Sidebar() {
  return (
    <aside className="flex flex-col gap-4 border-b border-neutral-800 bg-neutral-900/60 p-4 md:sticky md:top-0 md:h-screen md:w-60 md:justify-between md:border-b-0 md:border-r">
      <div className="space-y-4 md:space-y-6">
        <Suspense fallback={<div className="h-10" />}>
          <UserBar />
        </Suspense>
        <SidebarNav />
      </div>

      <LogoutButton />
    </aside>
  );
}
