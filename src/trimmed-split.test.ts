import { describe, it, expect } from 'vitest'
import { trimmedSplit } from './trimmed-split.ts'

describe('trimmedSplit', () => {
  it('returns a split array with each element trimmed of excess whitespace', () => {
    const actual = trimmedSplit('  a, b,  c, d  ,     e    , f, g', ',')
    expect(actual).toEqual(['a', 'b', 'c', 'd', 'e', 'f', 'g'])
  })
})
