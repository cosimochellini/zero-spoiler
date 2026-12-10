import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import {
  type Box,
  boxOf,
  type Orientation,
  type Point,
  project,
  projectRect,
} from '~/components/chartGeometry'
import {
  type Leg,
  lineOfPoints,
  pathsOf,
  startsOf,
} from '~/components/chartRoute'
import { tintOf } from '~/components/drawing'
import type { MapRoute, MapWorld } from '~/components/mapWorld'
import { styles } from '~/components/SeaChart.styles'
import { Decor } from '~/components/SeaChartDecor'
import { worldStyles } from '~/components/SeaChartWorld.styles'
import type { MapRegionView, RegionKind, RegionShape } from '~/lib/view/map'
import type { TintId } from '~/lib/view/records'

/** What both halves of the drawing share: its orientation and its ids. */
export interface DrawingProps {
  /** Unique to this drawing, so its patterns are its own. */
  id: string
  orientation: Orientation
}

export interface SeaWorldProps extends DrawingProps {
  /** What a press on a region's outline does: the pointer's way to its page. */
  onRegion?: ((region: string) => RegionPress) | undefined
  /** The regions the reader has opened (`drawnRegionsOf`). */
  regions: MapRegionView[]
  world: MapWorld
}

/**
 * The regions the reader has opened, over the fog, each with its own
 * ground by its kind: open sea with waves, a ruled band, a stippled belt,
 * land. The fog is cloud. The world's decor appears with the region it
 * belongs to.
 */
export function SeaWorld({
  id,
  onRegion,
  orientation,
  regions,
  world,
}: SeaWorldProps): ReactElement {
  const box = boxOf(orientation, world.box)

  return (
    <g aria-hidden="true">
      <Patterns id={id} />
      <rect
        fill={`url(#${id}-cloud)`}
        height={box.y}
        width={box.x}
      />
      {regions.flatMap((region) =>
        // The region's own list, fixed: a piece's place in it is its key.
        region.shapes.map((shape, index) => (
          <Shape
            key={`${region.id}-${String(index)}`}
            box={world.box}
            fill={groundOf(region.kind, id)}
            orientation={orientation}
            press={onRegion?.(region.id)}
            shape={shape}
            sx={[
              worldStyles.region,
              EDGES[region.kind],
              onRegion !== undefined && worldStyles.regionLink,
            ]}
          />
        )),
      )}
      <Decor
        box={world.box}
        groups={world.decor ?? []}
        opened={new Set(regions.map(({ id: region }) => region))}
        orientation={orientation}
      />
    </g>
  )
}

/** A region outline's handlers, on a world whose regions have pages. */
export type RegionPress = Record<'onClick' | 'onPointerDown', () => void>

interface ShapeProps {
  box: Box
  fill: string | undefined
  orientation: Orientation
  press?: RegionPress | undefined
  shape: RegionShape
  sx: stylex.StyleXStyles
}

/** A quarter turn and the upright stretch: a path drawn across, stood up. */
const UPRIGHT = 1.5

/** One piece of a region, drawn in this orientation. */
function Shape({
  box,
  fill,
  orientation,
  press,
  shape,
  sx,
}: ShapeProps): ReactElement {
  if ('d' in shape) {
    return (
      <path
        d={shape.d}
        fill={fill}
        {...press}
        transform={
          orientation === 'down' ?
            `matrix(0 ${String(-UPRIGHT)} 1 0 0 ${String(box.width * UPRIGHT)})`
          : undefined
        }
        vectorEffect="non-scaling-stroke"
        {...stylex.props(sx)}
      />
    )
  }
  if ('points' in shape) {
    return (
      <path
        d={`${lineOfPoints(shape.points, orientation, box)}Z`}
        fill={fill}
        {...press}
        vectorEffect="non-scaling-stroke"
        {...stylex.props(sx)}
      />
    )
  }

  const drawn = projectRect(shape, orientation, box)
  return (
    <rect
      fill={fill}
      height={drawn.height}
      {...press}
      vectorEffect="non-scaling-stroke"
      width={drawn.width}
      x={drawn.x}
      y={drawn.y}
      {...stylex.props(sx)}
    />
  )
}

interface PatternsProps {
  id: string
}

