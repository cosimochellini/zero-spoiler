import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  COPY_RELOADED,
  loadOrReload,
  MAP_RELOADED,
  type ReloadPage,
} from './reloadOnce'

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

    await expect(
      loadOrReload(loading, { flag: COPY_RELOADED, page }),
    ).resolves.toBe('ok')
    expect(page.reloads()).toBe(0)
  })

  it('reloads the page once per tab and address, then throws', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {
      // Silenced: the second failure logs on purpose.
    })
    const page = pageAt('/one-piece/en/places')

    // The first failure reloads, and never settles: the page is going.
    const first = loadOrReload(failing, { flag: COPY_RELOADED, page })
    await settle()

    expect(page.reloads()).toBe(1)
    await expect(
      Promise.race([first, Promise.resolve('pending')]),
    ).resolves.toBe('pending')

    // The reloaded page failing too throws instead of reloading again.
    await expect(
      loadOrReload(failing, { flag: COPY_RELOADED, page }),
    ).rejects.toThrow(TypeError)
    expect(page.reloads()).toBe(1)

    // Another address is another page.
    const other = pageAt('/one-piece/en/places/dressrosa')
    void loadOrReload(failing, { flag: COPY_RELOADED, page: other })
    await settle()

    expect(other.reloads()).toBe(1)
  })

  it('forgets the reload once a load succeeds, so a later break reloads again', async () => {
    const page = pageAt('/one-piece/en/places')

    void loadOrReload(failing, { flag: COPY_RELOADED, page })
    await settle()
    await loadOrReload(loading, { flag: COPY_RELOADED, page })
    void loadOrReload(failing, { flag: COPY_RELOADED, page })
    await settle()

    expect(page.reloads()).toBe(2)
  })

  it.each([
    { fails: COPY_RELOADED, loads: MAP_RELOADED, failingFirst: true },
    { fails: COPY_RELOADED, loads: MAP_RELOADED, failingFirst: false },
    { fails: MAP_RELOADED, loads: COPY_RELOADED, failingFirst: true },
    { fails: MAP_RELOADED, loads: COPY_RELOADED, failingFirst: false },
  ])(
    'reloads once for $fails while $loads loads beside it, with no loop (first: $failingFirst)',
    async ({ fails, failingFirst, loads }) => {
      vi.spyOn(console, 'error').mockImplementation(() => {
        // Silenced: the second document's failure logs on purpose.
      })
      const outcome = { reloads: 0, thrown: false }
      // Up to five documents at one address, each running both loaders
      // together as the router does before hydrating.
      for (let document = 0; document < 5; document += 1) {
        const page = pageAt('/one-piece/en/places')
        const failingLoad = async (): Promise<void> => {
          try {
            await loadOrReload(failing, { flag: fails, page })
          } catch {
            outcome.thrown = true
          }
        }
        const loadingLoad = async (): Promise<void> => {
          await loadOrReload(loading, { flag: loads, page })
        }
        const both =
          failingFirst ?
            [failingLoad(), loadingLoad()]
          : [loadingLoad(), failingLoad()]
        void Promise.all(both)
        await settle()
        outcome.reloads += page.reloads()
        if (outcome.thrown) {
          break
        }
      }

      expect(outcome).toStrictEqual({ reloads: 1, thrown: true })
    },
  )

  it('only rethrows for a navigation that was superseded', async () => {
    const page = pageAt('/one-piece/en/places')
    const navigation = new AbortController()
    navigation.abort()

    await expect(
      loadOrReload(failing, {
        flag: COPY_RELOADED,
        page,
        signal: navigation.signal,
      }),
    ).rejects.toThrow(TypeError)
    expect(page.reloads()).toBe(0)
  })
})
