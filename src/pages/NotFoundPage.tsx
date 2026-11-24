import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle'

export function NotFoundPage() {
  usePageTitle(
    'Page not found | JuHen Cleaning Services',
    'That page is not on JuHen Cleaning Services. Head home or request a quote in St. John’s.',
    { noindex: true },
  )

  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1>That page isn’t here.</h1>
          <p className="lede">
            The link may be old, or the address was typed wrong. Try the
            homepage or send a free estimate request.
          </p>
          <p className="section-cta">
            <Link className="btn btn-primary" to="/">
              Back home
            </Link>{' '}
            <Link className="btn btn-ghost" to="/estimate">
              Request a quote
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
