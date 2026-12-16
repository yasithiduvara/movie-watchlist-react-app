import type { AuthCredentials, AuthSession } from '../types/auth'

const TOKEN_KEY = 'cinetrack-auth-session'
const DEMO_EMAIL = 'demo@cinetrack.app'
const DEMO_PASSWORD = 'Movies123'

function wait(): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, 300))
}

export async function authenticate(credentials: AuthCredentials): Promise<AuthSession> {
  await wait()

  if (
    credentials.email.toLowerCase() !== DEMO_EMAIL ||
    credentials.password !== DEMO_PASSWORD
  ) {
    throw new Error('Email or password is incorrect. Use the demo credentials shown below.')
  }

  return {
    email: DEMO_EMAIL,
    token: `demo-${crypto.randomUUID()}`,
  }
}

export function readStoredSession(): AuthSession | null {
  const rawSession = sessionStorage.getItem(TOKEN_KEY)
  if (!rawSession) return null

  try {
    const session: unknown = JSON.parse(rawSession)
    if (
      session &&
      typeof session === 'object' &&
      typeof (session as AuthSession).email === 'string' &&
      typeof (session as AuthSession).token === 'string'
    ) {
      return session as AuthSession
    }
  } catch {
    sessionStorage.removeItem(TOKEN_KEY)
  }

  return null
}

export function storeSession(session: AuthSession): void {
  sessionStorage.setItem(TOKEN_KEY, JSON.stringify(session))
}

export function clearStoredSession(): void {
  sessionStorage.removeItem(TOKEN_KEY)
}

export const demoCredentials = {
  email: DEMO_EMAIL,
  password: DEMO_PASSWORD,
} as const
