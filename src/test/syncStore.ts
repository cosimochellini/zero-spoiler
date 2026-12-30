import type { SyncRecord } from '~/lib/progress/sync'
import type { SyncStore } from '~/server/sync/store'

/** A sync store in a `Map`. */
export function memorySyncStore(): SyncStore {
  const records = new Map<string, SyncRecord>()
  return {
    get: async (id) => {
      await Promise.resolve()
      return records.get(id) ?? null
    },
    set: async (id, record) => {
      await Promise.resolve()
      records.set(id, { ...record })
    },
  }
}
