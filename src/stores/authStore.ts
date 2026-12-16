import { create } from 'zustand'
import {
  authenticate,
  clearStoredSession,
  readStoredSession,
  storeSession,
} from '../services/authService'
import type { AuthCredentials, AuthSession } from '../types/auth'

interface AuthState {
  session: AuthSession | null
  isSubmitting: boolean
  error: string | null
  login: (credentials: AuthCredentials) => Promise<boolean>
  logout: () => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  session: readStoredSession(),
  isSubmitting: false,
  error: null,

  login: async (credentials) => {
    set({ isSubmitting: true, error: null })
    try {
      const session = await authenticate(credentials)
      storeSession(session)
      set({ session, isSubmitting: false })
      return true
    } catch (error) {
      set({
        isSubmitting: false,
        error: error instanceof Error ? error.message : 'Could not sign in.',
      })
      return false
    }
  },

  logout: () => {
    clearStoredSession()
    set({ session: null, error: null })
  },

  clearError: () => set({ error: null }),
}))
