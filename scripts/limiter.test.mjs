import { expect, it } from 'vitest'

import { limiter } from './limiter.mjs'

it('runs two at a time, in order, and goes on after one fails', async () => {
  const inTurn = limiter(2)
  const started = []
  let running = 0
  let most = 0
  const run = async (name) => {
    started.push(name)
    running += 1
    most = Math.max(most, running)
    await Promise.resolve()
    running -= 1
    if (name === 'b') {
      throw new Error('b')
    }
  }

  const results = await Promise.allSettled(
    ['a', 'b', 'c', 'd', 'e'].map((name) => inTurn(() => run(name))),
  )

  expect(started).toStrictEqual(['a', 'b', 'c', 'd', 'e'])
  expect(most).toBe(2)
  expect(results.map(({ status }) => status)).toStrictEqual([
    'fulfilled',
    'rejected',
    'fulfilled',
    'fulfilled',
    'fulfilled',
  ])
})
