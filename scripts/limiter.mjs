/**
 * Runs jobs at most `width` at a time, the others in the order they came.
 * The detector gives up on a browser it has waited 120 s for, so the gate
 * keeps its runs in a queue of its own, where waiting costs nothing.
 * @param {number} width How many run together.
 * @returns {<T>(job: () => Promise<T>) => Promise<T>} Runs a job in its turn.
 */
export function limiter(width) {
  let free = width
  /** @type {Set<() => void>} */
  const waiting = new Set()
  return async (job) => {
    if (free > 0) {
      free -= 1
    } else {
      const turn = Promise.withResolvers()
      waiting.add(turn.resolve)
      await turn.promise
    }
    try {
      return await job()
    } finally {
      const [next] = waiting
      if (next === undefined) {
        free += 1
      } else {
        waiting.delete(next)
        next()
      }
    }
  }
}
