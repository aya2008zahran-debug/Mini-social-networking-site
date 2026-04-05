import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bixeuobwjfnomifuptfe.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpeGV1b2J3amZub21pZnVwdGZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzMzEyMTEsImV4cCI6MjA5MDkwNzIxMX0.bbn5ePaZYakMk4fd2rdxwNNZPmQuADRNpXOwcT9V16s'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
