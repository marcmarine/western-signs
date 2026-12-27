import type {
  ANGLES,
  ASPECT_QUALITY,
  ASPECT_TYPE,
  ASPECTS,
  AXES,
  BODY_PARTS,
  CHARACTERS,
  DIGNITIES,
  ELEMENTS,
  HORIZONS,
  HOUSE_MODALITIES,
  HOUSES,
  LANGUAGES,
  MERIDIANS,
  MODALITIES,
  PLANET_TYPE,
  PLANETS,
  POLARITIES,
  SEASONS,
  SIGNS
} from './data/constants.ts'

type ObjectValues<T> = T[keyof T]

export type Language = ObjectValues<typeof LANGUAGES>

export type SignId = ObjectValues<typeof SIGNS>
export type ElementId = ObjectValues<typeof ELEMENTS>
export type ModalityId = ObjectValues<typeof MODALITIES>
export type PlanetId = ObjectValues<typeof PLANETS>
export type PolarityId = ObjectValues<typeof POLARITIES>
export type BodyPartId = ObjectValues<typeof BODY_PARTS>
export type CharacterId = ObjectValues<typeof CHARACTERS>
export type SeasonId = ObjectValues<typeof SEASONS>
export type HorizonId = ObjectValues<typeof HORIZONS>
export type MeridianId = ObjectValues<typeof MERIDIANS>
export type HouseModalityId = ObjectValues<typeof HOUSE_MODALITIES>
export type PlanetTypeId = ObjectValues<typeof PLANET_TYPE>
export type AspectId = ObjectValues<typeof ASPECTS>
export type HouseId = (typeof HOUSES)[number]
export type HouseNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
export type DecanNumber = 1 | 2 | 3
export type DecanId = `${SignId}-${DecanNumber}`
export type AngleId = ObjectValues<typeof ANGLES>
export type AxisId = ObjectValues<typeof AXES>
export type SymbolId = SignId | PlanetId | AspectId | AngleId
export type AspectTypeId = ObjectValues<typeof ASPECT_TYPE>
export type AspectQualityId = ObjectValues<typeof ASPECT_QUALITY>
export type DignityId = ObjectValues<typeof DIGNITIES>

export interface Sign {
  /**
   * The identifier of the zodiac sign.
   * Examples: "aries", "taurus". See the `SIGNS` constant.
   */
  id: SignId

  /**
   * The body part traditionally associated with the zodiac sign.
   * Examples: "head" for Aries, "throat" for Taurus.
   */
  bodyPart: BodyPartId

  /**
   * The figure the zodiac sign is named after.
   * Examples: "ram" for Aries, "bull" for Taurus.
   */
  character: CharacterId

  /**
   * The element of the zodiac sign, one of the four classical elements.
   * Signs of the same element form a triplicity.
   * Examples: "fire" for Aries, "earth" for Taurus. See the `ELEMENTS` constant.
   */
  element: ElementId

  /**
   * The glyph representing the zodiac sign.
   * Examples: "♈" for Aries, "♉" for Taurus.
   */
  glyph: string

  /**
   * The range of the sign along the ecliptic, in degrees from 0° Aries.
   * A sign spans 30°, from `start` (included) to `end` (excluded). The Sun is in the sign
   * while its longitude, as given by {@link zodiac | `zodiac.at().sun.longitude`}, is in this range.
   * Examples: `{ start: 0, end: 30 }` for Aries, `{ start: 30, end: 60 }` for Taurus.
   */
  longitude: { readonly start: number; readonly end: number }

  /**
   * The modality of the sign: cardinal, fixed or mutable.
   * Examples: "cardinal" for Aries, "fixed" for Taurus. See the `MODALITIES` constant.
   */
  modality: ModalityId

  /**
   * The position of the sign in the zodiac, from 1 for Aries to 12 for Pisces.
   */
  number: number

  /**
   * The polarity of the sign: positive for fire and air signs, negative for earth and water signs.
   * Examples: "positive" for Aries, "negative" for Taurus. See the `POLARITIES` constant.
   */
  polarity: PolarityId

  /**
   * The planets that rule the zodiac sign.
   * Examples: `{ modern: 'mars', traditional: 'mars' }` for Aries, `{ modern: 'pluto', traditional: 'mars' }` for Scorpio.
   */
  rulers: Rulers

  /**
   * The season in which the Sun is in the sign, in the Northern Hemisphere.
   * In the Southern Hemisphere the seasons are the other way around.
   * Examples: "spring" for Aries, "spring" for Taurus.
   */
  season: SeasonId
}

export interface Decan {
  /**
   * The identifier of the decan: its sign and its number.
   * Examples: "aries-1", "taurus-2".
   */
  id: DecanId

  /**
   * The planet that has its face, the least of the essential dignities, in the decan.
   * It follows the Chaldean order from Mars in the first decan of Aries, so only the
   * seven traditional planets have one.
   * Examples: "mars" for the first decan of Aries, "moon" for the second of Taurus.
   */
  face: PlanetId

