import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import {
  type Box,
  boxOf,
  type Orientation,
  type Point,
  project,
  type Rect,
  rem,
  sideOf,
} from '~/components/chartGeometry'
import { type LabelFrame, layoutLabels } from '~/components/chartLabelLayout'
import type { LabelBox } from '~/components/chartLabels'
import { styles } from '~/components/SeaChart.styles'
import { pointOf, type StopName } from '~/components/seaChartModel'
import type { StopView } from '~/lib/view/places'

const PERCENT = 100
const CURRENT_LETTERS = 20

interface PlacedName {
  at: Point
  box: LabelBox
  id: string
  marked: boolean
  name: string
}

export interface StopNamesProps {
  bounds?: Rect | undefined
  /** The world's box. */
  box: Box
  here: null | StopView
  /** The id of the stop whose name is set in gold. */
  marked?: string | undefined
  names: StopName[]
  orientation: Orientation
  scale: number
}

/**
 * Reached names stay written at every zoom, with leaders when they need room.
 * A place's map keeps them inside its stretch (`bounds`), leaves out one that
 * would cover another, sets its own stop's name in gold (`marked`), and takes
 * its `scale` in text pixels (`useFrameWidth`): its boxes grow with the text.
 */
export function StopNames({
  bounds,
  box,
  names,
  here,
  marked,
  orientation,
  scale,
}: StopNamesProps): ReactElement {
  const world = boxOf(orientation, box)
  const placed = placedOf(names, here, {
    bounds,
    box,
    marked,
    orientation,
    scale,
  })
  const room = { x: world.x * scale, y: world.y * scale }

  return (
    <>
      <Leaders
        labels={placed}
        scale={scale}
        world={world}
      />
      {placed.map((label) => (
        <NameLabel
          key={label.id}
          label={label}
          length={bounds === undefined ? px : rem}
          room={room}
        />
      ))}
    </>
  )
}

interface PlacedOfOptions extends LabelFrame {
  marked?: string | undefined
}

/**
 * Every name with its box, in the order given. Where that leaves out the stop
 * just before or after the page's own (a place's map alone), they are laid again
 * by how many stops away they are, the earlier first. That names both at the
 * last bookmark; on a screen under 350 px one can still find no room at another.
 */
function placedOf(
  names: StopName[],
  here: null | StopView,
  options: PlacedOfOptions,
): PlacedName[] {
  const placed = laidOf(names, here, options)
  const written = new Set(placed.map(({ id }) => id))
  if (names.every(({ away, port }) => away !== 1 || written.has(port.id))) {
    return placed
  }

  return laidOf(
    names.toSorted((a, b) => (a.away ?? 0) - (b.away ?? 0)),
    here,
    options,
  )
}

/** The names that find room, the reader's own label's room kept clear. */
function laidOf(
  names: StopName[],
  here: null | StopView,
  { marked, ...frame }: PlacedOfOptions,
): PlacedName[] {
  const { orientation } = frame
  const world = frame.box
  const spots = names.map(({ port, side }) => ({
    at: pointOf(port),
    length: port.name.length,
    side: side[orientation],
  }))
  const current =
    here === null ? null : (
      {
        at: pointOf(here),
        length: CURRENT_LETTERS,
        side: sideOf(pointOf(here), orientation, world),
      }
    )
  const boxes = layoutLabels(spots, frame, current)

  return names.flatMap(({ port }, index): PlacedName[] => {
    const box = boxes[index]
    return box === undefined ?
        []
      : [
          {
            at: project(pointOf(port), orientation, world),
            box,
            id: port.id,
            marked: port.id === marked,
            name: port.name,
          },
        ]
  })
}

interface LeadersProps {
  labels: PlacedName[]
  scale: number
  /** The world's box as drawn in this orientation. */
  world: Point
}

/** Leaders keep a displaced name visibly attached to its own reached island. */
function Leaders({ labels, scale, world }: LeadersProps): ReactElement {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${String(world.x)} ${String(world.y)}`}
      {...stylex.props(styles.svg)}
    >
      {labels.map(({ at, box, id }) => (
        <path
          key={id}
          d={`M${String(at.x)} ${String(at.y)}L${String(box.x / scale)} ${String(box.y / scale)}`}
          vectorEffect="non-scaling-stroke"
          {...stylex.props(styles.nameLeader)}
        />
      ))}
    </svg>
  )
}

/** A length in screen pixels: the places page's chart, which zooms. */
const px = (pixels: number): string => `${String(pixels)}px`

interface NameLabelProps {
  label: PlacedName
  /** How the box's width is written, from pixels at a 16 px root. */
  length: (pixels: number) => string
  room: Point
}

/** A bounded wrapping label; its source is always an open stop. */
function NameLabel({ label, length, room }: NameLabelProps): ReactElement {
  return (
    <span
      data-chart-name={label.id}
      {...stylex.props(
        styles.stopName,
        label.marked && styles.stopNameHere,
        styles.nameBox(
          `${String((label.box.x / room.x) * PERCENT)}%`,
          `${String((label.box.y / room.y) * PERCENT)}%`,
          length(label.box.width),
        ),
      )}
    >
      {label.name}
    </span>
  )
}
