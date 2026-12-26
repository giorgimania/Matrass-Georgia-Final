export const CURRENCY = "₾"

/** "WIDTHxLENGTH" in cm -> lari, or just "WIDTH" where the length is not known. */
export type PriceTable = Record<string, number>
export type Prices = Record<string, PriceTable>

// Starting prices from Spartak's price sheets, by slug in lib/products.ts. Once prices are saved on /admin the site
// uses those (lib/prices-store.ts), and changing a number here does nothing. Do not change a number without Spartak.
export const startPrices: Prices = {
  planeta: {
    "90x200": 380, "90x190": 378,
    "100x200": 403, "100x190": 399,
    "110x200": 451, "110x190": 444,
    "120x200": 463, "120x190": 455,
    "130x200": 510, "130x190": 489,
    "140x200": 543, "140x190": 538,
    "150x200": 571, "150x190": 562,
    "160x200": 609, "160x190": 590,
    "170x200": 630, "170x190": 616,
    "180x200": 649, "180x190": 642,
    "190x190": 694,
    "200x200": 730,
  },
  smarti: {
    "80x200": 235, "80x190": 232,
    "90x200": 241, "90x190": 235,
    "100x200": 263, "100x190": 256,
    "110x200": 268, "110x190": 263,
    "120x200": 282, "120x190": 275,
    "130x200": 310, "130x190": 305,
    "140x200": 344, "140x190": 339,
    "150x200": 376, "150x190": 364,
    "160x200": 437, "160x190": 434,
    "170x200": 446, "170x190": 437,
    "180x200": 484, "180x190": 310, // TODO: confirm 180x190 with Spartak
    "190x200": 496, "190x190": 492,
    "200x200": 502,
  },
  "eco-tobra": {
    "90x200": 322, "90x190": 318,
    "100x200": 333, "100x190": 326,
    "110x200": 336, "110x190": 329,
    "120x200": 440, "120x190": 427,
    "130x200": 445, "130x190": 436,
    "140x200": 510, "140x190": 501,
    "150x200": 568, "150x190": 556,
    "160x200": 592, "160x190": 579,
    "170x200": 598, "170x190": 586,
    "180x200": 653, "180x190": 639,
    "190x200": 660, "190x190": 646,
    "200x200": 667,
  },
  // Not in lib/products.ts right now, so not shown on the site.
  "gran-softi": {
    "90x200": 246, "90x190": 240,
    "100x200": 248, "100x190": 243,
    "110x200": 306, "110x190": 299,
    "120x200": 310, "120x190": 302,
    "130x200": 353, "130x190": 345,
    "140x200": 407, "140x190": 398,
    "150x200": 418, "150x190": 408,
    "160x200": 452, "160x190": 441,
    "170x200": 460, "170x190": 450,
    "180x200": 459, "180x190": 464, // TODO: confirm 180x200 and 180x190 with Spartak
    "190x200": 466, "190x190": 453,
    "200x200": 486,
  },
  "bio-eco": {
    "90x200": 359, "90x190": 353,
    "100x200": 369, "100x190": 362,
    "110x200": 358, "110x190": 351, // TODO: confirm 110x200 with Spartak
    "120x200": 432, "120x190": 421,
    "130x200": 461, "130x190": 450,
    "140x200": 534, "140x190": 510,
    "150x200": 599, "150x190": 589,
    "160x200": 596, "160x190": 584, // TODO: confirm 160x200 with Spartak
    "170x200": 612, "170x190": 605,
    "180x200": 698, "180x190": 691,
    "190x200": 704, "190x190": 696,
    "200x200": 711,
  },
  focus: {
    "80x200": 183, "80x190": 172,
    "90x200": 231, "90x190": 226,
    "100x200": 237, "100x190": 232,
    "110x200": 239, "110x190": 234,
    "120x200": 241, "120x190": 236,
    "130x200": 244, "130x190": 239,
    "140x200": 315, "140x190": 308,
    "150x200": 342, "150x190": 332,
    "160x200": 393, "160x190": 384,
    "170x200": 330, "170x190": 324, // TODO: confirm 170x200 and 170x190 with Spartak
    "180x200": 437, "180x190": 431,
    "190x200": 442, "190x190": 433,
    "200x200": 455,
  },
  "bio-memory-orthopedic": {
    "80x190": 494,
    "90x200": 573, "90x190": 561,
    "100x200": 626, "100x190": 613,
    "110x200": 647, "110x190": 633,
    "120x200": 645, "120x190": 637,
    "130x200": 658, "130x190": 642,
    "140x200": 803, "140x190": 789,
    "150x200": 892, "150x190": 861,
    "160x200": 890, "160x190": 868,
    "170x200": 917, "170x190": 899,
    "180x200": 945, "180x190": 992, // TODO: confirm 180x190 with Spartak
    "190x200": 976, "190x190": 1039,
    "200x200": 1061,
  },
  comfort: {
    "90x200": 210, "90x190": 205,
    "100x200": 215, "100x190": 209,
    "110x200": 217, "110x190": 212,
    "120x200": 220, "120x190": 215,
    "130x200": 292, "130x190": 286,
    "140x200": 296, "140x190": 287,
    "150x200": 314, "150x190": 289,
    "160x200": 322, "160x190": 314,
    "170x200": 325, "170x190": 318,
    "180x200": 329, "180x190": 323,
    "190x200": 335, "190x190": 328,
    "200x200": 342,
  },
  // Only known by width so far.
  elegance: { "80": 550, "100": 620, "120": 700, "140": 800, "150": 850, "160": 900, "180": 950, "200": 1000 },
  "memory-therapy-anatomic": { "80": 410, "100": 460, "120": 530, "140": 600, "150": 620, "160": 650, "180": 700, "200": 730 },
  prestige: { "80": 410, "100": 460, "120": 530, "140": 600, "150": 620, "160": 650, "180": 700, "200": 730 },
  softmore: { "80": 410, "100": 460, "120": 520, "140": 580, "150": 610, "160": 640, "180": 670, "200": 700 },
  "ultra-bag": { "80": 410, "100": 460, "120": 530, "140": 600, "150": 620, "160": 650, "180": 700, "200": 730 },
  bravo: { "80": 410, "100": 460, "120": 530, "140": 600, "150": 620, "160": 650, "180": 700, "200": 730 },
}

