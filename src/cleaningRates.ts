/** Minute estimates and condition multipliers from the JuHen quote worksheet. Keep internal. */
export const ROOM_COUNT_MAX = 30

export const pricingConfig = {
  /** Customer rate per estimated labor hour for standard cleaning. Not a wage or crew-hour rate. */
  standardHourlyRateCad: 40,
  /** 0 means no minimum. Editable here; do not invent a floor in quote UI. */
  minimumChargeCad: 0,
  /** Round standard labor to this CAD step. Existing quotes used whole dollars. */
  roundToCad: 1,
}

export const spaceMinutes = {
  bedroom: { label: 'Bedroom', standard: 20, deep: 40, moveInOut: 40 },
  primaryBedroom: {
    label: 'Primary / large bedroom',
    standard: 30,
    deep: 50,
    moveInOut: 50,
  },
  fullBathroom: { label: 'Full bathroom', standard: 40, deep: 65, moveInOut: 75 },
  halfBathroom: {
    label: 'Half bathroom / powder room',
    standard: 20,
    deep: 35,
    moveInOut: 40,
  },
  ensuiteBathroom: {
    label: 'Ensuite bathroom',
    standard: 40,
    deep: 65,
    moveInOut: 75,
  },
  livingRoom: { label: 'Living room', standard: 30, deep: 50, moveInOut: 45 },
  familyRoom: { label: 'Family room', standard: 30, deep: 50, moveInOut: 45 },
  diningRoom: { label: 'Dining room', standard: 20, deep: 35, moveInOut: 35 },
  homeOffice: { label: 'Home office / study', standard: 25, deep: 45, moveInOut: 40 },
  nursery: { label: 'Nursery / playroom', standard: 30, deep: 50, moveInOut: 45 },
  guestBedroom: { label: 'Guest bedroom', standard: 20, deep: 40, moveInOut: 40 },
  kitchen: { label: 'Kitchen', standard: 50, deep: 100, moveInOut: 120 },
  largeKitchen: { label: 'Large kitchen', standard: 70, deep: 130, moveInOut: 150 },
  kitchenette: { label: 'Kitchenette', standard: 25, deep: 50, moveInOut: 60 },
  pantry: { label: 'Pantry', standard: 15, deep: 35, moveInOut: 40 },
  laundryRoom: { label: 'Laundry room', standard: 20, deep: 35, moveInOut: 40 },
  walkInCloset: { label: 'Walk-in closet', standard: 15, deep: 30, moveInOut: 35 },
  regularCloset: { label: 'Regular closet', standard: 10, deep: 20, moveInOut: 25 },
  storageRoom: { label: 'Storage room', standard: 20, deep: 45, moveInOut: 50 },
  mudroom: { label: 'Mudroom', standard: 15, deep: 30, moveInOut: 35 },
  utilityRoom: {
    label: 'Utility / furnace room',
    standard: 15,
    deep: 30,
    moveInOut: 35,
  },
  recreationRoom: {
    label: 'Recreation room',
    standard: 35,
    deep: 65,
    moveInOut: 60,
  },
  finishedBasement: {
    label: 'Finished basement (open area)',
    standard: 45,
    deep: 85,
    moveInOut: 80,
  },
  basementBedroom: {
    label: 'Basement bedroom',
    standard: 20,
    deep: 40,
    moveInOut: 40,
  },
  basementBathroom: {
    label: 'Basement bathroom',
    standard: 40,
    deep: 65,
    moveInOut: 75,
  },
  homeGym: { label: 'Home gym', standard: 30, deep: 55, moveInOut: 50 },
  sunroom: { label: 'Sunroom', standard: 25, deep: 45, moveInOut: 45 },
  enclosedPorch: { label: 'Enclosed porch', standard: 20, deep: 40, moveInOut: 40 },
  entryway: { label: 'Entryway / foyer', standard: 15, deep: 25, moveInOut: 30 },
  hallway: {
    label: 'Hallway (per section/floor)',
    standard: 15,
    deep: 25,
    moveInOut: 25,
  },
  staircase: { label: 'Staircase (per flight)', standard: 15, deep: 30, moveInOut: 30 },
  attachedGarage: {
    label: 'Attached garage (basic clean)',
    standard: 30,
    deep: 60,
    moveInOut: 70,
  },
  balconyPatio: {
    label: 'Balcony / small patio',
    standard: 25,
    deep: 45,
    moveInOut: 50,
  },
} as const

export type SpaceId = keyof typeof spaceMinutes

