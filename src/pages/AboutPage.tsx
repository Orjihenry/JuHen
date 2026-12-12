import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle'

const values = [
  {
    title: 'Who’s in your home',
    copy: 'You should recognize who is in your home. If someone new is coming, we tell you first.',
  },
  {
    title: 'No surprise upsells',
    copy: 'The quote you approve is the work we do. Add-ons are optional and priced before we start.',
  },
  {
    title: 'Respect for the house',
    copy: 'We lock up, leave notes if anything needs a follow-up, and use products that are safe around kids and pets.',
  },
]

export function AboutPage() {
  usePageTitle(
    'About | JuHen Cleaning Services',
    'JuHen is a locally owned cleaning team serving St. John’s, Mount Pearl, Paradise, CBS, Torbay, and nearby.',
  )
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">About</p>
          <h1>Homes and offices that feel looked after.</h1>
          <p className="lede">
            JuHen started because busy households and businesses don’t need a franchise script.
            They need people who show up, do the work, and leave the place
            ready to live or work in. We clean in St. John’s, Mount Pearl, Paradise,
            CBS, Torbay, and nearby.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap about">
          <div className="about-copy">
            <p className="eyebrow">Our story</p>
            <h2>
              Built around how families actually live.
              <br />
              And how busy businesses are.
            </h2>
            <p className="lede">
              Houses, condos, and apartments with pets, backpacks by the door,
              and weeks that get away from you. Offices and shops that need to
              be ready before the next open.
            </p>
            <p>
              Every visit uses a written checklist you can customize. We let
              you know if we’re running late, and we never send a rotating
              crew of strangers without telling you first.
            </p>
          </div>
          <div className="about-panel">
            <h3>How booking works</h3>
            <div className="steps">
              <div className="step">
                <span className="num">1</span>
                <div>
                  <strong>Tell us about your space</strong>
                  <p>Size, pets, frequency, and any problem areas.</p>
                </div>
              </div>
              <div className="step">
                <span className="num">2</span>
                <div>
                  <strong>Get a clear estimate</strong>
                  <p>We reply with timing, price, and what’s included.</p>
                </div>
              </div>
              <div className="step">
                <span className="num">3</span>
                <div>
                  <strong>We show up and do the work.</strong>
                  <p>Same-day notes after the visit if anything needs a follow-up.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How we work</p>
            <h2>What you can count on.</h2>
          </div>
          <div className="cards three">
            {values.map((value) => (
              <article className="card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </article>
            ))}
          </div>
          <p className="section-cta">
            <Link className="btn btn-primary" to="/contact">
              Talk to the team
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
