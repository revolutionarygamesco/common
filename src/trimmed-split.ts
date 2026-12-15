export const trimmedSplit = (
  str: string,
  delimiter: string
): string[] => str.split(delimiter).map(str => str.trim())
