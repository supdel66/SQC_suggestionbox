import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ijqwfagyyirlrvsexqmo.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlqcXdmYWd5eWlybHJ2c2V4cW1vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk3MjI3NDMsImV4cCI6MjA3NTI5ODc0M30.I-SZkRD9QVy6Nb6-CBQyPgZdvjD8hAg4fUfBdW9ljh8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
