import { describe, it, expect } from 'vitest'
import { removeParams } from './params-remove.ts'

describe('removeParams', () => {
  it('removes the specified parameters', () => {
    const url = new URL('https://test.com/path?a=1&b=2&c=3')
    const actual = removeParams(url, ['a', 'c'])
    expect(actual.toString()).toBe('https://test.com/path?b=2')
    expect(actual).not.toBe(url)
  })

  it('can take a string', () => {
    const actual = removeParams('https://test.com/path?b=2', ['b'])
    expect(actual.toString()).toBe('https://test.com/path')
  })
})
