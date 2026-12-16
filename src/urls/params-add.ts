const addParams = (
  base: URL | string,
  params: URLSearchParams | string
): URL => {
  const b = new URL(base)
  const a = new URLSearchParams(params)

  for (const [key, value] of a.entries()) {
    b.searchParams.set(key, value)
  }

  return b
}

export default addParams
