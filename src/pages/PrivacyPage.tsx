import { Link } from 'react-router-dom'
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF } from '../data'
import { useRouteMeta } from '../usePageTitle'

export function PrivacyPage() {
  useRouteMeta('/privacy')
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <h1>Privacy Policy</h1>
          <p className="lede">
            JuHen Cleaning Services is committed to protecting the privacy of
            our customers, website visitors, and team. We collect and use
            personal information only as permitted by law, including with
            consent where required.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap privacy">
          <p className="privacy-updated">Last updated: 23 November 2026</p>

          <div>
            <h2>Our commitment</h2>
            <p>
              This Privacy Policy explains how JuHen Cleaning Services
              (“JuHen”, “we”, “us”) collects, uses, discloses, and safeguards
              personal information in the course of providing residential,
              commercial, and specialty cleaning services in St. John’s, Mount
              Pearl, Paradise, and nearby communities in Newfoundland and
              Labrador, and in operating this website.
            </p>
            <p>
              We follow the principles for the protection of personal
              information in respect of commercial activity set out in the
              Personal Information Protection and Electronic Documents Act
              (Canada) (“PIPEDA”). The amount and type of personal information
              we collect is limited to what is reasonably necessary for the
              purposes identified in this policy.
            </p>
            <p>
              If you do not consent to the collection, use, or disclosure of
              your personal information in accordance with this policy, please
              do not submit personal information to us. We may be unable to
              provide a quote, reply to a message, or book a visit without
              certain details.
            </p>
          </div>

          <div>
            <h2>Personal information we may collect</h2>
            <p>
              Personal information means information about an identifiable
              individual. It does not include certain business contact
              information used solely for employment, business, or professional
              purposes.
            </p>
            <p>Depending on how you deal with us, we may collect:</p>
            <ul className="privacy-list">
              <li>
                Contact details, including name, email address, and telephone
                number
              </li>
              <li>
                Service address, city, postal code, and related access or
                property notes
              </li>
              <li>
                Job details you provide, such as the type of clean, rooms,
                bathrooms, square footage, pets, add-ons, preferred date, and
                other notes
              </li>
              <li>
                Messages you send through our contact form, by email, or by
                phone
              </li>
              <li>
                Records of quotes, bookings, and related correspondence
              </li>
            </ul>
            <p>
              We do not collect payment card numbers through this website.
              Payment arrangements, if any, are confirmed separately after a
              quote is accepted.
            </p>
          </div>

          <div>
            <h2>How we collect personal information</h2>
            <p>
              We collect personal information by lawful and fair means.
              Wherever possible, we collect it directly from you — for example
              when you request a quote, send a message, call us, or book a
              visit.
            </p>
            <p>
              If you provide personal information about another person (for
              example, a building manager or someone who will be home for the
              visit), you must ensure that person knows you are sharing their
              details with us and has consented to that disclosure.
            </p>
          </div>

          <div>
            <h2>How we use personal information</h2>
            <p>We use personal information to:</p>
            <ul className="privacy-list">
              <li>
                Prepare estimates, communicate with you, and schedule visits
              </li>
              <li>
                Provide cleaning services in accordance with your
                instructions
              </li>
              <li>Confirm identity and service location, and prevent fraud</li>
              <li>
                Maintain records, follow up on completed work, and respond to
                questions or complaints
              </li>
              <li>Operate, maintain, and improve this website and our business</li>
              <li>
                Comply with legal, regulatory, insurance, and accounting
                obligations
              </li>
              <li>Any other purpose to which you consent</li>
            </ul>
            <p>
              We do not sell, rent, or share personal information for
              unrelated marketing by third parties.
            </p>
          </div>

          <div>
            <h2>Consent</h2>
            <p>
              Our practice is to obtain express consent before we use the
              details you submit through our quote or contact forms. Consent
              may also be given in person, in writing, by email, or by
              telephone. Consent may be implied where you initiate contact and
              volunteer personal information for a related purpose, such as
              asking us to call you back.
            </p>
            <p>
              You may withdraw consent at any time, subject to legal or
              contractual restrictions and reasonable notice. Withdrawal may
              mean we cannot continue a booking or complete work already
              arranged. There are limited circumstances in which PIPEDA
              permits collection, use, or disclosure without consent, for
              example where required by law.
            </p>
          </div>

          <div>
            <h2>Disclosure and service providers</h2>
            <p>
              We disclose personal information only as needed to provide our
              services, as described in this policy, or as required or
              authorized by law. That may include:
            </p>
            <ul className="privacy-list">
              <li>
                Members of our team who need the information to reply, quote,
                or clean
              </li>
              <li>
                Service providers who assist us with hosting, email, or similar
                administrative functions, under contractual or other means
                intended to protect the information
              </li>
              <li>
                Insurers, professional advisors, or other parties where
                required to establish, exercise, or defend legal claims, or to
                collect amounts owing
              </li>
              <li>Disclosure required by a court order or applicable law</li>
            </ul>
            <p>
              Personal information may be stored or processed by service
              providers in Canada or in other countries. Where that occurs,
              the information may be subject to the laws of those
              jurisdictions, including lawful access by foreign authorities.
            </p>
          </div>

          <div>
            <h2>Safeguards and retention</h2>
            <p>
              We treat personal information as private and confidential. We
              use organizational, physical, and technical safeguards
              appropriate to the sensitivity of the information, including
              restricted access to records and secure transmission of form
              submissions.
            </p>
            <p>
              We retain personal information only as long as necessary to
              fulfil the purposes for which it was collected, and as required
              to meet legal, accounting, insurance, or complaint-handling
              obligations. When it is no longer required, we take reasonable
              steps to destroy, delete, or anonymize it.
            </p>
          </div>

          <div>
            <h2>Access and correction</h2>
            <p>
              You may request access to the personal information we hold about
              you, and you may request a correction. We may need to verify
              your identity before we respond. Access may be refused or
              limited where the law requires or permits it — for example,
              where a record contains personal information of another person
              that cannot reasonably be severed.
            </p>
            <p>
              Please keep your contact details current so we can reach you
              about a quote or visit. Direct written requests to{' '}
              <a href="mailto:hello@juhencleaningservices.ca">
                hello@juhencleaningservices.ca
              </a>
              .
            </p>
          </div>

          <div>
            <h2>This website</h2>
            <p>
              This website may contain links to other sites that are not
              governed by this policy. We are not responsible for the privacy
              practices of those sites.
            </p>
            <p>
              We use cookies and similar technologies as described in our{' '}
              <Link to="/cookies">Cookie Policy</Link>. Use of this website
              is also subject to our <Link to="/terms">Terms of Use</Link>.
            </p>
          </div>

          <div>
            <h2>Changes</h2>
            <p>
              We may update this policy from time to time. The version posted
              on this website is the policy in effect. Collection, use, and
              disclosure of personal information will be governed by the
              version in effect at the time of the collection, use, or
              disclosure, unless applicable law requires otherwise.
            </p>
          </div>

          <div>
            <h2>Questions and complaints</h2>
            <p>
              Questions about this policy, a request for access or correction,
              or a privacy concern may be sent to{' '}
              <a href="mailto:hello@juhencleaningservices.ca">
                hello@juhencleaningservices.ca
              </a>
              {' or '}
              <a href={BUSINESS_PHONE_HREF}>{BUSINESS_PHONE}</a>
              {'. We are based in St. John’s, Newfoundland and Labrador.'}
            </p>
            <p>
              If we cannot resolve your concern, you may contact the Office of
              the Privacy Commissioner of Canada, 30 Victoria Street,
              Gatineau, QC K1A 1H3, toll-free 1-800-282-1376.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
