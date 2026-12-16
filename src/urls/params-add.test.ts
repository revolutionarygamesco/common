import { describe, it, expect } from 'vitest'
import { addParams } from './params-add.ts'

describe('addParams', () => {
  const base: Record<string, string | URL> = { str: 'https://test.com/path?a=1' }
  base.url = new URL(base.str)

  const add: Record<string, string | URLSearchParams> = { str: 'b=2&c=3' }
  add.params = new URLSearchParams(add.str)

  const expectAddition = (url: URL) => {
    expect(url.searchParams.get(('a'))).toBe('1')
    expect(url.searchParams.get(('b'))).toBe('2')
    expect(url.searchParams.get(('c'))).toBe('3')
  }

  it('adds params (URL, URLSearchParams)', () => {
    expectAddition(addParams(base.url, add.params))
  })

  it('adds params (URL, string)', () => {
    expectAddition(addParams(base.url, add.str))
  })

  it('adds params (string, URLSearchParams)', () => {
    expectAddition(addParams(base.str, add.params))
  })

  it('adds params (string, string)', () => {
    expectAddition(addParams(base.str, add.str))
  })

  it('doesn’t change the input URL', () => {
    const actual = addParams(base.url, add.params)
    expect(actual).not.toBe(base.url)
  })
})
