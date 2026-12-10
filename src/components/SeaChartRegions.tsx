import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import {
  type Orientation,
  placeOf,
  type Point,
  pullIn,
  wholeOf,
} from '~/components/chartGeometry'
import { styles as chart } from '~/components/SeaChart.styles'
import type { InBoxProps } from '~/components/SeaChartPins'
import { byKeys } from '~/components/useChartHands'
import { useSeriesT } from '~/i18n/LocaleContext'
import { useSeriesParams } from '~/lib/progress/BookmarkContext'
import type { MapRegionView } from '~/lib/view/map'
import { color, rule, text } from '~/styles/tokens.stylex'

/**
 * The region names of a world whose regions have pages of their own
 * (`regionPages`, #1921): each a link to its region's page, where its
 * places are named. The names are the keyboard's and a screen reader's way
 * there; a region's outline is the pointer's too (`SeaWorld`'s `onRegion`).
 * They sit over the drawing and under the places, so a place's point stays
 * on top where the two meet.
 */

export interface RegionLinksProps extends InBoxProps {
  /** Brings a name the keyboard reaches into the window, when it zooms. */
  onReach: (point: Point) => void
  /** The regions the reader has opened, each with its label and name. */
  regions: MapRegionView[]
}

/** The opened regions' names, each a link to its page. */
export function RegionLinks({
  box,
  onReach,
  orientation,
  regions,
}: RegionLinksProps): ReactElement {
  const { locale, series } = useSeriesParams()
  const thrones = useSeriesT('game-of-thrones')

  return (
    <div {...stylex.props(chart.layer)}>
      {regions.map(({ id, label, name }) => {
        if (label === undefined || name === undefined) {
          return null
        }
        const { left, top } = placeOf(label.at, orientation, box)
        return (
          <Link
            key={id}
            aria-label={thrones?.('chart.regionOpen', { name }) ?? name}
            onFocus={(event) => {
              if (byKeys(event.currentTarget)) {
                onReach(label.at)
              }
            }}
            params={{ series, locale, region: id }}
            to="/$series/$locale/places/regions/$region"
            {...stylex.props(
              chart.pin,
              chart.placed(left, top, pullOf(label.at, orientation, box)),
              chart.regionName,
              styles.link,
              orientation === 'down' && label.upright === true && chart.upright,
            )}
          >
            {name}
          </Link>
        )
      })}
    </div>
  )
}

/** A name centred on its point, pulled into the whole chart. */
function pullOf(
  at: Point,
  orientation: Orientation,
  box: InBoxProps['box'],
): string {
  return pullIn(at, null, { box, orientation, view: wholeOf(orientation, box) })
}

/** A thumb's height round a name a line of small capitals tall. */
const REACH = '-1rem'

const styles = stylex.create({
  // A link on the map: underlined, as a link in text is, lit on hover, and
  // ringed when the keyboard is on it. It is written a step above a drawn
  // region name (`text.xs2`), the floor for text a reader acts on, and its
  // target reaches a thumb's height above and below the name.
  link: {
    'outline': {
      'default': 'none',
      ':focus-visible': `${rule.fine} solid ${color.focus}`,
    },
    'color': { 'default': color.muted, ':hover': color.ink },
    'cursor': 'pointer',
    'fontSize': text.xs,
    'outlineOffset': rule.fine,
    'pointerEvents': 'auto',
    'textDecorationColor': color.rule2,
    'textDecorationLine': 'underline',
    'textDecorationThickness': rule.hair,
    'textUnderlineOffset': '0.25em',
    '::before': {
      insetBlock: REACH,
      insetInline: 0,
      content: '""',
      position: 'absolute',
    },
  },
})
