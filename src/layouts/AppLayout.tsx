import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { useAuthStore } from '../stores/authStore'

export function AppLayout() {
  const session = useAuthStore((state) => state.session)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink className="brand" to="/" aria-label="CineTrack home">
            <span>Cine</span><span className="brand__accent">Track</span>
          </NavLink>

          <nav className="site-nav" aria-label="Primary navigation">
            <NavLink to="/" end>Home</NavLink>
            {session ? <NavLink to="/watchlist">Watchlist</NavLink> : null}
            {session ? (
              <Button type="button" variant="ghost" onClick={handleLogout}>Log out</Button>
            ) : (
              <NavLink className="nav-sign-in" to="/login">Sign in</NavLink>
            )}
          </nav>
        </div>
      </header>

      <main id="main-content" className="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <strong>CineTrack</strong>
          <p>A client-side coursework project for organising movies.</p>
        </div>
        <p>Demo data resets when the page is refreshed.</p>
      </footer>
    </div>
  )
}
