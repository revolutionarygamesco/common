const removeParams = (
  url: URL | string,
  keys: string[]
): URL => {
  const u = new URL(url)
  for (const key of keys) {
    u.searchParams.delete(key)
  }
  return u
}

export default removeParams
