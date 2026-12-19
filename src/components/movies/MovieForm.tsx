import { useMemo, useState, type FormEvent } from 'react'
import { MOVIE_GENRES, MOVIE_STATUS_LABELS, MOVIE_STATUSES, type MovieInput } from '../../types/movie'
import {
  createMovieFormValues,
  toMovieInput,
  validateMovie,
  type MovieFormValues,
} from '../../utils/movieValidation'
import { Button } from '../common/Button'
import { FormField } from '../common/FormField'

interface MovieFormProps {
  initialMovie?: MovieInput
  submitLabel: string
  onSubmit: (movie: MovieInput) => Promise<void>
  onCancel: () => void
}

export function MovieForm({ initialMovie, submitLabel, onSubmit, onCancel }: MovieFormProps) {
  const [values, setValues] = useState<MovieFormValues>(() => createMovieFormValues(initialMovie))
  const [touched, setTouched] = useState<Partial<Record<keyof MovieFormValues, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const errors = useMemo(() => validateMovie(values), [values])
  const isValid = Object.keys(errors).length === 0

  const updateValue = <Key extends keyof MovieFormValues>(key: Key, value: MovieFormValues[Key]) => {
    setValues((current) => ({ ...current, [key]: value }))
  }

  const showError = (key: keyof MovieFormValues) => touched[key] ? errors[key] : undefined
  const touch = (key: keyof MovieFormValues) => setTouched((current) => ({ ...current, [key]: true }))

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValid) return
    setIsSubmitting(true)
    await onSubmit(toMovieInput(values))
    setIsSubmitting(false)
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <FormField id="movie-title" label="Movie title" error={showError('title')}>
          <input
            id="movie-title"
            type="text"
            value={values.title}
            maxLength={81}
            autoComplete="off"
            aria-invalid={Boolean(showError('title'))}
            aria-describedby={showError('title') ? 'movie-title-error' : undefined}
            onBlur={() => touch('title')}
            onChange={(event) => updateValue('title', event.target.value)}
          />
        </FormField>

        <FormField id="release-year" label="Release year" error={showError('releaseYear')}>
          <input
            id="release-year"
            type="number"
            min="1888"
            max={new Date().getFullYear() + 2}
            value={values.releaseYear}
            aria-invalid={Boolean(showError('releaseYear'))}
            aria-describedby={showError('releaseYear') ? 'release-year-error' : undefined}
            onBlur={() => touch('releaseYear')}
            onChange={(event) => updateValue('releaseYear', event.target.value)}
          />
        </FormField>

        <FormField id="movie-genre" label="Genre" error={showError('genre')}>
          <select
            id="movie-genre"
            value={values.genre}
            aria-invalid={Boolean(showError('genre'))}
            aria-describedby={showError('genre') ? 'movie-genre-error' : undefined}
            onBlur={() => touch('genre')}
            onChange={(event) => updateValue('genre', event.target.value as MovieFormValues['genre'])}
          >
            <option value="">Choose a genre</option>
            {MOVIE_GENRES.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
          </select>
        </FormField>

        <FormField id="watch-status" label="Watch status" error={showError('status')}>
          <select
            id="watch-status"
            value={values.status}
            aria-invalid={Boolean(showError('status'))}
            aria-describedby={showError('status') ? 'watch-status-error' : undefined}
            onBlur={() => touch('status')}
            onChange={(event) => updateValue('status', event.target.value as MovieFormValues['status'])}
          >
            {MOVIE_STATUSES.map((status) => (
              <option key={status} value={status}>{MOVIE_STATUS_LABELS[status]}</option>
            ))}
          </select>
        </FormField>

        <FormField id="movie-rating" label="Rating" hint="Optional, from 0 to 10" error={showError('rating')}>
          <input
            id="movie-rating"
            type="number"
            min="0"
            max="10"
            step="0.5"
            value={values.rating}
            aria-invalid={Boolean(showError('rating'))}
            aria-describedby={showError('rating') ? 'movie-rating-error' : undefined}
            onBlur={() => touch('rating')}
            onChange={(event) => updateValue('rating', event.target.value)}
          />
        </FormField>

        <div className="form-grid__wide">
          <FormField
            id="movie-notes"
            label="Notes"
            hint={`${values.notes.length}/400 characters`}
            error={showError('notes')}
          >
            <textarea
              id="movie-notes"
              rows={5}
              value={values.notes}
              maxLength={401}
              aria-invalid={Boolean(showError('notes'))}
              aria-describedby={showError('notes') ? 'movie-notes-error' : undefined}
              onBlur={() => touch('notes')}
              onChange={(event) => updateValue('notes', event.target.value)}
            />
          </FormField>
        </div>
      </div>

      <div className="form-actions">
        <Button type="button" variant="secondary" disabled={isSubmitting} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!isValid} isLoading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
      {!isValid ? <p className="form-summary">Complete the required fields to enable submission.</p> : null}
    </form>
  )
}
