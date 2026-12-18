import { MOVIE_GENRES, MOVIE_STATUS_LABELS, MOVIE_STATUSES, type MovieGenre, type MovieStatus } from '../../types/movie'
import { FormField } from '../common/FormField'

export type MovieSort = 'recent' | 'title' | 'year' | 'rating'

export interface MovieFilterValues {
  search: string
  status: MovieStatus | 'all'
  genre: MovieGenre | 'all'
  sort: MovieSort
}

interface MovieFiltersProps {
  values: MovieFilterValues
  resultCount: number
  onChange: (values: MovieFilterValues) => void
  onReset: () => void
}

export function MovieFilters({ values, resultCount, onChange, onReset }: MovieFiltersProps) {
  return (
    <section className="filter-panel" aria-labelledby="filter-heading">
      <div className="filter-panel__heading">
        <div>
          <h2 id="filter-heading">Find a movie</h2>
          <p>{resultCount} {resultCount === 1 ? 'result' : 'results'}</p>
        </div>
        <button className="text-link" type="button" onClick={onReset}>Reset filters</button>
      </div>
      <div className="filter-grid">
        <FormField id="movie-search" label="Search by title">
          <input
            id="movie-search"
            type="search"
            value={values.search}
            placeholder="e.g. Arrival"
            onChange={(event) => onChange({ ...values, search: event.target.value })}
          />
        </FormField>
        <FormField id="status-filter" label="Watch status">
          <select
            id="status-filter"
            value={values.status}
            onChange={(event) => onChange({ ...values, status: event.target.value as MovieFilterValues['status'] })}
          >
            <option value="all">All statuses</option>
            {MOVIE_STATUSES.map((status) => (
              <option value={status} key={status}>{MOVIE_STATUS_LABELS[status]}</option>
            ))}
          </select>
        </FormField>
        <FormField id="genre-filter" label="Genre">
          <select
            id="genre-filter"
            value={values.genre}
            onChange={(event) => onChange({ ...values, genre: event.target.value as MovieFilterValues['genre'] })}
          >
            <option value="all">All genres</option>
            {MOVIE_GENRES.map((genre) => <option value={genre} key={genre}>{genre}</option>)}
          </select>
        </FormField>
        <FormField id="sort-movies" label="Sort by">
          <select
            id="sort-movies"
            value={values.sort}
            onChange={(event) => onChange({ ...values, sort: event.target.value as MovieSort })}
          >
            <option value="recent">Recently added</option>
            <option value="title">Title A–Z</option>
            <option value="year">Release year</option>
            <option value="rating">Highest rating</option>
          </select>
        </FormField>
      </div>
    </section>
  )
}
