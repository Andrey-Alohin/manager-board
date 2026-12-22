import { ROUTES } from "@/utils/config/routes";
import Link from "next/link";

type Props = { target: number; forecast: number; pending: number };

export function MonthProgressBar({ target, forecast, pending }: Props) {
  const scale = Math.max(target * 1.1);

  const at = (v: number) => `${Math.min((v / scale) * 100)}%`;

  const pct = Math.round((forecast / target) * 100);

  const color =
    pct >= 105 ? "bg-green-500" : pct >= 100 ? "bg-lime-400" : "bg-amber-400";

  return (
    <div
      role="img"
      aria-label={`Прогноз ${forecast} із ${target}, ще потенційно ${pending}`}
      className="relative w-full h-4 overflow-hidden rounded-full bg-neutral-800"
    >
      <div
        className={`absolute inset-y-0 left-0 ${color}`}
        style={{ width: `${at(forecast)}` }}
      />
      {pending !== 0 && (
        <div
          className="absolute inset-y-0 bg-neutral-500"
          style={{
            left: `${at(forecast)}`,
            width: `${(pending / scale) * 100}%`,
          }}
        >
          <Link href={`${ROUTES.turnover}?status=in_progress`}>
            <span
              className="block
          text-xs"
            >
              {Number((pending / scale) * 100).toPrecision(5)}%
            </span>
          </Link>
        </div>
      )}
      <div
        className="absolute h-full inset-y-0 w-px bg-white/70"
        style={{ left: at(target) }}
      >
        <span className="block text-xs">100%</span>
      </div>
      <div
        className="absolute h-full inset-y-0 w-px flex align-middle items-center bg-white/40"
        style={{ left: at(target * 1.05) }}
      >
        <span className="block text-xs">105%</span>
      </div>
    </div>
  );
}
