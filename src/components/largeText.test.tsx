import * as stylex from '@stylexjs/stylex'
import { screen } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

import { ArchivePage } from '~/components/ArchivePage'
import { ArcIndex } from '~/components/ArcIndex'
import { counterStyles } from '~/components/BookmarkCounter.styles'
import { BookmarkSkeleton } from '~/components/BookmarkSkeleton'
import { CharacterCard } from '~/components/CharacterCard'
import { CharacterCardList } from '~/components/CharacterCardList'
import { CharacterTile } from '~/components/CharacterTile'
import { ChoiceGroup } from '~/components/ChoiceGroup'
import { ControlBar } from '~/components/ControlBar'
import { EpisodeMark } from '~/components/EpisodeMark'
import { FactionIndex } from '~/components/FactionIndex'
import { FillerRanges } from '~/components/FillerRanges'
import { FillerLegend } from '~/components/FillerStrip'
import { FogRun } from '~/components/FogRun'
import { FruitRail } from '~/components/FruitRail'
import { FruitTile } from '~/components/FruitTile'
import { HomeCast } from '~/components/HomeCast'
import { HomeFillerAhead } from '~/components/HomeFillerAhead'
import { HomeLanding } from '~/components/HomeLanding'
import { HomeWelcome } from '~/components/HomeWelcome'
import { ReportLink } from '~/components/ReportLink'
import { styles as barStyles } from '~/components/SiteBar.styles'
import { SiteFooter } from '~/components/SiteFooter'
import { stripStyles } from '~/components/Strip.styles'
import { Button } from '~/components/ui/Button'
import { dismissWelcome, markWelcome } from '~/lib/progress/welcome'
import { RecordBackLink } from '~/routes/$series/$locale/-back'
import { recordStyles } from '~/routes/$series/$locale/-record.styles'
import { RelationshipBand } from '~/routes/$series/$locale/characters/-$id.relationships'
import { stickyStyles } from '~/styles/sticky'
import { FIT, LARGE_TEXT, ROOM, space, text } from '~/styles/tokens.stylex'
import {
  at,
  fruit,
  openSlot,
  record,
  searchable,
  waypoint,
} from '~/test/fixtures'
import { renderWithProviders } from '~/test/providers'

/**
 * What keeps a page inside a phone's screen at 200% text (#2416). jsdom lays
 * nothing out, so the tests hold the rules: StyleX gives one rule one class.
 */
const rules = stylex.create({
  breaks: { overflowWrap: 'anywhere' },
  breaksLarge: {
    overflowWrap: { [LARGE_TEXT.phone]: 'anywhere', default: 'normal' },
  },
  column: { gridTemplateColumns: 'minmax(0, 1fr)' },
  edge: { paddingInline: `min(${space.md}, 6.7vw)` },
  oneAcross: {
    gridTemplateColumns: {
      'default': 'repeat(2, minmax(0, 1fr))',
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': 'repeat(3, minmax(0, 1fr))',
      '@media (min-width: 60rem)': 'repeat(4, minmax(0, 1fr))',
      '@media (min-width: 76rem)': 'repeat(5, minmax(0, 1fr))',
    },
  },
  crests: {
    gridTemplateColumns: {
      'default': 'repeat(2, minmax(0, 1fr))',
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': 'repeat(3, minmax(0, 1fr))',
      '@media (min-width: 60rem)': 'repeat(6, minmax(0, 1fr))',
    },
  },
  rail: {
    gridTemplateColumns: {
      'default': 'repeat(2, minmax(0, 1fr))',
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      '@media (min-width: 60rem)': 'repeat(4, minmax(0, 1fr))',
    },
  },
  oneLine: { whiteSpace: 'nowrap' },
  stacked: {
    gridTemplateColumns: {
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      default: '4.5rem minmax(0, 1fr)',
    },
  },
  stackedTile: {
    gridTemplateColumns: {
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      default: '3.5rem minmax(0, 1fr)',
    },
  },
  tight: { paddingInline: { [LARGE_TEXT.phone]: space.xs, default: space.md } },
  unshrunk: { minWidth: 'fit-content' },
  whole: {
    display: { [LARGE_TEXT.phone]: 'inline-block', default: 'inline' },
    whiteSpace: { [LARGE_TEXT.phone]: 'normal', default: 'nowrap' },
  },
  word: {
    fontSize: {
      'default': `min(${text.base}, 11.3vw)`,
      '@media (min-width: 40rem)': text.lg,
    },
  },
  wideFrame: {
    width: { [LARGE_TEXT.phone]: 'min(4.5rem, 100%)', default: 'auto' },
  },
  plateFrame: { width: { [LARGE_TEXT.phone]: '3.5rem', default: 'auto' } },
  measured: {
    contentVisibility: { [LARGE_TEXT.phone]: 'visible', default: 'auto' },
  },
  wraps: { whiteSpace: { [LARGE_TEXT.phone]: 'normal', default: 'nowrap' } },
})

