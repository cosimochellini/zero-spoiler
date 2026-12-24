import { isNotFound } from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'

import { plain } from '~/lib/plain'

import { withBands } from './-found'

describe('a record page with its bands asked apart', () => {
  it('is the page with the bands read beside it', async () => {
    const page = await withBands(
      Promise.resolve({ detail: 'page' }),
      Promise.resolve(plain(['band'], '')),
    )

    expect(page).toStrictEqual({ bands: ['band'], detail: 'page' })
  })

  it('is not found when the archive files no such page', async () => {
    const asked = withBands(
      Promise.resolve(null),
      Promise.resolve(plain(null, '')),
    )

    await expect(asked).rejects.toSatisfy(isNotFound)
  })
})
