import { describe, expect, it, vi } from 'vitest'

import type { MapWorld } from '~/components/mapWorld'

import { loadMapWorld, worldCache } from '.'

const WORLD: MapWorld = {
  box: { width: 400, height: 200 },
  fogEnd: { x: 390, y: 100 },
  openingOf: () => ({ x: 0, y: 0, width: 400, height: 200 }),
  sagaSpotOf: (points) => points[0] ?? { x: 0, y: 0 },
  sagaTints: ['azure'],
}

describe('the worlds’ cache', () => {
  it('loads a world once, and hands back the same promise', async () => {
    const fetch = vi.fn<() => Promise<MapWorld>>().mockResolvedValue(WORLD)
    const cache = worldCache({ westeros: fetch })

    expect(cache.loaded('westeros')).toBeUndefined()

    const first = cache.load('westeros')

    expect(cache.load('westeros')).toBe(first)
    await expect(first).resolves.toBe(WORLD)
    expect(cache.loaded('westeros')).toBe(WORLD)
    expect(cache.load('westeros')).toBe(first)
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('forgets a load that fails, so the next one tries again', async () => {
    const fetch = vi
      .fn<() => Promise<MapWorld>>()
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(WORLD)
    const cache = worldCache({ westeros: fetch })

    await expect(cache.load('westeros')).rejects.toThrow('Failed to fetch')
    expect(cache.loaded('westeros')).toBeUndefined()
    await expect(cache.load('westeros')).resolves.toBe(WORLD)
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it('has no world for a series without one, and fetches nothing', async () => {
    const cache = worldCache({})

    await expect(cache.load('hunter-x-hunter')).resolves.toBeNull()
    expect(cache.loaded('hunter-x-hunter')).toBeNull()
  })

  it('loads One Piece’s in a chunk of its own', async () => {
    await expect(loadMapWorld('one-piece')).resolves.toMatchObject({
      box: { width: 1600, height: 800 },
    })
  })

  it('loads Game of Thrones’ with its box alone: no region, no decor', async () => {
    const world = await loadMapWorld('game-of-thrones')

    expect(world).toMatchObject({ box: { width: 1600, height: 800 } })
    expect(world).not.toHaveProperty('regions')
    expect(world).not.toHaveProperty('decor')
    expect(world).not.toHaveProperty('route')
  })
})
