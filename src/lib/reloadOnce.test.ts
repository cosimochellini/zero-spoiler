import { afterEach, describe, expect, it, vi } from 'vitest'

import { loadOrReload, type ReloadPage } from './reloadOnce'

/** A page that counts its reloads. */
interface CountedPage extends ReloadPage {
  reloads: () => number
}

/** A page at an address, counting its reloads. */
function pageAt(address: string): CountedPage {
  let reloads = 0
  return {
    address: () => address,
    reload: () => {
      reloads += 1
    },
    reloads: () => reloads,
  }
}

/** A chunk that cannot be fetched. */
const failing = vi
  .fn<() => Promise<never>>()
  .mockRejectedValue(
    new TypeError('Failed to fetch dynamically imported module'),
  )

/** A chunk that loads. */
const loading = vi.fn<() => Promise<string>>().mockResolvedValue('ok')

/** Lets a load that failed reach its reload. */
async function settle(): Promise<void> {
  await new Promise((resolve) => {
    setTimeout(resolve, 0)
  })
}

describe('a chunk the page cannot do without', () => {
  afterEach(() => {
    sessionStorage.clear()
    vi.restoreAllMocks()
  })

  it('hands back what loaded, and reloads nothing', async () => {
    const page = pageAt('/one-piece/en/places')

    await expect(loadOrReload(loading, { page })).resolves.toBe('ok')
    expect(page.reloads()).toBe(0)
  })

  it('reloads the page once per tab and address, then throws', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {
      // Silenced: the second failure logs on purpose.
    })
    const page = pageAt('/one-piece/en/places')

    // The first failure reloads, and never settles: the page is going.
    const first = loadOrReload(failing, { page })
    await settle()

    expect(page.reloads()).toBe(1)
    await expect(
      Promise.race([first, Promise.resolve('pending')]),
    ).resolves.toBe('pending')

    // The reloaded page failing too throws instead of reloading again.
    await expect(loadOrReload(failing, { page })).rejects.toThrow(TypeError)
    expect(page.reloads()).toBe(1)

    // Another address is another page.
    const other = pageAt('/one-piece/en/places/dressrosa')
    void loadOrReload(failing, { page: other })
    await settle()

    expect(other.reloads()).toBe(1)
  })

  it('forgets the reload once a load succeeds, so a later break reloads again', async () => {
    const page = pageAt('/one-piece/en/places')

    void loadOrReload(failing, { page })
    await settle()
    await loadOrReload(loading, { page })
    void loadOrReload(failing, { page })
    await settle()

    expect(page.reloads()).toBe(2)
  })

  it('only rethrows for a navigation that was superseded', async () => {
    const page = pageAt('/one-piece/en/places')
    const navigation = new AbortController()
    navigation.abort()

    await expect(
      loadOrReload(failing, { page, signal: navigation.signal }),
    ).rejects.toThrow(TypeError)
    expect(page.reloads()).toBe(0)
  })
})
