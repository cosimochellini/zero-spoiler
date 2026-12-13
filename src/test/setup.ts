import '@testing-library/jest-dom/vitest'
// Registers the jest-dom matchers on Vitest's `expect` and augments the
// matcher types via `declare module 'vitest'`.
import { vi } from 'vitest'

import { loadMapWorld } from '~/components/maps'
import { LOCALES } from '~/i18n/locales'
import { loadDictionary } from '~/i18n/translate'

// The shared copy of every locale, which a page has loaded by the time it
// renders: the root route awaits it (`src/routes/__root.tsx`).
await Promise.all(LOCALES.map(async (locale) => loadDictionary(locale)))
// The world maps, which a places page has loaded by the time it draws: the
// places routes and the router load them (`loadMapWorld`).
await Promise.all([loadMapWorld('one-piece'), loadMapWorld('game-of-thrones')])

// No explicit `afterEach(cleanup)` here on purpose. Vitest runs with
// `globals: true`, so Testing Library registers its own auto-cleanup, and a
// second manual one would only be a duplicate of it.

/**
 * jsdom 30 ships `HTMLDialogElement` without `showModal` and `close`, and the
 * bookmark dialog is nothing without them. This is the smallest stand-in
 * that makes the component testable: the `open` attribute (which jsdom's
 * default stylesheet already reads, `dialog:not([open]) { display: none }`),
 * focus on the first control, a `close` event on close, and Escape as a
 * cancelable `cancel` followed by a close. Guarded so a jsdom that grows the
 * real thing is left alone, and skipped under the plain Node environment the
 * gate scripts' tests ask for.
 */
if (
  typeof HTMLDialogElement !== 'undefined'
  && typeof HTMLDialogElement.prototype.showModal !== 'function'
) {
  HTMLDialogElement.prototype.showModal = function showModal(
    this: HTMLDialogElement,
  ) {
    if (this.hasAttribute('open')) {
      throw new DOMException('The dialog is already open.', 'InvalidStateError')
    }
    this.setAttribute('open', '')
    const first = this.querySelector<HTMLElement>(
      'input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    first?.focus()
  }

  HTMLDialogElement.prototype.close = function close(
    this: HTMLDialogElement,
    returnValue?: string,
  ) {
    if (!this.hasAttribute('open')) {
      return
    }
    this.removeAttribute('open')
    if (returnValue !== undefined) {
      this.returnValue = returnValue
    }
    this.dispatchEvent(new Event('close'))
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return
    }
    const dialog = document.querySelector<HTMLDialogElement>('dialog[open]')
    if (dialog === null) {
      return
    }
    const cancel = new Event('cancel', { cancelable: true })
    if (dialog.dispatchEvent(cancel)) {
      dialog.close()
    }
  })
}

/**
 * A window that matches no query, wide and with no preference, so the sea
 * chart is drawn across; a test that needs a narrow window spies on it.
 * jsdom's own `matchMedia` (31.1+) answers for a 1024 × 768 screen and its
 * `matches` cannot be overridden, so this replaces it. Skipped under the
 * plain Node environment, as above.
 */
if (typeof document !== 'undefined') {
  Object.defineProperty(globalThis, 'matchMedia', {
    value: (media: string): MediaQueryList =>
      Object.assign(new EventTarget(), {
        matches: false,
        media,
        onchange: null,
        addListener: vi.fn<() => void>(),
        removeListener: vi.fn<() => void>(),
      }),
    writable: true,
  })
}

/**
 * jsdom does not lay out, so it has no `scrollIntoView`. The line that says
 * what a bookmark move changed scrolls itself into view; a stand-in that does
 * nothing lets every test that saves a bookmark run. Skipped under the plain
 * Node environment, as above.
 */
if (
  typeof Element !== 'undefined'
  && typeof Element.prototype.scrollIntoView !== 'function'
) {
  Object.defineProperty(Element.prototype, 'scrollIntoView', {
    configurable: true,
    value: vi.fn<() => void>(),
    writable: true,
  })
}
