import { Link } from 'react-router-dom'
import { services } from '../data'
import { usePageTitle } from '../usePageTitle'

export function ServicesPage() {
  usePageTitle(
    'Services | JuHen Cleaning Services',
    'Residential, office, Airbnb, and move-in/out cleaning in St. John’s, Mount Pearl, Paradise, CBS, Torbay, and nearby. See what’s included.',
  )
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1>Cleaning for homes, offices, and spaces in between.</h1>
          <p className="lede">
            We work in St. John’s, Mount Pearl, Paradise, CBS, Torbay, and
            nearby. Every visit uses a written list you can change. We bring
            supplies, and extras are quoted before we start.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap service-list">
          {services.map((service) => (
            <article className="service-block" key={service.slug} id={service.slug}>
              <div className="icon" aria-hidden="true">
                {service.icon}
              </div>
              <div>
                <h2>{service.title}</h2>
                <p className="lede">{service.details}</p>
                <ul className="detail-list">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap cta-band">
          <div>
            <h2>Not sure which visit you need?</h2>
            <p>
              Tell us the size of the space and the service you need. We’ll
              recommend a plan and send a clear estimate.
            </p>
          </div>
          <Link className="btn btn-primary" to="/estimate">
            Request a quote
          </Link>
        </div>
      </section>
    </main>
  )
}
