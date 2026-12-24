import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { type Box, placeOf, type Point } from '~/components/chartGeometry'
import type { Mark } from '~/components/placeMapBoxes'
import type { MapNames } from '~/components/placeMapFit'
import { styles as chart } from '~/components/SeaChart.styles'
import type { MapRect } from '~/lib/view/map'
import { color } from '~/styles/tokens.stylex'

/**
 * The names on a routeless map's stretch, as `fitNames` places them (#2402).
 * The regions' lie under the dots and the places' over them, so each is a
 * layer of its own.
 */

/** Pixels in a rem: the names are placed at a 16 px root. */
const REM = 16
const PERCENT = 100

/** A length in rem, so a name's room grows with its text. */
function rem(pixels: number): string {
  return `${String(pixels / REM)}rem`
}

/** A share of a length, as a CSS percentage. */
function percent(value: number, of: number): string {
  return `${String((value / of) * PERCENT)}%`
}

export interface InWorldProps {
  /** The world's box, which the layers span. */
  box: Box
  names: MapNames
}

/** A box centred on its point, then moved off it. */
function offBy(x: number, y: number): string {
  return `translate(calc(-50% + ${rem(x)}), calc(-50% + ${rem(y)}))`
}

/** Where a name's box stands on the world. */
function placed({ at, x, y }: Mark, box: Box): ReturnType<typeof chart.placed> {
  const { left, top } = placeOf(at, 'across', box)

  return chart.placed(left, top, offBy(x, y))
}

export interface UnderDotsProps extends InWorldProps {
  /** The page's own point, which the line runs to. */
  to: Point
}

/** The regions' names, and the line from the page's own name to its dot. */
export function UnderDots({
  box,
  names: { own, regions },
  to,
}: UnderDotsProps): ReactElement {
  return (
    <div
      aria-hidden="true"
      {...stylex.props(chart.layer)}
    >
      {regions.map((name) => (
        <span
          key={name.id}
          {...stylex.props(
            chart.pin,
            chart.regionName,
            placed(name.mark, box),
            name.wide ? styles.wide : styles.narrow,
          )}
        >
          {name.lines}
        </span>
      ))}
      {own.led ?
        <svg
          viewBox={`0 0 ${String(box.width)} ${String(box.height)}`}
          {...stylex.props(styles.leader, styles.narrow)}
        >
          <path
            d={`M${String(to.x)} ${String(to.y)}L${String(own.mark.at.x)} ${String(own.mark.at.y)}`}
            vectorEffect="non-scaling-stroke"
            {...stylex.props(chart.nameLeader)}
          />
        </svg>
      : null}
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
  names: { own, places },
}: OverDotsProps): ReactElement {
  const { at, x, y } = own.mark
  const { left, top } = placeOf(at, 'across', box)
  const low = own.edge === 'bottom'
  const under = box.height - crop.y - crop.height
  const past = percent(box.width - crop.x - crop.width, box.width)

  return (
    <div
      aria-hidden="true"
      {...stylex.props(chart.layer)}
    >
      {places.map(({ id, lines, mark, wide }) => (
        <span
          key={id}
          data-chart-name={id}
          {...stylex.props(
            chart.stopName,
            placed(mark, box),
            styles.line,
            wide ? styles.wide : styles.narrow,
          )}
        >
          {lines}
        </span>
      ))}
      <span
        data-chart-name={own.id}
        {...stylex.props(
          chart.stopName,
          chart.stopNameHere,
          own.led && styles.led,
          styles.across(left, percent(crop.x, box.width), past),
          styles.down(
            top,
            low ? 'auto' : percent(crop.y, box.height),
            low ? percent(under, box.height) : 'auto',
          ),
          styles.off(offBy(x, y)),
        )}
      >
        {own.lines.join('\n')}
      </span>
    </div>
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
  off: (transform: string) => ({
    transform: { [FROM_NARROW]: transform, default: 'none' },
    whiteSpace: { [FROM_NARROW]: 'pre', default: 'normal' },
  }),
})
