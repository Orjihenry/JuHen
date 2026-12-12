import { ContactForm } from '../components/ContactForm'
import { usePageTitle } from '../usePageTitle'

export function ContactPage() {
  usePageTitle(
    'Contact | JuHen Cleaning Services',
    'Email JuHen Cleaning Services. We serve St. John’s, Mount Pearl, Paradise, CBS, Torbay, and nearby, and usually reply within one business day.',
  )
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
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
              <p className="eyebrow gold">Free estimate</p>
              <h2>Reach JuHen</h2>
              <p>
                {/* Restore when a business line is in place.
                Call{' '}
                <a href="tel:+15551203480">(555) 120-3480</a> for same-week
                openings, or send the form and we’ll follow up by phone or
                email.
                */}
                Send the form and we’ll follow up by email.
              </p>
              <p>
                Mon–Fri 9am–5pm
                <br />
                Saturday by appointment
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
