import * as stylex from '@stylexjs/stylex'
import { screen } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

import { ArchivePage } from '~/components/ArchivePage'
import { CharacterCardList } from '~/components/CharacterCardList'
import { styles as gridStyles } from '~/components/CharacterGrid.styles'
import { CharacterTile } from '~/components/CharacterTile'
import { ChoiceGroup } from '~/components/ChoiceGroup'
import { ControlBar } from '~/components/ControlBar'
import { EpisodeMark } from '~/components/EpisodeMark'
import { HomeCast } from '~/components/HomeCast'
import { ReportLink } from '~/components/ReportLink'
import { styles as barStyles } from '~/components/SiteBar.styles'
import { SiteFooter } from '~/components/SiteFooter'
import { styles as specimenStyles } from '~/components/SpecimenBands.styles'
import { stripStyles } from '~/components/Strip.styles'
import { Button } from '~/components/ui/Button'
import { RecordBackLink } from '~/routes/$series/$locale/-back'
import { recordStyles } from '~/routes/$series/$locale/-record.styles'
import { RelationshipBand } from '~/routes/$series/$locale/characters/-$id.relationships'
import { LARGE_TEXT, space, text } from '~/styles/tokens.stylex'
import { at, searchable } from '~/test/fixtures'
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
  twoLines: { flexWrap: { [LARGE_TEXT.phone]: 'wrap', default: 'nowrap' } },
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
  it('starts under 15 text widths', () => {
    const tokens = readFileSync(
      path.join(import.meta.dirname, '../styles/tokens.stylex.ts'),
      'utf8',
    )

    expect(tokens).toContain("phone: '@media (max-width: 14.99rem)'")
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
      <HomeCast
        band={1}
        cast={[searchable({ id: 'test-person', name: 'Nami', ...at(5) })]}
        row="met"
      />,
    )

    expect(screen.getByRole('list')).toHaveClass(nameOf(rules.crests))
    expect(stylex.props(specimenStyles.rail).className).toContain(
      nameOf(rules.rail),
    )
  })

  it('wraps an arc’s name, and puts its count on a line of its own', () => {
    expect(stylex.props(gridStyles.shelfTitle).className).toContain(
      nameOf(rules.wraps),
    )
    expect(stylex.props(gridStyles.shelfHead).className).toContain(
      nameOf(rules.twoLines),
    )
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
