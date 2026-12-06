import { useElementScrollRestoration } from '@tanstack/react-router'
import { useEffect } from 'react'

/**
 * A reload deep in a list the served page leaves out: the character shelves
 * (#776), the places index (#781). The router puts the page back where it
 * was as soon as it renders, but the served page is shorter than the list,
 * and the position comes back clamped. Once the page is tall enough again,
 * finish the job: once, and not after the reader has moved on their own.
 */
export function useScrollBackOnceTall(served: boolean): void {
  const saved = useSavedScroll()

  // eslint-disable-next-line no-restricted-syntax -- a ResizeObserver on the body and window input listeners
  useEffect(() => {
    if (
      !served
      || saved === undefined
      || typeof ResizeObserver === 'undefined'
    ) {
      return
    }

    const observer = new ResizeObserver(() => {
      if (document.documentElement.scrollHeight - innerHeight < saved) {
        return
      }
      stopWatching()
      if (scrollY < saved) {
        scrollTo(scrollX, saved)
      }
    })
    const moved = new AbortController()
    function stopWatching(): void {
      observer.disconnect()
      moved.abort()
    }
    whenTheReaderMoves(stopWatching, moved.signal)
    observer.observe(document.body)

    return stopWatching
  }, [saved, served])
}

/** Calls `stop` at the reader's first move of their own, until `signal`. */
function whenTheReaderMoves(stop: () => void, signal: AbortSignal): void {
  for (const moved of ['keydown', 'pointerdown', 'touchstart', 'wheel']) {
    addEventListener(moved, stop, { passive: true, signal })
  }
}

/**
 * Where the router put the page back to, or `undefined` on a fresh visit. It
 * keeps that until the reader leaves, whatever they scroll in between.
 */
function useSavedScroll(): number | undefined {
  return useElementScrollRestoration({
    // eslint-disable-next-line unicorn/prefer-global-this -- the router files the page's own scroll under `window` itself, and `globalThis` is not typed as a Window.
    getElement: () => window,
  })?.scrollY
}

/**
 * A link to a part of a list the served page leaves out: a record's debut
 * links its arc's shelf (`arcAnchor`), which arrives after the browser's
 * own jump to the hash. Once the element is on the page, scroll to it: once,
 * on a fresh visit only, so Back and a reload keep the position the router
 * restores (`useScrollBackOnceTall`), and shelves read again later stay put.
 * Not after the reader has moved on their own.
 */
export function useScrollToHashOnce(): void {
  const saved = useSavedScroll()

  // eslint-disable-next-line no-restricted-syntax -- a MutationObserver on the body and window input listeners
  useEffect(() => {
    // An arc's anchor is its id, a plain slug: nothing to decode.
    const id = location.hash.slice(1)
    if (
      saved !== undefined
      || id === ''
      || typeof MutationObserver === 'undefined'
    ) {
      return
    }

    const observer = new MutationObserver(scrollWhenThere)
    const moved = new AbortController()
    function stopWatching(): void {
      observer.disconnect()
      moved.abort()
    }
    whenTheReaderMoves(stopWatching, moved.signal)
    function scrollWhenThere(): void {
      const target = document.querySelector(`#${CSS.escape(id)}`)
      if (target === null) {
        return
      }
      stopWatching()
      target.scrollIntoView()
    }
    observer.observe(document.body, { childList: true, subtree: true })
    scrollWhenThere()

    // A restore entry that turns up later is the reader's own scroll: it
    // stops the watch, and the next run returns at once.
    return stopWatching
  }, [saved])
}