/** The class one of those rules gives. */
function nameOf(rule: stylex.StyleXStyles): string {
  return stylex.props(rule).className ?? ''
}

const { visual } = searchable({ id: 'test-person', name: 'Nami', ...at(5) })

describe('large text on a phone', () => {
  // The compiler inlines the constant, so its value is only in the text: 390 px
  // at 200% is 12.2rem and 240 px at 100% is 15rem, on either side of it.
  it('starts at the widths that were measured', () => {
    const tokens = readFileSync(
      path.join(import.meta.dirname, '../styles/tokens.stylex.ts'),
      'utf8',
    )

    expect(tokens).toContain("phone: '@media (max-width: 14.99rem)'")
    expect(tokens).toContain("snug: '@container (max-width: 15.49rem)'")
    expect(tokens).toContain(
      "snugRow: '@container (min-width: 240px) and (max-width: 15.49rem)'",
    )
    expect(tokens).toContain("narrow: '@container (max-width: 239.99px)'")
  })

  it('stands a relationship’s drawing above its words', () => {
    renderWithProviders(
      <RelationshipBand
        band={1}
        relationships={[
          {
            history: [],
            person: { id: 'test-person', name: 'Nami', visual },
            summary: 'Helps them return home.',
            type: 'Ally',
          },
        ]}
      />,
    )

    const card = screen.getByRole('listitem')

    expect(card).toHaveClass(nameOf(rules.stacked))
    expect(card.firstElementChild).toHaveClass(nameOf(rules.wideFrame))
  })

  it('stands a character’s drawing above the name, one card across', () => {
    renderWithProviders(
      <CharacterCardList>
        <CharacterTile
          record={searchable({ id: 'test-person', name: 'Nami', ...at(5) })}
        />
      </CharacterCardList>,
    )

    expect(screen.getByRole('list')).toHaveClass(nameOf(rules.oneAcross))
    expect(screen.getByRole('listitem')).toHaveClass(
      nameOf(rules.column),
      nameOf(rules.measured),
    )

    const link = screen.getByRole('link')

    expect(link).toHaveClass(nameOf(rules.stackedTile))
    expect(link.firstElementChild).toHaveClass(nameOf(rules.plateFrame))
  })

  it('sets the home’s crests and a fruit’s neighbours one across', () => {
    renderWithProviders(
      <>
        <HomeCast
          band={1}
          cast={[searchable({ id: 'test-person', name: 'Nami', ...at(5) })]}
          row="met"
        />
        <FruitRail
          fruits={[]}
          peek={vi.fn<() => Promise<never>>()}
        />
      </>,
    )
    const [crests, rail] = screen.getAllByRole('list')

    expect(crests).toHaveClass(nameOf(rules.crests))
    expect(rail).toHaveClass(nameOf(rules.rail))
  })

  it('wraps an option that is wider than its page', () => {
    renderWithProviders(
      <ChoiceGroup
        choices={[{ label: 'Real fruit', value: 'real' }]}
        legend="Drawing"
        look="segments"
        name="look"
        onChoose={vi.fn<() => void>()}
        value="real"
      />,
    )

    expect(screen.getByText('Real fruit')).toHaveClass(nameOf(rules.wraps))
  })

  it('keeps a folded bar’s picks on one line, cut short', () => {
    const { container } = renderWithProviders(
      <ControlBar
        searchLabel="Search"
        summary="All characters"
        toggleLabel="Filters"
      >
        controls
      </ControlBar>,
    )

    expect(screen.getByText('All characters')).toHaveClass(
      nameOf(rules.oneLine),
    )
    expect(container.firstElementChild).toHaveClass(nameOf(rules.column))
  })

  it('gives up edges and size before the longest words break', () => {
    renderWithProviders(
      <>
        <Button>Episode</Button>
        <EpisodeMark placement="fold" />
      </>,
      {},
    )

    expect(screen.getByRole('button', { name: 'Episode' })).toHaveClass(
      nameOf(rules.tight),
    )
    expect(screen.getByRole('button', { name: /bookmark/iu })).toHaveClass(
      nameOf(rules.edge),
    )
    expect(stylex.props(stripStyles.strip).className).toContain(
      nameOf(rules.edge),
    )
    expect(stylex.props(barStyles.wordmark).className).toContain(
      nameOf(rules.word),
    )
  })

  it('keeps every record page’s bands in the page’s width', () => {
    const page = stylex.props(recordStyles.page).className?.split(' ')

    expect(page).toContain(nameOf(rules.column))
    expect(page).toStrictEqual(
      expect.arrayContaining(nameOf(rules.breaksLarge).split(' ')),
    )
  })

  it('keeps every listing in the page’s width', () => {
    renderWithProviders(<ArchivePage title="Places">list</ArchivePage>)

    expect(screen.getByRole('main')).toHaveClass(nameOf(rules.column))
  })

  it('wraps a button’s label rather than run past the screen', () => {
    renderWithProviders(<Button>Set your bookmark</Button>)
    const button = screen.getByRole('button')

    expect(button).toHaveClass(nameOf(rules.breaks), nameOf(rules.unshrunk))
    expect(button).not.toHaveClass(nameOf(rules.oneLine))
  })

  it('wraps the links under a page only when they are wider than it', () => {
    renderWithProviders(
      <>
        <RecordBackLink section="places" />
        <ReportLink />
        <SiteFooter />
      </>,
      { path: '/one-piece/en/places/loguetown' },
    )

    const toGitHub = screen.getAllByRole('link', { name: /GitHub/u })

    expect(toGitHub).toHaveLength(2)

    for (const link of toGitHub) {
      expect(link).toHaveClass(nameOf(rules.whole))
    }

    expect(screen.getByRole('link', { name: /All places/u })).not.toHaveClass(
      nameOf(rules.oneLine),
    )
  })
})

