import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL!
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

export type Application = {
  id: string
  full_name: string
  age: number
  location: string
  languages: string
  email: string
  phone: string
  project_link: string
  project_description: string
  why_hire_reason: string
  passport_pictures: string[]
  status: 'Under Review' | 'Accepted' | 'Rejected'
  created_at: string
  updated_at: string
}