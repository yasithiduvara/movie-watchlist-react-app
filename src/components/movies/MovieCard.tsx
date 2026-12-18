import { Link } from 'react-router-dom'
import { MOVIE_STATUS_LABELS, type Movie } from '../../types/movie'
import { Button } from '../common/Button'

interface MovieCardProps {
  movie: Movie
  onDelete?: (movie: Movie) => void
}

export function MovieCard({ movie, onDelete }: MovieCardProps) {
  const initial = movie.title.charAt(0).toUpperCase()

  return (
    <article className="movie-card">
      <div className="movie-card__poster" aria-hidden="true">
        {movie.image ? (
          <img src={`${import.meta.env.BASE_URL}${movie.image}`} alt="" loading="lazy" />
        ) : (
          <span>{initial}</span>
        )}
      </div>
      <div className="movie-card__content">
        <div className="movie-card__heading">
          <div>
            <p className="movie-card__meta">{movie.releaseYear} · {movie.genre}</p>
            <h2><Link to={`/movies/${movie.id}`}>{movie.title}</Link></h2>
          </div>
          <span className={`status-badge status-badge--${movie.status}`}>
            {MOVIE_STATUS_LABELS[movie.status]}
          </span>
        </div>

        <p className="movie-card__notes">
          {movie.notes || 'No notes have been added yet.'}
        </p>

        <div className="movie-card__footer">
          <span className="rating" aria-label={movie.rating === null ? 'Not rated' : `Rated ${movie.rating} out of 10`}>
            <span aria-hidden="true">★</span> {movie.rating === null ? 'Not rated' : `${movie.rating}/10`}
          </span>
          <div className="movie-card__actions">
            <Link className="text-link" to={`/movies/${movie.id}/edit`}>Edit</Link>
            {onDelete ? (
              <Button type="button" variant="ghost" onClick={() => onDelete(movie)}>
                Delete
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
