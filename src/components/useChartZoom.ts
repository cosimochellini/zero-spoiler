import {
  type RefObject,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from 'react'

import type { Box, Point, Rect } from '~/components/chartGeometry'
import {
  type ChartViews,
  MAX_ZOOM,
  sameRect,
  viewsOf,
} from '~/components/chartView'
import { type ChartHands, toChart, useHands } from '~/components/useChartHands'
import { ASSUMED_PHONE, useFrameWidth } from '~/components/useFrameWidth'

/**
 * The chart's window across, and the hands that move it (owner, #728): Ctrl
 * or ⌘ with the wheel zooms about the pointer (Chrome and Firefox send a
 * trackpad's pinch as the same wheel; Safari zooms the page), a plain wheel
 * scrolls the page; a drag pans; two fingers
 * pinch; and the buttons zoom in, out, and between the whole chart and the
 * reader's saga. Nothing moves the page: a horizontal finger pans, a
 * vertical one scrolls as ever (`touch-action: pan-y` on the frame).
 */

/**
 * How wide the chart is drawn across before the page has measured it, at its
 * widest; upright, it is `ASSUMED_PHONE`.
 */
const ASSUMED_WIDTH = 1200
/** One press of + or −. */
const STEP = 1.6
/** How hard the wheel zooms, per pixel it turns. */
const WHEEL = 0.0025
/** How close to the limit counts as there: a zoom is a float. */
const NEAR = 0.001

/** What the chart reads from its window, and the hands it lends the frame. */
export interface ChartZoom {
  /** Ref for the frame: what it measures and what the wheel turns. */
  frameRef: (element: HTMLDivElement | null) => void
  hands: ChartHands
  /** Whether the window is zoomed as far in, or out, as it goes. */
  isIn: boolean
  isOut: boolean
  /** Whether the window holds the whole chart. */
  isWhole: boolean
  /** Pixels per unit of the chart: what decides which names fit. */
  scale: number
  /** Moves the window so a point is in it: a stop the focus reaches. */
  show: (point: Point) => void
  /**
   * Between the whole chart and the window the chart opened on; `null`
   * when it opened on the whole chart, with no bookmark.
   */
  toggle: (() => void) | null
  view: Rect
  /** Zooms in, or out, by one step about the middle. */
  zoomBy: (direction: -1 | 1) => void
}

/** The world's box, what a hand's move does first, and whether it zooms. */
export interface UseChartZoomOptions {
  box: Box
  onMove: () => void
  zoomable: boolean
}

/**
 * The window, opening on `opening`, and the hands that move it, in the
 * world's box. Not `zoomable`, it only measures the frame: the window stays
 * as it opened. Every move a hand makes calls `onMove` first: an open peek
 * closes rather than drift away from its stop. Bringing a focused stop into
 * view does not.
 */
export function useChartZoom(
  opening: Rect,
  { box, onMove, zoomable }: UseChartZoomOptions,
): ChartZoom {
  const views = viewsOf(box)
  const { move: place, read, view, viewRef } = useWindow(opening)
  const move = (next: Rect): void => {
    onMove()
    place(next)
  }
  const [element, setElement] = useState<HTMLDivElement | null>(null)
  const hold = zoomable ? element : null
  const width = useFrameWidth(element, zoomable ? ASSUMED_WIDTH : ASSUMED_PHONE)
  useWheel(hold, viewRef, { move, views })

  return {
    frameRef: setElement,
    hands: useHands(hold, viewRef, { move, views }),
    isIn: views.zoomOf(view) >= MAX_ZOOM - NEAR,
    isOut: views.zoomOf(view) <= 1,
    isWhole: sameRect(view, views.whole),
    scale: width / view.width,
    ...movesOf({ move, opening, place, read, views, zoomable }),
    view,
  }
}

interface ZoomWindow {
  move: (next: Rect) => void
  /** The window as it stands, for a handler to read. */
  read: () => Rect
  view: Rect
  viewRef: RefObject<Rect>
}

/**
 * The window and the one way to move it, which keeps a ref of it for the
 * hands to read mid-gesture. A new bookmark opens a new saga: the window
 * opens on it again.
 */
function useWindow(opening: Rect): ZoomWindow {
  const [view, setView] = useState(opening)
  const [opened, setOpened] = useState(opening)
  const viewRef = useRef(view)
  if (!sameRect(opened, opening)) {
    setOpened(opening)
    setView(opening)
  }
  // eslint-disable-next-line no-restricted-syntax -- mirrors a new bookmark's window into the ref the gesture listeners read; a ref cannot be written in render
  useEffect(() => {
    viewRef.current = view
  }, [view])

  return {
    move: (next) => {
      viewRef.current = next
      setView(next)
    },
    read: () => viewRef.current,
    view,
    viewRef,
  }
}

interface MovesOfOptions extends Pick<ZoomWindow, 'move' | 'read'> {
  opening: Rect
  /** Moves the window and leaves an open peek alone. */
  place: (next: Rect) => void
  views: ChartViews
  zoomable: boolean
}

/** What the buttons and the focus do to the window, read as it stands. */
function movesOf({
  move,
  opening,
  place,
  read,
  views,
  zoomable,
}: MovesOfOptions): Pick<ChartZoom, 'show' | 'toggle' | 'zoomBy'> {
  const { whole } = views

  return {
    show: (point) => {
      place(zoomable ? views.showing(read(), point) : read())
    },
    toggle:
      sameRect(opening, whole) ? null : (
        () => {
          move(sameRect(read(), whole) ? opening : whole)
        }
      ),
    zoomBy: (direction) => {
      move(views.zoomView(read(), direction === 1 ? STEP : 1 / STEP))
    },
  }
}

/** How the wheel moves the window, and how the window moves in its box. */
interface UseWheelOptions {
  move: (next: Rect) => void
  views: ChartViews
}

/** Ctrl or ⌘ with the wheel zooms about the pointer; a plain wheel scrolls. */
function useWheel(
  element: HTMLDivElement | null,
  viewRef: RefObject<Rect>,
  { move, views }: UseWheelOptions,
): void {
  const onMove = useEffectEvent(move)

  // eslint-disable-next-line no-restricted-syntax -- a non-passive wheel listener on the frame
  useEffect(() => {
    if (element === null) {
      return
    }
    const onWheel = (event: WheelEvent): void => {
      if (!event.ctrlKey && !event.metaKey) {
        return
      }
      event.preventDefault()
      const anchor = toChart(element, viewRef.current, {
        x: event.clientX,
        y: event.clientY,
      })
      onMove(
        views.zoomView(
          viewRef.current,
          Math.exp(-event.deltaY * WHEEL),
          anchor,
        ),
      )
    }
    element.addEventListener('wheel', onWheel, { passive: false })

    return () => {
      element.removeEventListener('wheel', onWheel)
    }
  }, [element, viewRef, views])
}