  /**
   * The range of the decan along the ecliptic, in degrees from 0° Aries.
   * A decan spans 10°, from `start` (included) to `end` (excluded).
   * Example: `{ start: 40, end: 50 }` for the second decan of Taurus.
   */
  longitude: { readonly start: number; readonly end: number }

  /**
   * The position of the decan in its sign, from 1 to 3.
   */
  number: DecanNumber

  /**
   * The sign the decan is a third of.
   */
  sign: SignId

  /**
   * The sign the decan is given to by triplicity: the three decans of a sign go to the
   * signs of its element, starting with itself. The rulers of this sign rule the decan.
   * Examples: "taurus", "virgo" and "capricorn" for the decans of Taurus.
   */
  subsign: SignId
}

export interface House {
  /**
   * The identifier of the house.
   * Examples: "house-1", "house-2", ... "house-12".
   */
  id: HouseId

  /**
   * The element of the house's natural sign.
   * Example: "fire" for House 1 (Aries), "earth" for House 2 (Taurus).
   */
  element: ElementId

  /**
   * The side of the horizon the house is on.
   *
   * - **Below (Houses 1–6):** the lower half of the chart, from the Ascendant to the Descendant.
   * - **Above (Houses 7–12):** the upper half of the chart, from the Descendant to the Ascendant.
   */
  horizon: HorizonId

  /**
   * The side of the meridian the house is on.
   *
   * - **East (Houses 10–12 and 1–3):** the left half of the chart, around the Ascendant.
   * - **West (Houses 4–9):** the right half of the chart, around the Descendant.
   */
  meridian: MeridianId

  /**
   * The modality of the house, which repeats in this order from House 1:
   *
   * - **Angular (Houses 1, 4, 7, 10):** the houses that start at an angle of the chart.
   * - **Succedent (Houses 2, 5, 8, 11):** the houses that follow an angular house.
   * - **Cadent (Houses 3, 6, 9, 12):** the houses that come before the next angle.
   */
  modality: HouseModalityId

  /**
   * The number of the house, from 1 to 12, counted counterclockwise from the Ascendant.
   */
  number: HouseNumber

  /**
   * The quarter of the chart the house is in, divided by the horizon and the meridian.
   * Quadrant I holds Houses 1–3, Quadrant II Houses 4–6, Quadrant III Houses 7–9
   * and Quadrant IV Houses 10–12.
   */
  quadrant: 1 | 2 | 3 | 4

  /**
   * The planets that rule the house's natural sign.
   * Example: `{ modern: 'mars', traditional: 'mars' }` for House 1, `{ modern: 'pluto', traditional: 'mars' }` for House 8.
   */
  rulers: Rulers

  /**
   * The natural sign of the house: the sign with the same number.
   * Example: "aries" for House 1, "taurus" for House 2.
   */
  sign: SignId
}

export interface Angle {
  /**
   * The identifier of the angle.
   * Examples: "ascendant", "medium-coeli". See the `ANGLES` constant.
   */
  id: AngleId

  /**
   * The axis the angle is an end of: the horizon joins the Ascendant and the Descendant,
   * the meridian joins the Medium Coeli and the Imum Coeli.
   * Examples: "horizon" for the Ascendant, "meridian" for the Medium Coeli. See the `AXES` constant.
   */
  axis: AxisId

  /**
   * The abbreviation of the angle used in charts, as angles have no Unicode character.
   * Examples: "AC" for the Ascendant, "MC" for the Medium Coeli.
   */
  glyph: string

  /**
   * The number of the house whose cusp the angle marks.
   * Examples: 1 for the Ascendant, 10 for the Medium Coeli.
   */
  house: HouseNumber

  /**
   * The angle at the other end of the same axis.
   * Examples: "descendant" for the Ascendant, "imum-coeli" for the Medium Coeli.
   */
  opposite: AngleId
}

/**
 * The planets that rule a sign, or a house through its natural sign.
 */
export interface Rulers {
  /**
   * The ruler in modern astrology, which gives the outer planets to Scorpio, Aquarius and Pisces.
   * Examples: "mars" for Aries, "pluto" for Scorpio.
   */
  modern: PlanetId

  /**
   * The ruler from before the discovery of the outer planets.
   * Same as `modern` except for Scorpio, Aquarius and Pisces.
   * Examples: "mars" for Scorpio, "saturn" for Aquarius, "jupiter" for Pisces.
   */
  traditional: PlanetId
}

export interface Planet {
  /**
   * The identifier of the celestial body.
   * Examples: "sun", "moon". See the `PLANETS` constant.
   */
  id: PlanetId

  /**
   * The glyph representing the celestial body.
   * Examples: "☉" for the Sun, "☽" for the Moon, "♂" for Mars.
   */
  glyph: string

  /**
   * The group the celestial body belongs to.
   * Examples: "luminary" for the Sun and the Moon, "personal" for Mercury, Venus and Mars.
   */
  type: PlanetTypeId

  /**
   * The signs where the planet is strong or weak by nature.
   */
  dignities: Dignities
}

/**
 * The signs where a planet is in its essential dignities and debilities.
 */
