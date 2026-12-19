import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { LoadingSpinner } from '../components/common/LoadingSpinner'
import { PageHeader } from '../components/common/PageHeader'
import { StateMessage } from '../components/common/StateMessage'
import { MovieForm } from '../components/movies/MovieForm'
import { useMovieStore } from '../stores/movieStore'
import type { MovieInput } from '../types/movie'

export function MovieFormPage() {
  const { movieId } = useParams()
  const navigate = useNavigate()
  const movies = useMovieStore((state) => state.movies)
  const isLoading = useMovieStore((state) => state.isLoading)
  const operationError = useMovieStore((state) => state.operationError)
  const addMovie = useMovieStore((state) => state.addMovie)
  const editMovie = useMovieStore((state) => state.editMovie)
  const clearOperationError = useMovieStore((state) => state.clearOperationError)
  const existingMovie = movieId ? movies.find((movie) => movie.id === movieId) : undefined
  const isEditing = Boolean(movieId)

  useEffect(() => {
    clearOperationError()
    return clearOperationError
  }, [clearOperationError])

  if (isLoading) return <LoadingSpinner label="Preparing movie form" />
  if (isEditing && !existingMovie) {
    return (
      <section className="page-section">
        <StateMessage title="Movie not found" action={<Link className="button button--primary" to="/watchlist">Back to watchlist</Link>}>
          <p>The movie you tried to edit does not exist.</p>
        </StateMessage>
      </section>
    )
  }

  const handleSubmit = async (input: MovieInput) => {
    const savedMovie = existingMovie
      ? await editMovie(existingMovie.id, input)
      : await addMovie(input)

    if (savedMovie) navigate(`/movies/${savedMovie.id}`)
  }

  return (
    <section className="page-section page-section--narrow">
      <Link className="back-link" to={existingMovie ? `/movies/${existingMovie.id}` : '/watchlist'}>
        ← {existingMovie ? 'Back to movie' : 'Back to watchlist'}
      </Link>
      <PageHeader
        eyebrow={isEditing ? 'Update your collection' : 'Grow your collection'}
        title={isEditing ? `Edit ${existingMovie?.title}` : 'Add a movie'}
        description={isEditing
          ? 'The form is pre-populated with the current movie information.'
          : 'Enter the details below. Required fields are clearly labelled.'}
      />

      {operationError ? <StateMessage title="Could not save the movie" tone="error"><p>{operationError}</p></StateMessage> : null}

      <MovieForm
        initialMovie={existingMovie}
        submitLabel={isEditing ? 'Save changes' : 'Add to watchlist'}
        onSubmit={handleSubmit}
        onCancel={() => navigate(existingMovie ? `/movies/${existingMovie.id}` : '/watchlist')}
      />
    </section>
  )
}
