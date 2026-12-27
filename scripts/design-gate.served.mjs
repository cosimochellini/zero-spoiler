/**
 * Whether a page was served in the state the design gate asked for: answered,
 * at the sample's bookmark, and with its record open. `scripts/design-gate.mjs`
 * asks every page before the detector scans it.
 */

/** What `data-impeccable-ignore` is spelled as in a page. */
const INLINE_IGNORE = 'data-impeccable-ignore'

/**
 * A page as the gate must find it before the detector may scan it: answered,
 * and with nothing in its markup that silences the detector, which neither
 * `--no-config` nor `--no-inline-ignores` turns off.
 * @param {{status: number, html: string}} response What the server sent.
 * @returns {null | string} What is wrong, or null.
 */
export function pageProblem({ status, html }) {
  if (status !== 200) {
    return `answered ${status}, expected 200`
  }
  return html.includes(INLINE_IGNORE) ?
      `carries ${INLINE_IGNORE}, which hides a finding from the gate: waive it in .impeccable/config.json with a reason instead`
    : null
}

/**
 * Whether `?ep=N` set the bookmark. The site drops a number it does not
 * accept with the same 302 and no cookie, and the page then renders as a new
 * reader's.
 * @param {{slug: string, ep: number}} page The page asked for.
 * @param {{status: number, setCookie: null | string}} response The answer
 *   to its address with `?ep=N`, not followed.
 * @returns {null | string} What is wrong, or null.
 */
export function bookmarkProblem({ slug, ep }, { status, setCookie }) {
  if (status !== 302) {
    return `?ep=${ep} answered ${status}, expected the 302 that sets the bookmark`
  }
  return setCookie?.split(';', 1)[0].endsWith(`${slug}=${ep}`) ?
      null
    : `?ep=${ep} set no ${slug} bookmark (Set-Cookie: ${setCookie ?? 'none'})`
}

/**
 * A bookmarked page as the gate must find it. A record whose gate moved past
 * the sample's bookmark still answers 200, as a page under fog. An open
 * record's page has the record's own card as its `og:image`.
 * @param {{slug: string, locale: string, ep: number, id?: string, path: string}} page The
 *   page asked for.
 * @param {{status: number, html: string}} response What the server sent
 *   with the bookmark cookie.
 * @returns {null | string} What is wrong, or null.
 */
export function bookmarkedPageProblem(page, response) {
  const { slug, locale, ep, id } = page
  const problem = pageProblem(response)
  if (problem !== null || id === undefined) {
    return problem
  }
  const open = response.html.includes(`/og/${slug}/${locale}/${id}.png`)
  return open ? null : (
      `is under fog at episode ${ep}: raise the bookmark or pick another record in scripts/design-gate.samples.mjs`
    )
}
