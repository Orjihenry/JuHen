export const SERVICE_RADIUS_KM = 40

export const serviceCitySuggestions = [
  'St. John’s',
  'Mount Pearl',
  'Paradise',
  'Conception Bay South',
  'CBS',
  'Torbay',
  'Portugal Cove–St. Philip’s',
]

export const serviceAreaList =
  'St. John’s, Mount Pearl, Paradise, Conception Bay South (CBS), Torbay, and Portugal Cove–St. Philip’s'

export const serviceAreaCopy = `Homes and workplaces in ${serviceAreaList}—about ${SERVICE_RADIUS_KM} km.`

export const CITY_MESSAGE =
  'Enter a city we serve in the St. John’s area, or call us if you’re farther out.'

export const POSTAL_AREA_MESSAGE =
  'We serve Newfoundland postal codes (starting with A). Call us if you’re farther out.'

export const outsideServiceAreaMessage = `We mainly serve ${serviceAreaList} (about ${SERVICE_RADIUS_KM} km). Enter a city in that area, or call us if you’re farther out.`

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
    return false
  }

  return CITY_ALIASES.some(
    (alias) =>
      alias === normalized ||
      alias.startsWith(normalized) ||
      normalized.startsWith(alias),
  )
}

export function isAwayPostalCode(postalCode: string) {
  const compact = postalCode.toUpperCase().replace(/\s+/g, '')

  return (
    compact.length >= 3 && /^[A-Z]\d[A-Z]/.test(compact) && !compact.startsWith('A')
  )
}

export function isOutsideServiceArea(city: string, postalCode: string) {
  const postalLooksAway = isAwayPostalCode(postalCode)

  if (!normalizePlace(city) && !postalLooksAway) {
    return false
  }

  return !isServiceAreaCity(city) || postalLooksAway
}

export const services = [
  {
    slug: 'residential',
    icon: '⌂',
    title: 'Residential Cleaning',
    copy: 'Standard house cleaning for homes, condos, and apartments—kitchens, baths, floors, and living spaces.',
    details:
      'Day-to-day residential cleaning for occupied homes. We follow a room-by-room checklist so kitchens, bathrooms, and living areas stay consistently fresh.',
    includes: [
      'Kitchen counters, sinks, appliance exteriors, and floors',
      'Bathrooms: showers, toilets, vanities, and mirrors',
      'Dusting, vacuuming, and mopping throughout',
      'Beds made and high-touch surfaces reset',
    ],
  },
  {
    slug: 'move',
    icon: '⇢',
    title: 'Move-in / move-out',
    copy: 'Empty-home and turnover cleans so a space is ready to show, settle into, or hand back to a landlord.',
    details:
      'We clean vacant homes and units so they photograph well, pass a walkthrough, or feel ready on moving day. Cabinets, appliances, and floors get the extra attention a lived-in clean skips.',
    includes: [
      'Cabinets, drawers, and closet interiors',
      'Appliances inside and out when accessible',
      'Floors, windowsills, and bathroom fixtures',
      'A walkthrough-ready finish for keys or photos',
    ],
  },
  {
    slug: 'office',
    icon: '▣',
    title: 'Office Cleaning',
    copy: 'Desks, meeting rooms, and reception areas cleaned around your workday so the suite is ready for the next morning.',
    details:
      'Scheduled or after-hours cleaning for professional offices and shared suites. We work around your hours so workstations and common areas are ready for the next business day.',
    includes: [
      'Reception, conference rooms, and open work areas',
      'Desks, glass, and high-touch surfaces',
      'Restrooms, break rooms, and kitchenettes',
      'Trash, recycling, and floors vacuumed or mopped',
    ],
  },
  {
    slug: 'commercial',
    icon: '▦',
    title: 'Commercial Cleaning',
    copy: 'Retail, shops, and small commercial spaces—public areas, restrooms, and floors that need to look open-ready.',
    details:
      'Cleaning for storefronts, shops, and other small commercial spaces. We focus on the areas customers see first and leave the space ready for the next open.',
    includes: [
      'Sales floors, waiting areas, and entryways',
      'Restrooms and staff rooms',
      'High-touch surfaces, glass, and counters',
      'Trash, recycling, and floor care',
    ],
  },
  {
    slug: 'airbnb',
    icon: '⇄',
    title: 'Airbnb turnover',
    copy: 'Guest-ready resets between stays—beds, baths, kitchen, and a quick walkthrough so the listing is ready to book again.',
    details:
      'Short-term rental turnovers between guests. We reset the unit to listing standard so the next arrival walks into a clean, stocked-looking space.',
    includes: [
      'Beds stripped and remade with fresh linens when supplied',
      'Kitchen, dishes, and appliance exteriors',
      'Bathrooms reset and restocked surfaces wiped',
      'Floors, trash, and a guest-ready walkthrough',
    ],
  },
]

