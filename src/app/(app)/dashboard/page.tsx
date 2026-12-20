import { MonthProgressData } from "@/widgets/month-progress";
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <section className="space-y-4 p-2 md:p-4">
      <h1 className="text-xl font-semibold">Дашборд</h1>
      <Suspense
        fallback={<p className="text-sm text-neutral-400">Завантаження...</p>}
      >
        <MonthProgressData />
      </Suspense>
    </section>
  );
}
