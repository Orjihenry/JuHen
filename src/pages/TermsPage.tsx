import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle'

export function TermsPage() {
  usePageTitle('Terms of Use | JuHen Cleaning Services')
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Legal</p>
          <h1>Terms of Use</h1>
          <p className="lede">
            Please read these terms before using this website. By accessing
            juhencleaningservices.ca, you agree to them.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap privacy">
          <p className="privacy-updated">Last updated: 23 November 2026</p>

          <div>
            <h2>Agreement</h2>
            <p>
              These Terms of Use (the “Terms”) govern access to and use of
              the website operated by JuHen Cleaning Services (“JuHen”, “we”,
              “us”), a locally owned cleaning business based in St. John’s,
              Newfoundland and Labrador, Canada.
            </p>
            <p>
              If you do not agree to these Terms, do not use the website.
              Additional terms may apply when you request a quote, book a
              visit, or otherwise engage our services. Those terms, together
              with any written confirmation we send you, govern the cleaning
              work itself.
            </p>
          </div>

          <div>
            <h2>Information on this website</h2>
            <p>
              Content on this website is provided for general information
              about our services, service area, and how to contact us. It is
              not professional, legal, or other advice. While we aim to keep
              information current, descriptions of services, availability,
              hours, and examples may change.
            </p>
            <p>
              The website, and the information on it, is provided “as is”
              without representation, warranty, or condition of any kind,
              whether express, implied, or statutory, including as to
              accuracy, completeness, timeliness, merchantability, or fitness
              for a particular purpose, to the extent permitted by law.
            </p>
            <p>
              Use of this website is at your own risk. JuHen is not
              responsible for any loss or damage (including direct, indirect,
              special, incidental, or consequential loss) arising out of or
              related to the website, its contents, or your use of it, except
              where such limitation is prohibited by the laws of Newfoundland
              and Labrador.
            </p>
          </div>

          <div>
            <h2>Estimates and bookings</h2>
            <p>
              An estimate generated on this website is an indication of
              price based on the details you provide. It is not a binding
              offer or a confirmed booking. We may need to adjust time,
              scope, or price after we review the request or see the
              property. No service contract is formed until we confirm the
              booking with you.
            </p>
            <p>
              Submitting a form or sending email through this website does
              not require us to accept a job, travel outside our service
              area, or hold a date. We serve St. John’s, Mount Pearl,
              Paradise, and nearby communities, generally within about 40 km.
            </p>
          </div>

          <div>
            <h2>Use of content</h2>
            <p>
              All content on this website is protected by copyright and
              other intellectual property laws. The JuHen name, logo, and
              related marks are trade-marks of JuHen Cleaning Services. You
              may display, download, and print material from this website for
              non-commercial, personal purposes only, provided the material
              is not modified, its source is identified, and all copyright
              and trade-mark notices remain.
            </p>
            <p>
              You may not reproduce, republish, transmit, or incorporate the
              material into another website or product, or use it for any
              other purpose, without our prior written permission.
            </p>
          </div>

          <div>
            <h2>Acceptable use</h2>
            <p>You agree not to:</p>
            <ul className="privacy-list">
              <li>
                Use the website in a manner that is unlawful, misleading, or
                harmful, or that interferes with its operation
              </li>
              <li>
                Attempt to gain unauthorized access to our systems, or probe,
                scrape, or overload the site
              </li>
              <li>
                Submit false, defamatory, or infringing content through a
                form or other feature
              </li>
              <li>
                Misuse our contact details for unsolicited commercial
                messages unrelated to our services
              </li>
            </ul>
            <p>
              We may suspend or restrict access if we reasonably believe
              these Terms have been breached.
            </p>
          </div>

          <div>
            <h2>Electronic communications</h2>
            <p>
              The confidentiality of email and web forms is not guaranteed.
              Do not use the website to send information you would not want
              transmitted over the internet. Sending a message does not
              create a confidential or fiduciary relationship.
            </p>
          </div>

          <div>
            <h2>Third-party links</h2>
            <p>
              Links to other websites are provided for convenience only. A
              link is not an endorsement. We are not responsible for the
              content, availability, or practices of third-party sites.
            </p>
          </div>

          <div>
            <h2>Privacy</h2>
            <p>
              Personal information collected through this website is handled
              as described in our <Link to="/privacy">Privacy Policy</Link>{' '}
              and <Link to="/cookies">Cookie Policy</Link>.
            </p>
          </div>

          <div>
            <h2>Governing law</h2>
            <p>
              These Terms, and any dispute arising from the website, are
              governed by the laws of the Province of Newfoundland and
              Labrador and the federal laws of Canada applicable there,
              without regard to conflict-of-law rules. You attorn to the
              exclusive jurisdiction of the courts of Newfoundland and
              Labrador, sitting in St. John’s, except where applicable law
              gives you the right to bring a claim in another forum.
            </p>
            <p>
              Nothing in these Terms limits rights you may have under the
              laws of Newfoundland and Labrador that cannot be waived by
              agreement, including consumer-protection rights where they
              apply.
            </p>
          </div>

          <div>
            <h2>Changes</h2>
            <p>
              We may revise these Terms from time to time. The version posted
              on this website is the version in effect. Continued use of the
              website after a change constitutes acceptance of the revised
              Terms.
            </p>
          </div>

          <div>
            <h2>Contact</h2>
            <p>
              Questions about these Terms may be sent to{' '}
              <a href="mailto:hello@juhencleaningservices.ca">
                hello@juhencleaningservices.ca
              </a>{'.'}
              {/* Restore when a business line is in place: or <a href="tel:+15551203480">(555) 120-3480</a> */}
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
