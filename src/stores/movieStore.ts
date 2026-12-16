import { create } from 'zustand'
import {
  createMovie as createMovieRequest,
  deleteMovie as deleteMovieRequest,
  fetchMovies,
  updateMovie as updateMovieRequest,
} from '../services/movieService'
import type { Movie, MovieInput } from '../types/movie'

interface MovieState {
  movies: Movie[]
  isLoading: boolean
  hasLoaded: boolean
  error: string | null
  operationError: string | null
  loadMovies: (force?: boolean) => Promise<void>
  addMovie: (input: MovieInput) => Promise<Movie | null>
  editMovie: (id: string, input: MovieInput) => Promise<Movie | null>
  removeMovie: (id: string) => Promise<boolean>
  clearOperationError: () => void
}

function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback
}

export const useMovieStore = create<MovieState>((set, get) => ({
  movies: [],
  isLoading: false,
  hasLoaded: false,
  error: null,
  operationError: null,

  loadMovies: async (force = false) => {
    if (!force && (get().isLoading || get().hasLoaded)) return
    set({ isLoading: true, error: null })

    try {
      const movies = await fetchMovies()
      set({ movies, isLoading: false, hasLoaded: true })
    } catch (error) {
      set({
        isLoading: false,
        hasLoaded: false,
        error: errorMessage(error, 'Could not load your watchlist.'),
      })
    }
  },

  addMovie: async (input) => {
    set({ operationError: null })
    try {
      const movie = await createMovieRequest(input)
      set((state) => ({ movies: [movie, ...state.movies] }))
      return movie
    } catch (error) {
      set({ operationError: errorMessage(error, 'Could not add the movie.') })
      return null
    }
  },

  editMovie: async (id, input) => {
    set({ operationError: null })
    const existing = get().movies.find((movie) => movie.id === id)
    if (!existing) {
      set({ operationError: 'The movie could not be found.' })
      return null
    }

    try {
      const updated = await updateMovieRequest(existing, input)
      set((state) => ({
        movies: state.movies.map((movie) => movie.id === id ? updated : movie),
      }))
      return updated
    } catch (error) {
      set({ operationError: errorMessage(error, 'Could not update the movie.') })
      return null
    }
  },

  removeMovie: async (id) => {
    set({ operationError: null })
    try {
      await deleteMovieRequest(id)
      set((state) => ({
        movies: state.movies.filter((movie) => movie.id !== id),
      }))
      return true
    } catch (error) {
      set({ operationError: errorMessage(error, 'Could not delete the movie.') })
      return false
    }
  },

  clearOperationError: () => set({ operationError: null }),
}))