export const WIDTHS = [80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]
export const LENGTHS = [190, 200]
export const MAX_PRICE = 99999

/** What customers see: prices by width and length if there are any, otherwise the ones by width alone. */
export function shownPrices(table: PriceTable) {
  const all = Object.entries(table)
  const full = all.filter(([key]) => key.includes("x"))
  return full.length ? { byLength: true, entries: full } : { byLength: false, entries: all }
}

export function priceRange(table: PriceTable) {
  const all = shownPrices(table).entries.map(([, price]) => price)
  const [min, max] = [Math.min(...all), Math.max(...all)]
  return `${min === max ? min : `${min}–${max}`} ${CURRENCY}`
}

/** Widths that would vanish from the site: priced by width alone while the mattress already has prices by length. */
export function missingLengths(table: PriceTable) {
  const { byLength, entries } = shownPrices(table)
  if (!byLength) return []
  const done = new Set(entries.map(([key]) => key.split("x")[0]))
  return Object.keys(table).filter((key) => !key.includes("x") && !done.has(key))
}

const KEYS = new Set(WIDTHS.flatMap((w) => [`${w}`, ...LENGTHS.map((l) => `${w}x${l}`)]))

/** Checks prices sent to the server. Null if anything at all is wrong, so nothing half-right is ever saved. */
export function checkPrices(input: unknown): Prices | null {
  if (typeof input !== "object" || !input) return null
  const out: Prices = {}
  for (const [slug, table] of Object.entries(input)) {
    if (!Object.hasOwn(startPrices, slug) || typeof table !== "object" || !table) return null
    const cells = Object.entries(table)
    const ok = ([key, price]: [string, unknown]) =>
      KEYS.has(key) && Number.isInteger(price) && (price as number) > 0 && (price as number) <= MAX_PRICE
    if (!cells.length || !cells.every(ok)) return null
    out[slug] = table as PriceTable
  }
  return out
}
