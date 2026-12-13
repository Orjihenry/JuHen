import {
  type EstimateValues,
} from './estimatePricing'
import { errorFromResponse } from './alerts'

export type EstimateRequestPayload = {
  website: string
  privacyConsent: boolean
  contact: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
    postalCode: string
  }
  job: {
    service: string
    cleaningType: string
    bedrooms: string
    officeSpace: string
    bathrooms: string
    propertyCondition: string
    squareFootage: string
    pets: string
    addons: string[]
    additionalInfo: string
    preferredDate: string
    timeWindow: string
  }
}

function buildPayload(
  values: EstimateValues,
  honeypot: string,
  privacyConsent: boolean,
): EstimateRequestPayload {
  return {
    website: honeypot,
    privacyConsent,
    contact: {
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      address: values.address,
      city: values.city,
      postalCode: values.postalCode,
    },
    job: {
      service: values.service,
      cleaningType: values.cleaningType,
      bedrooms: values.bedrooms,
      officeSpace: values.officeSpace,
      bathrooms: values.bathrooms,
      propertyCondition: values.propertyCondition,
      squareFootage: values.squareFootage,
      pets: values.pets,
      addons: values.addons,
      additionalInfo: values.additionalInfo,
      preferredDate: values.preferredDate,
      timeWindow: values.timeWindow,
    },
  }
}

export async function submitEstimate(
  values: EstimateValues,
  honeypot = '',
  privacyConsent = false,
) {
  const response = await fetch('/api/estimates', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(buildPayload(values, honeypot, privacyConsent)),
  })

  const data: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    throw errorFromResponse(response, data)
  }

  if (
    !data ||
    typeof data !== 'object' ||
    !('ok' in data) ||
    data.ok !== true
  ) {
    throw new Error('Could not send quote request')
  }
}
