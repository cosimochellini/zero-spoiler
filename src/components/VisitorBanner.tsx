import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { EpisodeMark } from '~/components/EpisodeMark'
import { stripStyles } from '~/components/Strip.styles'
import { useT } from '~/i18n/LocaleContext'
import {
  useBookmark,
  useBookmarkSeries,
  useThreshold,
} from '~/lib/progress/BookmarkContext'
import type { RecordView, Slot } from '~/lib/view/records'
import { space } from '~/styles/tokens.stylex'

export interface VisitorBannerProps {
  /**
   * A list with no row open at the end of the demo (#1432): the banner says
   * so rather than that the start of the story is open on it.
   */
  nothingOpen?: boolean
  /** The record page's own record, as the banner names it; none on a list. */
  slot?: Slot<
    Pick<RecordView, 'name' | 'revealedAtChapter' | 'revealedAtEpisode'>
  >
  /**
   * An arc's or a faction's page whose bands open up to the end of the demo
   * (#2043): the banner says how far, past the record's own first appearance.
   */
  toDemo?: 'arc' | 'faction' | undefined
}

/**
 * What a page drawn for a reader with no bookmark says about itself (#1430):
 * a record page shows the record as it stands at its first appearance, a list
 * opens the start of the story, and anything later is under fog. The control
 * beside it sets the bookmark.
 *
 * Every series page but the landing is drawn this way with no bookmark, so
 * the banner is what a reader landing from a search learns the site from
 * (the intro dialog it replaced is gone, #1432). Served with the page, so a
 * search engine reads the same sentence a person does. Nothing with a
 * bookmark or a trial, and nothing over a record still under fog, which it
 * would have to name.
 */
export function VisitorBanner({
  nothingOpen = false,
  slot,
  toDemo,
}: VisitorBannerProps): null | ReactElement {
  const t = useT()
  const recordWords = useRecordWords(toDemo)
  const { bookmark } = useBookmark()

  if (bookmark !== null || slot?.open === false) {
    return null
  }
  const listKey = nothingOpen ? 'visitor.listEmpty' : 'visitor.list'

  return (
    <div
      {...stylex.props(stripStyles.strip, slot === undefined && styles.list)}
    >
      <p {...stylex.props(stripStyles.words)}>
        {slot === undefined ? t(listKey) : recordWords(slot.record)}
      </p>
      <EpisodeMark placement="fold" />
    </div>
  )
}

/** What a record page's banner says of its record, by its own first point. */
type RecordWords = (
  record: Pick<RecordView, 'name' | 'revealedAtChapter' | 'revealedAtEpisode'>,
) => string

/**
 * The banner's sentence over a record page: the record at its first
 * appearance, and on a page whose bands open to the demo's end, how far they
 * open (#2043). Both units: an entry opens there only once both have
 * reached it.
 */
function useRecordWords(toDemo: VisitorBannerProps['toDemo']): RecordWords {
  const t = useT()
  const threshold = useThreshold()
  const { demoLastChapter, demoLastEpisode } = useBookmarkSeries()

  return (record) => {
    const at = threshold('chart.opensAt', record)
    return toDemo === undefined ?
        t('visitor.record', { at, name: record.name })
      : t(`visitor.${toDemo}`, {
          at,
          chapter: demoLastChapter,
          episode: demoLastEpisode,
          name: record.name,
        })
  }
}

const styles = stylex.create({
  // A record page's bands keep their own gap; a list's content starts flush.
  list: { marginBlockEnd: space.lg },
})
