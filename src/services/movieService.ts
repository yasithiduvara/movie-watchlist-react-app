import type { Movie, MovieInput } from '../types/movie'

const MOVIES_URL = `${import.meta.env.BASE_URL}data/movies.json`
const SIMULATED_DELAY_MS = 250

function delay(): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, SIMULATED_DELAY_MS))
}

function isMovie(value: unknown): value is Movie {
  if (!value || typeof value !== 'object') return false

  const movie = value as Record<string, unknown>
  return (
    typeof movie.id === 'string' &&
    typeof movie.title === 'string' &&
    typeof movie.releaseYear === 'number' &&
    typeof movie.genre === 'string' &&
    typeof movie.status === 'string' &&
    (typeof movie.rating === 'number' || movie.rating === null) &&
    typeof movie.notes === 'string' &&
    typeof movie.dateAdded === 'string' &&
    (movie.image === undefined || typeof movie.image === 'string')
  )
}

export async function fetchMovies(): Promise<Movie[]> {
  const response = await fetch(MOVIES_URL)

  if (!response.ok) {
    throw new Error(`Could not load movies (HTTP ${response.status}).`)
  }

  const data: unknown = await response.json()
  if (!Array.isArray(data) || !data.every(isMovie)) {
    throw new Error('Movie data has an unexpected format.')
  }

  return data
}

export async function createMovie(input: MovieInput): Promise<Movie> {
  await delay()
  return {
    ...input,
    id: crypto.randomUUID(),
    dateAdded: new Date().toISOString(),
  }
}

export async function updateMovie(movie: Movie, input: MovieInput): Promise<Movie> {
  await delay()
  return { ...movie, ...input }
}

export async function deleteMovie(id: string): Promise<string> {
  await delay()
  if (!id) throw new Error('A movie ID is required.')
  return id
}
