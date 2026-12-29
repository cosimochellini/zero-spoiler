/**
 * What stands under an open faction's stage (#2005). A sibling of the route
 * module; the leading `-` keeps the file out of the generated route tree.
 */
import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { CharacterBand } from '~/components/CountBand'
import { FogRun } from '~/components/FogRun'
import { useSeriesT, useT } from '~/i18n/LocaleContext'
import { useBookmark, useSeriesParams } from '~/lib/progress/BookmarkContext'
import type { FactionBands as Bands } from '~/lib/view/factions'
import { powerAnchor } from '~/lib/view/power'
import { recordStyles } from '~/routes/$series/$locale/-record.styles'
import { color, leading, text } from '~/styles/tokens.stylex'

/** The faction, and its members as the server split them at the bookmark. */
export interface FactionBandsProps {
  bands: Bands
  id: string
}

/**
 * The way to the faction's seats on the ranks page, its members, those who no
 * longer are, and one block of fog for the covered ones. A band with no one
 * in it is not drawn. With nobody at all, One Piece's and Game of Thrones'
 * pages say so to a reader with a bookmark (#2008, #2032). With none the
 * banner has said how far the page goes, and a series with no such words has
 * its stage alone.
 */
export function FactionBands({ bands, id }: FactionBandsProps): ReactElement {
  const t = useT()
  const onePiece = useSeriesT('one-piece')
  const thrones = useSeriesT('game-of-thrones')
  const nobody = onePiece?.('faction.nobody') ?? thrones?.('faction.nobody')
  const { bookmark } = useBookmark()
  const listed = [bands.current, bands.former, bands.covered].flat()

  return (
    <>
      {bands.ranks === true ?
        <RanksLink id={id} />
      : null}
      <CharacterBand
        at={1}
        many={t('faction.members')}
        one={t('faction.member')}
        records={bands.current}
      />
      <CharacterBand
        at={2}
        many={t('faction.formerMembers')}
        one={t('faction.formerMember')}
        records={bands.former}
      />
      <FogRun covered={bands.covered} />
      {nobody !== undefined && bookmark !== null && listed.length === 0 ?
        <p {...stylex.props(styles.nobody)}>{nobody}</p>
      : null}
    </>
  )
}

/** The faction whose seats the link shows. */
type RanksLinkProps = Pick<FactionBandsProps, 'id'>

/** To the faction's section of the ranks page, in a series that has one. */
function RanksLink({ id }: RanksLinkProps): ReactElement {
  const params = useSeriesParams()
  const onePiece = useSeriesT('one-piece')
  const hunter = useSeriesT('hunter-x-hunter')
  const thrones = useSeriesT('game-of-thrones')
  // Each series with the ranks page words the link in its own copy (#2505).
  const words = onePiece ?? hunter ?? thrones

  return (
    <p>
      <Link
        hash={powerAnchor(id)}
        params={params}
        to="/$series/$locale/ranks"
        {...stylex.props(recordStyles.backLink)}
      >
        {words?.('ranks.faction')} →
      </Link>
    </p>
  )
}

const styles = stylex.create({
  nobody: { color: color.ink2, fontSize: text.base, lineHeight: leading.body },
})
