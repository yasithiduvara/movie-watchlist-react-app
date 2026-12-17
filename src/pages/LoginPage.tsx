import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { FormField } from '../components/common/FormField'
import { StateMessage } from '../components/common/StateMessage'
import { demoCredentials } from '../services/authService'
import { useAuthStore } from '../stores/authStore'

interface LoginLocationState {
  from?: string
}

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState(false)
  const session = useAuthStore((state) => state.session)
  const login = useAuthStore((state) => state.login)
  const isSubmitting = useAuthStore((state) => state.isSubmitting)
  const authError = useAuthStore((state) => state.error)
  const clearError = useAuthStore((state) => state.clearError)
  const navigate = useNavigate()
  const location = useLocation()
  const destination = (location.state as LoginLocationState | null)?.from ?? '/watchlist'

  const errors = useMemo(() => ({
    email: !email.trim()
      ? 'Enter your email address.'
      : !/^\S+@\S+\.\S+$/.test(email)
        ? 'Enter a valid email address.'
        : '',
    password: !password
      ? 'Enter your password.'
      : password.length < 8
        ? 'Password must contain at least 8 characters.'
        : '',
  }), [email, password])
  const isValid = !errors.email && !errors.password

  useEffect(() => clearError, [clearError])

  if (session) return <Navigate to="/watchlist" replace />

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched(true)
    if (!isValid) return

    const success = await login({ email: email.trim(), password })
    if (success) navigate(destination, { replace: true })
  }

  const useDemoCredentials = () => {
    setEmail(demoCredentials.email)
    setPassword(demoCredentials.password)
    clearError()
  }

  return (
    <section className="auth-layout">
      <div className="auth-intro">
        <p className="eyebrow">Welcome back</p>
        <h1>Your watchlist is waiting.</h1>
        <p>Sign in with the demonstration account to manage the sample movie collection.</p>
        <ul>
          <li>Protected watchlist routes</li>
          <li>Session-based simulated token</li>
          <li>Automatic logout when the browser session ends</li>
        </ul>
      </div>

      <div className="auth-card">
        <h2>Sign in to CineTrack</h2>
        <p className="auth-card__lead">Use the demonstration credentials below.</p>

        {authError ? (
          <StateMessage title="Sign-in failed" tone="error"><p>{authError}</p></StateMessage>
        ) : null}

        <form onSubmit={handleSubmit} noValidate>
          <FormField id="login-email" label="Email address" error={touched ? errors.email : undefined}>
            <input
              id="login-email"
              type="email"
              autoComplete="username"
              value={email}
              aria-invalid={touched && Boolean(errors.email)}
              aria-describedby={touched && errors.email ? 'login-email-error' : undefined}
              onBlur={() => setTouched(true)}
              onChange={(event) => { setEmail(event.target.value); clearError() }}
            />
          </FormField>
          <FormField id="login-password" label="Password" error={touched ? errors.password : undefined}>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              aria-invalid={touched && Boolean(errors.password)}
              aria-describedby={touched && errors.password ? 'login-password-error' : undefined}
              onBlur={() => setTouched(true)}
              onChange={(event) => { setPassword(event.target.value); clearError() }}
            />
          </FormField>
          <Button className="auth-card__submit" type="submit" disabled={!isValid} isLoading={isSubmitting}>
            Sign in
          </Button>
        </form>

        <div className="demo-credentials">
          <p><strong>Demo email:</strong> {demoCredentials.email}</p>
          <p><strong>Demo password:</strong> {demoCredentials.password}</p>
          <Button type="button" variant="secondary" onClick={useDemoCredentials}>Fill demo credentials</Button>
        </div>
        <p className="security-note">
          This login is simulated. Do not enter a real password or confidential information.
        </p>
      </div>
    </section>
  )
}
