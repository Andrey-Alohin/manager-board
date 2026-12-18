import type { Database } from "./database.types";

export type LocationRow = Database["public"]["Tables"]["locations"]["Row"];
export type LocationInsert =
  Database["public"]["Tables"]["locations"]["Insert"];
export type LocationUpdate =
  Database["public"]["Tables"]["locations"]["Update"];

export type TurnoverRow = Database["public"]["Tables"]["turnovers"]["Row"];
export type TurnoverInsert =
  Database["public"]["Tables"]["turnovers"]["Insert"];
export type TurnoverUpdate =
  Database["public"]["Tables"]["turnovers"]["Update"];

export type ChecklistItemRow =
  Database["public"]["Tables"]["checklist_items"]["Row"];
export type ChecklistItemInsert =
  Database["public"]["Tables"]["checklist_items"]["Insert"];
export type ChecklistItemUpdate =
  Database["public"]["Tables"]["checklist_items"]["Update"];

export type ClientType = "fiz" | "fop";
export type TurnoverStatus = "new" | "in_progress" | "completed" | "rejected";

export interface TypedTurnover extends Omit<
  TurnoverRow,
  "client_type" | "status"
> {
  client_type: ClientType;
  status: TurnoverStatus;
}

export type ActionResult = { error?: string };

export type SnaphotRow = Database["public"]["Tables"]["daily_snapshots"]["Row"];
export type MonthlyPlanRow =
  Database["public"]["Tables"]["monthly_plans"]["Row"];
