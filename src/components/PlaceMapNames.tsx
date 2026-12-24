import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { type Box, placeOf, type Point } from '~/components/chartGeometry'
import { percent } from '~/components/placeMapStretch'
import { styles as chart } from '~/components/SeaChart.styles'
import type { MapRect } from '~/lib/view/map'
import type {
  PlaceChartView,
  PlaceNamesView,
  PlaceNameView,
  RouteStopView,
} from '~/lib/view/places'
import { color, text } from '~/styles/tokens.stylex'

/**
 * The names on a routeless map's stretch, where the server placed them
 * (`placeNames.server`, #2402). The regions' lie under the dots and the
 * places' over them, so each is a layer of its own.
 */

/** Pixels in a rem: the names are placed at a 16 px root. */
const REM = 16
/** A place's name's size, in pixels at that root (`text.xs`). */
const LETTERS = 12
/** The room its padding needs when only the letters shrink. */
const PAD = 4
/** The map's whole width, in `cqi`. */
const WHOLE = 100

/** A length in rem, so a name's room grows with its text. */
function rem(pixels: number): string {
  return `${String(pixels / REM)}rem`
}

export interface InWorldProps {
  /** The world's box, which the layers span. */
  box: Box
  map: PlaceChartView
  names: PlaceNamesView
}

/** A box centred on its point, then moved off it. */
function offBy(x: number, y: number): string {
  return `translate(calc(-50% + ${rem(x)}), calc(-50% + ${rem(y)}))`
}

/** A box centred on its point. */
const CENTRED: Point = { x: 0, y: 0 }

/** Where a name's box stands on the world. */
function placed(
  at: Point,
  box: Box,
  off: Point,
): ReturnType<typeof chart.placed> {
  const { left, top } = placeOf(at, 'across', box)

  return chart.placed(left, top, offBy(off.x, off.y))
}

/** The regions' names, over the line from the page's own name to its dot. */
export function UnderDots({ box, map, names }: InWorldProps): ReactElement {
  const words = new Map(map.regions?.map(({ id, name }) => [id, name]))
  const from = map.route[map.here]?.at
  const to = names.own.at

  return (
    <div
      aria-hidden="true"
      {...stylex.props(chart.layer)}
    >
      {from === undefined || to === undefined ? null : (
        <svg
          viewBox={`0 0 ${String(box.width)} ${String(box.height)}`}
          {...stylex.props(styles.leader, styles.narrow)}
        >
          <path
            d={`M${String(from.x)} ${String(from.y)}L${String(to.x)} ${String(to.y)}`}
            vectorEffect="non-scaling-stroke"
            {...stylex.props(chart.nameLeader)}
          />
        </svg>
      )}
      {names.regions.map(({ at, id, wide }) => (
        <span
          key={id}
          {...stylex.props(
            chart.pin,
            chart.regionName,
            placed(at, box, CENTRED),
            wide ? styles.wide : styles.narrow,
          )}
        >
          {words.get(id)}
        </span>
      ))}
    </div>
  )
}

export interface OverDotsProps extends InWorldProps {
  /** The stretch framed: a narrow map sets its own name along its edge. */
  crop: MapRect
}

/** The places' names, the page's own in the accent and last, so on top. */
export function OverDots({
  box,
  crop,
  map,
  names,
}: OverDotsProps): ReactElement {
  const stops = new Map(map.route.map((stop) => [stop.id, stop]))
  const named: { name: PlaceNameView; stop: RouteStopView }[] = []
  for (const name of names.places) {
    const stop = stops.get(name.id)
    if (stop !== undefined) {
      named.push({ name, stop })
    }
  }

  return (
    <div
      aria-hidden="true"
      {...stylex.props(chart.layer)}
    >
      {named.map(({ name: { id, wide, x, y }, stop }) => (
        <span
          key={id}
          data-chart-name={id}
          {...stylex.props(
            chart.stopName,
            placed(stop.at, box, { x, y }),
            styles.line,
            wide ? styles.wide : styles.narrow,
          )}
        >
          {stop.name}
        </span>
      ))}
      <OwnName
        box={box}
        crop={crop}
        map={map}
        names={names}
      />
    </div>
  )
}

/** The page's own name. */
function OwnName({
  box,
  crop,
  map,
  names: { own },
}: OverDotsProps): null | ReactElement {
  const stop = map.route[map.here]
  if (stop === undefined) {
    return null
  }
  const { edge, lines, width, x, y } = own
  const { left, top } = placeOf(own.at ?? stop.at, 'across', box)
  const under = box.height - crop.y - crop.height
  const past = percent(box.width - crop.x - crop.width, box.width)

  return (
    <span
      data-chart-name={stop.id}
      {...stylex.props(
        chart.stopName,
        chart.stopNameHere,
        own.at !== undefined && styles.led,
        styles.across(left, percent(crop.x, box.width), past),
        styles.down(
          top,
          edge === 'bottom' ? 'auto' : percent(crop.y, box.height),
          edge === 'bottom' ? percent(under, box.height) : 'auto',
        ),
        styles.off(
          offBy(x, y),
          `${String((LETTERS * WHOLE) / (width + PAD))}cqi`,
        ),
      )}
    >
      {lines.join('\n')}
    </span>
  )
}

/** The map is wide enough for more than its own place's name (`NARROW`). */
const FROM_NARROW = '@container (min-width: 17.75rem)'
/** The map is wide enough for the names that need more room (`WIDE`). */
const FROM_WIDE = '@container (min-width: 27.5rem)'

const styles = stylex.create({
  narrow: { display: { [FROM_NARROW]: 'block', default: 'none' } },
  wide: { display: { [FROM_WIDE]: 'block', default: 'none' } },
  line: { whiteSpace: 'nowrap' },
  leader: { inset: 0, position: 'absolute', height: '100%', width: '100%' },
  // The line ends behind the name, so its ground hides it.
  led: { backgroundColor: color.paper },
  // Beside its dot; on a narrower map, large text's included, the page's own
  // name is alone: whole along the map's edge, between its sides.
  across: (beside: string, left: string, right: string) => ({
    marginInline: { [FROM_NARROW]: 0, default: 'auto' },
    left: { [FROM_NARROW]: beside, default: left },
    right: { [FROM_NARROW]: 'auto', default: right },
    width: { [FROM_NARROW]: 'max-content', default: 'fit-content' },
  }),
  down: (beside: string, top: string, bottom: string) => ({
    bottom: { [FROM_NARROW]: 'auto', default: bottom },
    top: { [FROM_NARROW]: beside, default: top },
  }),
  // There on one line, its letters smaller where the map is too narrow for
  // them: a second line would reach its own dot.
  off: (transform: string, letters: string) => ({
    fontSize: {
      [FROM_NARROW]: text.xs,
      default: `min(${text.xs}, ${letters})`,
    },
    transform: { [FROM_NARROW]: transform, default: 'none' },
    whiteSpace: { [FROM_NARROW]: 'pre', default: 'nowrap' },
  }),
})
