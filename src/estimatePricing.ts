import {
  additionalTasks,
  laborFromStandardMinutes,
  parseBathroomCount,
  parseRoomCount,
  propertyConditionOptions,
  propertyConditions,
  spaceMinutes,
  typicalHomeRooms,
  type AdditionalTaskId,
  type PropertyConditionId,
  type SpaceId,
} from './cleaningRates'
import { services } from './data'

export type EstimateValues = {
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
  address: string
  city: string
  postalCode: string
  preferredDate: string
  timeWindow: string
  firstName: string
  lastName: string
  email: string
  phone: string
}

export type QuoteLine = {
  id: string
  label: string
  amount: number
}

export type EstimateQuote = {
  lines: QuoteLine[]
  total: number
  needsQuote: boolean
  durationLabel: string
}

export const emptyEstimateValues: EstimateValues = {
  service: '',
  cleaningType: '',
  bedrooms: '',
  officeSpace: '',
  bathrooms: '',
  propertyCondition: 'average',
  squareFootage: '',
  pets: '',
  addons: [],
  additionalInfo: '',
  address: '',
  city: '',
  postalCode: '',
  preferredDate: '',
  timeWindow: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
}

export const cleaningTypeOptions = [
  { value: 'standard', label: 'Standard cleaning' },
  { value: 'deep', label: 'Deep cleaning' },
  { value: 'construction', label: 'Post-construction' },
  { value: 'biweekly', label: 'Bi-weekly cleaning' },
] as const

export const bedroomOptions = [
  { value: '1', label: '1 bedroom' },
  { value: '2', label: '2 bedrooms' },
  { value: '3', label: '3 bedrooms' },
  { value: '4', label: '4+ bedrooms' },
] as const

export const officeSpaceOptions = [
  { value: '1-2', label: '1–2 rooms' },
  { value: '3-5', label: '3–5 rooms' },
  { value: '6-10', label: '6–10 rooms' },
  { value: '11+', label: '11+ rooms' },
] as const

export const bathroomOptions = [
  { value: '1', label: '1 bathroom' },
  { value: '1.5', label: '1.5 bathrooms' },
  { value: '2', label: '2 bathrooms' },
  { value: '2.5', label: '2.5 bathrooms' },
  { value: '3', label: '3 bathrooms' },
  { value: '3.5', label: '3.5 bathrooms' },
  { value: '4', label: '4+ bathrooms' },
] as const

export const restroomOptions = [
  { value: '1', label: '1 restroom' },
  { value: '2', label: '2 restrooms' },
  { value: '3', label: '3 restrooms' },
  { value: '4', label: '4+ restrooms' },
] as const

export const petOptions = [
  { value: 'no', label: 'No pets' },
  { value: 'cats', label: 'Cats' },
  { value: 'dogs', label: 'Dogs' },
  { value: 'multiple', label: 'Multiple pets' },
  { value: 'other', label: 'Other' },
] as const

export const timeWindowOptions = [
  { value: 'morning', label: 'Morning (9am–12pm)' },
  { value: 'afternoon', label: 'Afternoon (12pm–4pm)' },
  { value: 'evening', label: 'Evening (4pm–5pm)' },
  { value: 'flexible', label: 'Flexible' },
] as const

export const squareFootageOptions = [
  {
    value: '0-500',
    label: '0–500 sq ft',
    group: 'Homes and apartments',
    fee: 0,
  },
  {
    value: '501-1000',
    label: '501–1,000 sq ft',
    group: 'Homes and apartments',
    fee: 0,
  },
  {
    value: '1001-2000',
    label: '1,001–2,000 sq ft',
    group: 'Homes and apartments',
    fee: 0,
  },
  {
    value: '2001-3000',
    label: '2,001–3,000 sq ft',
    group: 'Homes and apartments',
    fee: 45,
  },
  {
    value: '3001-5000',
    label: '3,001–5,000 sq ft',
    group: 'Large homes and offices',
    fee: 95,
  },
  {
    value: '5001-10000',
    label: '5,001–10,000 sq ft',
    group: 'Large homes and offices',
    fee: 175,
  },
  {
    value: '10001+',
    label: '10,001+ sq ft',
    group: 'Large homes and offices',
    fee: 300,
  },
] as const

