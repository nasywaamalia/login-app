import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gbbnykzgfunganjobzgo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdiYm55a3pnZnVuZ2Fuam9iemdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAyODgzNjAsImV4cCI6MjA5NTg2NDM2MH0.Ki0A6D72w-0exYTyb2dO62iQJtV7NyzxiuNizSfSzDI'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)