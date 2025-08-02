// Fallback authentication system for development when Supabase is not available
import { User, Session } from '@supabase/supabase-js'

// Mock user for development
const mockUser: User = {
  id: 'dev-user-123',
  email: 'dev@careerboost.com',
  app_metadata: {},
  user_metadata: { full_name: 'Development User' },
  aud: 'authenticated',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  confirmed_at: new Date().toISOString(),
  last_sign_in_at: new Date().toISOString(),
  role: 'authenticated'
}

// Mock session for development
const mockSession: Session = {
  access_token: 'dev-access-token',
  refresh_token: 'dev-refresh-token',
  expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) + 3600,
  token_type: 'bearer',
  user: mockUser
}

export class FallbackAuth {
  private currentUser: User | null = null
  private currentSession: Session | null = null
  private listeners: Array<(user: User | null) => void> = []

  async signUp(email: string, password: string, fullName: string): Promise<void> {
    console.log('Development mode: Mock user signup')
    this.currentUser = { ...mockUser, email, user_metadata: { full_name: fullName } }
    this.currentSession = { ...mockSession, user: this.currentUser }
    this.notifyListeners()
  }

  async signIn(email: string, password: string): Promise<void> {
    console.log('Development mode: Mock user signin')
    this.currentUser = { ...mockUser, email }
    this.currentSession = { ...mockSession, user: this.currentUser }
    this.notifyListeners()
  }

  async signOut(): Promise<void> {
    console.log('Development mode: Mock user signout')
    this.currentUser = null
    this.currentSession = null
    this.notifyListeners()
  }

  getUser(): User | null {
    return this.currentUser
  }

  getSession(): Session | null {
    return this.currentSession
  }

  onAuthStateChange(callback: (user: User | null) => void): () => void {
    this.listeners.push(callback)
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback)
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.currentUser))
  }
}

export const fallbackAuth = new FallbackAuth()