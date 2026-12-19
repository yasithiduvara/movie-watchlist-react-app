import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { MovieInput } from '../../types/movie'
import { MovieForm } from './MovieForm'

const existingMovie: MovieInput = {
  title: 'Arrival',
  releaseYear: 2016,
  genre: 'Science Fiction',
  status: 'watched',
  rating: 9,
  notes: 'Thoughtful science fiction.',
}

describe('MovieForm', () => {
  it('keeps submission disabled until required fields are valid', async () => {
    const user = userEvent.setup()
    render(<MovieForm submitLabel="Add movie" onSubmit={vi.fn()} onCancel={vi.fn()} />)
    const submitButton = screen.getByRole('button', { name: 'Add movie' })

    expect(submitButton).toBeDisabled()
    await user.type(screen.getByLabelText('Movie title'), 'Arrival')
    await user.type(screen.getByLabelText('Release year'), '2016')
    await user.selectOptions(screen.getByLabelText('Genre'), 'Science Fiction')

    expect(submitButton).toBeEnabled()
  })

  it('shows an inline field error after an invalid field is visited', async () => {
    const user = userEvent.setup()
    render(<MovieForm submitLabel="Add movie" onSubmit={vi.fn()} onCancel={vi.fn()} />)

    const titleInput = screen.getByLabelText('Movie title')
    await user.click(titleInput)
    await user.tab()

    expect(screen.getByText('Enter a movie title.')).toBeInTheDocument()
    expect(titleInput).toHaveAttribute('aria-invalid', 'true')
  })

  it('submits converted values after the form becomes valid', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<MovieForm submitLabel="Add movie" onSubmit={onSubmit} onCancel={vi.fn()} />)

    await user.type(screen.getByLabelText('Movie title'), 'Arrival')
    await user.type(screen.getByLabelText('Release year'), '2016')
    await user.selectOptions(screen.getByLabelText('Genre'), 'Science Fiction')
    await user.click(screen.getByRole('button', { name: 'Add movie' }))

    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
      title: 'Arrival',
      releaseYear: 2016,
      genre: 'Science Fiction',
      status: 'plan-to-watch',
    }))
  })

  it('pre-populates every field when editing a movie', () => {
    render(
      <MovieForm
        initialMovie={existingMovie}
        submitLabel="Save changes"
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />,
    )

    expect(screen.getByLabelText('Movie title')).toHaveValue('Arrival')
    expect(screen.getByLabelText('Release year')).toHaveValue(2016)
    expect(screen.getByLabelText('Genre')).toHaveValue('Science Fiction')
    expect(screen.getByLabelText('Watch status')).toHaveValue('watched')
    expect(screen.getByLabelText('Rating')).toHaveValue(9)
  })
})
