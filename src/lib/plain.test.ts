import { describe, expect, it } from 'vitest'

import { plain, readAt, readPlain } from './plain'

describe('a plain payload', () => {
  it('reads back as what was sent', async () => {
    await expect(
      readPlain(plain({ at: '1150', ids: [1] }, '1150')),
    ).resolves.toStrictEqual({ at: '1150', ids: [1] })
  })

  it('says the bookmark it was read at, and nothing when the server did not', () => {
    expect(readAt(plain([], '1150'))).toBe('1150')
    expect(readAt(plain([], ''))).toBe('')
    expect(readAt(Response.json([]))).toBeNull()
  })

  it('rejects an error page as a failed call, not a parse error', async () => {
    await expect(readPlain(new Response('x', { status: 502 }))).rejects.toThrow(
      'HTTP 502',
    )
  })
})