export const faqs = [
  {
    id: 'booking',
    category: 'Booking',
    items: [
      {
        question: 'How do I get a quote?',
        answer:
          'Fill in the free estimate form. The price updates as you go. We confirm the final amount before we start.',
      },
      {
        question: 'Where do you clean?',
        answer: `${serviceAreaCopy} Outside that, call or email and we’ll say if we can come.`,
      },
      {
        question: 'How soon can you come?',
        answer:
          'Often the same week, especially mid-week. On the estimate form you can pick a preferred date on a weekday or a weekend. That date is a request until we confirm it with you before the visit.',
      },
      {
        question: 'When will you get back to me?',
        answer:
          'We answer phone and email on business days (Mon–Fri 9am–5pm), usually within one business day. Weekend visits can still be booked; we confirm them on a business day.',
      },
      {
        question: 'How often should I book?',
        answer:
          'Most homes do well bi-weekly. Weekly if you have pets or kids. Monthly or a one-off deep clean if the space is small or already tidy.',
      },
    ],
  },
  {
    id: 'included',
    category: 'What’s included',
    items: [
      {
        question: 'What’s in a standard visit?',
        answer:
          'Kitchen, bathrooms, dusting, vacuuming, mopping, and high-touch surfaces. We bring supplies and follow a checklist you can change.',
      },
      {
        question: 'Standard or deep clean?',
        answer:
          'Standard keeps an occupied home in good shape. Deep takes longer: baseboards, extra detail, and built-up dirt. The first visit is often a deep clean; later visits are maintenance.',
      },
      {
        question: 'What isn’t included?',
        answer:
          'Unless you add them: inside fridge or oven, interior windows, cabinets, laundry, garage, balcony, and green products. We don’t do exterior windows, ironing, decluttering, biohazards, or fire or water damage.',
      },
      {
        question: 'Offices, shops, Airbnbs, or a move?',
        answer:
          'Yes. Offices and small shops can be after hours. Airbnb turnovers reset beds, baths, kitchen, and floors. Move-in/out covers empty homes—cabinets, appliances, and a walkthrough-ready finish.',
      },
    ],
  },
  {
    id: 'before',
    category: 'Before we come',
    items: [
      {
        question: 'Do I need to be home?',
        answer:
          'No. A key, lockbox, or door code is fine. Leave access notes on the form. We’ll lock up when we leave.',
      },
      {
        question: 'What should I do beforehand?',
        answer:
          'Pick up clutter from counters and floors so we can actually clean. Put away breakables you don’t want moved. Clear a path to the door in winter.',
      },
      {
        question: 'Keys, codes, and alarms?',
        answer:
          'Share how to get in, and disarm the alarm or leave simple instructions. We can’t be responsible if an alarm is left on and goes off.',
      },
      {
        question: 'Pets, parking, and how many people?',
        answer:
          'Tell us about pets and any doors to keep shut. Leave driveway or street parking if you can. We usually come as a pair, and a regular visit is a few hours depending on size.',
      },
    ],
  },
  {
    id: 'after',
    category: 'After the visit',
    items: [
      {
        question: 'What if something was missed?',
        answer:
          'Tell us within 24 hours. If it was on the checklist, we’ll come back and finish it at no charge.',
      },
      {
        question: 'What if something breaks?',
        answer:
          'We treat the space carefully. If something is damaged, we tell you and repair or replace it.',
      },
      {
        question: 'Will I get the same people next time?',
        answer:
          'We keep a small local team so you recognize who shows up. If someone new is coming, we tell you first.',
      },
    ],
  },
  {
    id: 'pricing',
    category: 'Pricing',
    items: [
      {
        question: 'Why does the live estimate change?',
        answer:
          'It follows the size of the space, cleaning type, add-ons, pets, and time window. It’s a starting number. We confirm the price before the visit.',
      },
      {
        question: 'Are add-ons required?',
        answer:
          'No. Fridge, oven, windows, garage, and the rest are optional and priced up front. No surprise extras after we leave.',
      },
      {
        question: 'How do I reschedule or cancel?',
        answer:
          'Call or email at least 24 hours ahead so we can offer the slot to someone else. Bi-weekly visits can move with notice.',
      },
      {
        question: 'When do I pay?',
        answer:
          'We confirm the quote first, then send payment instructions before the visit.',
      },
    ],
  },
]

export const reviews = [
  {
    quote:
      'They’ve been coming every two weeks since last winter. The house actually stays ahead of the kids and the dog, and I stopped apologizing when people drop by.',
    name: 'Sarah M.',
    place: 'St. John’s',
    service: 'Bi-weekly residential',
  },
  {
    quote:
      'We leave a key and come home to a reset. Same two people most visits. No upsells, no mystery charges—just the checklist we agreed on.',
    name: 'Daniel & Kate',
    place: 'Mount Pearl',
    service: 'Standard home clean',
  },
  {
    quote:
      'Our office is ready before the next morning. They work around our hours and don’t leave the place smelling like a chemical factory.',
    name: 'Priya S.',
    place: 'Downtown St. John’s',
    service: 'Office cleaning',
  },
  {
    quote:
      'Turnovers used to eat a whole afternoon. JuHen has the unit guest-ready between check-out and check-in. Guests noticed. Our reviews did too.',
    name: 'Jenna P.',
    place: 'Paradise',
    service: 'Airbnb turnover',
  },
  {
    quote:
      'Booked a deep clean after we moved in. They told us what wasn’t included, priced the oven and windows up front, and the quote didn’t change.',
    name: 'The Power family',
    place: 'Torbay',
    service: 'Move-in deep clean',
  },
]

export const reasons = [
  {
    icon: '◎',
    title: 'People you recognize',
    copy: 'Most visits, you see the same people. If someone new is coming, we name them first—not a surprise at the door.',
  },
  {
    icon: '☰',
    title: 'A checklist you can see',
    copy: 'Every visit follows a written, room-by-room list you can change. Kitchens, baths, and floors are done the same way each time.',
  },
  {
    icon: '✓',
    title: 'A quote that stays put',
    copy: 'Add-ons are optional and priced before we start. The number you approve is the number on the visit—no extras after we leave.',
  },
]
