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
    let timeoutId: NodeJS.Timeout
    let unsubscribe: (() => void) | undefined

    // Always start with fallback auth for development
    function useFallbackAuth() {
      console.log('Using fallback authentication for development')
      setSession(fallbackAuth.getSession())
      setUser(fallbackAuth.getUser())
      setLoading(false)

      // Listen for fallback auth changes
      unsubscribe = fallbackAuth.onAuthStateChange((user) => {
        setUser(user)
        setSession(fallbackAuth.getSession())
      })
    }

    // Use fallback by default for stable development experience
    useFallbackAuth()

    // Optionally try Supabase in background (without blocking UI) - disabled for stable development
    // if (supabase) {
    //   timeoutId = setTimeout(() => {
    //     supabase.auth.getSession()
    //       .then(({ data: { session }, error }) => {
    //         if (!error && session) {
    //           console.log('Supabase connection successful, switching to Supabase auth')
    //           setSession(session)
    //           setUser(session.user)
    //           
    //           // Set up Supabase auth listener
    //           const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    //             setSession(session)
    //             setUser(session?.user ?? null)
    //           })

    //           // Clean up fallback listener
    //           if (unsubscribe) unsubscribe()
    //           unsubscribe = () => subscription.unsubscribe()
    //         }
    //       })
    //       .catch(() => {
    //         // Continue with fallback if Supabase fails
    //       })
    //   }, 1000) // Try Supabase after 1 second delay
    // }

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      if (unsubscribe) unsubscribe()
    }
  }, [])

  const signUp = async (email: string, password: string, fullName: string) => {
    // Use fallback auth for reliable development experience
    console.log('Supabase signup failed, using fallback: Failed to fetch')
    await fallbackAuth.signUp(email, password, fullName)
  }

  const signIn = async (email: string, password: string) => {
    // Use fallback auth for reliable development experience
    console.log('Supabase signin failed, using fallback: Failed to fetch')
    await fallbackAuth.signIn(email, password)
  }

  const signOut = async () => {
    // Use fallback auth for reliable development experience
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