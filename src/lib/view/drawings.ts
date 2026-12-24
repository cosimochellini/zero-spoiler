import {
  createContext,
  type RefCallback,
  use,
  useCallback,
  useSyncExternalStore,
} from 'react'

import { useLocale } from '~/i18n/LocaleContext'
import type { Locale } from '~/i18n/locales'
import { useBookmark } from '~/lib/progress/BookmarkContext'
import { serialiseBookmark } from '~/lib/progress/episode'

import type { Drawing, Stroke } from './records'

/** Strokes by id, and the bookmark the server read them at. */
export interface Loaded {
  /** Serialised, empty for no bookmark; `null` when the server did not say. */
  at: null | string
  strokes: Record<string, Stroke[]>
}

/** Fetches the strokes of `ids` in `locale`. */
export type Load = (ids: string[], locale: Locale) => Promise<Loaded>

/**
 * How a page asks for the strokes a list left behind (`Drawing.deferred`).
 * Only a route may call a server function; outside one (a unit test, say)
 * there is none, and a deferred drawing stays an empty frame.
 */
export const DrawingsContext = createContext<Load | null>(null)

/** One drawing to ask for: which, in what series and locale, at what bookmark. */
interface Ask {
  /** The page's bookmark, serialised; empty with none. */
  at: string
  id: string
  load: Load
  locale: Locale
  scope: string
}

// How far off the screen a drawing is asked for: one screen ahead, so it is
// there by the time the reader scrolls to it.
const AHEAD = '100% 0px'
// The most ids one request carries; the server refuses more.
const BATCH = 64
// The fewest, while more are waiting: a list one tile wide brings them near one
// at a time, a request each. About two screens of a phone's list: more saves
// few requests and fetches more drawings a reader who stops never sees (#2393).
const GROUP = 16

// The strokes already here, and the ids already asked for, per series, locale
// and bookmark: two series can file the same id (#2398), and a drawing follows
// the bookmark (a redrawing), so a moved bookmark starts afresh. Kept for the
// tab's life, so Back draws at once.
const fetched = new Map<string, Map<string, Stroke[]>>()
const asked = new Map<string, Set<string>>()
const queued = new Map<string, Ask[]>()
// The boxes on the page still without their strokes, in the order they were
// mounted, near the screen or not. A box leaves when its strokes arrive, when
// it leaves the page and while the bookmark moves.
const waitingBoxes = new Map<Element, Ask>()
const listeners = new Set<() => void>()

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** Files what came back; an id the server left out stays empty. */
function store(
  scope: string,
  ids: string[],
  got: Record<string, Stroke[]>,
): void {
  const into = fetched.get(scope) ?? new Map<string, Stroke[]>()
  fetched.set(scope, into)
  for (const id of ids) {
    into.set(id, Object.hasOwn(got, id) ? (got[id] ?? []) : [])
  }
  for (const listener of listeners) {
    listener()
  }
}

/** Lets a drawing on its way be asked for again. */
function forget(scope: string, id: string): void {
  asked.get(scope)?.delete(id)
}

/**
 * One batch of one scope. A failed one is asked again when next near, and so
 * is one read at another bookmark than the page's: the cookie moves before the
 * page does (`BookmarkProvider`), and strokes filed under the bookmark the
 * reader is leaving could be later than it allows (#2401).
 */
async function send(batch: Ask[]): Promise<void> {
  const [first] = batch
  if (first === undefined) {
    return
  }

  const ids = batch.map((one) => one.id)
  let got: Loaded | null
  try {
    got = await first.load(ids, first.locale)
  } catch {
    got = null
  }
  if (got?.at === first.at) {
    store(first.scope, ids, got.strokes)
    return
  }
  for (const id of ids) {
    forget(first.scope, id)
  }
}

/** Marks a drawing as asked for; false when it already was. */
function claim({ id, scope }: Ask): boolean {
  const sent = asked.get(scope) ?? new Set<string>()
  asked.set(scope, sent)
  if (sent.has(id)) {
    return false
  }

  sent.add(id)
  return true
}

/**
 * The drawings of the same scope still waiting, the nearest first, on either
 * side. Near by position in the list, not on the screen, so no layout is read.
 *
 * ponytail: mount order stands for page order. Tiles a filter puts back
 * between others count as last; they are on the page all the same.
 */
function around({ id, scope }: Ask): Ask[] {
  const line: Ask[] = []
  for (const one of waitingBoxes.values()) {
    if (one.scope === scope) {
      line.push(one)
    }
  }
  const from = line.findIndex((one) => one.id === id)
  if (from === -1) {
    return []
  }

  return line.flatMap((_, far) =>
    [line[from + far], line[from - far]].filter((one) => one !== undefined),
  )
}

/**
 * Fills a small batch up to `GROUP` with the drawings nearest to the last one
 * asked for. Once a request, not on every scroll.
 */
function fill(asks: Ask[]): void {
  const last = asks.at(-1)
  if (last === undefined || asks.length >= GROUP) {
    return
  }

  for (const next of around(last)) {
    if (asks.length < GROUP && claim(next)) {
      asks.push(next)
    }
  }
}

/** Sends every drawing asked for since the last task, a batch at a time. */
function flush(): void {
  for (const asks of queued.values()) {
    fill(asks)
    for (let from = 0; from < asks.length; from += BATCH) {
      void send(asks.slice(from, from + BATCH))
    }
  }
  queued.clear()
}

function enqueue(next: Ask): void {
  if (!claim(next)) {
    return
  }

  if (queued.size === 0) {
    setTimeout(flush, 0)
  }
  queued.set(next.scope, [...(queued.get(next.scope) ?? []), next])
}

/** A record's strokes, and the ref of the box they are drawn in. */
export interface DrawingResult {
  ref: RefCallback<Element>
  strokes: Stroke[]
}

/**
 * A record's strokes, and the ref to put on the box they are drawn in. A
 * drawing sent whole is returned as is; a deferred one is empty until its box
 * comes within a screen of the viewport, then asked for in one batch with
 * its neighbours, at least `GROUP` in all while that many wait. The box keeps
 * its size either way, so nothing moves.
 */
export function useDrawing(id: string, visual: Drawing): DrawingResult {
  const load = use(DrawingsContext)
  const { locale } = useLocale()
  const { bookmark, pending, series } = useBookmark()
  const at = bookmark === null ? '' : serialiseBookmark(bookmark)
  const scope = `${series?.slug ?? ''} ${locale} ${at}`
  const deferred = visual.deferred === true

  const here = useSyncExternalStore(
    subscribe,
    () => (deferred ? fetched.get(scope)?.get(id) : visual.strokes),
    () => (deferred ? undefined : visual.strokes),
  )

  // Watched until the strokes are here, not only until the first ask: a
  // batch that failed is asked again the next time the box comes near. Nothing
  // is asked for while the bookmark moves, and what is on its way may be read
  // at the new one, so the drawing is asked for afresh once the move is done.
  const waiting = deferred && here === undefined
  const ref = useCallback<RefCallback<Element>>(
    (box) => {
      if (!waiting || load === null || box === null) {
        return
      }
      if (pending) {
        forget(scope, id)
        return
      }

      const next = { at, id, load, locale, scope }
      if (typeof IntersectionObserver === 'undefined') {
        enqueue(next)
        return
      }

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            enqueue(next)
          }
        },
        { rootMargin: AHEAD },
      )
      observer.observe(box)
      waitingBoxes.set(box, next)
      return () => {
        observer.disconnect()
        waitingBoxes.delete(box)
      }
    },
    [at, id, load, locale, pending, scope, waiting],
  )

  return { ref, strokes: here ?? [] }
}
