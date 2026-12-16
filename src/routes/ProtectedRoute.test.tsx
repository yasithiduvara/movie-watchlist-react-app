import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { useAuthStore } from '../stores/authStore'
import { ProtectedRoute } from './ProtectedRoute'

function renderRoutes() {
  return render(
    <MemoryRouter initialEntries={['/watchlist']}>
      <Routes>
        <Route path="/login" element={<h1>Sign in</h1>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/watchlist" element={<h1>Private watchlist</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    useAuthStore.setState({ session: null, error: null, isSubmitting: false })
  })

  it('redirects a signed-out visitor to login', () => {
    renderRoutes()
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  })

  it('renders protected content for an authenticated visitor', () => {
    useAuthStore.setState({ session: { email: 'demo@cinetrack.app', token: 'demo-token' } })
    renderRoutes()
    expect(screen.getByRole('heading', { name: 'Private watchlist' })).toBeInTheDocument()
  })
})
