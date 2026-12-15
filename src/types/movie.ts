export const MOVIE_GENRES = [
  'Action',
  'Animation',
  'Comedy',
  'Crime',
  'Drama',
  'Fantasy',
  'Horror',
  'Science Fiction',
  'Thriller',
] as const

export const MOVIE_STATUSES = [
  'plan-to-watch',
  'watching',
  'watched',
] as const

export type MovieGenre = (typeof MOVIE_GENRES)[number]
export type MovieStatus = (typeof MOVIE_STATUSES)[number]

export interface Movie {
  id: string
  title: string
  releaseYear: number
  genre: MovieGenre
  status: MovieStatus
  rating: number | null
  notes: string
  dateAdded: string
  /** Poster path relative to the public folder, e.g. images/dune.webp */
  image?: string
}

export type MovieInput = Omit<Movie, 'id' | 'dateAdded'>

export const MOVIE_STATUS_LABELS: Record<MovieStatus, string> = {
  'plan-to-watch': 'Plan to watch',
  watching: 'Watching',
  watched: 'Watched',
}
