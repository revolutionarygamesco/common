import { describe, it, expect } from 'vitest'
import { random } from './number.ts'

describe('random', () => {
  it('selects a random number between 0 and 1', () => {
    const actual = random()
    expect(actual).toBeGreaterThanOrEqual(0)
    expect(actual).toBeLessThanOrEqual(1)
  })
})
