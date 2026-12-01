import * as stylex from '@stylexjs/stylex'
import type { ReactElement, ReactNode } from 'react'

import { ArtStrokes } from '~/components/ChartArt'
import {
  across,
  type Box,
  type Orientation,
  placeOf,
  type Point,
  pullIn,
  type RegionLabel,
  type Side,
  sideOf,
  wholeOf,
} from '~/components/chartGeometry'
import { ART_VIEWBOX, tintOf } from '~/components/drawing'
import { styles } from '~/components/SeaChart.styles'
import {
  pointOf,
  type SagaName,
  type ShipMark,
} from '~/components/seaChartModel'
import type { TriggerProps } from '~/components/useChartPeek'
import type { StopView } from '~/lib/view/places'

/**
 * The things set on the chart over the drawing, each at a point of it. They
 * are HTML rather than SVG so the words keep their size on a phone, where
 * the drawing is scaled down.
 */

/** The world's box, and the orientation it is drawn in. */
export interface InBoxProps {
  box: Box
  orientation: Orientation
}

/** Where on the chart, and in which orientation. */
export interface AtProps extends InBoxProps {
  at: Point
}

/** The route's origin: a gold ring with no name. */
export function Spot({ at, box, orientation }: AtProps): ReactElement {
  const { left, top } = placeOf(at, orientation, box)

  return (
    <span {...stylex.props(styles.spot, styles.at(left, top), styles.origin)} />
  )
}

interface PinProps extends AtProps {
  children: ReactNode
  side: null | Side
  sx: stylex.StyleXStyles
}

/** Words set beside a point, on the side that keeps them on the chart. */
function Pin({
  at,
  box,
  children,
  orientation,
  side,
  sx,
}: PinProps): ReactElement {
  const { left, top } = placeOf(at, orientation, box)
  const pull = pullIn(at, side, {
    box,
    orientation,
    view: wholeOf(orientation, box),
  })

  return (
    <span {...stylex.props(styles.pin, styles.placed(left, top, pull), sx)}>
      {children}
    </span>
  )
}

export interface RegionNamesProps extends InBoxProps {
  /** Where the world writes each region's name. */
  labels: Partial<Record<string, RegionLabel>>
  regions: string[]
  seas: Partial<Record<string, string>> | undefined
}

/**
 * The names of the seas the reader has opened, each centred on its point,
 * as the server sent them with the page.
 */
export function RegionNames({
  box,
  labels,
  orientation,
  regions,
  seas,
}: RegionNamesProps): ReactElement {
  return (
    <>
      {regions.map((region) => {
        const label = labels[region]
        const name = seas?.[region]
        return label === undefined || name === undefined ?
            null
          : <Pin
              key={region}
              at={label.at}
              box={box}
              orientation={orientation}
              side={null}
              sx={[
                styles.regionName,
                orientation === 'down'
                  && label.upright === true
                  && styles.upright,
              ]}
            >
              {name}
            </Pin>
      })}
    </>
  )
}

export interface SagaNamesProps extends InBoxProps {
  names: SagaName[]
}

/**
 * Each saga's name, large and faint over the middle of its stops, in its
 * hue: behind the stops' own names, so it reads as the stretch's title.
 * Upright it runs along the band, as the bands' names do.
 */
export function SagaNames({
  box,
  names,
  orientation,
}: SagaNamesProps): ReactElement {
  return (
    <>
      {names.map((name) => {
        const { left, top } = placeOf(name.at, orientation, box)
        return (
          <span
            key={name.number}
            {...stylex.props(
              styles.sagaName(tintOf(name.tint)),
              styles.at(left, top),
              orientation === 'down' && styles.upright,
            )}
          >
            {name.title}
          </span>
        )
      })}
    </>
  )
}

export interface HereProps extends InBoxProps {
  port: StopView
  stage: string
}

/** Where the reader is: the stop's name and its number, beside it. */
export function Here({
  box,
  orientation,
  port,
  stage,
}: HereProps): ReactElement {
  return (
    <Pin
      at={pointOf(port)}
      box={box}
      orientation={orientation}
      side={sideOf(pointOf(port), orientation, box)}
      sx={[styles.here, styles.late]}
    >
      <span {...stylex.props(styles.hereName)}>{port.name}</span>
      <span {...stylex.props(styles.hereStage)}>{stage}</span>
    </Pin>
  )
}

/** Where a ship stands off her stop, by side. */
const SHIP_SIDE: Record<Side, stylex.StyleXStyles> = {
  above: styles.shipAbove,
  below: styles.shipBelow,
  left: styles.shipLeft,
  right: styles.shipRight,
}

export interface ShipOnRouteProps extends InBoxProps {
  mark: ShipMark
  trigger: TriggerProps
}

/**
 * A ship on the route: her own drawing, as it stands at the bookmark, in a
 * gold ring on the side of the stop away from the label. An earlier ship is
 * drawn smaller and in the rule's ink. A button: she opens her peek.
 */
export function ShipOnRoute({
  box,
  mark,
  orientation,
  trigger,
}: ShipOnRouteProps): ReactElement {
  const { left, top } = placeOf(mark.at, orientation, box)
  const side = across(sideOf(mark.at, orientation, box))

  return (
    <button
      aria-label={mark.ship.name}
      type="button"
      {...trigger}
      {...stylex.props(
        styles.ship,
        styles.shipButton,
        mark.current ? styles.shipCurrent : styles.shipEarlier,
        SHIP_SIDE[side],
        styles.at(left, top),
        styles.late,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox={ART_VIEWBOX}
        {...stylex.props(styles.shipArt)}
      >
        <ArtStrokes {...mark.ship.visual} />
      </svg>
    </button>
  )
}
