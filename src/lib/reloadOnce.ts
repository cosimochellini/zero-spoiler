/**
 * Loading a chunk the page cannot do without, and reloading the page once
 * when it fails: the shared copy (`loadDictionaryOrReload`) and a series'
 * world map (`loadMapWorldOrReload`) share it, and its flag, once per tab
 * and address (#930).
 */

const RELOADED = 'zs-copy-reloaded:'

/** The page a failed load would reload: its address, and how to reload it. */
export interface ReloadPage {
  address: () => string
  reload: () => void
}

/** The page in the address bar. Throws off the browser, when read. */
const CURRENT_PAGE: ReloadPage = {
  address: () => location.pathname + location.search,
  reload: () => {
    location.reload()
  },
}

/**
 * Marks the page as reloaded for this tab. False when it already was, or
 * when storage is out of reach (private mode, blocked storage, the server):
 * then nothing reloads, so a reload can never loop.
 */
function firstReload(page: ReloadPage): boolean {
  try {
    const flag = RELOADED + page.address()
    const fresh = sessionStorage.getItem(flag) === null
    sessionStorage.setItem(flag, '1')
    return fresh
  } catch {
    return false
  }
}

function forgetReload(page: ReloadPage): void {
  try {
    sessionStorage.removeItem(RELOADED + page.address())
  } catch {
    // Nothing was stored.
  }
}

/** The navigation a load belongs to, and the page it would reload. */
export interface LoadOrReloadOptions {
  /** The page in the address bar unless a test hands its own. */
  page?: ReloadPage
  /** The navigation's own: once superseded, a failure only rethrows. */
  signal?: AbortSignal | undefined
}

/**
 * `load` for the page in the address bar: the one served, or the one a
 * navigation has just pushed (the router writes history before it loads).
 * When the chunk cannot be fetched, the page reloads, once per tab: the
 * fresh document names the chunks the current deploy serves, and its fresh
 * module map lets Safari ask again for a chunk whose import failed (#930).
 * No retry here first: the reload is the retry that works in every browser
 * and after a deploy. When the reload did not help either, the cause is
 * logged and thrown.
 *
 * `signal` is the navigation's own: once a newer navigation has superseded
 * it, the address bar shows another page, so a failure only rethrows, for
 * the router to drop with the rest of the abandoned navigation.
 */
export async function loadOrReload<T>(
  load: () => Promise<T>,
  { page = CURRENT_PAGE, signal }: LoadOrReloadOptions = {},
): Promise<T> {
  let loaded: T
  try {
    loaded = await load()
  } catch (error) {
    if (signal?.aborted === true) {
      throw error
    }
    if (!firstReload(page)) {
      // eslint-disable-next-line no-console -- a broken chunk after a deploy would otherwise leave every page static without a word.
      console.error(error)
      throw error
    }
    page.reload()
    // The page is on its way out: nothing renders in the meantime.
    return new Promise<never>(() => {
      // Never settles, on purpose.
    })
  }
  forgetReload(page)

  return loaded
}
