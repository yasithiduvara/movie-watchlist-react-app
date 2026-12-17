import type { ReactNode } from 'react'

interface StateMessageProps {
  title: string
  children?: ReactNode
  tone?: 'neutral' | 'error' | 'success' | 'info'
  action?: ReactNode
}

export function StateMessage({
  title,
  children,
  tone = 'neutral',
  action,
}: StateMessageProps) {
  const liveRole = tone === 'error' ? 'alert' : 'status'

  return (
    <section className={`state-message state-message--${tone}`} role={liveRole}>
      <div>
        <h2>{title}</h2>
        {children ? <div className="state-message__body">{children}</div> : null}
      </div>
      {action ? <div className="state-message__action">{action}</div> : null}
    </section>
  )
}
