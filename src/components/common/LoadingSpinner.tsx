interface LoadingSpinnerProps {
  label?: string
}

export function LoadingSpinner({ label = 'Loading movies' }: LoadingSpinnerProps) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{label}…</span>
    </div>
  )
}
