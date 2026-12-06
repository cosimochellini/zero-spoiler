import type { ReactElement } from 'react'

import { UsedTile } from '~/components/AlbumTile'
import { eaterMatch } from '~/components/recordMatches'
import { useSeriesOnlyT } from '~/i18n/LocaleContext'
import { typeLabel } from '~/lib/search/abilityParams'
import type { AbilityView } from '~/lib/view/abilities'

const SERIES = 'hunter-x-hunter'

/** An open ability, and what the search found in it. */
export interface AbilityTileProps {
  highlight: [number, number] | null
  /** The folded query, which picks the user the tile shows. */
  needle: string
  record: AbilityView
}

/**
 * An open ability's tile: the drawing and the name as one link to its page,
 * the user the search found (or the first), and its Nen type at the foot,
 * or that the story had not told it.
 */
export function AbilityTile({
  highlight,
  needle,
  record,
}: AbilityTileProps): ReactElement {
  const t = useSeriesOnlyT(SERIES)

  return (
    <UsedTile
      eater={eaterMatch(
        { eaters: record.users, folded: record.folded },
        needle,
      )}
      foot={typeLabel(t, record.nen ?? 'none')}
      highlight={highlight}
      kind="ability"
      morph={false}
      record={record}
      said={(count) =>
        count === 1 ?
          t('abilities.moreUsersOne')
        : t('abilities.moreUsers', { count })
      }
      users={record.users}
    />
  )
}
