import { describe, expect, it } from 'vitest'
import {
  createMovieFormValues,
  toMovieInput,
  validateMovie,
  type MovieFormValues,
} from './movieValidation'

const validValues: MovieFormValues = {
  title: 'Arrival',
  releaseYear: '2016',
  genre: 'Science Fiction',
  status: 'watched',
  rating: '9',
  notes: 'Thoughtful science fiction.',
}

describe('movie validation', () => {
  it('accepts a complete valid movie', () => {
    expect(validateMovie(validValues)).toEqual({})
  })

  it('returns field-level errors for missing required values', () => {
    const errors = validateMovie(createMovieFormValues())

    expect(errors.title).toMatch(/title/i)
    expect(errors.releaseYear).toMatch(/release year/i)
    expect(errors.genre).toMatch(/genre/i)
  })

  it('rejects invalid year, rating and overlong notes', () => {
    const errors = validateMovie({
      ...validValues,
      releaseYear: '1800',
      rating: '11',
      notes: 'x'.repeat(401),
    })

    expect(errors.releaseYear).toMatch(/1888/i)
    expect(errors.rating).toMatch(/between 0 and 10/i)
    expect(errors.notes).toMatch(/400/i)
  })

  it('converts form strings into a trimmed typed movie input', () => {
    expect(toMovieInput({ ...validValues, title: '  Arrival  ' })).toEqual({
      title: 'Arrival',
      releaseYear: 2016,
      genre: 'Science Fiction',
      status: 'watched',
      rating: 9,
      notes: 'Thoughtful science fiction.',
    })
  })
})
