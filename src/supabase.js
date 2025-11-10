import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://hsjlcdfkbbaxuepbppre.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhzamxjZGZrYmJheHVlcGJwcHJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4ODg4OTUsImV4cCI6MjA3NjQ2NDg5NX0.ZEgZmsdibibi1l1tE1cNjMNeUKcOd3G3hE9BouFaxTo"



// const supabaseUrl = import.meta.env.local.VITE_APP_SUPABASE_URL
// const supabaseKey = import.meta.env.local.VITE_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
