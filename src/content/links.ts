/**
 * Only https links leave the site. Anything else (javascript:, data:, http:)
 * is dropped, so a bad entry in the content file cannot become a clickable link.
 */
export function safeExternalUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined
  try {
    const url = new URL(raw)
    return url.protocol === 'https:' ? url.href : undefined
  } catch {
    return undefined
  }
}

/** "Rosa Parks: Der Funke der Bürgerrechtsbewegung" → name and what they stand for. */
export function splitStoryTitle(title: string): { name: string; tagline: string } {
  const [name = title, ...rest] = title.split(': ')
  return { name, tagline: rest.join(': ') }
}