export interface Dignities {
  /**
   * The signs the planet rules, in modern and in traditional astrology, following each sign's `rulers`.
   * Example for Mars: `{ modern: ['aries'], traditional: ['aries', 'scorpio'] }`.
   */
  domicile: { modern: SignId[]; traditional: SignId[] }

  /**
   * The signs opposite those the planet rules, where it is weakest.
   * Example for Mars: `{ modern: ['libra'], traditional: ['taurus', 'libra'] }`.
   */
  detriment: { modern: SignId[]; traditional: SignId[] }

  /**
   * The sign where the planet is exalted, following the tradition.
   * The outer planets have none, as there is no agreement on theirs.
   * Examples: "aries" for the Sun, "capricorn" for Mars, `null` for Uranus.
   */
  exaltation: SignId | null

  /**
   * The sign opposite the exaltation, where the planet is in its fall.
   * Examples: "libra" for the Sun, "cancer" for Mars, `null` for Uranus.
   */
  fall: SignId | null
}

/**
 * Where a body is along the ecliptic.
 */
export interface ZodiacPosition {
  /**
   * The ecliptic longitude, in degrees from 0 (start of Aries) to 360.
   */
  longitude: number

  /**
   * The degree within the sign, from 0 to 30.
   */
  degree: number

  /**
   * The sign the body is in.
   */
  sign: Sign
}

export interface Aspect {
  /**
   * The identifier of the aspect.
   * Examples: "conjunction", "trine", "semi-square". See the `ASPECTS` constant.
   */
  id: AspectId

  /**
   * The angle of the aspect in degrees.
   * Examples: 0 for Conjunction, 90 for Square, 120 for Trine, 180 for Opposition.
   * Septiles divide the circle by 7, so their angle is not a whole number: 360 / 7 ≈ 51.43 for Septile.
   */
  angle: number

  /**
   * The glyph representing the aspect.
   * Quintiles and septiles have no Unicode character, so they use the letters common in astrology software.
   * Examples: "☌" for Conjunction, "△" for Trine, "Q" for Quintile, "bQ" for Bi-quintile, "S" for Septile, "bS" for Bi-septile.
   */
  glyph: string

  /**
   * The harmonic the aspect belongs to: the circle divided by this number gives the
   * smallest angle of its family, and the aspect's angle is a multiple of it.
   * Examples: 4 for Square (360° / 4 = 90°), 8 for Semi-square and Sesqui-square (45° and 3 × 45°),
   * 12 for Semi-sextile and Quincunx (30° and 5 × 30°).
   */
  harmonic: number

  /**
   * Whether the aspect is usually read as harmonious, disharmonious or neutral.
   * This varies between schools, especially for minor aspects.
   * Examples: "harmonious" for Trine, "disharmonious" for Square, "neutral" for Conjunction.
   */
  quality: AspectQualityId

  /**
   * Whether the aspect is a major or a minor one.
   * Examples: "major" for Square, "minor" for Quincunx.
   */
  type: AspectTypeId
}

// The translation of a value made of identifiers, or `never` for one that holds none, e.g. a number
type LabelOf<V> = V extends string
  ? string
  : V extends null
    ? null
    : V extends readonly string[]
      ? string[]
      : V extends object
        ? keyof LabelFields<V> extends never
          ? never
          : LabelFields<V>
        : never

// The fields of an item that hold identifiers, translated. `glyph` is a string but not an identifier
type LabelFields<T> = {
  [K in keyof T as K extends 'id' | 'glyph'
    ? never
    : [LabelOf<T[K]>] extends [never]
      ? never
      : K]: LabelOf<T[K]>
}

/**
 * The translations of an item, as found in `labels` on what {@link i18n.label | `i18n.label()`} returns.
 * It holds the translation of the `id` as `name`, and of every field made of identifiers, such as
 * `element` or `rulers`. Numbers and glyphs are left out, as they are not translated.
 */
export type Labels<T> = LabelFields<T> & {
  /** The translation of the item's `id`. */
  name: string
}

/**
 * An item with its translations added as `labels`, as returned by {@link i18n.label | `i18n.label()`}.
 * Every other field is kept as it is, so it can still be compared with the exported constants.
 */
export type Labeled<T extends { id: string }> = T & { labels: Labels<T> }

export type Dictionary = {
  [key in
    | SignId
    | ElementId
    | ModalityId
    | PlanetId
    | PolarityId
    | BodyPartId
    | CharacterId
    | SeasonId
    | HorizonId
    | MeridianId
    | HouseModalityId
    | PlanetTypeId
    | HouseId
    | AspectId
    | AspectTypeId
    | AspectQualityId
    | DignityId
    | AngleId
    | AxisId]: string
}

export type Dictionaries = Record<Language, Dictionary>

export type SymbolOptions = {
  width?: number | string
  height?: number | string
  fill?: string
  stroke?: string
  /** Stroke thickness, written to the SVG as `stroke-width`. */
  strokeWidth?: number | string
  class?: string
  style?: string
  nonScalingStroke?: boolean
}
