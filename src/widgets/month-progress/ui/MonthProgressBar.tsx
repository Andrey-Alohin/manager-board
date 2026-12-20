type Props = { target: number; forecast: number; pending: number };

export function MonthProgressBar({ target, forecast, pending }: Props) {
  const scale = Math.max(target * 1.1, forecast + pending);

  const at = (v: number) => `${(Math.min((v / scale) * 100), 100)}%`;

  const pct = Math.round((forecast / target) * 100);

  const color =
    pct >= 105 ? "bg-green-500" : pct >= 100 ? "bg-lime-400" : "bg-amber-400";

  return (
    <div
      role="img"
      aria-label={`Прогноз ${forecast} із ${target}, ще потенційно ${pending}`}
      className="relative h-4 overflow-hidden rounded-full bg-neutral-800"
    >
      <div
        className={`absolute inset-y-0 left-0 ${color}`}
        style={{ width: at(forecast) }}
      />
      <div
        className="absolute inset-y-0 bg-neutral-500"
        style={{ left: at(forecast), width: `${(pending / scale) * 100}%` }}
      />
      <div
        className="absolute inset-y-0 w-px bg-white/70"
        style={{ left: at(target) }}
      />
      <div
        className="absolute inset-y-0 w-px bg-white/40"
        style={{ left: at(target * 1.05) }}
      />
    </div>
  );
}
