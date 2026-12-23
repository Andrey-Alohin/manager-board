import { getMonthlyPlan } from "@/entities/monthly-plans";
import { getMonthlySnapshots, getPendingEstimate } from "@/entities/snapshot";
import { SetMonthlyPlanForm } from "@/features/monthly-plan-set";
import { currentMonthStart, todayKiyv } from "@/utils/lib/month";
import { createClient } from "@/utils/supabase/server";
import { MonthProgressBar } from "./MonthProgressBar";
import { SaveSnapshotForm } from "@/features/snapeshot-save";
import { AccordionItem } from "@/shared/ui/Accordion";

export async function MonthProgressData() {
  const supabase = await createClient();
  const month = currentMonthStart();
  const today = todayKiyv();

  const [plan, snapshots, pending] = await Promise.all([
    getMonthlyPlan(supabase, month),
    getMonthlySnapshots(supabase, month),
    getPendingEstimate(supabase),
  ]);
  console.log(snapshots);
  const last = snapshots[snapshots.length - 1] ?? null;
  const forecast = last?.system_forecast ?? 0;

  if (!plan) {
    return (
      <div className="max-w-sm space-y-3 rounded-lg border border-neutral-800 p-4">
        <p className="text-sm text-neutral-300">
          Спершу задайте план на цей місяць
        </p>
        <SetMonthlyPlanForm current={null} />
      </div>
    );
  }

  const target = plan.target;
  const pct = (forecast / target) * 100;
  const withPending = forecast + pending;
  const pctWithPending = Math.round((withPending / target) * 100);
  const isStale = last !== null && last.day !== today;

  return (
    <div className="space-y-6">
      <div className="space-y-3 rounded-lg border border-neutral-800 bg-neutral-900 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-2xl font-semibold">
            {forecast}{" "}
            <span className="text-base text-neutral-400">з {target}</span>
          </p>
          <p className="text-lg">{pct.toPrecision(5)}%</p>
        </div>

        <MonthProgressBar
          target={target}
          forecast={forecast}
          pending={pending}
        />

        <div className="space-y-1 text-sm text-neutral-400">
          {pending !== 0 ? (
            <p>
              Ще потенційно від обертів у роботі:{" "}
              <b className="text-neutral-200">+{pending}</b>
              {pending > 0 && ` → разом ${withPending} (${pctWithPending}%)`}
            </p>
          ) : (
            <p>Немає заявок на прикріплення</p>
          )}
          <p>Ціль 105%: {Math.ceil(target * 1.05)}</p>
          {last === null && (
            <p className="text-amber-400">Знімків за цей місяць ще немає.</p>
          )}
          {isStale && (
            <p className="text-amber-400">
              Останній знімок за {last.day}, оновіть прогноз за сьогодні.
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <AccordionItem
          title="Прогноз системи сьогодні"
          hint={last === null || isStale ? "Потрібно оновити" : undefined}
          defaultOpen={last === null || isStale}
          group="dashboard-forms"
        >
          <SaveSnapshotForm lastValue={last?.system_forecast ?? null} />
        </AccordionItem>
        <AccordionItem
          title="План місяця"
          group="dashboard-forms"
          hint="Press me!"
        >
          <SetMonthlyPlanForm current={target} />
        </AccordionItem>
      </div>
    </div>
  );
}
