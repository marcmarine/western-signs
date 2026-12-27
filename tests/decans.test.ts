import { describe, expect, it } from 'bun:test'
import { i18n, SIGNS, zodiac } from '@/index'
import '@/locale/es'

describe('zodiac.decans', () => {
  it('should get a decan by identifier', () => {
    expect(zodiac.decans.get('taurus-2')).toEqual({
      id: 'taurus-2',
      face: 'moon',
      longitude: { start: 40, end: 50 },
      number: 2,
      sign: 'taurus',
      subsign: 'virgo'
    })
  })

  it('should get a decan by sign and number', () => {
    expect(zodiac.decans.get(SIGNS.TAURUS, 2)).toBe(
      zodiac.decans.get('taurus-2')
    )
  })

  it('should return undefined for what is not a decan', () => {
    expect(zodiac.decans.get('taurus')).toBeUndefined()
    expect(zodiac.decans.get('taurus-4')).toBeUndefined()
    expect(zodiac.decans.get('taurus', 4)).toBeUndefined()
  })

  it('should cover the ecliptic with thirty-six ranges of 10°, in order', () => {
    const decans = zodiac.decans.all()

    expect(decans).toHaveLength(36)
    decans.forEach((decan, index) => {
      expect(decan.longitude).toEqual({
        start: index * 10,
        end: (index + 1) * 10
      })
      expect(decan.sign).toBe(zodiac.signs.at(decan.longitude.start).id)
    })
  })

  it.each([
    [0, 'aries-1'],
    [9.999, 'aries-1'],
    [10, 'aries-2'],
    [45.48, 'taurus-2'],
    [359.999, 'pisces-3'],
    [360, 'aries-1'],
    [-10, 'pisces-3']
  ])('should find the decan at %d°', (longitude, id) => {
    expect(zodiac.decans.at(longitude).id as string).toBe(id)
  })

  it('should throw if the longitude is not a finite number', () => {
    expect(() => zodiac.decans.at(Number.NaN)).toThrow('Invalid longitude')
  })

  // The traditional table of faces, written out to check the cycle against it
  it.each([
    ['aries', ['mars', 'sun', 'venus']],
    ['taurus', ['mercury', 'moon', 'saturn']],
    ['gemini', ['jupiter', 'mars', 'sun']],
    ['cancer', ['venus', 'mercury', 'moon']],
    ['leo', ['saturn', 'jupiter', 'mars']],
    ['virgo', ['sun', 'venus', 'mercury']],
    ['libra', ['moon', 'saturn', 'jupiter']],
    ['scorpio', ['mars', 'sun', 'venus']],
    ['sagittarius', ['mercury', 'moon', 'saturn']],
    ['capricorn', ['jupiter', 'mars', 'sun']],
    ['aquarius', ['venus', 'mercury', 'moon']],
    ['pisces', ['saturn', 'jupiter', 'mars']]
  ])('should give the faces of %s', (sign, faces) => {
    const decans = zodiac.decans.all().filter(decan => decan.sign === sign)

    expect(decans.map(decan => decan.face as string)).toEqual(faces)
  })

  it('should give the decans of a sign to the signs of its element, from itself', () => {
    for (const sign of zodiac.signs.all()) {
      const subsigns = zodiac.decans
        .all()
        .filter(decan => decan.sign === sign.id)
        .map(decan => zodiac.signs.get(decan.subsign))

      expect(subsigns[0].id).toBe(sign.id)
      expect(new Set(subsigns).size).toBe(3)
      for (const subsign of subsigns) expect(subsign.element).toBe(sign.element)
    }
    expect(zodiac.decans.get('cancer-2').subsign).toBe('scorpio')
    expect(zodiac.decans.get('pisces-2').subsign).toBe('cancer')
  })

  it('should be frozen', () => {
    const decan = zodiac.decans.get('aries-1')

    expect(Object.isFrozen(decan)).toBe(true)
    expect(Object.isFrozen(decan.longitude)).toBe(true)
  })

  describe('with i18n.label()', () => {
    it('should name the decan after its sign and translate its fields', () => {
      const decan = zodiac.decans.get('taurus-2')

      expect(i18n.label(decan, 'es').labels).toEqual({
        name: 'Tauro II',
        face: 'Luna',
        sign: 'Tauro',
        subsign: 'Virgo'
      })
      expect(i18n.label(decan).labels.name).toBe('Taurus II')
    })
  })
})
