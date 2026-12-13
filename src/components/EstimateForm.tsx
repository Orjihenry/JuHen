import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  CITY_MESSAGE,
  isAwayPostalCode,
  isOutsideServiceArea,
  isServiceAreaCity,
  outsideServiceAreaMessage,
  POSTAL_AREA_MESSAGE,
  serviceCitySuggestions,
  services,
} from '../data'
import { propertyConditionOptions } from '../cleaningRates'
import {
  addonOptions,
  bathroomOptions,
  bedroomOptions,
  cleaningTypeOptions,
  emptyEstimateValues,
  isWorkplaceService,
  money,
  officeSpaceOptions,
  petOptions,
  quoteEstimate,
  restroomOptions,
  squareFootageGroups,
  squareFootageOptions,
  timeWindowOptions,
  toggleAddon,
  type EstimateValues,
} from '../estimatePricing'
import {
  ApiValidationError,
  applyPhoneValidity,
  applyPostalValidity,
  formFieldName,
  showError,
  showSuccess,
} from '../alerts'
import { submitEstimate } from '../submitEstimate'
import {
  DateCalendar,
  earliestVisitDate,
  type DateCalendarHandle,
} from './DateCalendar'
import { PlanSummary } from './PlanSummary'
import { STEPS } from './estimateSteps'

function isVisibleField(
  field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
) {
  if (field.disabled) {
    return false
  }

  if (field.getAttribute('aria-hidden') === 'true') {
    return false
  }

  if (field.closest('[aria-hidden="true"], .visually-hidden')) {
    return false
  }

  if (field.classList.contains('visually-hidden') || field.tabIndex < 0) {
    return false
  }

  return true
}

