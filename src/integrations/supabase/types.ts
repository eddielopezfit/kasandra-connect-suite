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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      conversation_memory: {
        Row: {
          category: string
          created_at: string
          expires_at: string | null
          id: string
          lead_id: string | null
          memory_key: string
          memory_value: NonNullable<Json>
          session_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          lead_id?: string | null
          memory_key: string
          memory_value?: NonNullable<Json>
          session_id: string
        }
        Update: {
          category?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          lead_id?: string | null
          memory_key?: string
          memory_value?: NonNullable<Json>
          session_id?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          created_at: string
          id: string
          language: string
          last_message_at: string | null
          lead_id: string | null
          messages: NonNullable<Json>
          session_id: string
          turn_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language?: string
          last_message_at?: string | null
          lead_id?: string | null
          messages?: NonNullable<Json>
          session_id: string
          turn_count?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          language?: string
          last_message_at?: string | null
          lead_id?: string | null
          messages?: NonNullable<Json>
          session_id?: string
          turn_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      decision_receipts: {
        Row: {
          created_at: string
          id: string
          language: string
          lead_id: string | null
          receipt_data: NonNullable<Json>
          receipt_type: string
          session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language?: string
          lead_id?: string | null
          receipt_data?: NonNullable<Json>
          receipt_type?: string
          session_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          language?: string
          lead_id?: string | null
          receipt_data?: NonNullable<Json>
          receipt_type?: string
          session_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      event_log: {
        Row: {
          created_at: string
          event_payload: Json | null
          event_type: string
          id: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_payload?: Json | null
          event_type: string
          id?: string
          session_id: string
        }
        Update: {
          created_at?: string
          event_payload?: Json | null
          event_type?: string
          id?: string
          session_id?: string
        }
        Relationships: []
      }
      featured_listings: {
        Row: {
          address: string
          baths: number | null
          beds: number | null
          city: string
          created_at: string
          description_en: string | null
          description_es: string | null
          display_order: number
          id: string
          is_featured: boolean
          listing_url: string | null
          mls_number: string | null
          photo_urls: NonNullable<Json>
          price: number
          sold_date: string | null
          sold_price: number | null
          sqft: number | null
          state: string
          status: string
          updated_at: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          baths?: number | null
          beds?: number | null
          city?: string
          created_at?: string
          description_en?: string | null
          description_es?: string | null
          display_order?: number
          id?: string
          is_featured?: boolean
          listing_url?: string | null
          mls_number?: string | null
          photo_urls?: NonNullable<Json>
          price: number
          sold_date?: string | null
          sold_price?: number | null
          sqft?: number | null
          state?: string
          status?: string
          updated_at?: string
          zip_code?: string | null
        }
        Update: {
          address?: string
          baths?: number | null
          beds?: number | null
          city?: string
          created_at?: string
          description_en?: string | null
          description_es?: string | null
          display_order?: number
          id?: string
          is_featured?: boolean
          listing_url?: string | null
          mls_number?: string | null
          photo_urls?: NonNullable<Json>
          price?: number
          sold_date?: string | null
          sold_price?: number | null
          sqft?: number | null
          state?: string
          status?: string
          updated_at?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      guide_queue: {
        Row: {
          content_json: NonNullable<Json>
          generated_at: string | null
          guide_id: string
          id: string
          notes: string | null
          published_at: string | null
          research_context: string | null
          reviewed_at: string | null
          status: string | null
          title_en: string
          title_es: string
          topic: string
        }
        ComputedFields: never
        Insert: {
          content_json: NonNullable<Json>
          generated_at?: string | null
          guide_id: string
          id?: string
          notes?: string | null
          published_at?: string | null
          research_context?: string | null
          reviewed_at?: string | null
          status?: string | null
          title_en: string
          title_es: string
          topic: string
        }
        Update: {
          content_json?: NonNullable<Json>
          generated_at?: string | null
          guide_id?: string
          id?: string
          notes?: string | null
          published_at?: string | null
          research_context?: string | null
          reviewed_at?: string | null
          status?: string | null
          title_en?: string
          title_es?: string
          topic?: string
        }
        Relationships: []
      }
      lead_handoffs: {
        Row: {
          booking_url: string | null
          calendar_event_id: string | null
          channel: string
          contact_pref: string | null
          convo_summary_json: Json | null
          created_at: string
          delivery_status: string
          id: string
          last_error: string | null
          lead_id: string
          notification_id: string | null
          notification_provider: string | null
          notified_at: string | null
          priority: string
          reason: string | null
          recommended_next_step: string | null
          requested_slot_label: string | null
          requested_slot_start: string | null
          retry_count: number
          status: string
          summary_md: string
        }
        ComputedFields: never
        Insert: {
          booking_url?: string | null
          calendar_event_id?: string | null
          channel: string
          contact_pref?: string | null
          convo_summary_json?: Json | null
          created_at?: string
          delivery_status?: string
          id?: string
          last_error?: string | null
          lead_id: string
          notification_id?: string | null
          notification_provider?: string | null
          notified_at?: string | null
          priority: string
          reason?: string | null
          recommended_next_step?: string | null
          requested_slot_label?: string | null
          requested_slot_start?: string | null
          retry_count?: number
          status?: string
          summary_md: string
        }
        Update: {
          booking_url?: string | null
          calendar_event_id?: string | null
          channel?: string
          contact_pref?: string | null
          convo_summary_json?: Json | null
          created_at?: string
          delivery_status?: string
          id?: string
          last_error?: string | null
          lead_id?: string
          notification_id?: string | null
          notification_provider?: string | null
          notified_at?: string | null
          priority?: string
          reason?: string | null
          recommended_next_step?: string | null
          requested_slot_label?: string | null
          requested_slot_start?: string | null
          retry_count?: number
          status?: string
          summary_md?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_handoffs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_profiles: {
        Row: {
          buyer_criteria: Json | null
          condition: string | null
          created_at: string
          email: string
          email_verified: boolean | null
          ghl_contact_id: string | null
          ghl_synced_at: string | null
          id: string
          intent: string | null
          language: string | null
          lead_grade: string | null
          lead_score: number | null
          name: string | null
          phone: string | null
          phone_verified: boolean | null
          session_id: string | null
          situation: string | null
          source: string | null
          tags: string[] | null
          timeline: string | null
          updated_at: string
          utm_campaign: string | null
          utm_source: string | null
          verification_expires_at: string | null
          verification_token: string | null
        }
        ComputedFields: never
        Insert: {
          buyer_criteria?: Json | null
          condition?: string | null
          created_at?: string
          email: string
          email_verified?: boolean | null
          ghl_contact_id?: string | null
          ghl_synced_at?: string | null
          id?: string
          intent?: string | null
          language?: string | null
          lead_grade?: string | null
          lead_score?: number | null
          name?: string | null
          phone?: string | null
          phone_verified?: boolean | null
          session_id?: string | null
          situation?: string | null
          source?: string | null
          tags?: string[] | null
          timeline?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_source?: string | null
          verification_expires_at?: string | null
          verification_token?: string | null
        }
        Update: {
          buyer_criteria?: Json | null
          condition?: string | null
          created_at?: string
          email?: string
          email_verified?: boolean | null
          ghl_contact_id?: string | null
          ghl_synced_at?: string | null
          id?: string
          intent?: string | null
          language?: string | null
          lead_grade?: string | null
          lead_score?: number | null
          name?: string | null
          phone?: string | null
          phone_verified?: boolean | null
          session_id?: string | null
          situation?: string | null
          source?: string | null
          tags?: string[] | null
          timeline?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_source?: string | null
          verification_expires_at?: string | null
          verification_token?: string | null
        }
        Relationships: []
      }
      lead_reports: {
        Row: {
          created_at: string
          id: string
          lead_id: string
          report_content: Json | null
          report_markdown: string | null
          report_type: string
          requires_verification: boolean | null
          unlocked_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lead_id: string
          report_content?: Json | null
          report_markdown?: string | null
          report_type: string
          requires_verification?: boolean | null
          unlocked_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lead_id?: string
          report_content?: Json | null
          report_markdown?: string | null
          report_type?: string
          requires_verification?: boolean | null
          unlocked_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_reports_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      market_pulse: {
        Row: {
          created_at: string
          holding_cost_per_day: number
          id: string
          median_days_on_market: number
          month: string
          prep_avg: number
          sale_to_list_ratio: number
          source_links: NonNullable<Json>
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          holding_cost_per_day?: number
          id?: string
          median_days_on_market: number
          month: string
          prep_avg?: number
          sale_to_list_ratio: number
          source_links?: NonNullable<Json>
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          holding_cost_per_day?: number
          id?: string
          median_days_on_market?: number
          month?: string
          prep_avg?: number
          sale_to_list_ratio?: number
          source_links?: NonNullable<Json>
          verified_at?: string | null
        }
        Relationships: []
      }
      market_pulse_settings: {
        Row: {
          days_to_close: number
          holding_cost_per_day: number
          id: string
          last_verified_date: string | null
          market_name: string
          market_ready_prep_avg: number
          negotiation_gap: number
          scrape_log: Json | null
          source_type: string
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          days_to_close?: number
          holding_cost_per_day?: number
          id?: string
          last_verified_date?: string | null
          market_name?: string
          market_ready_prep_avg?: number
          negotiation_gap?: number
          scrape_log?: Json | null
          source_type?: string
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          days_to_close?: number
          holding_cost_per_day?: number
          id?: string
          last_verified_date?: string | null
          market_name?: string
          market_ready_prep_avg?: number
          negotiation_gap?: number
          scrape_log?: Json | null
          source_type?: string
          source_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      neighborhood_profiles: {
        Row: {
          created_at: string
          generated_at: string
          id: string
          neighborhood_name: string | null
          profile_en: NonNullable<Json>
          profile_es: NonNullable<Json>
          profile_hash: string | null
          zip_code: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          generated_at?: string
          id?: string
          neighborhood_name?: string | null
          profile_en: NonNullable<Json>
          profile_es: NonNullable<Json>
          profile_hash?: string | null
          zip_code: string
        }
        Update: {
          created_at?: string
          generated_at?: string
          id?: string
          neighborhood_name?: string | null
          profile_en?: NonNullable<Json>
          profile_es?: NonNullable<Json>
          profile_hash?: string | null
          zip_code?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          endpoint: string
          id: string
          key: string
          request_count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          endpoint: string
          id?: string
          key: string
          request_count?: number
          window_start?: string
        }
        Update: {
          endpoint?: string
          id?: string
          key?: string
          request_count?: number
          window_start?: string
        }
        Relationships: []
      }
      saved_scenarios: {
        Row: {
          created_at: string
          estimated_value: number | null
          id: string
          is_monitoring: boolean | null
          lead_id: string | null
          mortgage_balance: number | null
          results_json: NonNullable<Json>
          scenario_type: string
          updated_at: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estimated_value?: number | null
          id?: string
          is_monitoring?: boolean | null
          lead_id?: string | null
          mortgage_balance?: number | null
          results_json: NonNullable<Json>
          scenario_type?: string
          updated_at?: string
          zip_code?: string | null
        }
        Update: {
          created_at?: string
          estimated_value?: number | null
          id?: string
          is_monitoring?: boolean | null
          lead_id?: string | null
          mortgage_balance?: number | null
          results_json?: NonNullable<Json>
          scenario_type?: string
          updated_at?: string
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "saved_scenarios_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      seller_leads: {
        Row: {
          calculated_cash_offer: number | null
          calculated_listing_net: number | null
          condition: string | null
          created_at: string
          email: string
          estimated_value: string | null
          id: string
          lead_id: string | null
          name: string
          property_address: string | null
          situation: string | null
          source: string | null
          timeline: string | null
        }
        ComputedFields: never
        Insert: {
          calculated_cash_offer?: number | null
          calculated_listing_net?: number | null
          condition?: string | null
          created_at?: string
          email: string
          estimated_value?: string | null
          id?: string
          lead_id?: string | null
          name: string
          property_address?: string | null
          situation?: string | null
          source?: string | null
          timeline?: string | null
        }
        Update: {
          calculated_cash_offer?: number | null
          calculated_listing_net?: number | null
          condition?: string | null
          created_at?: string
          email?: string
          estimated_value?: string | null
          id?: string
          lead_id?: string | null
          name?: string
          property_address?: string | null
          situation?: string | null
          source?: string | null
          timeline?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "seller_leads_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      session_snapshots: {
        Row: {
          calculator_data: Json | null
          context_json: Json | null
          created_at: string | null
          guides_read: string[] | null
          id: string
          intent: string | null
          last_page: string | null
          lead_id: string | null
          primary_priority: string | null
          readiness_score: number | null
          session_id: string
          tools_used: string[] | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          calculator_data?: Json | null
          context_json?: Json | null
          created_at?: string | null
          guides_read?: string[] | null
          id?: string
          intent?: string | null
          last_page?: string | null
          lead_id?: string | null
          primary_priority?: string | null
          readiness_score?: number | null
          session_id: string
          tools_used?: string[] | null
          updated_at?: string | null
        }
        Update: {
          calculator_data?: Json | null
          context_json?: Json | null
          created_at?: string | null
          guides_read?: string[] | null
          id?: string
          intent?: string | null
          last_page?: string | null
          lead_id?: string | null
          primary_priority?: string | null
          readiness_score?: number | null
          session_id?: string
          tools_used?: string[] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      tucson_events: {
        Row: {
          category: string
          created_at: string
          description_en: string
          description_es: string
          event_date: string | null
          id: string
          month: string
          name_en: string
          name_es: string
          scraped_month: string
          season: string
          source_url: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description_en: string
          description_es: string
          event_date?: string | null
          id?: string
          month: string
          name_en: string
          name_es: string
          scraped_month: string
          season: string
          source_url?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          description_en?: string
          description_es?: string
          event_date?: string | null
          id?: string
          month?: string
          name_en?: string
          name_es?: string
          scraped_month?: string
          season?: string
          source_url?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_market_pulse_freshness: {
        Args: Record<PropertyKey, never>
        Returns: {
          current_month_label: string
          days_since_last_insert: number
          has_current_month_data: boolean
          latest_inserted_at: string
          latest_month: string
        }[]
      }
      cleanup_old_events: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_rate_limits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      invoke_refresh_market_pulse: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      invoke_sync_listings: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      monitor_market_pulse_freshness: {
        Args: Record<PropertyKey, never>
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