/** The waves of the Blues, the stipple of the Calm Belts, and the fog's cloud. */
function Patterns({ id }: PatternsProps): ReactElement {
  return (
    <defs>
      <pattern
        height="34"
        id={`${id}-waves`}
        patternUnits="userSpaceOnUse"
        width="56"
      >
        <rect
          height="34"
          width="56"
          {...stylex.props(worldStyles.seaGround)}
        />
        <path
          d="M6 12q4-5 8 0t8 0M34 28q4-5 8 0t8 0"
          {...stylex.props(worldStyles.wave)}
        />
      </pattern>
      <pattern
        height="10"
        id={`${id}-belt`}
        patternUnits="userSpaceOnUse"
        width="12"
      >
        <rect
          height="10"
          width="12"
          {...stylex.props(worldStyles.beltGround)}
        />
        <path
          d="M3 5H9"
          {...stylex.props(worldStyles.beltStipple)}
        />
      </pattern>
      <pattern
        height="90"
        id={`${id}-cloud`}
        patternUnits="userSpaceOnUse"
        width="140"
      >
        <rect
          height="90"
          width="140"
          {...stylex.props(worldStyles.fog)}
        />
        <path
          d="M14 40a9 9 0 0 1 15-7a12 12 0 0 1 22 2a8 8 0 0 1 3 14H17a7 7 0 0 1-3-9ZM82 82a8 8 0 0 1 13-6a11 11 0 0 1 20 2a7 7 0 0 1 2 12H85a6 6 0 0 1-3-8Z"
          {...stylex.props(worldStyles.cloud)}
        />
      </pattern>
    </defs>
  )
}

/** The fill of a region: a pattern for the sea and the belts, else the stylesheet's. */
function groundOf(kind: RegionKind, id: string): string | undefined {
  const grounds: Record<RegionKind, string | undefined> = {
    band: undefined,
    belt: `url(#${id}-belt)`,
    land: undefined,
    sea: `url(#${id}-waves)`,
  }

  return grounds[kind]
}

/** The edge of a region: a band is ruled, land walled, the rest sea. */
const EDGES: Record<RegionKind, stylex.StyleXStyles> = {
  band: worldStyles.band,
  belt: worldStyles.sea,
  land: worldStyles.wall,
  sea: worldStyles.sea,
}

/** The route draws itself in over this long, origin to ship (1.5 s). */
const DRAW_MS = 1500

/** The one ink each kind of leg is drawn in. */
const LINE = {
  boat: styles.boat,
  first: styles.first,
  luffy: styles.luffy,
  second: styles.second,
} as const

export interface SeaRouteProps
  extends Omit<DrawingProps, 'id'>, Pick<MapRoute, 'tailLine'> {
  /** The world's box. */
  box: Box
  from: Point
  legs: Leg[]
  still?: boolean
  tail: Point[]
}

/**
 * The route sailed, drawn in once from the origin to the ship, and the fog
 * tail past it from the last stop the ship sailed to, along the world's
 * tail line to the fog's end. `still` draws it whole at once: a stretch of
 * it on a place's page has no origin to start from.
 */
export function SeaRoute({
  box,
  from,
  legs,
  orientation,
  still = false,
  tail,
  tailLine,
}: SeaRouteProps): ReactElement {
  const delays = startsOf(legs).map(
    (share) => `${String(Math.round(share * DRAW_MS))}ms`,
  )
  const paths = pathsOf(legs, orientation, box)

  return (
    <g aria-hidden="true">
      {tail.length === 0 ? null : (
        <path
          d={lineOfPoints(tailLine(from), orientation, box)}
          vectorEffect="non-scaling-stroke"
          {...stylex.props(styles.leg, styles.tail)}
        />
      )}

      {legs.map((leg, index) => {
        const d = paths[index] ?? ''
        return (
          <g
            key={d}
            {...stylex.props(
              !still && styles.legIn,
              !still && styles.legAt(delays[index] ?? '0ms'),
            )}
          >
            <path
              d={d}
              vectorEffect="non-scaling-stroke"
              {...stylex.props(styles.leg, LINE[leg.line])}
            />
            {leg.line === 'second' ?
              <path
                d={d}
                vectorEffect="non-scaling-stroke"
                {...stylex.props(styles.leg, styles.secondInner)}
              />
            : null}
          </g>
        )
      })}
    </g>
  )
}

/** One island to draw: where it is, its outline, and its saga's hue. */
export interface IsleMark {
  at: Point
  id: string
  outline: string
  tint: TintId
}

export interface IslesProps {
  /** The world's box. */
  box: Box
  isles: IsleMark[]
  orientation: Orientation
}

/**
 * The islands the reader has reached, each its own outline in its saga's
 * hue, at its point: drawn in the chart's units, so they grow as it zooms.
 * Drawn after the route, so the route runs into each island, not over it.
 */
export function Isles({ box, isles, orientation }: IslesProps): ReactElement {
  return (
    <g aria-hidden="true">
      {isles.map((isle) => {
        const drawn = project(isle.at, orientation, box)
        return (
          <path
            key={isle.id}
            d={isle.outline}
            transform={`translate(${String(drawn.x)} ${String(drawn.y)})`}
            vectorEffect="non-scaling-stroke"
            {...stylex.props(worldStyles.isle(tintOf(isle.tint)))}
          />
        )
      })}
    </g>
  )
}
