import { type Plain, readAt, readPlain } from '~/lib/plain'
import { useBookmark } from '~/lib/progress/BookmarkContext'
import { serialiseBookmark } from '~/lib/progress/episode'

/**
 * Whether a plain answer that comes after the page belongs on it.
 *
 * A move writes the cookie first, and the page keeps the old bookmark until
 * the new records arrive (`BookmarkProvider`). A call made in that gap, or on
 * its way through it, may be read at the bookmark the page is not at, and
 * could show something later than the page allows (#2401, #2405). So an answer
 * is held to the bookmark of the page that asked, not to the cookie, and a
 * refusal rejects, as a failed call does.
 */

/**
 * The bookmark the page on screen stands at, serialised; empty with none.
 * While the bookmark moves it is still the old one.
 */
export function usePageAt(): string {
  const { bookmark } = useBookmark()
  return bookmark === null ? '' : serialiseBookmark(bookmark)
}

/**
 * Throws unless the server read the answer at `at`. An answer that does not
 * say, as an older server's does not, is refused too: it could be any.
 */
export function holdToPage(answer: Response, at: string): void {
  if (readAt(answer) !== at) {
    throw new Error('Answered at another bookmark than the page’s')
  }
}

/** The payload of an answer for a page at `at`; rejects any other. */
export async function readForPage<T>(answer: Plain<T>, at: string): Promise<T> {
  const value = await readPlain(answer)
  holdToPage(answer, at)
  return value
}
