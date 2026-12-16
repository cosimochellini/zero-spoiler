/**
 * The characters page's own search parameter: the query, named as the other
 * pages name theirs and clear of the bookmark's `ep`, `s` and `ch`
 * (`src/lib/progress/linkBookmark.ts`). It is left out when blank, so the
 * plain address stays plain.
 */
export interface CharacterParams {
  q?: string
}

/**
 * The query a query string names, kept as typed, spaces and all. A blank one,
 * or a value that is not text (a hand-written `?q=123` parses as a number), is
 * left out.
 */
export function parseCharacterParams(
  search: Record<string, unknown>,
): CharacterParams {
  const { q } = search

  return typeof q === 'string' && q.trim() !== '' ? { q } : {}
}
