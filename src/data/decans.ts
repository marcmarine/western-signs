import type { Decan } from '../definitions.ts'
import { PLANETS, SIGNS } from './constants.ts'

// The Chaldean order, from the slowest planet to the fastest, but starting at Mars
const FACE_CYCLE = [
  PLANETS.MARS,
  PLANETS.SUN,
  PLANETS.VENUS,
  PLANETS.MERCURY,
  PLANETS.MOON,
  PLANETS.SATURN,
  PLANETS.JUPITER
]

const signIds = Object.values(SIGNS)

// Every value follows from the decan's position along the ecliptic
const decans: Decan[] = signIds.flatMap((sign, signIndex) =>
  ([1, 2, 3] as const).map(number => {
    const index = signIndex * 3 + number - 1

    return {
      face: FACE_CYCLE[index % FACE_CYCLE.length],
      id: `${sign}-${number}`,
      longitude: { start: index * 10, end: (index + 1) * 10 },
      number,
      sign,
      // Signs of the same element are four signs apart
      subsign: signIds[(signIndex + (number - 1) * 4) % signIds.length]
    }
  })
)

export default decans
