import { Link } from 'react-router-dom'
import { StateMessage } from '../components/common/StateMessage'

export function NotFoundPage() {
  return (
    <section className="page-section not-found-page">
      <p className="not-found-page__code">404</p>
      <StateMessage title="This page is not on the programme" action={<Link className="button button--primary" to="/">Return home</Link>}>
        <p>Check the address or use the button to return to CineTrack.</p>
      </StateMessage>
    </section>
  )
}
