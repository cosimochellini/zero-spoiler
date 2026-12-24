/**
 * A server-function payload sent as plain JSON instead of through seroval
 * (#776). Seroval is about three quarters of a server function's CPU, and a
 * payload of plain objects, arrays, strings, numbers and booleans needs none
 * of what it adds. Start hands a returned `Response` to the browser as is.
 *
 * Only for a payload `JSON.stringify` keeps whole: no `undefined` that means
 * something, no `Map`, `Set`, `Date` or promise. `payloads.test.ts` holds
 * every payload sent this way to that.
 *
 * `T` is never set at run time; it only carries the payload's type from the
 * server function to `readPlain`.
 */
export interface Plain<T> extends Response {
  plainOf?: T
}

// The bookmark a plain answer was read at. A header, not a field of the body:
// a tab still open on an older client reads the body as before.
const READ_AT = 'x-bookmark'

/**
 * The payload, as the server function's answer, with the serialised bookmark
 * it was read at: empty with none.
 */
export function plain<T>(value: T, at: string): Plain<T> {
  return Response.json(value, { headers: { [READ_AT]: at } })
}

/**
 * The serialised bookmark an answer was read at, empty for none; `null` when
 * the answer does not say, as an older server's does not.
 */
export function readAt(response: Response): null | string {
  return response.headers.get(READ_AT)
}

/**
 * The payload back, in the browser. An error page in its place (the host's,
 * say) rejects as any failed call does, rather than as a JSON parse error.
 */
export async function readPlain<T>(response: Plain<T>): Promise<T> {
  if (!response.ok) {
    throw new Error(`HTTP ${String(response.status)}`)
  }
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return -- the body is what `plain` wrote from a `T`, on our own server.
  return response.json()
}
