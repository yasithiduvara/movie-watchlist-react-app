import { Link } from 'react-router-dom'
import { HeroCarousel, type HeroSlide } from '../components/common/HeroCarousel'
import { LoadingSpinner } from '../components/common/LoadingSpinner'
import { StateMessage } from '../components/common/StateMessage'
import { useAuthStore } from '../stores/authStore'
import { useMovieStore } from '../stores/movieStore'

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'dune',
    movieId: 'movie-001',
    eyebrow: 'Science Fiction · 2024',
    title: 'Dune: Part Two',
    description: 'Paul Atreides unites with the Fremen on a path of revenge. Add it to your list and track the epic from desert to throne.',
    image: 'images/dune-part-two.webp',
  },
  {
    id: 'batman',
    movieId: 'movie-004',
    eyebrow: 'Crime · 2022',
    title: 'The Batman',
    description: 'A rain-soaked detective story through the streets of Gotham. Pick up where you left off and rate it when the credits roll.',
    image: 'images/the-batman.webp',
  },
  {
    id: 'wild-robot',
    movieId: 'movie-002',
    eyebrow: 'Animation · 2024',
    title: 'The Wild Robot',
    description: 'A stranded robot learns to survive, and to care, on a wild island. Plan your next family movie night in one click.',
    image: 'images/the-wild-robot.webp',
  },
  {
    id: 'mad-max',
    movieId: 'movie-009',
    eyebrow: 'Action · 2015',
    title: 'Mad Max: Fury Road',
    description: 'Two hours of relentless practical action across the wasteland. Keep your ratings and notes for every ride worth repeating.',
    image: 'images/mad-max-fury-road.webp',
  },
]

export function HomePage() {
  const session = useAuthStore((state) => state.session)
  const movies = useMovieStore((state) => state.movies)
  const isLoading = useMovieStore((state) => state.isLoading)
  const error = useMovieStore((state) => state.error)
  const loadMovies = useMovieStore((state) => state.loadMovies)

  const counts = {
    total: movies.length,
    planned: movies.filter((movie) => movie.status === 'plan-to-watch').length,
    watching: movies.filter((movie) => movie.status === 'watching').length,
    watched: movies.filter((movie) => movie.status === 'watched').length,
  }

  return (
    <>
      <HeroCarousel slides={HERO_SLIDES} isSignedIn={Boolean(session)} />

      <section className="dashboard-strip" aria-labelledby="snapshot-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Live demo data</p>
            <h2 id="snapshot-heading">Watchlist snapshot</h2>
          </div>
          {session ? <Link className="text-link" to="/watchlist">View all movies</Link> : null}
        </div>

        {isLoading ? <LoadingSpinner label="Loading watchlist summary" /> : null}
        {error ? (
          <StateMessage
            title="The watchlist summary is unavailable"
            tone="error"
            action={<button className="button button--secondary" type="button" onClick={() => loadMovies(true)}>Try again</button>}
          >
            <p>{error}</p>
          </StateMessage>
        ) : null}
        {!isLoading && !error ? (
          <div className="stat-grid">
            <article><strong>{counts.total}</strong><span>Total movies</span></article>
            <article><strong>{counts.planned}</strong><span>Plan to watch</span></article>
            <article><strong>{counts.watching}</strong><span>Watching now</span></article>
            <article><strong>{counts.watched}</strong><span>Watched</span></article>
          </div>
        ) : null}
      </section>

      <section className="features-section" id="features" aria-labelledby="features-heading">
        <div className="section-heading section-heading--center">
          <div>
            <p className="eyebrow">Simple by design</p>
            <h2 id="features-heading">Everything needed to organise movie night</h2>
          </div>
        </div>
        <div className="feature-grid">
          <article>
            <span className="feature-icon" aria-hidden="true">＋</span>
            <h3>Build your list</h3>
            <p>Add movies with a genre, status, release year, rating and personal notes.</p>
          </article>
          <article>
            <span className="feature-icon" aria-hidden="true">⌕</span>
            <h3>Find anything quickly</h3>
            <p>Search by title, filter by status or genre and sort your results.</p>
          </article>
          <article>
            <span className="feature-icon" aria-hidden="true">★</span>
            <h3>Remember favourites</h3>
            <p>Rate watched movies and keep short notes for future recommendations.</p>
          </article>
        </div>
      </section>
    </>
  )
}
