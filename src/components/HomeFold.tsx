import * as stylex from '@stylexjs/stylex'
import { Link } from '@tanstack/react-router'
import type { ReactElement } from 'react'

import { ChartArt } from '~/components/ChartArt'
import { EpisodeMark } from '~/components/EpisodeMark'
import { styles } from '~/components/HomeFold.styles'
import { ShowEndNote } from '~/components/ShowEndNote'
import { useReadsPage } from '~/components/useReadsPage'
import { useSeriesT, useT } from '~/i18n/LocaleContext'
import {
  useBookmarkSeries,
  useSeriesParams,
} from '~/lib/progress/BookmarkContext'
import type { Bookmark } from '~/lib/progress/episode'
import { bookmarkPoint } from '~/lib/progress/threshold'
import type { WaypointView } from '~/lib/view/records'
import { settleStyles } from '~/styles/settle'

/** What the fold shows, all of it already reached. */
export interface HomeFoldProps {
  /**
   * Which step of the page's settle order the control takes. The drawing and
   * the words are there from the first frame: they are the page's header.
   */
  band: number
  /** The reader's bookmark, from the loader, so it moves with the arc. */
  point: NonNullable<Bookmark>
  /** The arc the reader is in. */
  saga: WaypointView
}

/**
 * The fold, a marquee hero: the arc the reader is in, and nothing else above the fold.
 *
 * The arc's own drawing fills the frame, set large on the paper, and fades
 * into the paper along the lower edge where the words
 * sit: the reader's point in the mono outlier, the arc's name as the one
 * headline, its sentence, and the control that moves the bookmark. Below
 * 40rem the words sit under the drawing in the page; from there up they are
 * set into its lower-left corner.
 *
 * Nothing here is under fog. The arc is one the reader has reached, so its
 * name, drawing and colour may all be in the served HTML, and so may the
 * link to its own page (#2003), which only a reader who gets arc pages is
 * given: a reader of Game of Thrones' books has no season page.
 */
export function HomeFold({ band, point, saga }: HomeFoldProps): ReactElement {
  const t = useT()
  const { books } = useBookmarkSeries()

  return (
    <section
      aria-labelledby="home-saga"
      {...stylex.props(styles.fold)}
    >
      <div
        aria-hidden="true"
        {...stylex.props(styles.figure)}
      >
        <div {...stylex.props(styles.art)}>
          <ChartArt {...saga.visual} />
        </div>
      </div>

      <div {...stylex.props(styles.copy)}>
        <p {...stylex.props(styles.point)}>{bookmarkPoint(t, point, books)}</p>
        <h1
          id="home-saga"
          {...stylex.props(styles.headline)}
        >
          {saga.name}
        </h1>
        <p {...stylex.props(styles.summary)}>{saga.summary}</p>
        <ShowEndNote bookmark={point} />

        <div
          {...stylex.props(
            styles.actions,
            settleStyles.band,
            settleStyles.at(band),
          )}
        >
          <EpisodeMark placement="fold" />
          <ArcLink id={saga.id} />
        </div>
      </div>
    </section>
  )
}

/** The arc whose page the fold links. */
interface ArcLinkProps {
  id: string
}

/** "Arc page →" ("Season page" in Game of Thrones), or nothing. */
function ArcLink({ id }: ArcLinkProps): null | ReactElement {
  const t = useSeriesT()
  const params = useSeriesParams()
  const reads = useReadsPage()
  if (!reads('arcs')) {
    return null
  }

  return (
    <Link
      params={{ ...params, id }}
      to="/$series/$locale/arcs/$id"
      {...stylex.props(styles.arcLink)}
    >
      {t('home.arcLink')}
      <span aria-hidden="true">→</span>
    </Link>
  )
}
