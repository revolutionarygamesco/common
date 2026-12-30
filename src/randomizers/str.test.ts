import { describe, it, expect } from 'vitest'
import { generateRandomString } from './str.ts'

describe('generateRandomString', () => {
  it('generates a random string 10 characters long', () => {
    const actual = generateRandomString()
    expect(actual.length).toBe(10)
  })

  it('generates a random string of some other specified length', () => {
    const actual = generateRandomString(3)
    expect(actual.length).toBe(3)
  })

  it('can generate a random string using some other alphabet', () => {
    expect(generateRandomString(3, 'a')).toBe('aaa')
  })
})
