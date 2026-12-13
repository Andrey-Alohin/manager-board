import { TurnoverStatus } from "@/types/app";

export const TURNOVER_STATUS_lABEL: Record<TurnoverStatus, string> = {
  new: "Новий",
  in_progress: "В роботі",
  completed: "Підкріплено",
  rejected: "Відхилено",
};

export function isTurnoverStatus(value: string): value is TurnoverStatus {
  return value in TURNOVER_STATUS_lABEL;
}
