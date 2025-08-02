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
        persistSession: false, // Disable persistence to avoid refresh loops
        detectSessionInUrl: false,
        flowType: 'implicit'
      },
      global: {
        fetch: (url, options = {}) => {
          const controller = new AbortController()
          const timeoutId = setTimeout(() => controller.abort(), 5000)
          
          return fetch(url, {
            ...options,
            signal: controller.signal
          }).catch(error => {
            console.warn('Supabase fetch failed, falling back to development mode')
            throw error
          }).finally(() => {
            clearTimeout(timeoutId)
          })
        }
      }
    })
  : null

// Skip connection test to avoid startup errors
console.log('Supabase client:', supabase ? 'initialized' : 'using fallback auth')