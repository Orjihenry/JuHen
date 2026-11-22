export const SERVICE_RADIUS_KM = 40

export const SERVICE_CITIES = [
  'St. John’s',
  'Mount Pearl',
  'Paradise',
  'Conception Bay South',
  'Torbay',
  'Portugal Cove–St. Philip’s',
] as const

export const serviceCitySuggestions = [
  ...SERVICE_CITIES,
  'CBS',
]

export const serviceAreaList =
  'St. John’s, Mount Pearl, Paradise, Conception Bay South (CBS), Torbay, and Portugal Cove–St. Philip’s'

export const serviceAreaCopy = `Homes and workplaces in ${serviceAreaList}—about ${SERVICE_RADIUS_KM} km.`

const CITY_ALIASES = [
  'st johns',
  'saint johns',
  'mount pearl',
  'paradise',
  'cbs',
  'conception bay south',
  'torbay',
  'portugal cove',
  'st philips',
  'st phillips',
  'portugal covest philips',
  'pcsp',
  'goulds',
  'kilbride',
  'logy bay',
  'outer cove',
  'middle cove',
]

function normalizePlace(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`.–—-]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function isServiceAreaCity(city: string) {
  const normalized = normalizePlace(city)

  if (!normalized) {
    return true
  }

  return CITY_ALIASES.some(
    (alias) =>
      alias === normalized ||
      alias.startsWith(normalized) ||
      normalized.startsWith(alias),
  )
}

export function isNewfoundlandPostal(postalCode: string) {
  const compact = postalCode.toUpperCase().replace(/\s+/g, '')

  if (compact.length < 3) {
    return true
  }

  if (!/^[A-Z]\d[A-Z]/.test(compact)) {
    return true
  }

  return compact.startsWith('A')
}

export function isOutsideServiceArea(city: string, postalCode: string) {
  return !isServiceAreaCity(city) || !isNewfoundlandPostal(postalCode)
}

export const outsideServiceAreaMessage = `We mainly serve ${serviceAreaList} (about ${SERVICE_RADIUS_KM} km). You can still send this request — we’ll let you know if we can come.`
