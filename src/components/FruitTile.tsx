import type { ReactElement } from 'react'

import { UsedTile } from '~/components/AlbumTile'
import {
  type EaterMatch,
  eaterMatch,
  type Match,
} from '~/components/recordMatches'
import { useSeriesOnlyT } from '~/i18n/LocaleContext'
import type { TranslationKey } from '~/i18n/types'
import type {
  EaterView,
  FruitForm,
  FruitView,
  SpecimenView,
} from '~/lib/view/records'

const FORM_KEY: Record<FruitForm, TranslationKey<'one-piece'>> = {
  logia: 'fruitForm.logia',
  paramecia: 'fruitForm.paramecia',
  zoan: 'fruitForm.zoan',
}

/** The eater a tile shows when no search picked one: the first. */
const FIRST_EATER: EaterMatch = { at: 0, highlight: null }

/** A tile told of no eaters. */
const NO_EATERS: EaterView[] = []

/** One open fruit of the album, and what a search found in it. */
export interface FruitTileProps {
  /** Which eater the tile shows, and what of their name a search matched. */
  eater?: EaterMatch
  /** The eaters the reader has reached, earliest first. Covered ones are not sent. */
  eaters?: EaterView[]
  /** The plate this tile sits on, printed at its foot. */
  form: FruitForm
  highlight?: [number, number] | null
  /**
   * Whether the tile may travel to the fruit's page. A fruit on the page
   * twice (the faction view) travels from its first tile only: a name may be
   * on one element of a page only.
   */
  morph?: boolean
  record: FruitView
}

/**
 * One tile of the album: the drawing large, the name under it, who ate it,
 * and the kind. The drawing and the name are one link to the fruit's page
 * and the eater another to theirs: two targets, side by side, since a link
 * may not hold a link. A covered fruit has no tile: its run is one `FogRun`.
 */
export function FruitTile({
  eater = FIRST_EATER,
  eaters = NO_EATERS,
  form,
  highlight = null,
  morph = true,
  record,
}: FruitTileProps): ReactElement {
  const t = useSeriesOnlyT('one-piece')

  return (
    <UsedTile
      eater={eater}
      foot={t(FORM_KEY[form])}
      highlight={highlight}
      kind="fruit"
      morph={morph}
      record={record}
      said={(count) =>
        count === 1 ?
          t('fruits.moreEatersOne')
        : t('fruits.moreEaters', { count })
      }
      users={eaters}
    />
  )
}

/** A match an open tile shows, with the eater the search or a group picked. */
export interface OpenMatch extends Match<SpecimenView> {
  eater?: EaterMatch
  morph?: boolean
}

export interface OpenTilesProps {
  matches: OpenMatch[]
  needle: string
}

/**
 * The open tiles a search found, in order, each showing the eater the search
 * matched, or the one a group picked for it (`eater`).
 */
export function OpenTiles({ matches, needle }: OpenTilesProps): ReactElement {
  return (
    <>
      {matches.map(({ eater, entry, match, morph = true }) => {
        return (
          <FruitTile
            key={`open-${entry.id}`}
            eater={eater ?? eaterMatch(entry, needle)}
            eaters={entry.eaters}
            form={entry.form}
            highlight={match.highlight}
            morph={morph}
            record={entry}
          />
        )
      })}
    </>
  )
}
