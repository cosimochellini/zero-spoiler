import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { type Box, type Orientation, project } from '~/components/chartGeometry'
import { lineOfPoints } from '~/components/chartRoute'
import type { DecorGroup, DecorMark, DecorStyle } from '~/components/mapWorld'
import { worldStyles } from '~/components/SeaChartWorld.styles'

/**
 * What a world map draws besides its regions: its landmarks and ornaments
 * (`decor` on the world), each group once its region is open, each mark in
 * the world's own units, turned with the map on a phone.
 */

/** The house stroke of each kind of mark. */
const STYLES: Record<DecorStyle, stylex.StyleXStyles> = {
  compass: worldStyles.compass,
  compassNorth: worldStyles.compassNorth,
  compassRing: worldStyles.compassRing,
  current: worldStyles.current,
  mountain: worldStyles.mountain,
  ridge: worldStyles.ridge,
  seaKing: worldStyles.seaKing,
  snow: worldStyles.snow,
  summit: worldStyles.summit,
}

export interface DecorProps {
  box: Box
  groups: DecorGroup[]
  /** The regions the reader has opened. */
  opened: Set<string>
  orientation: Orientation
}

/** The world's decor whose regions are open, in the world's order. */
export function Decor({
  box,
  groups,
  opened,
  orientation,
}: DecorProps): ReactElement {
  return (
    <>
      {groups.map((group, index) =>
        opened.has(group.region) ?
          <g
            // The world's own list, fixed: its order is its key.
            // eslint-disable-next-line @eslint-react/no-array-index-key -- a fixed list in the world's data
            key={index}
          >
            {group.marks.map((mark, at) => (
              <Mark
                // eslint-disable-next-line @eslint-react/no-array-index-key -- a fixed list in the world's data
                key={at}
                box={box}
                mark={mark}
                orientation={orientation}
              />
            ))}
          </g>
        : null,
      )}
    </>
  )
}

interface MarkProps {
  box: Box
  mark: DecorMark
  orientation: Orientation
}

/** One mark: a ring round a point, or straight runs through points. */
function Mark({ box, mark, orientation }: MarkProps): ReactElement {
  if ('at' in mark) {
    const centre = project(mark.at, orientation, box)
    return (
      <circle
        cx={centre.x}
        cy={centre.y}
        r={mark.r}
        vectorEffect={
          mark.nonScaling === true ? 'non-scaling-stroke' : undefined
        }
        {...stylex.props(STYLES[mark.style])}
      />
    )
  }

  const d = mark.lines
    .map((points) => lineOfPoints(points, orientation, box))
    .join('')

  return (
    <path
      d={mark.closed === true ? `${d}Z` : d}
      vectorEffect="non-scaling-stroke"
      {...stylex.props(STYLES[mark.style])}
    />
  )
}
