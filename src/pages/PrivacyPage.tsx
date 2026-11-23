import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle'

export function PrivacyPage() {
  usePageTitle('Privacy | JuHen Cleaning Services')
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Privacy</p>
          <h1>How we use what you send us.</h1>
          <p className="lede">
            Quote and contact forms ask for details so we can reply. We do not
            sell them, and we do not use them for ads.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap privacy">
          <div>
            <h2>What we collect</h2>
            <p>
              The contact form asks for your name, email, phone, and message.
              The quote form also asks for a home or workplace address, job
              details, and a preferred time. We store a theme choice in your
              browser so the site stays light or dark.
            </p>
          </div>
          <div>
            <h2>Why we ask</h2>
            <p>
              We use this information to send your message or estimate to
              JuHen, follow up by email or phone, and schedule a visit if you
              book. Address and access notes are only for finding the space and
              doing the job.
            </p>
          </div>
          <div>
            <h2>Who sees it</h2>
            <p>
              Submissions go to{' '}
              <a href="mailto:hello@juhencleaningservices.ca">
                hello@juhencleaningservices.ca
              </a>
              . The people on our team who need to reply or clean may see them.
              We do not sell, rent, or share this information for marketing.
            </p>
          </div>
          <div>
            <h2>How long we keep it</h2>
            <p>
              We keep booking and contact details as long as we need them to
              follow up, confirm a visit, or answer a question about a past
              job. You can ask us to correct or delete your information.
            </p>
          </div>
          <div>
            <h2>Ask us</h2>
            <p>
              Questions about this policy, or a request to see or remove what
              we have on file, can go to{' '}
              <a href="mailto:hello@juhencleaningservices.ca">
                hello@juhencleaningservices.ca
              </a>{' '}
              or <a href="tel:+15551203480">(555) 120-3480</a>.
            </p>
          </div>
          <p className="section-cta">
            <Link className="btn btn-ghost" to="/contact">
              Contact the team
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
