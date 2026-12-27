import { afterEach, describe, expect, it, spyOn } from 'bun:test'
import type { Dictionary, Language } from '@/definitions'
import { ASPECTS, ELEMENTS, i18n, LANGUAGES, SIGNS, zodiac } from '@/index'
import '@/locale/es'
import '@/locale/ca'
import '@/locale/de'
import '@/locale/fr'
import '@/locale/it'
import '@/locale/pt-BR'

const { t } = i18n

describe('t', () => {
  it('should translate a key into English by default', () => {
    expect(t(SIGNS.CAPRICORN)).toBe('Capricorn')
  })

  it.each([
    ['en', 'Conjunction'],
    ['es', 'Conjunción'],
    ['ca', 'Conjunció'],
    ['de', 'Konjunktion'],
    ['fr', 'Conjonction'],
    ['it', 'Congiunzione'],
    ['pt-BR', 'Conjunção']
  ] as const)(
    'should translate into the given language "%s"',
    (lang, expected) => {
      expect(t(ASPECTS.CONJUNCTION, lang)).toBe(expected)
    }
  )

  it('should return the key itself if no translation is found', () => {
    expect(t('unknown' as keyof Dictionary)).toBe('unknown')
  })

  it.each(['constructor', 'toString', 'hasOwnProperty', '__proto__'])(
    'should not take "%s" from the prototype',
    key => {
      const prototypeKey = key as keyof Dictionary

      expect(t(prototypeKey)).toBe(key)
      expect(t(prototypeKey, 'es')).toBe(key)
      expect(i18n.locale('es').t(prototypeKey)).toBe(key)
    }
  )
})

describe('label', () => {
  const taurus = zodiac.signs.get(SIGNS.TAURUS)

  it('should keep every field and add the translations as labels', () => {
    const result = i18n.label(taurus, 'es')

    expect(result).toMatchObject(taurus)
    expect(result.element).toBe(ELEMENTS.EARTH)
    expect(result.labels).toMatchObject({ name: 'Tauro', element: 'Tierra' })
  })

  it('should translate into English by default', () => {
    expect(i18n.label(taurus).labels.name).toBe('Taurus')
  })

  it('should leave numbers and glyphs out of the labels', () => {
    const { labels } = i18n.label(taurus, 'es')

    expect(labels).not.toHaveProperty('glyph')
    expect(labels).not.toHaveProperty('number')
    expect(labels).not.toHaveProperty('longitude')
  })

  it('should leave out of the labels a string that is not an identifier', () => {
    const item = { id: SIGNS.TAURUS, note: 'constructor' }

    expect(i18n.label(item, 'es').labels).toEqual({ name: 'Tauro' })
  })

  it('should not change the item', () => {
    i18n.label(taurus, 'es')

    expect(taurus.element).toBe('earth')
  })
})

describe('locale', () => {
  it('should fix t and label to a language', () => {
    const es = i18n.locale('es')

    expect(es.t(SIGNS.TAURUS)).toBe('Tauro')
    expect(es.label(zodiac.signs.get(SIGNS.TAURUS)).labels.name).toBe('Tauro')
  })

  it('should keep each locale to its own language', () => {
    const es = i18n.locale('es')
    const ca = i18n.locale('ca')

    expect(es.t(SIGNS.PISCES)).toBe('Piscis')
    expect(ca.t(SIGNS.PISCES)).toBe('Peixos')
  })
})

describe('resolveLanguage', () => {
  const { resolveLanguage } = i18n

  it.each([
    ['es', 'es'],
    ['es-MX', 'es'],
    ['ca-ES-valencia', 'ca'],
    ['pt', 'pt-BR'],
    ['pt-PT', 'pt-BR'],
    ['pt-br', 'pt-BR'],
    ['de_AT', 'de'],
    ['EN-US', 'en']
  ] as const)('should resolve "%s" to "%s"', (tag, expected) => {
    expect(resolveLanguage(tag)).toBe(expected)
  })

  it('should take the first preferred language that is available', () => {
    expect(resolveLanguage(['ja-JP', 'fr-CA', 'es'])).toBe('fr')
  })

  it('should try each preferred language in order, exactly and then by base', () => {
    expect(resolveLanguage(['it-CH', 'it'])).toBe('it')
    expect(resolveLanguage(['pt-PT', 'es'])).toBe('pt-BR')
  })

  it('should fall back to English', () => {
    expect(resolveLanguage(['ja', 'zh-Hant'])).toBe('en')
    expect(resolveLanguage([])).toBe('en')
  })

  it('should only return languages from LANGUAGES', () => {
    const languages: string[] = Object.values(LANGUAGES)

    for (const tag of ['es-AR', 'pt', 'de-CH', 'xx']) {
      expect(languages).toContain(resolveLanguage(tag))
    }
  })
})

describe('has', () => {
  it('should tell the imported languages', () => {
    expect(i18n.has('en')).toBe(true)
    expect(i18n.has('es')).toBe(true)
    expect(i18n.has('pt-BR')).toBe(true)
  })

  it('should reject what is not an imported language', () => {
    expect(i18n.has('ja')).toBe(false)
    expect(i18n.has('ES')).toBe(false)
    expect(i18n.has('')).toBe(false)
  })

  it('should filter the imported languages', () => {
    expect(Object.values(LANGUAGES).filter(i18n.has)).toEqual(
      Object.values(LANGUAGES)
    )
  })
})

describe('missing language warning', () => {
  const nodeEnv = process.env.NODE_ENV
  const warn = spyOn(console, 'warn').mockImplementation(() => {})

  afterEach(() => {
    process.env.NODE_ENV = nodeEnv
    warn.mockClear()
  })

  it('should keep the identifier of a decan as its name', () => {
    const decan = zodiac.decans.get('taurus-2')

    expect(i18n.label(decan, 'ww' as Language).labels.name).toBe('taurus-2')
  })

  it('should warn once per language that has not been imported', () => {
    const language = 'xx' as Language

    expect(t(SIGNS.TAURUS, language)).toBe(SIGNS.TAURUS)
    i18n.label(zodiac.signs.get(SIGNS.TAURUS), language)
    i18n.locale(language).t(SIGNS.ARIES)

    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls[0][0]).toContain("import 'western-signs/locale/xx'")
  })

  it('should warn when a locale is fixed, before translating', () => {
    i18n.locale('yy' as Language)

    expect(warn).toHaveBeenCalledTimes(1)
  })

  it('should not warn for an imported language', () => {
    t(SIGNS.TAURUS, 'es')
    i18n.locale('ca')

    expect(warn).not.toHaveBeenCalled()
  })

  it('should not warn in production', () => {
    process.env.NODE_ENV = 'production'
    t(SIGNS.TAURUS, 'zz' as Language)

    expect(warn).not.toHaveBeenCalled()
  })
})

describe('label with lists', () => {
  it('should translate each value of a list and keep it a list', () => {
    const { dignities } = i18n.label(zodiac.planets.get('mars'), 'es').labels

    expect(dignities.domicile.traditional).toEqual(['Aries', 'Escorpio'])
  })
})
