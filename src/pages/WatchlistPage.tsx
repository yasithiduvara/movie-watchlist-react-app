import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { ConfirmDialog } from '../components/common/ConfirmDialog'
import { LoadingSpinner } from '../components/common/LoadingSpinner'
import { PageHeader } from '../components/common/PageHeader'
import { StateMessage } from '../components/common/StateMessage'
import { MovieCard } from '../components/movies/MovieCard'
import { MovieFilters, type MovieFilterValues } from '../components/movies/MovieFilters'
import { useMovieStore } from '../stores/movieStore'
import type { Movie } from '../types/movie'

const defaultFilters: MovieFilterValues = {
  search: '',
  status: 'all',
  genre: 'all',
  sort: 'recent',
}

export function WatchlistPage() {
  const movies = useMovieStore((state) => state.movies)
  const isLoading = useMovieStore((state) => state.isLoading)
  const error = useMovieStore((state) => state.error)
  const operationError = useMovieStore((state) => state.operationError)
  const loadMovies = useMovieStore((state) => state.loadMovies)
  const removeMovie = useMovieStore((state) => state.removeMovie)
  const clearOperationError = useMovieStore((state) => state.clearOperationError)
  const [filters, setFilters] = useState(defaultFilters)
  const [movieToDelete, setMovieToDelete] = useState<Movie | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  const filteredMovies = useMemo(() => {
    const search = filters.search.trim().toLowerCase()
    const result = movies.filter((movie) => (
      (!search || movie.title.toLowerCase().includes(search)) &&
      (filters.status === 'all' || movie.status === filters.status) &&
      (filters.genre === 'all' || movie.genre === filters.genre)
    ))

    return result.toSorted((first, second) => {
      if (filters.sort === 'title') return first.title.localeCompare(second.title)
      if (filters.sort === 'year') return second.releaseYear - first.releaseYear
      if (filters.sort === 'rating') return (second.rating ?? -1) - (first.rating ?? -1)
      return Date.parse(second.dateAdded) - Date.parse(first.dateAdded)
    })
  }, [filters, movies])

  const confirmDelete = async () => {
    if (!movieToDelete) return
    setIsDeleting(true)
    const title = movieToDelete.title
    const success = await removeMovie(movieToDelete.id)
    setIsDeleting(false)
    if (success) {
      setMovieToDelete(null)
      setAnnouncement(`${title} was deleted from your watchlist.`)
    }
  }

  return (
    <section className="page-section">
      <PageHeader
        eyebrow="Your collection"
        title="Movie watchlist"
        description="Search, organise and update every movie you want to remember."
        actions={<Link className="button button--primary" to="/movies/new">Add a movie</Link>}
      />

      <StateMessage title="Temporary demo data" tone="info">
        <p>Changes update immediately but reset to the JSON data when this page is refreshed.</p>
      </StateMessage>

      {announcement ? (
        <StateMessage title={announcement} tone="success" action={<Button type="button" variant="ghost" onClick={() => setAnnouncement('')}>Dismiss</Button>} />
      ) : null}
      {operationError ? (
        <StateMessage title="The action could not be completed" tone="error" action={<Button type="button" variant="ghost" onClick={clearOperationError}>Dismiss</Button>}>
          <p>{operationError}</p>
        </StateMessage>
      ) : null}

      {isLoading ? <LoadingSpinner /> : null}
      {error ? (
        <StateMessage title="Could not load the watchlist" tone="error" action={<Button type="button" variant="secondary" onClick={() => loadMovies(true)}>Try again</Button>}>
          <p>{error}</p>
        </StateMessage>
      ) : null}

      {!isLoading && !error && movies.length === 0 ? (
        <StateMessage title="Your watchlist is empty" action={<Link className="button button--primary" to="/movies/new">Add your first movie</Link>}>
          <p>Create a movie record to begin building your collection.</p>
        </StateMessage>
      ) : null}

      {!isLoading && !error && movies.length > 0 ? (
        <>
          <MovieFilters
            values={filters}
            resultCount={filteredMovies.length}
            onChange={setFilters}
            onReset={() => setFilters(defaultFilters)}
          />
          {filteredMovies.length ? (
            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <MovieCard movie={movie} onDelete={setMovieToDelete} key={movie.id} />
              ))}
            </div>
          ) : (
            <StateMessage title="No movies match these filters">
              <p>Try a different title, status or genre.</p>
            </StateMessage>
          )}
        </>
      ) : null}

      <ConfirmDialog
        isOpen={Boolean(movieToDelete)}
        title={`Delete ${movieToDelete?.title ?? 'this movie'}?`}
        description="This removes the movie from the current client-side watchlist. The action cannot be undone without refreshing the page."
        isBusy={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setMovieToDelete(null)}
      />
    </section>
  )
}
