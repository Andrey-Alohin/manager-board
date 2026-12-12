export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      checklist_items: {
        Row: {
          comment: string | null
          created_at: string
          due_at: string | null
          id: string
          is_completed: boolean
          position: number
          title: string
          turnover_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          due_at?: string | null
          id?: string
          is_completed?: boolean
          position?: number
          title: string
          turnover_id: string
          user_id?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          due_at?: string | null
          id?: string
          is_completed?: boolean
          position?: number
          title?: string
          turnover_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_items_turnover_id_fkey"
            columns: ["turnover_id"]
            isOneToOne: false
            referencedRelation: "turnovers"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_snapshots: {
        Row: {
          created_at: string
          day: string
          forecast_pct: number | null
          note: string | null
          pending_estimate: number | null
          system_forecast: number
          target: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day?: string
          forecast_pct?: never
          note?: string | null
          pending_estimate?: number | null
          system_forecast: number
          target?: number | null
          user_id?: string
        }
        Update: {
          created_at?: string
          day?: string
          forecast_pct?: never
          note?: string | null
          pending_estimate?: number | null
          system_forecast?: number
          target?: number | null
          user_id?: string
        }
        Relationships: []
      }
      locations: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          name: string
          region: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          name: string
          region?: string | null
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          name?: string
          region?: string | null
          user_id?: string
        }
        Relationships: []
      }
      monthly_plans: {
        Row: {
          month: string
          target: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          month: string
          target: number
          user_id?: string
        }
        Update: {
          month?: string
          target?: number
          user_id?: string
        }
        Relationships: []
      }
      turnovers: {
        Row: {
          actual_qty: number | null
          category: string
          client_type: string
          completed_at: string | null
          created_at: string
          edrpou: string | null
          expected_quantity: number | null
          id: string
          in_system_at: string | null
          location_id: string | null
          notes: string | null
          observed_days: number | null
          observed_qty: number | null
          phone: string | null
          prev_month_qty: number | null
          quantity: number
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actual_qty?: number | null
          category: string
          client_type: string
          completed_at?: string | null
          created_at?: string
          edrpou?: string | null
          expected_quantity?: number | null
          id?: string
          in_system_at?: string | null
          location_id?: string | null
          notes?: string | null
          observed_days?: number | null
          observed_qty?: number | null
          phone?: string | null
          prev_month_qty?: number | null
          quantity?: number
          status?: string
          user_id?: string
        }
        Update: {
          actual_qty?: number | null
          category?: string
          client_type?: string
          completed_at?: string | null
          created_at?: string
          edrpou?: string | null
          expected_quantity?: number | null
          id?: string
          in_system_at?: string | null
          location_id?: string | null
          notes?: string | null
          observed_days?: number | null
          observed_qty?: number | null
          phone?: string | null
          prev_month_qty?: number | null
          quantity?: number
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "turnovers_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      estimate_range: {
        Args: {
          p_days_left: number
          p_observed_days: number
          p_observed_qty: number
          p_prev_month_qty?: number
        }
        Returns: {
          confidence: string
          expected: number
          high: number
          low: number
        }[]
      }
      pending_estimate: { Args: Record<PropertyKey, never>; Returns: number }
      save_snapshot: {
        Args: { p_is_percent?: boolean; p_note?: string; p_value: number }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
