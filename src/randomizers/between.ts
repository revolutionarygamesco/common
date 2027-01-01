import { random } from './number.ts'

export const selectRandomBetween = (
  min: number,
  max: number
): number => {
  return Math.floor(random() * (max - min + 1)) + min
}
