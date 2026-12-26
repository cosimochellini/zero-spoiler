import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import {
  type Box,
  boxOf,
  type Orientation,
  type Point,
  project,
  type Rect,
  sideOf,
} from '~/components/chartGeometry'
import { type LabelFrame, layoutLabels } from '~/components/chartLabelLayout'
import { HALVES } from '~/components/chartLabelObstacles'
import type { LabelBox } from '~/components/chartLabels'
import { styles } from '~/components/SeaChart.styles'
import { pointOf, type StopName } from '~/components/seaChartModel'
import type { StopView } from '~/lib/view/places'

const PERCENT = 100
const CURRENT_LETTERS = 20

interface PlacedName {
  at: Point
  /** How many stops from the page's own, on a place's map. */
  away: number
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
 * would cover another, and sets its own stop's name in gold (`marked`).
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
          room={room}
        />
      ))}
    </>
  )
}

interface PlacedOfOptions extends LabelFrame {
  marked?: string | undefined
}

/** How far a name's edge is from a dot it reads as the name of, in pixels. */
const NEAR = 24
/** How far that dot is off the name's middle. */
const CENTRED = 15
/** A name this near its own dot is read as its own. */
const BESIDE = 12
/** The least width of a place's map with names to spare for it. */
const SPARE = 340

/** How far a point of the world is from a name's box, in pixels. */
function farFrom({ box }: PlacedName, { x, y }: Point, scale: number): number {
  return Math.hypot(
    Math.max(0, Math.abs(x * scale - box.x) - box.width / HALVES),
    Math.max(0, Math.abs(y * scale - box.y) - box.height / HALVES),
  )
}

/** Whether a name moved off its own dot stands right over or under this one. */
function readsAs(name: PlacedName, dot: Point, scale: number): boolean {
  const own = farFrom(name, name.at, scale)
  const far = farFrom(name, dot, scale)

  return (
    own > BESIDE
    && far < own
    && far <= NEAR
    && Math.abs(dot.x * scale - name.box.x) <= CENTRED
  )
}

/**
 * The names without those that read as the name of a dot left unnamed, never
 * the page's own nor a neighbour's. Each one left out leaves a dot of its own
 * unnamed, so the rest are looked at again.
 */
function withoutMisread(
  placed: PlacedName[],
  bare: Point[],
  scale: number,
): PlacedName[] {
  const misread = placed.find(
    (name) => name.away > 1 && bare.some((dot) => readsAs(name, dot, scale)),
  )

  return misread === undefined ? placed : (
      withoutMisread(
        placed.filter((name) => name !== misread),
        [...bare, misread.at],
        scale,
      )
    )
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
  const { bounds, box, orientation, scale } = options
  const first = laidOf(names, here, options)
  const written = new Set(first.map(({ id }) => id))
  const placed =
    names.every(({ away, port }) => away !== 1 || written.has(port.id)) ? first
    : laidOf(
        names.toSorted((a, b) => (a.away ?? 0) - (b.away ?? 0)),
        here,
        options,
      )
  if (bounds === undefined || bounds.width * scale < SPARE) {
    return placed
  }
  const named = new Set(placed.map(({ id }) => id))
  const bare: Point[] = []
  for (const { port } of names) {
    if (!named.has(port.id)) {
      bare.push(project(pointOf(port), orientation, box))
    }
  }

  return withoutMisread(placed, bare, scale)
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

  return names.flatMap(({ away = 0, port }, index): PlacedName[] => {
    const box = boxes[index]
    return box === undefined ?
        []
      : [
          {
            at: project(pointOf(port), orientation, world),
            away,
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

interface NameLabelProps {
  label: PlacedName
  room: Point
}

/** A bounded wrapping label; its source is always an open stop. */
function NameLabel({ label, room }: NameLabelProps): ReactElement {
  return (
    <span
      data-chart-name={label.id}
      {...stylex.props(
        styles.stopName,
        label.marked && styles.stopNameHere,
        styles.nameBox(
          `${String((label.box.x / room.x) * PERCENT)}%`,
          `${String((label.box.y / room.y) * PERCENT)}%`,
          `${String(label.box.width)}px`,
        ),
      )}
    >
      {label.name}
    </span>
  )
}
