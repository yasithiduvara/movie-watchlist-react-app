import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { ConfirmDialog } from '../components/common/ConfirmDialog'
import { LoadingSpinner } from '../components/common/LoadingSpinner'
import { PageHeader } from '../components/common/PageHeader'
import { StateMessage } from '../components/common/StateMessage'
import { useMovieStore } from '../stores/movieStore'
import { MOVIE_STATUS_LABELS } from '../types/movie'

export function MovieDetailsPage() {
  const { movieId } = useParams()
  const navigate = useNavigate()
  const movies = useMovieStore((state) => state.movies)
  const isLoading = useMovieStore((state) => state.isLoading)
  const error = useMovieStore((state) => state.error)
  const operationError = useMovieStore((state) => state.operationError)
  const removeMovie = useMovieStore((state) => state.removeMovie)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const movie = movies.find((item) => item.id === movieId)

  if (isLoading) return <LoadingSpinner label="Loading movie details" />
  if (error) return <StateMessage title="Could not load this movie" tone="error"><p>{error}</p></StateMessage>
  if (!movie) {
    return (
      <section className="page-section">
        <StateMessage title="Movie not found" action={<Link className="button button--primary" to="/watchlist">Back to watchlist</Link>}>
          <p>This movie may have been removed or the address may be incorrect.</p>
        </StateMessage>
      </section>
    )
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    const success = await removeMovie(movie.id)
    setIsDeleting(false)
    if (success) navigate('/watchlist', { replace: true })
  }

  return (
    <section className="page-section">
      <Link className="back-link" to="/watchlist">← Back to watchlist</Link>
      <PageHeader
        eyebrow={`${movie.releaseYear} · ${movie.genre}`}
        title={movie.title}
        description="Review the movie information or update its place in your watchlist."
        actions={
          <>
            <Link className="button button--secondary" to={`/movies/${movie.id}/edit`}>Edit movie</Link>
            <Button type="button" variant="danger" onClick={() => setShowDeleteDialog(true)}>Delete</Button>
          </>
        }
      />

      {operationError ? <StateMessage title="Could not delete the movie" tone="error"><p>{operationError}</p></StateMessage> : null}

      <article className="movie-details">
        <div className="movie-details__poster" aria-hidden="true">
          {movie.image ? (
            <img src={`${import.meta.env.BASE_URL}${movie.image}`} alt="" />
          ) : (
            <span>{movie.title.charAt(0)}</span>
          )}
        </div>
        <div className="movie-details__content">
          <dl className="details-list">
            <div><dt>Status</dt><dd><span className={`status-badge status-badge--${movie.status}`}>{MOVIE_STATUS_LABELS[movie.status]}</span></dd></div>
            <div><dt>Genre</dt><dd>{movie.genre}</dd></div>
            <div><dt>Release year</dt><dd>{movie.releaseYear}</dd></div>
            <div><dt>Rating</dt><dd>{movie.rating === null ? 'Not rated' : `${movie.rating} out of 10`}</dd></div>
            <div><dt>Date added</dt><dd>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(new Date(movie.dateAdded))}</dd></div>
          </dl>
          <section className="notes-panel" aria-labelledby="notes-heading">
            <h2 id="notes-heading">Personal notes</h2>
            <p>{movie.notes || 'No notes have been added for this movie.'}</p>
          </section>
        </div>
      </article>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title={`Delete ${movie.title}?`}
        description="This removes the movie from the current watchlist. The change resets after a full page refresh."
        isBusy={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </section>
  )
}
