import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchMovies } from './movieService'
import type { Movie } from '../types/movie'

const movie: Movie = {
  id: 'movie-test',
  title: 'Arrival',
  releaseYear: 2016,
  genre: 'Science Fiction',
  status: 'watched',
  rating: 9,
  notes: 'Test notes',
  dateAdded: '2026-11-01T00:00:00.000Z',
}

afterEach(() => vi.unstubAllGlobals())

describe('movie service', () => {
  it('returns typed movie data after a successful request', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue([movie]),
    }))

    await expect(fetchMovies()).resolves.toEqual([movie])
    expect(fetch).toHaveBeenCalledOnce()
  })

  it('throws a useful error when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))

    await expect(fetchMovies()).rejects.toThrow('HTTP 404')
  })

  it('rejects malformed JSON records', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue([{ title: 'Missing fields' }]),
    }))

    await expect(fetchMovies()).rejects.toThrow('unexpected format')
  })
})
