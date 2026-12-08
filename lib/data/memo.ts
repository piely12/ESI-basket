import 'server-only'

/**
 * Short-lived in-memory cache for public reads, per server instance.
 * An entry is reused for at most TTL_MS, then read again from the database:
 * public data is never more than a minute old, whatever happens elsewhere.
 */
const TTL_MS = 60_000
const MAX_ENTRIES = 500

type Entry = { at: number; value: unknown }
const entries = new Map<string, Entry>()
const inFlight = new Map<string, Promise<unknown>>()

export async function remember<R>(key: string, load: () => Promise<R>): Promise<R> {
  const hit = entries.get(key)
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value as R

  // Concurrent visitors share one database read.
  const pending = inFlight.get(key)
  if (pending) return pending as Promise<R>

  const read = load()
    .then((value) => {
      if (entries.size >= MAX_ENTRIES) entries.clear()
      entries.set(key, { at: Date.now(), value })
      return value
    })
    .catch((error) => {
      // Database unavailable: an expired copy is better than an empty page.
      if (hit) return hit.value as R
      throw error
    })
    .finally(() => inFlight.delete(key))
  inFlight.set(key, read)
  return read
}

/** Forget every cached public read (after a staff change). */
export function forgetAll() {
  entries.clear()
}
