import { useEffect, useState } from 'react'

import { REM } from '~/components/chartGeometry'

/** How wide an upright chart is drawn before the page has measured it: a common phone. */
export const ASSUMED_PHONE = 375

/** How many times 16 px the reader's root text is. */
function textSize(): number {
  const { fontSize } = getComputedStyle(document.documentElement)

  return Number(fontSize.replace('px', '')) / REM
}

/**
 * The frame's width, measured where the browser can, assumed elsewhere. In
 * `text` pixels it is the width at a 16 px root that has the same room for
 * words: half the frame's where the reader's text is twice as large.
 *
 * Apart from `useChartZoom`, which also holds the zoom and its hands: a place
 * record's map measures its frame and never zooms, and Rollup pulls a whole
 * module into the chunk that names one export of it (#1570).
 */
export function useFrameWidth(
  element: HTMLDivElement | null,
  assumed: number,
  pixels: 'screen' | 'text' = 'screen',
): number {
  const [width, setWidth] = useState(assumed)

  // eslint-disable-next-line no-restricted-syntax -- a ResizeObserver on the frame
  useEffect(() => {
    if (element === null || typeof ResizeObserver === 'undefined') {
      return
    }
    const observer = new ResizeObserver(([entry]) => {
      const measured = entry?.contentRect.width ?? 0
      if (measured > 0) {
        setWidth(pixels === 'text' ? measured / textSize() : measured)
      }
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [element, pixels])

  return width
}
