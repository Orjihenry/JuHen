import { ContactForm } from '../components/ContactForm'
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF } from '../data'
import { useRouteMeta } from '../usePageTitle'

export function ContactPage() {
  useRouteMeta('/contact')
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <h1>Tell us what you need.</h1>
          <p className="lede">
            We clean in St. John’s, Mount Pearl, Paradise, CBS, Torbay, and
            Portugal Cove–St. Philip’s (about 40 km from downtown St. John’s). Typical reply time is under
            one business day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="booking">
            <div className="quote-block">
              <h2>Reach JuHen</h2>
              <p>
                Call{' '}
                <a href={BUSINESS_PHONE_HREF}>{BUSINESS_PHONE}</a> for same-week
                openings, or send the form and we’ll follow up by phone or
                email.
              </p>
              <p>
                Mon–Fri 9am–5pm
                <br />
                Saturday by appointment
                <br />
                <a href={BUSINESS_PHONE_HREF}>{BUSINESS_PHONE}</a>
                <br />
                <a href="mailto:hello@juhencleaningservices.ca">
                  hello@juhencleaningservices.ca
                </a>
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
