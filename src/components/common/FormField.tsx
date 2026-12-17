import type { ReactNode } from 'react'

interface FormFieldProps {
  id: string
  label: string
  children: ReactNode
  error?: string
  hint?: string
}

export function FormField({ id, label, children, error, hint }: FormFieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error ? <span className="form-field__hint">{hint}</span> : null}
      {error ? (
        <span className="form-field__error" id={`${id}-error`} role="alert">
          {error}
        </span>
      ) : null}
    </div>
  )
}
