import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { FogRun } from '~/components/FogRun'
import { OpenRecordTile } from '~/components/RecordTile'
import type { FactionIndexView } from '~/lib/view/factions'
import { space } from '~/styles/tokens.stylex'

/** The index, as the server sent it for the reader's bookmark. */
export interface FactionIndexProps {
  index: FactionIndexView
}

/**
 * The factions' index (#2005): the open factions as record tiles, then one
 * block of fog for every covered one. A tile is no link yet: a faction's own
 * page comes with the rest of #2005.
 */
export function FactionIndex({ index }: FactionIndexProps): ReactElement {
  return (
    <div {...stylex.props(styles.index)}>
      {index.open.length === 0 ? null : (
        <ul {...stylex.props(styles.tiles)}>
          {index.open.map((record) => (
            <li
              key={record.id}
              {...stylex.props(styles.tile)}
            >
              <OpenRecordTile record={record} />
            </li>
          ))}
        </ul>
      )}
      <FogRun covered={index.covered} />
    </div>
  )
}

const styles = stylex.create({
  index: { gap: space.xl, display: 'grid' },
  tiles: {
    margin: 0,
    gap: space.md,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 14rem), 1fr))',
    listStyleType: 'none',
    paddingInlineStart: 0,
  },
  tile: { minWidth: 0 },
})