export const squareFootageGroups = [
  'Homes and apartments',
  'Large homes and offices',
] as const

export const addonOptions = [
  { id: 'home-office', label: 'Home office / study', fee: 20, spaceId: 'homeOffice' },
  { id: 'playroom', label: 'Playroom / nursery', fee: 30, spaceId: 'nursery' },
  { id: 'rec-room', label: 'Rec room', fee: 30, spaceId: 'recreationRoom' },
  { id: 'mudroom', label: 'Mudroom', fee: 20, spaceId: 'mudroom' },
  { id: 'pantry', label: 'Pantry', fee: 30, spaceId: 'pantry' },
  { id: 'gym', label: 'Home gym', fee: 15, spaceId: 'homeGym' },
  { id: 'fridge', label: 'Fridge', fee: 35, taskId: 'insideRefrigerator' },
  { id: 'oven', label: 'Oven', fee: 40, taskId: 'insideOven' },
  { id: 'microwave', label: 'Microwave', fee: 15, taskId: 'insideMicrowave' },
  { id: 'windows', label: 'Interior windows', fee: 45 },
  { id: 'cabinets', label: 'Cabinets', fee: 50, taskId: 'kitchenCabinetInteriors' },
  { id: 'laundry', label: 'Laundry / bedding', fee: 30 },
  { id: 'detailing', label: 'Detailing supplies', fee: 25 },
  { id: 'balcony', label: 'Balcony / patio', fee: 35, spaceId: 'balconyPatio' },
  { id: 'dusting', label: 'Post-reno dusting', fee: 55 },
  { id: 'green', label: 'Green products', fee: 15 },
  {
    id: 'garage-single',
    label: 'Single garage',
    fee: 40,
    spaceId: 'attachedGarage',
    count: 1,
    group: 'garage',
  },
  {
    id: 'garage-double',
    label: 'Double garage',
    fee: 65,
    spaceId: 'attachedGarage',
    count: 2,
    group: 'garage',
  },
  {
    id: 'garage-triple',
    label: 'Triple / large garage',
    fee: 90,
    spaceId: 'attachedGarage',
    count: 3,
    group: 'garage',
  },
] as const

const garageAddonIds: string[] = addonOptions
  .filter((addon) => 'group' in addon && addon.group === 'garage')
  .map((addon) => addon.id)

export function toggleAddon(selected: string[], id: string) {
  const isSelected = selected.includes(id)

  if (isSelected) {
    return selected.filter((item) => item !== id)
  }

  const next = garageAddonIds.includes(id)
    ? selected.filter((item) => !garageAddonIds.includes(item))
    : selected

  return [...next, id]
}

export function isWorkplaceService(service: string) {
  return service === 'office' || service === 'commercial'
}

export function isAutomaticQuoteService(service: string) {
  return service === 'residential' || service === 'airbnb' || service === 'move'
}

const cleaningTypeRate: Record<string, number> = {
  standard: 0,
  deep: 0.35,
  construction: 0.7,
}

const serviceExtra: Record<string, number> = {
  move: 40,
  office: 20,
  commercial: 25,
  airbnb: 30,
}

const petFee: Record<string, number> = {
  cats: 15,
  dogs: 15,
  multiple: 25,
  other: 15,
}

export function money(amount: number) {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(amount)
}

export function labelFor(
  options: readonly { value: string; label: string }[],
  value: string,
) {
  return options.find((option) => option.value === value)?.label ?? ''
}

export function serviceTitle(slug: string) {
  return services.find((service) => service.slug === slug)?.title ?? ''
}

