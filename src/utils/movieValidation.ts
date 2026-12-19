import {
  MOVIE_GENRES,
  MOVIE_STATUSES,
  type MovieGenre,
  type MovieInput,
  type MovieStatus,
} from '../types/movie'

export interface MovieFormValues {
  title: string
  releaseYear: string
  genre: MovieGenre | ''
  status: MovieStatus | ''
  rating: string
  notes: string
}

export type MovieFormErrors = Partial<Record<keyof MovieFormValues, string>>

export function createMovieFormValues(movie?: MovieInput): MovieFormValues {
  return {
    title: movie?.title ?? '',
    releaseYear: movie ? String(movie.releaseYear) : '',
    genre: movie?.genre ?? '',
    status: movie?.status ?? 'plan-to-watch',
    rating: movie?.rating === null || movie?.rating === undefined
      ? ''
      : String(movie.rating),
    notes: movie?.notes ?? '',
  }
}

export function validateMovie(values: MovieFormValues): MovieFormErrors {
  const errors: MovieFormErrors = {}
  const title = values.title.trim()
  const releaseYear = Number(values.releaseYear)
  const currentYear = new Date().getFullYear()

  if (!title) {
    errors.title = 'Enter a movie title.'
  } else if (title.length < 2) {
    errors.title = 'Title must contain at least 2 characters.'
  } else if (title.length > 80) {
    errors.title = 'Title must be 80 characters or fewer.'
  }

  if (!values.releaseYear) {
    errors.releaseYear = 'Enter the release year.'
  } else if (!Number.isInteger(releaseYear) || releaseYear < 1888 || releaseYear > currentYear + 2) {
    errors.releaseYear = `Enter a whole year between 1888 and ${currentYear + 2}.`
  }

  if (!values.genre || !MOVIE_GENRES.includes(values.genre)) {
    errors.genre = 'Choose a genre.'
  }

  if (!values.status || !MOVIE_STATUSES.includes(values.status)) {
    errors.status = 'Choose a watch status.'
  }

  if (values.rating !== '') {
    const rating = Number(values.rating)
    if (!Number.isFinite(rating) || rating < 0 || rating > 10) {
      errors.rating = 'Rating must be between 0 and 10.'
    }
  }

  if (values.notes.trim().length > 400) {
    errors.notes = 'Notes must be 400 characters or fewer.'
  }

  return errors
}

export function toMovieInput(values: MovieFormValues): MovieInput {
  if (!values.genre || !values.status) {
    throw new Error('Movie form is incomplete.')
  }

  return {
    title: values.title.trim(),
    releaseYear: Number(values.releaseYear),
    genre: values.genre,
    status: values.status,
    rating: values.rating === '' ? null : Number(values.rating),
    notes: values.notes.trim(),
  }
}
