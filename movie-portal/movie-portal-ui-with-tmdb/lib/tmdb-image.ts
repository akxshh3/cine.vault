const BASE = "https://image.tmdb.org/t/p"

/**
 * Build a TMDB image URL from a path like "/abc123.jpg".
 * size examples: w185, w342, w500, w780, original (posters)
 *                w780, w1280, original (backdrops)
 */
export function tmdbImage(
  path: string | null | undefined,
  size: "w185" | "w342" | "w500" | "w780" | "w1280" | "original" = "w500",
): string | null {
  if (!path) return null
  return `${BASE}/${size}${path}`
}