export const additionalTasks = {
  insideOven: { label: 'Inside oven', minutes: 45, includedIn: ['move'] },
  insideRefrigerator: {
    label: 'Inside refrigerator',
    minutes: 35,
    includedIn: ['move'],
  },
  insideMicrowave: { label: 'Inside microwave', minutes: 15, includedIn: ['move'] },
  insideDishwasher: { label: 'Inside dishwasher', minutes: 20, includedIn: [] },
  kitchenCabinetInteriors: {
    label: 'Kitchen cabinet interiors',
    minutes: 60,
    includedIn: ['move'],
  },
  bathroomCabinetInteriors: {
    label: 'Bathroom cabinet interiors',
    minutes: 20,
    includedIn: ['move'],
  },
  interiorWindows: { label: 'Interior windows (per window)', minutes: 10, includedIn: [] },
  windowTracks: { label: 'Window tracks (per window)', minutes: 8, includedIn: [] },
  windowBlinds: { label: 'Window blinds (per window)', minutes: 10, includedIn: [] },
  baseboards: { label: 'Baseboards (per average room)', minutes: 15, includedIn: [] },
  doorsAndFrames: { label: 'Doors and frames (per door)', minutes: 8, includedIn: [] },
  ceilingFan: { label: 'Ceiling fan (per fan)', minutes: 10, includedIn: [] },
  lightFixtures: {
    label: 'Light fixtures (per accessible fixture)',
    minutes: 10,
    includedIn: [],
  },
  wallSpotCleaning: { label: 'Wall spot cleaning (per room)', minutes: 20, includedIn: [] },
  extraPetHair: {
    label: 'Extra pet-hair removal (per affected room)',
    minutes: 20,
    includedIn: [],
  },
  upholsteryVacuuming: {
    label: 'Upholstery vacuuming (per sofa)',
    minutes: 20,
    includedIn: [],
  },
  mattressVacuuming: {
    label: 'Mattress vacuuming (per mattress)',
    minutes: 15,
    includedIn: [],
  },
  interiorGlassDoors: {
    label: 'Interior glass doors (per door)',
    minutes: 10,
    includedIn: [],
  },
  exteriorVentCovers: {
    label: 'Accessible exterior vent covers (each)',
    minutes: 5,
    includedIn: [],
  },
  insideClosets: {
    label: 'Inside closets (per regular closet)',
    minutes: 20,
    includedIn: ['move'],
  },
  extraHeavyKitchenGrease: {
    label: 'Extra heavy kitchen grease',
    minutes: 60,
    includedIn: [],
  },
  heavyBathroomLimescale: {
    label: 'Heavy bathroom limescale / soap scum',
    minutes: 60,
    includedIn: [],
  },
} as const

export type AdditionalTaskId = keyof typeof additionalTasks

export const propertyConditions = {
  light: {
    label: 'Pretty tidy',
    multiplier: 0.85,
  },
  average: {
    label: 'About average',
    multiplier: 1,
  },
  moderate: {
    label: 'A bit messy',
    multiplier: 1.2,
  },
  heavy: {
    label: 'Quite dirty',
    multiplier: 1.5,
  },
  extreme: {
    label: 'Some shockin’ neglected, b’y',
    multiplier: null,
  },
} as const

export type PropertyConditionId = keyof typeof propertyConditions

export const propertyConditionOptions = (
  Object.entries(propertyConditions) as [
    PropertyConditionId,
    (typeof propertyConditions)[PropertyConditionId],
  ][]
).map(([value, condition]) => ({
  value,
  label: condition.label,
}))

export function emptyRooms(): Record<SpaceId, number> {
  return Object.fromEntries(
    (Object.keys(spaceMinutes) as SpaceId[]).map((id) => [id, 0]),
  ) as Record<SpaceId, number>
}

export function parseRoomCount(value: string | number) {
  const parsed =
    typeof value === 'number' ? value : Number.parseInt(value.trim(), 10)

  if (!Number.isFinite(parsed) || parsed < 0) {
    return 0
  }

  return Math.min(ROOM_COUNT_MAX, Math.floor(parsed))
}

export function parseBathroomCount(value: string | number) {
  const parsed =
    typeof value === 'number' ? value : Number.parseFloat(String(value).trim())

  if (!Number.isFinite(parsed) || parsed < 0) {
    return { full: 0, half: 0 }
  }

  const full = Math.min(ROOM_COUNT_MAX, Math.floor(parsed))
  const fraction = parsed - full

  return {
    full,
    half: fraction >= 0.5 ? 1 : 0,
  }
}

export function roundCad(amount: number) {
  const step = pricingConfig.roundToCad

  if (step <= 0) {
    return amount
  }

  return Math.round(amount / step) * step
}

/**
 * Typical occupied-home mix used when the customer only names bedrooms,
 * bathrooms, and floor area. Minute values still come from spaceMinutes.
 */
export function typicalHomeRooms(
  bedroomCount: number,
  bathrooms: { full: number; half: number },
  squareFootage: string,
): Record<SpaceId, number> {
  const rooms = emptyRooms()
  const beds = parseRoomCount(bedroomCount)
  const fullBaths = parseRoomCount(bathrooms.full)
  const halfBaths = parseRoomCount(bathrooms.half)
  const large =
    squareFootage === '2001-3000' ||
    squareFootage === '3001-5000' ||
    squareFootage === '5001-10000' ||
    squareFootage === '10001+'

  if (beds >= 1) {
    rooms.primaryBedroom = 1
    rooms.bedroom = Math.max(0, beds - 1)
    rooms.livingRoom = 1
    rooms.entryway = 1
  }

  rooms.fullBathroom = fullBaths
  rooms.halfBathroom = halfBaths
  rooms[large ? 'largeKitchen' : 'kitchen'] =
    beds > 0 || fullBaths > 0 || halfBaths > 0 ? 1 : 0

  if (beds >= 2) {
    rooms.diningRoom = 1
    rooms.hallway = 1
  }

  if (beds >= 3) {
    rooms.laundryRoom = 1
  }

  if (beds >= 4 || squareFootage === '3001-5000' || squareFootage === '5001-10000' || squareFootage === '10001+') {
    rooms.familyRoom = 1
  }

  return rooms
}

export function laborFromStandardMinutes(minutes: number) {
  const hours = Math.max(0, minutes) / 60
  const labor = roundCad(hours * pricingConfig.standardHourlyRateCad)

  if (pricingConfig.minimumChargeCad > 0) {
    return Math.max(pricingConfig.minimumChargeCad, labor)
  }

  return labor
}
