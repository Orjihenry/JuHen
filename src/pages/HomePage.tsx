import { Link } from 'react-router-dom'
import { reasons, SERVICE_RADIUS_KM, serviceAreaList, services } from '../data'
import { usePageTitle } from '../usePageTitle'

export function HomePage() {
  usePageTitle(
    'JuHen Cleaning Services | House, Office & Airbnb Cleaning',
  )
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Mount Pearl · Paradise · St. John’s</p>
            <h1>House, office, and Airbnb cleaning.</h1>
            <p className="lede">
              JuHen is a locally owned crew for houses, condos, apartments, and
              workplaces across {serviceAreaList} — about {SERVICE_RADIUS_KM}{' '}
              km. We bring the supplies. You get a price before we start.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/estimate">
                Request a quote
              </Link>
              <Link className="btn btn-ghost" to="/services">
                See services
              </Link>
            </div>
          </div>
          <aside className="hero-card">
            <p className="eyebrow gold">On a standard visit</p>
            <h2>What we actually clean</h2>
            <ul className="checklist">
              <li>
                <span className="check">✓</span>
                Kitchen counters, sinks, appliance exteriors, and floors
              </li>
              <li>
                <span className="check">✓</span>
                Bathrooms, restrooms, vanities, and high-touch surfaces
              </li>
              <li>
                <span className="check">✓</span>
                Desks, meeting rooms, and living areas
              </li>
              <li>
                <span className="check">✓</span>
                Dusting, vacuuming, mopping, and trash
              </li>
              <li>
                <span className="check">✓</span>
                Beds made if they’re stripped or you ask
              </li>
            </ul>
            <p className="hero-card-note">
              Tell us if a room or desk is off-limits. Products are safe
              around kids and pets.
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Homes, offices, and Airbnbs.</h2>
            <p className="lede">
              We work out what fits your home and how you live. The point is
              to take it off your plate, not hand you more to do.
            </p>
          </div>
          <div className="cards">
            {services.map((service) => (
              <Link
                className="card card-link"
                to={`/services#${service.slug}`}
                key={service.slug}
              >
                <div className="icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <span className="card-link-cue">
                  What’s included
                  <span className="card-link-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <p className="section-cta">
            <Link className="btn btn-ghost" to="/services">
              See all services
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How we work</p>
            <h2>You’ll know who’s coming, and what it costs.</h2>
            <p className="lede">
              We’re a small team. Most visits, it’s the same people. If
              something in the quote has to change, we say so before the
              appointment.
            </p>
          </div>
          <div className="cards">
            {reasons.map((reason) => (
              <article className="card reason-card" key={reason.title}>
                <div className="icon" aria-hidden="true">
                  {reason.icon}
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Restore when reviews are ready to show.
      <section className="section review-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Reviews</p>
            <h2>What people say after we leave.</h2>
            <p className="lede">
              Homes, offices, and turnovers in St. John’s, Mount Pearl,
              Paradise, CBS, Torbay, and Portugal Cove–St. Philip’s. Same
              checklist, same faces, a quote that doesn’t move.
            </p>
          </div>
          <ReviewCarousel />
        </div>
      </section>
      */}
    </main>
  )
}
