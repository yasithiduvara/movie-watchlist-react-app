import { useEffect } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { AppLayout } from './layouts/AppLayout'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { MovieDetailsPage } from './pages/MovieDetailsPage'
import { MovieFormPage } from './pages/MovieFormPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { WatchlistPage } from './pages/WatchlistPage'
import { ProtectedRoute } from './routes/ProtectedRoute'
import { useMovieStore } from './stores/movieStore'

function MovieDataLoader() {
  const loadMovies = useMovieStore((state) => state.loadMovies)

  useEffect(() => {
    void loadMovies()
  }, [loadMovies])

  return null
}

function App() {
  return (
    <HashRouter>
      <MovieDataLoader />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="watchlist" element={<WatchlistPage />} />
            <Route path="movies/new" element={<MovieFormPage />} />
            <Route path="movies/:movieId" element={<MovieDetailsPage />} />
            <Route path="movies/:movieId/edit" element={<MovieFormPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
