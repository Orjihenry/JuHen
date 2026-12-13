import { EstimateForm } from '../components/EstimateForm'
import { useRouteMeta } from '../usePageTitle'

export function Estimate() {
  useRouteMeta('/estimate')
  return (
    <main>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Estimate</p>
          <h1>Get a free estimate</h1>
          <p className="lede">
            Tell us about the job, pick a time, and leave your contact
            details. We’ll send a clear estimate.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <EstimateForm />
        </div>
      </section>
    </main>
  )
}
