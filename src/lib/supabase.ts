import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          nickname: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          nickname?: string | null
        }
        Update: {
          nickname?: string | null
        }
      }
      saju_history: {
        Row: {
          id: string
          user_id: string
          name: string
          birth_year: string
          birth_month: string
          birth_day: string
          birth_hour: string
          gender: string
          result: Record<string, unknown>
          is_bookmarked: boolean
          created_at: string
        }
        Insert: {
          user_id: string
          name: string
          birth_year: string
          birth_month: string
          birth_day: string
          birth_hour: string
          gender: string
          result: Record<string, unknown>
          is_bookmarked?: boolean
        }
        Update: {
          is_bookmarked?: boolean
        }
      }
      visitor_stats: {
        Row: {
          id: string
          visited_at: string
          user_id: string | null
        }
        Insert: {
          user_id?: string | null
        }
      }
    }
  }
}
