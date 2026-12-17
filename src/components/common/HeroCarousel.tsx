import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export interface HeroSlide {
  id: string
  movieId: string
  eyebrow: string
  title: string
  description: string
  image: string
}

interface HeroCarouselProps {
  slides: HeroSlide[]
  isSignedIn: boolean
  intervalMs?: number
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function HeroCarousel({ slides, isSignedIn, intervalMs = 6000 }: HeroCarouselProps) {
  const [active, setActive] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const count = slides.length

  const goTo = useCallback((index: number) => {
    setActive((index + count) % count)
  }, [count])

  useEffect(() => {
    if (isPaused || count < 2 || prefersReducedMotion()) return undefined
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count)
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [isPaused, count, intervalMs])

  if (count === 0) return null

  const watchlistPath = isSignedIn ? '/watchlist' : '/login'

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Featured movies"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') goTo(active - 1)
        if (event.key === 'ArrowRight') goTo(active + 1)
      }}
    >
      {slides.map((slide, index) => {
        const isActive = index === active
        return (
          <div
            key={slide.id}
            className={`hero-slide${isActive ? ' is-active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}: ${slide.title}`}
            aria-hidden={!isActive}
            inert={!isActive}
          >
            <img
              className="hero-slide__image"
              src={`${import.meta.env.BASE_URL}${slide.image}`}
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            <div className="hero-slide__inner">
              <div className="hero-slide__content">
                <p className="hero-slide__eyebrow">{slide.eyebrow}</p>
                <h1 className="hero-slide__title">{slide.title}</h1>
                <p className="hero-slide__description">{slide.description}</p>
                <div className="hero-slide__actions">
                  <Link className="button button--primary button--lg" to={watchlistPath}>
                    {isSignedIn ? 'Open my watchlist' : 'Start your watchlist'}
                  </Link>
                  <Link
                    className="play-link"
                    to={isSignedIn ? `/movies/${slide.movieId}` : '/login'}
                  >
                    <span className="play-link__icon" aria-hidden="true">▶</span>
                    View details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {count > 1 ? (
        <>
          <button
            className="hero-carousel__arrow hero-carousel__arrow--prev"
            type="button"
            aria-label="Previous slide"
            onClick={() => goTo(active - 1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            className="hero-carousel__arrow hero-carousel__arrow--next"
            type="button"
            aria-label="Next slide"
            onClick={() => goTo(active + 1)}
          >
            <span aria-hidden="true">›</span>
          </button>
          <div className="hero-carousel__dots">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`hero-carousel__dot${index === active ? ' is-active' : ''}`}
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                aria-current={index === active}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  )
}
