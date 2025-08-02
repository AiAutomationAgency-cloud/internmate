import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { fallbackAuth } from '../lib/auth-fallback'

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  signUp: (email: string, password: string, fullName: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Use Supabase if properly configured, otherwise fallback to development auth
    if (supabase) {
      // Get initial session with error handling
      supabase.auth.getSession().then(({ data: { session }, error }) => {
        if (error && !error.message.includes('Failed to fetch')) {
          console.error('Auth session error:', error)
          // Fall back to development auth on persistent errors
          useFallbackAuth()
        } else {
          setSession(session)
          setUser(session?.user ?? null)
          setLoading(false)
        }
      }).catch(() => {
        // Handle connection errors gracefully with fallback
        useFallbackAuth()
      })

      // Listen for auth changes
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      })

      return () => subscription.unsubscribe()
    } else {
      useFallbackAuth()
    }

    function useFallbackAuth() {
      console.warn('Using fallback authentication for development')
      setSession(fallbackAuth.getSession())
      setUser(fallbackAuth.getUser())
      setLoading(false)

      // Listen for fallback auth changes
      const unsubscribe = fallbackAuth.onAuthStateChange((user) => {
        setUser(user)
        setSession(fallbackAuth.getSession())
      })

      return unsubscribe
    }
  }, [])

  const signUp = async (email: string, password: string, fullName: string) => {
    if (supabase) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      })
      if (error) {
        console.warn('Supabase signup failed, using fallback:', error.message)
        await fallbackAuth.signUp(email, password, fullName)
      }
    } else {
      await fallbackAuth.signUp(email, password, fullName)
    }
  }

  const signIn = async (email: string, password: string) => {
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) {
        console.warn('Supabase signin failed, using fallback:', error.message)
        await fallbackAuth.signIn(email, password)
      }
    } else {
      await fallbackAuth.signIn(email, password)
    }
  }

  const signOut = async () => {
    if (supabase) {
      const { error } = await supabase.auth.signOut()
      if (error) {
        console.warn('Supabase signout failed, using fallback:', error.message)
      }
    }
    await fallbackAuth.signOut()
  }

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}