/** The classes of a style, named with the sheet it is in: `Onboarding grid`. */
async function styled(name: string): Promise<string[]> {
  const [file = '', style = ''] = name.split(' ', 2)
  // Imported by name, the sheets' own `styles` read to fallow as duplicate
  // exports.
  const { styles } = await vi.importActual<{
    styles: Record<string, stylex.StyleXStyles>
  }>(`./${file}.styles.ts`)

  return stylex.props(styles[style]).className?.split(' ') ?? []
}

/** What #2478 adds for the bookmark dialog, the listings and the homes. */
const listing = stylex.create({
  // The dialog: one unit to a row, the marker as tall as its unit.
  units: {
    gridTemplateColumns: {
      [ROOM.snug]: 'minmax(0, 1fr)',
      default: 'repeat(3, minmax(0, 1fr))',
    },
  },
  twoUnits: {
    gridTemplateColumns: {
      [ROOM.snug]: 'minmax(0, 1fr)',
      default: 'repeat(2, minmax(0, 1fr))',
    },
  },
  evenRows: { gridAutoRows: '1fr' },
  marker: {
    height: {
      [ROOM.snug]: `calc((100% - 2 * ${space.xs3}) / 3)`,
      default: 'auto',
    },
    width: {
      [ROOM.snug]: `calc(100% - 2 * ${space.xs3})`,
      default: `calc((100% - 2 * ${space.xs3}) / 3)`,
    },
  },
  markerOfTwo: {
    height: {
      [ROOM.snug]: `calc((100% - 2 * ${space.xs3}) / 2)`,
      default: 'auto',
    },
    width: {
      [ROOM.snug]: `calc(100% - 2 * ${space.xs3})`,
      default: `calc((100% - 2 * ${space.xs3}) / 2)`,
    },
  },
  second: {
    transform: { [ROOM.snug]: 'translateY(100%)', default: 'translateX(100%)' },
  },
  third: {
    transform: { [ROOM.snug]: 'translateY(200%)', default: 'translateX(200%)' },
  },
  besideClose: {
    paddingInlineEnd: { [LARGE_TEXT.phone]: space.xl, default: 0 },
  },
  freeHead: { paddingInlineEnd: { [LARGE_TEXT.phone]: 0, default: space.xl } },
  atMostFull: { maxWidth: '100%' },
  shortOfFull: { maxWidth: '80%' },
  ruler: { containerType: 'inline-size' },
  number: {
    fontSize: {
      [ROOM.snugRow]: `min(${text.display}, (100cqi - 112px - 2 * ${space.xs2}) / 2.8)`,
      [ROOM.narrow]: `min(${text.display}, 100cqi / 2.8)`,
      default: text.display,
    },
  },
  standingTrack: { height: { [ROOM.snug]: '142px', default: '50px' } },
  // Below 240px a row would leave the number under 40px.
  ownRow: {
    flexBasis: { [ROOM.narrow]: '100%', default: 'auto' },
    order: { [ROOM.narrow]: -1, default: 0 },
  },
  standsOver: { order: { [ROOM.narrow]: -1, default: 0 } },
  twoRows: {
    flexWrap: { [ROOM.narrow]: 'wrap', default: 'nowrap' },
    width: { [ROOM.narrow]: '100%', default: 'auto' },
  },
  closeSteppers: { gap: { [ROOM.snug]: space.xs2, default: space.md } },

  arc: {
    gridTemplateColumns: {
      'default': '4rem minmax(0, 1fr)',
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': '5.5rem minmax(0, 1fr)',
    },
  },
  arcFrame: { width: { [LARGE_TEXT.phone]: '4rem', default: 'auto' } },
  fruitFrame: {
    width: { [LARGE_TEXT.phone]: 'min(6rem, 100%)', default: 'auto' },
  },
  cardFrame: {
    width: { [LARGE_TEXT.phone]: 'min(6rem, 100%)', default: '100%' },
  },

  seat: {
    width: {
      [LARGE_TEXT.phone]: '100%',
      default: `min(10rem, calc(50% - ${space.sm} / 2))`,
    },
  },
  throne: { width: { [LARGE_TEXT.phone]: '5.5rem', default: '100%' } },

  wrapsRow: { flexWrap: { [LARGE_TEXT.phone]: 'wrap', default: 'nowrap' } },
  threeCells: { flexBasis: { [LARGE_TEXT.phone]: '2.5rem', default: 0 } },
  besideChevron: {
    flexBasis: { [LARGE_TEXT.phone]: 'calc(100% - 3rem)', default: 'auto' },
  },
  unpinned: { position: { [LARGE_TEXT.phone]: 'static', default: 'sticky' } },
  unpinnedOpen: {
    position: {
      'default': 'static',
      ':is([open] > *)': 'sticky',
      [LARGE_TEXT.phone]: { 'default': 'static', ':is([open] > *)': 'static' },
    },
  },
  shrinks: { flexShrink: { [LARGE_TEXT.phone]: 1, default: 0 } },
  album: {
    gridTemplateColumns: {
      'default': 'repeat(2, minmax(0, 1fr))',
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      '@media (min-width: 37.5rem)': 'repeat(3, minmax(0, 1fr))',
      '@media (min-width: 50rem)': 'repeat(4, minmax(0, 1fr))',
      '@media (min-width: 64rem)': 'repeat(5, minmax(0, 1fr))',
      '@media (min-width: 80rem)': 'repeat(6, minmax(0, 1fr))',
    },
  },
  preview: {
    gridTemplateColumns: {
      'default': 'repeat(2, minmax(0, 1fr))',
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': 'repeat(4, minmax(0, 1fr))',
      '@media (min-width: 64rem)': 'repeat(6, minmax(0, 1fr))',
    },
  },
  arcPreview: {
    gridTemplateColumns: {
      'default': 'repeat(2, minmax(0, 1fr))',
      [LARGE_TEXT.phone]: 'minmax(0, 1fr)',
      '@media (min-width: 40rem)': 'repeat(3, minmax(0, 1fr))',
      '@media (min-width: 64rem)': 'repeat(6, minmax(0, 1fr))',
    },
  },
  chip: {
    display: { [LARGE_TEXT.phone]: 'inline-grid', default: 'inline-flex' },
    fontSize: FIT.base,
  },
  underLabel: { gridColumnStart: '2' },
})

