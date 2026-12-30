import { ALPHANUMERIC } from '../constants/alpha.ts'
import { selectRandomElement } from './el.ts'

export const generateRandomString = (
  length: number = 10,
  alphabet: string | string[] = ALPHANUMERIC
): string => {
  const arr = Array.isArray(alphabet) ? alphabet : alphabet.split('')
  let rnd = ''
  for (let i = 0; i < length; i++) rnd += selectRandomElement(arr)
  return rnd
}
