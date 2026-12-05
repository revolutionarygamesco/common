import { describe, it, expect } from 'vitest'
import { primitives } from './testing/index.ts'
import { isUUID } from './uuid.ts'

describe('isUUID', () => {
  it.each(primitives)('rejects %s', (_label, value) => {
    expect(isUUID(value)).toBe(false)
  })

  it('accepts a UUID', () => {
    expect(isUUID(crypto.randomUUID())).toBe(true)
  })
})