/** The largest a line is set, so that its longest word fits a phone's line. */
const sizes = stylex.create({
  unit: { fontSize: FIT.base },
  arc: {
    fontSize: { 'default': FIT.lg, '@media (min-width: 40rem)': text.xl },
  },
  saga: { fontSize: FIT.xl },
  ability: { fontSize: FIT.lg },
  card: { fontSize: FIT.lg },
  fold: {
    fontSize: {
      'default': FIT.display,
      '@media (min-width: 40rem)': text.hero,
    },
  },
  group: {
    fontSize: { 'default': FIT.xl, '@media (min-width: 40rem)': text.display },
  },
  head: { fontSize: FIT.lg },
  hero: { fontSize: FIT.hero },
  label: { fontSize: FIT.xs },
  page: { fontSize: FIT.xl },
  record: { fontSize: FIT.lg },
  row: { fontSize: FIT.base },
  sentence: {
    fontSize: { 'default': FIT.xl, '@media (min-width: 40rem)': text.display },
  },
  shelf: { fontSize: FIT.xl },
})

describe('large text on the dialog, the listings and the homes', () => {
  it.each([
    ['the dialog’s column', 'BookmarkDialog panel', rules.column],
    ['the title’s room', 'BookmarkDialog title', listing.besideClose],
    ['the head’s room', 'BookmarkDialog head', listing.freeHead],
    ['the dialog’s words', 'BookmarkDialog panel', rules.breaksLarge],
    ['the dialog’s title', 'BookmarkDialog title', sizes.shelf],
    ['a unit’s name', 'BookmarkDialog modeLabel', sizes.unit],
    ['the dialog’s form', 'BookmarkDialog body', listing.ruler],
    ['the landing’s form', 'Onboarding form', listing.ruler],
    ['the units', 'BookmarkDialog track', listing.units],
    ['the units’ rows', 'BookmarkDialog track', listing.evenRows],
    ['two units', 'BookmarkDialog trackWithoutSeasons', listing.twoUnits],
    ['the marker', 'BookmarkDialog marker', listing.marker],
    [
      'the marker of two',
      'BookmarkDialog markerWithoutSeasons',
      listing.markerOfTwo,
    ],
    ['the marker’s second place', 'BookmarkDialog markerAt1', listing.second],
    ['the marker’s third place', 'BookmarkDialog markerAt2', listing.third],

    ['the ranks’ words', 'PowerBoard page', rules.breaksLarge],
    ['the ranks’ title', 'PowerBoard title', sizes.hero],
    ['a group’s name', 'PowerBoard name', sizes.group],
    ['a seat', 'PowerBoard seat', listing.seat],
    ['a throne', 'PowerBoard figure', listing.throne],
    ['a seat’s title', 'PowerBoard seatTitle', sizes.label],
    ['a seat’s holder', 'PowerBoard holder', sizes.head],

    ['the countdown’s sentence', 'FillerCountdown sentence', sizes.sentence],
    ['the countdown’s row', 'FillerCountdown row', listing.wrapsRow],
    ['the countdown’s cells', 'FillerCountdown day', listing.threeCells],
    ['a filler saga’s head', 'FillerCatalogue arc', listing.wrapsRow],
    ['a filler saga’s name', 'FillerCatalogue arcName', rules.wraps],
    ['its room', 'FillerCatalogue arcName', listing.besideChevron],
    ['its size', 'FillerCatalogue arcName', sizes.head],
    ['a filler arc’s name', 'FillerCatalogue runName', sizes.label],
    ['a filler entry’s place', 'FillerCatalogue place', rules.wraps],
    ['a filler entry’s kind', 'FillerCatalogue kind', rules.wraps],
    ['a filler entry’s title', 'FillerCatalogue title', sizes.row],

    ['an album’s tiles', 'SpecimenBands grid', listing.album],
    ['a plate’s label', 'SpecimenBands plateNumber', rules.wraps],
    ['a plate’s name', 'SpecimenBands plateTitle', sizes.ability],
    ['a character shelf’s count', 'CharacterGrid shelfMeta', rules.wraps],
    ['its width', 'CharacterGrid shelfMeta', listing.shrinks],

    ['the home’s arc', 'HomeFold headline', sizes.fold],
    ['the landing’s words', 'Onboarding page', rules.breaksLarge],
    ['the landing’s headline', 'Onboarding headline', sizes.hero],
    ['the landing’s shelves', 'Onboarding shelfTitle', sizes.shelf],
    ['the landing’s cards', 'Onboarding grid', listing.preview],
    ['the landing’s arcs', 'Onboarding wideGrid', listing.arcPreview],
    ['a landing drawing', 'Onboarding frame', listing.cardFrame],
    ['a landing arc’s drawing', 'Onboarding arcFrame', listing.cardFrame],
  ])('keeps %s inside the screen', async (_, style, rule) => {
    await expect(styled(style)).resolves.toStrictEqual(
      expect.arrayContaining(nameOf(rule).split(' ')),
    )
  })

  it.each([
    ['the number', counterStyles.number, listing.number],
    ['the steppers', counterStyles.stepper, listing.closeSteppers],
    ['the steppers’ rows', counterStyles.stepper, listing.twoRows],
    ['the number’s row', counterStyles.roll, listing.ownRow],
    ['a sticky head', stickyStyles.bar, listing.unpinned],
    ['an open saga’s head', stickyStyles.whileOpen, listing.unpinnedOpen],
  ])('keeps %s inside the screen', (_, style, rule) => {
    expect(stylex.props(style).className?.split(' ')).toStrictEqual(
      expect.arrayContaining(nameOf(rule).split(' ')),
    )
  })

  it('stands an arc’s drawing above its name', () => {
    renderWithProviders(
      <ArcIndex
        index={{
          covered: [],
          filed: 1,
          sagas: [
            { arcs: [record({ kind: 'arc', name: 'Baratie' })], title: 'East' },
          ],
        }}
      />,
    )
    const link = screen.getByRole('link')

    expect(link).toHaveClass(nameOf(listing.arc))
    expect(link.firstElementChild).toHaveClass(nameOf(listing.arcFrame))
    expect(screen.getByText('Baratie')).toHaveClass(nameOf(sizes.arc))
    expect(screen.getByText('East')).toHaveClass(nameOf(sizes.saga))
  })

  it('stands a faction’s drawing above its name, at its real height', () => {
    renderWithProviders(
      <FactionIndex
        index={{
          covered: [],
          filed: 1,
          open: [record({ id: 'marines', kind: 'faction', name: 'Marines' })],
        }}
      />,
    )
    const link = screen.getByRole('link')

    expect(link).toHaveClass(nameOf(rules.stackedTile))
    expect(link.parentElement).toHaveClass(nameOf(rules.measured))
    expect(link.firstElementChild).toHaveClass(nameOf(rules.plateFrame))
    expect(screen.getByText('Marines')).toHaveClass(nameOf(sizes.record))
  })

  it('keeps an album’s drawing smaller than the page', () => {
    renderWithProviders(
      <FruitTile
        form="paramecia"
        record={fruit({ id: 'gum-gum-fruit' })}
      />,
    )

    expect(screen.getByRole('link').firstElementChild).toHaveClass(
      nameOf(listing.fruitFrame),
    )
  })

  it('keeps every listing’s words in the page’s width', () => {
    renderWithProviders(<ArchivePage title="Characters">list</ArchivePage>)

    expect(screen.getByRole('main')).toHaveClass(nameOf(rules.breaksLarge))
    expect(screen.getByRole('heading')).toHaveClass(nameOf(sizes.page))
  })

  it('wraps the skip ranges, the key and the fog', () => {
    renderWithProviders(
      <>
        <FillerRanges
          groups={[
            { name: 'Alabasta', ranges: [{ first: 98, last: 99 }], ...at(98) },
          ]}
          mode="episode"
        />
        <FillerLegend hasBookmark={false} />
        <FogRun
          count={2}
          thresholds={[5, 6]}
        />
      </>,
    )
    const saga = screen.getByRole('heading', { name: 'Alabasta' })

    expect(saga).toHaveClass(nameOf(rules.wraps), nameOf(sizes.head))
    expect(screen.getByText(/98/u)).toHaveClass(nameOf(rules.wraps))
    expect(screen.getAllByRole('listitem').at(-1)).toHaveClass(
      nameOf(rules.wraps),
    )
    expect(screen.getByText(/2 more entries/u).parentElement).toHaveClass(
      nameOf(sizes.head),
    )
  })

  it('keeps a featured character’s name whole, and the home’s words in', () => {
    renderWithProviders(
      <>
        <CharacterCard
          peek={vi.fn<() => Promise<never>>()}
          slot={openSlot(
            searchable({ id: 'test-person', name: 'Nami', ...at(5) }),
          )}
        />
        <HomeLanding
          before={false}
          cast={[]}
          filler={null}
          met={[]}
          metBefore={false}
          point={{ episode: 5, mode: 'episode' }}
          saga={waypoint()}
          stories={[]}
        />
      </>,
    )

    expect(screen.getByText('Nami')).toHaveClass(nameOf(sizes.card))
    expect(screen.getByRole('main')).toHaveClass(nameOf(rules.breaksLarge))
  })

  it('wraps the link of the home’s filler warning and of its welcome', () => {
    markWelcome()
    renderWithProviders(
      <>
        <HomeWelcome />
        <HomeFillerAhead
          ahead={{ cells: [], here: 5, inRun: null, next: null }}
          mode="episode"
        />
      </>,
    )
    dismissWelcome()

    const links = screen.getAllByRole('link')

    expect(links.length).toBeGreaterThan(1)

    for (const link of links) {
      expect(link).toHaveClass(nameOf(rules.wraps))
    }
  })

  it('keeps the skeleton the shape of the form it stands for', () => {
    const { container } = renderWithProviders(<BookmarkSkeleton />)
    const shapes = [...container.querySelectorAll('span, div')].map(
      (block) => ` ${block.className} `,
    )

    for (const rule of [
      listing.number,
      listing.closeSteppers,
      listing.standingTrack,
      listing.standsOver,
    ]) {
      expect(
        shapes.filter((shape) => shape.includes(` ${nameOf(rule)} `)),
      ).toHaveLength(1)
    }

    // The skeleton measures its own room, as the form does, and no block is
    // wider than the dialog: the label stops short of it.
    expect(
      shapes.filter((shape) => shape.includes(` ${nameOf(listing.ruler)} `)),
    ).toHaveLength(1)

    const blocks = [...container.querySelectorAll(':scope [aria-hidden] span')]
    const capped = blocks.filter((block) =>
      block.classList.contains(nameOf(listing.atMostFull)),
    )

    expect(blocks.length).toBeGreaterThan(7)
    expect(capped).toHaveLength(blocks.length - 1)
    expect(blocks.find((block) => !capped.includes(block))).toHaveClass(
      nameOf(listing.shortOfFull),
    )

    // The skeleton, its blocks, the counter and the actions: none grows past
    // the dialog with its widest line.
    expect(
      shapes.filter((shape) => shape.includes(` ${nameOf(rules.column)} `)),
    ).toHaveLength(4)
  })

  it('puts a chip’s count under its label', () => {
    renderWithProviders(
      <ChoiceGroup
        choices={[{ count: 9, label: 'Materialization', value: 'nen' }]}
        legend="Type"
        look="chips"
        name="type"
        onChoose={vi.fn<() => void>()}
        value="nen"
      />,
    )

    const count = screen.getByText('9')

    expect(count).toHaveClass(nameOf(listing.underLabel))
    expect(count.parentElement).toHaveClass(...nameOf(listing.chip).split(' '))
  })
})
