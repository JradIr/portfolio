export function normalizePath(pathname) {
  if (!pathname) return '/'
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1)
  }
  return pathname
}

export const miniAppPaths = ['/calculator', '/snake']

export function isMiniAppPath(pathname) {
  return miniAppPaths.includes(normalizePath(pathname))
}
