import { datedArchive, usersBy } from '~/data/dated'

import { FILED, gateOf } from './chapter-table'
import { characters, getCharacter } from './characters'
import { entities } from './entities'
import { CHARACTER_DOSSIERS } from './sagas'

/**
 * One Piece's dated facts, as one reader may read them (`~/data/dated`), and
 * the one its features add: a fruit's eaters, gated the same way.
 */
export const {
  datedOf,
  latestOf,
  nativesOf,
  reachedOf,
  redrawn,
  roleOf,
  stories,
  timelines,
} = datedArchive({ characters, entities, filed: FILED, gateOf })

/**
 * Every character the dossiers say ate this fruit, earliest first, read in
 * the order the dossiers are filed (`usersBy`). Empty for an id the archive
 * does not file, which is the same answer a fruit nobody has eaten would
 * give — and a data test holds that there is no such fruit.
 */
export const eatersOf = usersBy(
  Object.keys(CHARACTER_DOSSIERS).flatMap((id) => getCharacter(id) ?? []),
  (character) => datedOf(character, 'devilFruit'),
)
