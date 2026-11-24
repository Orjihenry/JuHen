import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle'

export function CookiesPage() {
  usePageTitle('Cookie Policy | JuHen Cleaning Services')
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Legal</p>
          <h1>Cookie Policy</h1>
          <p className="lede">
            This Cookie Policy explains how JuHen Cleaning Services uses
            cookies and similar technologies on juhencleaningservices.ca, and
            how you can control them.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap privacy">
          <p className="privacy-updated">Last updated: 23 November 2026</p>

          <div>
            <h2>About this policy</h2>
            <p>
              JuHen Cleaning Services (“JuHen”, “we”, “us”) is a locally owned
              cleaning company based in St. John’s, Newfoundland and Labrador.
              This policy should be read together with our{' '}
              <Link to="/privacy">Privacy Policy</Link> and{' '}
              <Link to="/terms">Terms of Use</Link>.
            </p>
            <p>
              Personal information collected through this website is handled
              in accordance with the Personal Information Protection and
              Electronic Documents Act (Canada) (“PIPEDA”) and our Privacy
              Policy.
            </p>
          </div>

          <div>
            <h2>What cookies are</h2>
            <p>
              A cookie is a small file, often a string of information that
              assigns a unique identifier, which a website may store on your
              device. Your browser may then send that identifier back to the
              site on later visits.
            </p>
            <p>
              Similar technologies include local storage, session storage, and
              pixels. This policy covers those tools as well.
            </p>
          </div>

          <div>
            <h2>How we use cookies and similar technologies</h2>
            <p>
              We use these technologies to operate the website, remember
              functional preferences, and understand — in a limited way — how
              the site is used so we can keep it working properly.
            </p>
            <p>
              We do not currently use advertising, retargeting, or
              cross-site tracking cookies, and we do not currently run Google
              Analytics or similar marketing tags on this website. We do not
              sell browsing data.
            </p>
          </div>

          <div>
            <h2>Technologies in use</h2>
            <div className="cookie-list">
              <article className="cookie-item">
                <h3>Theme preference</h3>
                <p>
                  We store a value named <code>juhen-theme</code> in local
                  storage on your device so the site can remember whether you
                  chose light or dark appearance. This is a first-party,
                  functional setting. It is not an HTTP cookie, is not used
                  to identify you, and is not sent with quote or contact
                  forms. It remains until you change the setting or clear
                  site data.
                </p>
              </article>
              <article className="cookie-item">
                <h3>Forms and site operation</h3>
                <p>
                  When you submit a quote or contact form, your browser sends
                  the information you entered to our servers so we can email
                  our team and reply. That transmission is part of the
                  service you requested. Our hosting or email providers may
                  set a strictly necessary cookie to deliver the site or keep
                  a submission secure. Any such cookie is used only for that
                  purpose.
                </p>
              </article>
            </div>
          </div>

          <div>
            <h2>Third-party content</h2>
            <p>
              This website loads typefaces from Google Fonts. Your browser
              requests those files from Google’s servers. Google may receive
              your IP address and standard request information. We do not
              place a Google advertising cookie, and we do not control
              cookies, if any, on Google’s own domains. Google’s privacy
              practices apply to those requests.
            </p>
            <p>
              Links from this website to other sites are not covered by this
              policy. Those sites have their own cookies and privacy
              practices.
            </p>
          </div>

          <div>
            <h2>Managing cookies</h2>
            <p>
              Most browsers accept cookies by default. You may refuse or
              delete cookies and clear local storage in your browser
              settings. Blocking cookies or clearing site data may affect
              how this website functions, including whether your light or
              dark preference is remembered.
            </p>
            <p>
              If we add optional analytics or advertising cookies in future,
              we will update this policy. Where PIPEDA requires meaningful
              consent for that collection, we will obtain it before those
              tools run.
            </p>
          </div>

          <div>
            <h2>Changes</h2>
            <p>
              We may revise this Cookie Policy from time to time. The version
              posted on this website is the policy in effect.
            </p>
          </div>

          <div>
            <h2>Contact</h2>
            <p>
              Questions about cookies or similar technologies may be sent to{' '}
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