export function EstimateForm() {
  const [step, setStep] = useState(0)
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [dateError, setDateError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [honeypot, setHoneypot] = useState('')
  const [privacyConsent, setPrivacyConsent] = useState(false)
  const [values, setValues] = useState<EstimateValues>(emptyEstimateValues)
  const calendarRef = useRef<DateCalendarHandle>(null)
  const lastStep = STEPS.length - 1
  const current = STEPS[step]
  const quote = quoteEstimate(values)
  const workplace = isWorkplaceService(values.service)
  const earliestDate = earliestVisitDate()

  function clearFieldError(name: string) {
    setFieldErrors((current) => {
      if (!current[name]) {
        return current
      }

      const next = { ...current }
      delete next[name]
      return next
    })
  }

  function onFieldChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target
    event.target.setCustomValidity('')
    clearFieldError(name)
    setValues((currentValues) => {
      if (name !== 'service') {
        return {
          ...currentValues,
          [name]: value,
        }
      }

      const nextWorkplace = isWorkplaceService(value)

      return {
        ...currentValues,
        service: value,
        bedrooms: nextWorkplace ? '' : currentValues.bedrooms,
        officeSpace: nextWorkplace ? currentValues.officeSpace : '',
        bathrooms: nextWorkplace ? '' : currentValues.bathrooms,
      }
    })
  }

  function onAddonToggle(id: string) {
    setValues((currentValues) => ({
      ...currentValues,
      addons: toggleAddon(currentValues.addons, id),
    }))
  }

  function fieldsAreValid(form: HTMLFormElement) {
    const panel = form.querySelector<HTMLElement>(`[data-step-panel="${step}"]`)

    if (!panel) {
      return true
    }

    if (step === 1) {
      if (!values.preferredDate) {
        setDateError('Please choose a preferred date.')
        calendarRef.current?.focus()
        return false
      }

      if (values.preferredDate < earliestDate) {
        setDateError('Same-day visits aren’t available. Pick a later date.')
        calendarRef.current?.focus()
        return false
      }

      setDateError('')
    }

    const fields = panel.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >('input, select, textarea')

    for (const field of fields) {
      if (!isVisibleField(field)) {
        continue
      }

      if (field instanceof HTMLInputElement) {
        if (field.name === 'phone') {
          applyPhoneValidity(field)
        }

        if (field.name === 'postalCode') {
          applyPostalValidity(field)

          if (
            field.value.trim() !== '' &&
            !field.validationMessage &&
            isAwayPostalCode(field.value)
          ) {
            field.setCustomValidity(POSTAL_AREA_MESSAGE)
          }
        }

        if (field.name === 'city') {
          field.setCustomValidity(
            field.value.trim() === '' || isServiceAreaCity(field.value)
              ? ''
              : CITY_MESSAGE,
          )
        }
      }

      if (!field.checkValidity()) {
        if (field instanceof HTMLInputElement && field.validationMessage) {
          setFieldErrors((current) => ({
            ...current,
            [field.name]: field.validationMessage,
          }))
        }

        field.reportValidity()
        return false
      }
    }

    return true
  }

  function goBack() {
    setDateError('')
    setStep((currentStep) => Math.max(0, currentStep - 1))
  }

  function startAnother() {
    setValues(emptyEstimateValues)
    setSent(false)
    setSubmitting(false)
    setDateError('')
    setFieldErrors({})
    setHoneypot('')
    setPrivacyConsent(false)
    setStep(0)
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (sent || submitting) {
      return
    }

    const form = event.currentTarget

    if (!fieldsAreValid(form)) {
      return
    }

    if (step < lastStep) {
      setStep((currentStep) => currentStep + 1)
      return
    }

    setSubmitting(true)
    setSent(false)
    setFieldErrors({})

    try {
      await submitEstimate(values, honeypot, privacyConsent)
      setSent(true)
      await showSuccess(
        'Request sent',
        'Thanks — we received your estimate request and will follow up shortly.',
      )
    } catch (error) {
      setSent(false)

      if (error instanceof ApiValidationError) {
        const nextErrors: Record<string, string> = {}

        for (const [key, message] of Object.entries(error.fields)) {
          const name = formFieldName(key)
          nextErrors[name] = message
          const field = form.elements.namedItem(name)

          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLSelectElement ||
            field instanceof HTMLTextAreaElement
          ) {
            field.setCustomValidity(message)
          }
        }

        setStep(lastStep)
        setFieldErrors(nextErrors)
        await showError('Please check the form', error.message)
        form.reportValidity()
      } else {
        await showError(
          'Request not sent',
          'We could not send your request. Please try again or call us.',
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="booking estimate-booking">
      <PlanSummary values={values} quote={quote} step={step} sent={sent} />

      <form className="form" onSubmit={onSubmit} noValidate>
        {sent ? (
          <div className="form-progress">
            <p className="form-step">Request sent</p>
            <h3>Thanks — we’ll be in touch</h3>
            <p className="muted">
              We received your estimate request and will follow up shortly.
            </p>
          </div>
        ) : (
          <div className="form-progress">
            <p className="form-step">
              Step {step + 1} of {STEPS.length}
            </p>
            <h3>{current.heading}</h3>
            <p className="muted">{current.copy}</p>
          </div>
        )}

        <fieldset
          className="form-panel"
          data-step-panel="0"
          hidden={sent || step !== 0}
        >
          <legend className="visually-hidden">Cleaning job details</legend>
          <div className="form-row">
            <label>
              Service *
              <select
                name="service"
                required
                value={values.service}
                onChange={onFieldChange}
              >
                <option value="" disabled>
                  Choose an option
                </option>
                {services.map((service) => (
                  <option value={service.slug} key={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Type of cleaning *
              <select
                name="cleaningType"
                required
                value={values.cleaningType}
                onChange={onFieldChange}
              >
                <option value="" disabled>
                  Choose an option
                </option>
                {cleaningTypeOptions.map((option) => (
                  <option value={option.value} key={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="form-row">
            {workplace ? (
              <label>
                Office space *
                <select
                  name="officeSpace"
                  required
                  value={values.officeSpace}
                  onChange={onFieldChange}
                >
                  <option value="" disabled>
                    Choose an option
                  </option>
                  {officeSpaceOptions.map((option) => (
                    <option value={option.value} key={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <label>
                Bedrooms *
                <select
                  name="bedrooms"
                  required
                  value={values.bedrooms}
                  onChange={onFieldChange}
                >
                  <option value="" disabled>
                    Choose an option
                  </option>
                  {bedroomOptions.map((option) => (
                    <option value={option.value} key={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label>
              {workplace ? 'Restrooms *' : 'Bathrooms *'}
              <select
                name="bathrooms"
                required
                value={values.bathrooms}
                onChange={onFieldChange}
              >
                <option value="" disabled>
                  Choose an option
                </option>
                {(workplace ? restroomOptions : bathroomOptions).map((option) => (
                  <option value={option.value} key={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {workplace ? null : (
            <label>
              How’s the home looking?
              <select
                name="propertyCondition"
                value={values.propertyCondition}
                onChange={onFieldChange}
              >
                {propertyConditionOptions.map((option) => (
                  <option value={option.value} key={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="form-row">
            <label>
              Floor area *
              <select
                name="squareFootage"
                required
                value={values.squareFootage}
                onChange={onFieldChange}
              >
                <option value="" disabled>
                  Choose an option
                </option>
                {squareFootageGroups.map((group) => (
                  <optgroup label={group} key={group}>
                    {squareFootageOptions
                      .filter((option) => option.group === group)
                      .map((option) => (
                        <option value={option.value} key={option.value}>
                          {option.label}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label>
              {workplace ? 'Pets on site *' : 'Pets in the home *'}
              <select
                name="pets"
                required
                value={values.pets}
                onChange={onFieldChange}
              >
                <option value="" disabled>
                  Choose an option
                </option>
                {petOptions.map((option) => (
                  <option value={option.value} key={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="addon-field">
            <div className="addon-head">
              <p className="calendar-label">Add-ons</p>
              <p className="addon-more">Scroll for more</p>
            </div>
            <div className="addon-scroll">
              <div className="addon-grid">
              {addonOptions.map((addon) => {
                const selected = values.addons.includes(addon.id)

                return (
                  <label
                    className={selected ? 'addon-tile is-selected' : 'addon-tile'}
                    key={addon.id}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => onAddonToggle(addon.id)}
                    />
                    <span>{addon.label}</span>
                    <span className="addon-price">{money(addon.fee)}</span>
                  </label>
                )
              })}
              </div>
            </div>
          </div>
          <label>
            Additional info
            <textarea
              name="additionalInfo"
              value={values.additionalInfo}
              onChange={onFieldChange}
              rows={4}
              placeholder="Access notes, supplies to avoid, or anything else we should know"
            />
          </label>
        </fieldset>

        <fieldset
          className="form-panel"
          data-step-panel="1"
          hidden={sent || step !== 1}
        >
          <legend className="visually-hidden">Preferred date and time</legend>
          <div className="calendar-field">
            <p className="calendar-label" id="preferred-date-label">
              Preferred date *
            </p>
            <DateCalendar
              ref={calendarRef}
              value={values.preferredDate}
              min={earliestDate}
              invalid={Boolean(dateError)}
              labelledBy="preferred-date-label"
              describedBy={
                dateError ? 'preferred-date-error' : 'preferred-date-hint'
              }
              onChange={(preferredDate) => {
                setDateError('')
                setValues((currentValues) => ({
                  ...currentValues,
                  preferredDate,
                }))
              }}
            />
            {dateError ? (
              <p className="form-error" id="preferred-date-error" role="alert">
                {dateError}
              </p>
            ) : (
              <p className="form-hint" id="preferred-date-hint">
                Same-day visits aren’t available. Weekends are fine.
              </p>
            )}
          </div>
          <label>
            Time window *
            <select
              name="timeWindow"
              required
              value={values.timeWindow}
              onChange={onFieldChange}
            >
              <option value="" disabled>
                Choose an option
              </option>
              {timeWindowOptions.map((option) => (
                <option value={option.value} key={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </fieldset>

        <fieldset
          className="form-panel"
          data-step-panel="2"
          hidden={sent || step !== 2}
        >
          <legend className="visually-hidden">Contact details</legend>
          <div className="form-row">
            <label>
              First name *
              <input
                name="firstName"
                type="text"
                required
                autoComplete="given-name"
                value={values.firstName}
                onChange={onFieldChange}
              />
            </label>
            <label>
              Last name *
              <input
                name="lastName"
                type="text"
                required
                autoComplete="family-name"
                value={values.lastName}
                onChange={onFieldChange}
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Email *
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                value={values.email}
                aria-invalid={fieldErrors.email ? true : undefined}
                onChange={onFieldChange}
              />
              {fieldErrors.email ? (
                <span className="form-error">{fieldErrors.email}</span>
              ) : null}
            </label>
            <label>
              Phone *
              <input
                name="phone"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                aria-invalid={fieldErrors.phone ? true : undefined}
                onChange={onFieldChange}
              />
              {fieldErrors.phone ? (
                <span className="form-error">{fieldErrors.phone}</span>
              ) : null}
            </label>
          </div>
          <label>
            Address *
            <input
              name="address"
              type="text"
              required
              autoComplete="street-address"
              value={values.address}
              onChange={onFieldChange}
            />
          </label>
          <div className="form-row">
            <label>
              City *
              <input
                name="city"
                type="text"
                required
                autoComplete="address-level2"
                list="service-cities"
                value={values.city}
                aria-invalid={fieldErrors.city ? true : undefined}
                onChange={onFieldChange}
              />
              {fieldErrors.city ? (
                <span className="form-error">{fieldErrors.city}</span>
              ) : null}
            </label>
            <label>
              Postal code *
              <input
                name="postalCode"
                type="text"
                required
                autoComplete="postal-code"
                value={values.postalCode}
                aria-invalid={fieldErrors.postalCode ? true : undefined}
                onChange={onFieldChange}
              />
              {fieldErrors.postalCode ? (
                <span className="form-error">{fieldErrors.postalCode}</span>
              ) : null}
            </label>
          </div>
          <datalist id="service-cities">
            {serviceCitySuggestions.map((city) => (
              <option value={city} key={city} />
            ))}
          </datalist>
          {isOutsideServiceArea(values.city, values.postalCode) ? (
            <p className="field-warning" role="status">
              {outsideServiceAreaMessage}
            </p>
          ) : (
            <p className="field-hint">
              We serve St. John’s, Mount Pearl, Paradise, CBS, Torbay, and
              nearby, about 40 km.
            </p>
          )}
          <label className="form-consent">
            <input
              name="privacyConsent"
              type="checkbox"
              required
              checked={privacyConsent}
              aria-invalid={fieldErrors.privacyConsent ? true : undefined}
              onChange={(event) => {
                event.currentTarget.setCustomValidity('')
                clearFieldError('privacyConsent')
                setPrivacyConsent(event.currentTarget.checked)
              }}
            />
            <span>
              I agree that JuHen can use my name, phone, email, and address to
              reply to this quote request.{' '}
              <Link to="/privacy">Privacy policy</Link>
              {fieldErrors.privacyConsent ? (
                <span className="form-error">{fieldErrors.privacyConsent}</span>
              ) : null}
            </span>
          </label>
          <label className="visually-hidden" aria-hidden="true">
            Company website
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </label>
        </fieldset>

        {sent ? (
          <>
            <div className="form-actions">
              <button className="btn btn-ghost" type="button" onClick={startAnother}>
                Request another quote
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="plan-mobile-total" aria-live="polite">
              <span>
                Estimated total{' '}
                <span className="plan-tax-note">(before tax)</span>
              </span>
              <strong>
                {quote.needsQuote ? 'Custom quote' : money(quote.total)}
              </strong>
            </div>
            <div className="form-actions">
              {step > 0 ? (
                <button
                  className="btn btn-ghost"
                  type="button"
                  onClick={goBack}
                  disabled={submitting}
                >
                  Back
                </button>
              ) : null}
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {step === lastStep
                  ? submitting
                    ? 'Sending…'
                    : 'Send request'
                  : 'Continue'}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  )
}
