import { createClient } from '@supabase/supabase-js'




 const supabaseUrl = import.meta.env.local.VITE_APP_SUPABASE_URL
 const supabaseKey = import.meta.env.local.VITE_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