export function formatVisitDate(value: string) {
  if (!value) {
    return ''
  }

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  return date.toLocaleDateString('en-CA', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

function isPropertyCondition(value: string): value is PropertyConditionId {
  return value in propertyConditions
}

export function effectiveRooms(values: EstimateValues): Record<SpaceId, number> {
  return typicalHomeRooms(
    parseRoomCount(values.bedrooms),
    parseBathroomCount(values.bathrooms),
    values.squareFootage,
  )
}

function packageMinutes(
  rooms: Record<SpaceId, number>,
  column: 'standard' | 'deep' | 'moveInOut',
) {
  let total = 0

  for (const id of Object.keys(spaceMinutes) as SpaceId[]) {
    total += rooms[id] * spaceMinutes[id][column]
  }

  return total
}

function minutesColumn(
  values: EstimateValues,
): 'standard' | 'deep' | 'moveInOut' {
  if (values.service === 'move') {
    return 'moveInOut'
  }

  if (values.cleaningType === 'deep' || values.cleaningType === 'construction') {
    return 'deep'
  }

  return 'standard'
}

function roomsForTiming(values: EstimateValues) {
  const rooms = effectiveRooms(values)

  for (const addon of addonOptions) {
    if (!values.addons.includes(addon.id) || !('spaceId' in addon) || !addon.spaceId) {
      continue
    }

    const count = 'count' in addon && typeof addon.count === 'number' ? addon.count : 1
    rooms[addon.spaceId] += count
  }

  return rooms
}

function addonTaskMinutes(values: EstimateValues) {
  let total = 0

  for (const addon of addonOptions) {
    if (!values.addons.includes(addon.id) || !('taskId' in addon) || !addon.taskId) {
      continue
    }

    total += additionalTasks[addon.taskId as AdditionalTaskId].minutes
  }

  return total
}

export function estimateJobMinutes(values: EstimateValues) {
  if (isWorkplaceService(values.service) || !isAutomaticQuoteService(values.service)) {
    return 0
  }

  if (values.propertyCondition === 'extreme' || !isPropertyCondition(values.propertyCondition)) {
    return 0
  }

  const multiplier = propertyConditions[values.propertyCondition].multiplier

  if (multiplier === null) {
    return 0
  }

  const rooms = roomsForTiming(values)
  const raw = packageMinutes(rooms, minutesColumn(values)) + addonTaskMinutes(values)

  if (raw <= 0) {
    return 0
  }

  return raw * multiplier
}

export function formatJobTime(minutes: number) {
  if (minutes <= 0) {
    return ''
  }

  const hours = Math.max(0.5, Math.round(minutes / 30) / 2)

  if (hours < 1) {
    return 'About 30 minutes'
  }

  if (hours === 1) {
    return 'About 1 hour'
  }

  const label = Number.isInteger(hours) ? String(hours) : hours.toFixed(1)

  return `About ${label} hours`
}

export function roomSummary(values: EstimateValues) {
  if (isWorkplaceService(values.service)) {
    return [
      labelFor(officeSpaceOptions, values.officeSpace),
      labelFor(restroomOptions, values.bathrooms),
    ]
      .filter(Boolean)
      .join(', ')
  }

  return [
    labelFor(bedroomOptions, values.bedrooms),
    labelFor(bathroomOptions, values.bathrooms),
  ]
    .filter(Boolean)
    .join(', ')
}

function emptyQuote(needsQuote = false): EstimateQuote {
  return { lines: [], total: 0, needsQuote, durationLabel: '' }
}

export function quoteEstimate(values: EstimateValues): EstimateQuote {
  if (isWorkplaceService(values.service)) {
    return emptyQuote(Boolean(values.service))
  }

  if (!isAutomaticQuoteService(values.service)) {
    return emptyQuote()
  }

  if (values.propertyCondition === 'extreme') {
    return emptyQuote(true)
  }

  if (!isPropertyCondition(values.propertyCondition)) {
    return emptyQuote()
  }

  const multiplier = propertyConditions[values.propertyCondition].multiplier

  if (multiplier === null) {
    return emptyQuote(true)
  }

  const rooms = effectiveRooms(values)
  const standardMinutes = packageMinutes(rooms, 'standard')

  if (standardMinutes <= 0) {
    return emptyQuote()
  }

  const labor = laborFromStandardMinutes(standardMinutes * multiplier)
  const lines: QuoteLine[] = [
    {
      id: 'base',
      label: 'Cleaning visit',
      amount: labor,
    },
  ]

  if (values.cleaningType && cleaningTypeRate[values.cleaningType]) {
    lines.push({
      id: 'cleaning-type',
      label: labelFor(cleaningTypeOptions, values.cleaningType),
      amount: Math.round(labor * cleaningTypeRate[values.cleaningType]),
    })
  }

  if (serviceExtra[values.service]) {
    lines.push({
      id: 'service',
      label: serviceTitle(values.service),
      amount: serviceExtra[values.service],
    })
  }

  const sizeOption = squareFootageOptions.find(
    (option) => option.value === values.squareFootage,
  )

  if (sizeOption?.fee) {
    lines.push({
      id: 'size',
      label: `Floor area (${sizeOption.label})`,
      amount: sizeOption.fee,
    })
  }

  if (petFee[values.pets]) {
    lines.push({
      id: 'pets',
      label: 'Pet-friendly visit',
      amount: petFee[values.pets],
    })
  }

  if (values.timeWindow === 'evening') {
    lines.push({
      id: 'evening',
      label: 'Evening window',
      amount: 20,
    })
  }

  const dollarAddons = addonOptions.filter((addon) => {
    if (!values.addons.includes(addon.id) || !('fee' in addon)) {
      return false
    }

    return typeof addon.fee === 'number'
  })
  const addonTotal = dollarAddons.reduce((sum, addon) => {
    if (!('fee' in addon) || typeof addon.fee !== 'number') {
      return sum
    }

    return sum + addon.fee
  }, 0)

  if (addonTotal > 0) {
    lines.push({
      id: 'addons',
      label:
        dollarAddons.length === 1
          ? dollarAddons[0].label
          : `Add-ons (${dollarAddons.length})`,
      amount: addonTotal,
    })
  }

  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0)

  if (values.cleaningType === 'biweekly' && subtotal > 0) {
    lines.push({
      id: 'biweekly',
      label: 'Bi-weekly plan',
      amount: -Math.round(subtotal * 0.15),
    })
  }

  const total = lines.reduce((sum, line) => sum + line.amount, 0)

  return {
    lines,
    total,
    needsQuote: false,
    durationLabel: formatJobTime(estimateJobMinutes(values)),
  }
}

export function planFacts(values: EstimateValues) {
  const workplace = isWorkplaceService(values.service)
  const job = [
    serviceTitle(values.service),
    labelFor(cleaningTypeOptions, values.cleaningType),
    workplace
      ? labelFor(officeSpaceOptions, values.officeSpace)
      : roomSummary(values),
    workplace ? labelFor(restroomOptions, values.bathrooms) : '',
    workplace
      ? ''
      : labelFor(propertyConditionOptions, values.propertyCondition),
    labelFor(squareFootageOptions, values.squareFootage),
    labelFor(petOptions, values.pets),
  ]
    .filter(Boolean)
    .join(' · ')

  const addons = addonOptions
    .filter((addon) => values.addons.includes(addon.id))
    .map((addon) => addon.label)
    .join(' · ')

  const notes =
    values.additionalInfo.length > 72
      ? `${values.additionalInfo.slice(0, 72).trim()}…`
      : values.additionalInfo

  const visit = [
    formatVisitDate(values.preferredDate),
    labelFor(timeWindowOptions, values.timeWindow),
    [values.address, values.city, values.postalCode].filter(Boolean).join(', '),
  ]
    .filter(Boolean)
    .join(' · ')

  const contact = [
    [values.firstName, values.lastName].filter(Boolean).join(' '),
    values.email,
    values.phone,
  ]
    .filter(Boolean)
    .join(' · ')

  return [
    { id: 'job', label: 'Details', value: job },
    { id: 'addons', label: 'Add-ons', value: addons },
    { id: 'notes', label: 'Notes', value: notes },
    { id: 'visit', label: 'Visit', value: visit },
    { id: 'contact', label: 'Contact', value: contact },
  ].filter((fact) => fact.value)
}
