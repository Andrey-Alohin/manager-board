import { LocationRow } from "@/types/app";
import { ReactNode } from "react";

interface LocationCardProps {
  location: LocationRow;
  actions?: ReactNode;
}

export function LocationCard({ location, actions }: LocationCardProps) {
  const { name, region, is_active } = location;
  return (
    <article className="group flex flex-col justify-between gap-4 rounded-xl border border-neutral-800 bg-neutral-900/70 p-4 transition-colors hover:border-neutral-700 hover:bg-neutral-900">
      {/* Верхня частина: назва, бейдж групи та статус */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                is_active ? "bg-emerald-500" : "bg-neutral-600"
              }`}
              title={is_active ? "Активна" : "Неактивна"}
            />
            <h3 className="truncate text-base font-medium text-neutral-100">
              {name}
            </h3>
          </div>

          {region && (
            <span className="inline-block rounded-md border border-neutral-800 bg-neutral-800/60 px-2 py-0.5 text-xs text-neutral-300">
              {region}
            </span>
          )}
        </div>

        {/* Слот для клієнтських дій (FSD: features передає сюди кнопки) */}
        {actions && (
          <div className="flex shrink-0 items-center gap-1 opacity-80 transition-opacity group-hover:opacity-100">
            {actions}
          </div>
        )}
      </div>
    </article>
  );
}
