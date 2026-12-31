import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { useSeriesT } from '~/i18n/LocaleContext'
import { useBookmark } from '~/lib/progress/BookmarkContext'
import { atLastEpisode, type Bookmark } from '~/lib/progress/episode'
import { color, leading, text } from '~/styles/tokens.stylex'

/** The point the note is about, and where it sits. */
export interface ShowEndNoteProps {
  /** The bookmark the surrounding view stands at. */
  bookmark: Bookmark
  /** For a dialog that names the note in its description. */
  id?: string
}

/**
 * One line telling a Game of Thrones show reader at the last episode that
 * the show has ended there (owner, 2026-12-31, #2662). The last episode is
 * the last season's own, so it is read from the season table. Only Game of
 * Thrones' copy words it: on any other series' page, and for a reader of
 * the books, which are not finished, there is nothing to say.
 *
 * It names no record, so it sends nothing the bookmark has not reached.
 */
export function ShowEndNote({
  bookmark,
  id,
}: ShowEndNoteProps): null | ReactElement {
  const t = useSeriesT('game-of-thrones')
  const { series } = useBookmark()

  if (t === undefined || series === null || !atLastEpisode(bookmark, series)) {
    return null
  }

  return (
    <p
      id={id}
      {...stylex.props(styles.note)}
    >
      {t('showEnd.note')}
    </p>
  )
}

const styles = stylex.create({
  note: {
    color: color.ink,
    fontSize: text.base,
    lineHeight: leading.body,
    maxWidth: '44ch',
  },
})
