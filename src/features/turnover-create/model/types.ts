import type { ClientType } from "@/types/app";

export type CreateTurnoverInput = {
  client_type: ClientType;
  phone: string;
  location_id: string;
  edrpou: string;
  category: string;
  notes: string;
  prev_month_qty: string;
  observed_qty: string;
  observed_days: string;
};
