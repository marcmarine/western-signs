import decans from './data/decans.ts'
import { dictionaries } from './data/dictionaries/index.ts'
import type { Dictionary, Labeled, Language } from './definitions.ts'

const warned = new Set<string>()

function getDictionary(language: string): Dictionary | undefined {
  const dictionary = dictionaries.get(language)

  if (!dictionary && !warned.has(language)) {
    warned.add(language)

    try {
      if (process.env.NODE_ENV !== 'production') {
        console.warn(
          `[western-signs] The language "${language}" has not been imported, so identifiers are returned instead of translations. ` +
            `Import it with: import 'western-signs/locale/${language}'`
        )
      }
    } catch {}
  }

  return dictionary
}

/**
 * Tells whether a language has been imported, so its translations are available.
 * English is always available. It also narrows the type of the value to `Language`.
 * @param {string} language - A language, e.g. one chosen by the user.
 * @returns {boolean} `true` if the language has been imported.
 *
 * @example
 * import { LANGUAGES, i18n } from 'western-signs'
 * import 'western-signs/locale/es'
 *
 * i18n.has('es')
 * // Output: true
 *
 * i18n.has('fr')
 * // Output: false
 *
 * Object.values(LANGUAGES).filter(i18n.has)
 * // Output: ['en', 'es']
 */
export function has(language: string): language is Language {
  return dictionaries.has(language)
}

/**
 * Translates a key into the given language, or into English.
 * @param {keyof Dictionary} key - The key to translate, e.g. `SIGNS.TAURUS`.
 * @param {Language} [language] - The language to translate into. Defaults to English.
 * @returns {string} The translated string, or the key itself if no translation is found.
 *
 * @example
 * import { SIGNS, i18n } from 'western-signs'
 * import 'western-signs/locale/es'
 *
 * i18n.t(SIGNS.TAURUS)
 * // Output: Taurus
 *
 * i18n.t(SIGNS.TAURUS, 'es')
 * // Output: Tauro
 */
export function t(key: keyof Dictionary, language: Language = 'en'): string {
  const dictionary = getDictionary(language)

  return dictionary && Object.hasOwn(dictionary, key) ? dictionary[key] : key
}

// Decans have no translation of their own: they are named after their sign, e.g. `Tauro II`
function getName(id: string, dictionary?: Dictionary): string {
  const decan = decans.find(decan => decan.id === id)

  if (decan && dictionary)
    return `${dictionary[decan.sign]} ${'I'.repeat(decan.number)}`

  return dictionary?.[id as keyof Dictionary] ?? id
}

/**
 * Adds the translations of an item into the given language, or into English, as `labels`.
 * The item's fields are kept as they are, so they can still be compared with the exported constants.
 * `labels` holds the translation of the `id` as `name`, and of every field made of identifiers,
 * also inside nested objects such as `rulers`. Numbers and glyphs are left out.
 * @param item - A sign, decan, planet, house, angle or aspect, e.g. from `zodiac.signs.get()`.
 * @param {Language} [language] - The language to translate into. Defaults to English.
 * @returns A copy of the item with its translations as `labels`.
 *
 * @example
 * import { ELEMENTS, SIGNS, i18n, zodiac } from 'western-signs'
 * import 'western-signs/locale/es'
 *
 * const taurus = i18n.label(zodiac.signs.get(SIGNS.TAURUS), 'es')
 *
 * taurus.labels
 * // Output: { name: 'Tauro', element: 'Tierra', rulers: { modern: 'Venus', ... }, ... }
 *
 * taurus.element === ELEMENTS.EARTH
 * // Output: true
 */
export function label<T extends { id: string }>(
  item: T,
  language: Language = 'en'
): Labeled<T> {
  const dictionary = getDictionary(language)
  // English is always registered and has every identifier, so it tells them apart from glyphs
  const isId = (value: unknown): value is keyof Dictionary =>
    typeof value === 'string' &&
    Object.hasOwn(dictionaries.get('en') ?? {}, value)

  // The translation of a value, or `undefined` for one that holds no identifier
  const translate = (value: unknown): unknown => {
    if (value === null) return null
    if (isId(value)) return dictionary?.[value] ?? value
    if (Array.isArray(value))
      return value.every(isId) ? value.map(translate) : undefined
    if (typeof value === 'object') {
      const entries = Object.entries(value)
        .map(([key, value]) => [key, translate(value)])
        .filter(([, value]) => value !== undefined)

      return entries.length > 0 ? Object.fromEntries(entries) : undefined
    }

    return undefined
  }

  const { id, ...rest } = item

  return {
    ...item,
    labels: {
      name: getName(id, dictionary),
      ...(translate(rest) as object)
    }
  } as Labeled<T>
}

/**
 * Picks the language to translate into from the user's preferred ones, e.g. `navigator.languages`.
 * Only languages that have been imported are considered. Each tag is matched in order, first exactly
 * and then by its base language, so `es-MX` gives `es` and `pt` or `pt-PT` give `pt-BR`.
 * @param {string | readonly string[]} languages - Language tags, from most to least preferred.
 * @returns {Language} The first imported language that matches, or English if none does.
 *
 * @example
 * import { i18n } from 'western-signs'
 * import 'western-signs/locale/es'
 * import 'western-signs/locale/pt-BR'
 *
 * i18n.resolveLanguage(['es-MX', 'en'])
 * // Output: es
 *
 * i18n.resolveLanguage(['fr-FR', 'pt-PT'])
 * // Output: pt-BR (French has not been imported)
 *
 * const { t, label } = i18n.locale(i18n.resolveLanguage(navigator.languages))
 */
export function resolveLanguage(
  languages: string | readonly string[]
): Language {
  const available = [...dictionaries.keys()] as Language[]
  const base = (tag: string) => tag.split('-')[0]

  for (const language of typeof languages === 'string'
    ? [languages]
    : languages) {
    const tag = language.trim().replaceAll('_', '-').toLowerCase()
    const match =
      available.find(lang => lang.toLowerCase() === tag) ??
      available.find(lang => base(lang) === base(tag))

    if (match) return match
  }

  return 'en'
}

/**
 * Returns `t` and `label` fixed to the given language, to work in it without passing it on every call.
 * @param {Language} language - The language to translate into.
 *
 * @example
 * import { SIGNS, i18n, zodiac } from 'western-signs'
 * import 'western-signs/locale/es'
 *
 * const es = i18n.locale('es')
 *
 * es.t(SIGNS.TAURUS)
 * // Output: Tauro
 *
 * es.label(zodiac.signs.get(SIGNS.TAURUS)).labels.name
 * // Output: Tauro
 */
export function locale(language: Language) {
  // Warns as soon as the language is fixed, rather than on the first translation
  getDictionary(language)

  return {
    /** Translates a key, as {@link t | `t()`} does. */
    t: (key: keyof Dictionary) => t(key, language),
    /** Translates an item, as {@link label | `label()`} does. */
    label: <T extends { id: string }>(item: T) => label(item, language)
  }
}
