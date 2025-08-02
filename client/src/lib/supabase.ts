import { createClient } from '@supabase/supabase-js'

// Get environment variables - these must be set in .env file with VITE_ prefix
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

console.log('Supabase URL:', supabaseUrl ? 'Set' : 'Missing')
console.log('Supabase Anon Key:', supabaseAnonKey ? 'Set' : 'Missing')

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.')
}

// Create client with proper error handling
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: false, // Disable auto-refresh to prevent connection loops
        persistSession: true,
        detectSessionInUrl: false
      }
    })
  : null

// Only test connection if client is properly configured
if (supabase) {
  // Simple test without auto-refresh
  supabase.auth.getSession().then(({ data, error }) => {
    if (error && !error.message.includes('Failed to fetch')) {
      console.error('Supabase connection error:', error)
    }
  }).catch(() => {
    // Silently handle connection errors during development
  })
}