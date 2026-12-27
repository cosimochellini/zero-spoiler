import * as stylex from '@stylexjs/stylex'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ArchivePage } from '~/components/ArchivePage'
import { ReportLink } from '~/components/ReportLink'
import { SiteFooter } from '~/components/SiteFooter'
import { Button } from '~/components/ui/Button'
import { RecordBackLink } from '~/routes/$series/$locale/-back'
import { recordStyles } from '~/routes/$series/$locale/-record.styles'
import { renderWithProviders } from '~/test/providers'

/**
 * What keeps a page inside a phone's screen at 200% text (#2416). jsdom lays
 * nothing out, so the tests hold the rules: StyleX gives one rule one class.
 */
const rules = stylex.create({
  breaks: { overflowWrap: 'anywhere' },
  column: { gridTemplateColumns: 'minmax(0, 1fr)' },
  oneLine: { whiteSpace: 'nowrap' },
  unshrunk: { minWidth: 'fit-content' },
  whole: { display: 'inline-block' },
})

/** The class one of those rules gives. */
function nameOf(rule: stylex.StyleXStyles): string {
  return stylex.props(rule).className ?? ''
}

describe('large text on a phone', () => {
  it('keeps every record page’s bands in the page’s width', () => {
    const page = stylex.props(recordStyles.page).className?.split(' ')

    expect(page).toContain(nameOf(rules.column))
    expect(page).toContain(nameOf(rules.breaks))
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
    for (const link of screen.getAllByRole('link')) {
      expect(link).not.toHaveClass(nameOf(rules.oneLine))
    }
  })
})
