import * as stylex from '@stylexjs/stylex'
import type { ReactElement } from 'react'

import { CharacterCrest } from '~/components/CharacterCrest'
import { type DialPoint, dialSees, latestStep } from '~/components/dial'
import { FogRun } from '~/components/FogRun'
import { styles } from '~/components/TourScreen.styles'
import { useT } from '~/i18n/LocaleContext'
import type { Drawing } from '~/lib/view/records'
import type { TourCard, TourView } from '~/lib/view/tour'
import type { TourStep } from '~/lib/view/tourSteps'
import { settleStyles } from '~/styles/settle'

import { groupsAt, linksAt } from './tourGroups'

/** A threshold as the site bar says a bookmark: "EP 20". */
const EPISODE = 'mark.episode'

/** What every view of the screen is handed. */
export interface ViewProps {
  at: DialPoint
  onOpen: (id: string) => void
  /** The card the reader opened with Show anyway, if any. */
  opened: null | string
  step: TourStep
  tour: TourView
}

/**
 * The cards of the demo at the point: the bookmark step opens them as it
 * scrolls, and the fog step sets the covered ones, one block under the open
 * cards as on every list (#1827), forward.
 */
export function GridView({ at, step, tour }: ViewProps): ReactElement {
  const t = useT()
  const fogged = tour.cast.filter((card) => !dialSees(at, card))

  return (
    <>
      <ul {...stylex.props(styles.grid)}>
        {tour.cast.map((card) =>
          dialSees(at, card) ?
            <li key={card.id}>
              <OpenCard
                at={at}
                card={card}
                dim={step.key === 'fog'}
              />
            </li>
          : null,
        )}
      </ul>
      <FogRun
        covered={fogged}
        mode="episode"
      />
      {step.key === 'fog' && (
        <p {...stylex.props(styles.note)}>
          {t('hub.tour.past', { count: tour.fogged, last: tour.lastEpisode })}
        </p>
      )}
    </>
  )
}

interface OpenCardProps {
  at: DialPoint
  card: TourCard
  dim: boolean
}

/** An open card: its drawing at the point and its name. */
function OpenCard({ at, card, dim }: OpenCardProps): ReactElement {
  return (
    <div {...stylex.props(styles.card, settleStyles.band, dim && styles.quiet)}>
      <span {...stylex.props(styles.crest)}>
        <Crest visual={latestStep(card.drawings, at)} />
      </span>
      <span {...stylex.props(styles.cardName)}>{card.name}</span>
    </div>
  )
}

/**
 * Show anyway, where it is: on an entry's own page. The first card the point
 * has not reached, large, as its page draws it under fog, with the button
 * that opens it by hand; once opened, its drawing, its name and so. The card
 * opened by hand stays while the slider moves; with every card reached, the
 * last one stands open, as the point draws it.
 */
export function AnywayView({
  at,
  onOpen,
  opened,
  tour,
}: ViewProps): null | ReactElement {
  const t = useT()
  const card = anywayCard(tour, at, opened)
  if (card === undefined) {
    return null
  }
  const open = opened === card.id
  const named = open || dialSees(at, card)

  return (
    <div
      // The card opened by hand takes the focus its button had.
      id={open ? openedId(card.id) : undefined}
      tabIndex={open ? -1 : undefined}
      {...stylex.props(styles.focus)}
    >
      <span {...stylex.props(styles.focusCrest, styles.crest)}>
        <AnywayCrest
          at={at}
          card={card}
          named={named}
          onOpen={onOpen}
          open={open}
        />
      </span>
      <div {...stylex.props(styles.facts)}>
        <p {...stylex.props(styles.focusName)}>
          {named ? card.name : t('character.foggedName')}
        </p>
        <p
          {...stylex.props(
            styles.mono,
            open ? styles.accent : styles.threshold,
          )}
        >
          {open ?
            t('hub.tour.anywayDone')
          : t(EPISODE, { threshold: card.revealedAtEpisode })}
        </p>
      </div>
    </div>
  )
}

interface AnywayCrestProps extends Pick<ViewProps, 'at' | 'onOpen'> {
  card: TourCard
  named: boolean
  open: boolean
}

/**
 * The card's seal: opened by hand, its drawing as its page draws it, at its
 * first appearance; reached, at the point; else the Show button.
 */
function AnywayCrest({
  at,
  card,
  named,
  onOpen,
  open,
}: AnywayCrestProps): ReactElement {
  if (!named) {
    return (
      <Reveal
        onOpen={() => {
          onOpen(card.id)
          focusOpened(card.id)
        }}
      />
    )
  }
  const point: DialPoint =
    open ? { mode: 'episode', value: card.revealedAtEpisode } : at

  return <Crest visual={latestStep(card.drawings, point)} />
}

/**
 * The card Show anyway stands on: the one opened by hand while it is, else
 * the first the point has not reached, else the last of the cast.
 */
function anywayCard(
  tour: TourView,
  at: DialPoint,
  opened: null | string,
): TourCard | undefined {
  return (
    tour.cast.find(({ id }) => id === opened)
    ?? tour.cast.find((each) => !dialSees(at, each))
    ?? tour.cast.at(-1)
  )
}

/** The first card large, each of its facts at the step the point reached. */
export function FocusView({ at, tour }: ViewProps): null | ReactElement {
  const card = tour.cast[0]
  if (card === undefined || !dialSees(at, card)) {
    return null
  }
  const facts = [
    { loud: true, slot: 'epithet', value: latestStep(card.epithet, at) },
    { loud: false, slot: 'role', value: latestStep(card.role, at) },
    { loud: false, slot: 'side', value: latestStep(card.affiliation, at) },
    { loud: true, slot: 'bounty', value: latestStep(card.bounty, at) },
  ].filter((fact) => fact.value !== undefined)

  return (
    <div {...stylex.props(styles.focus)}>
      <span {...stylex.props(styles.focusCrest)}>
        <Crest visual={latestStep(card.drawings, at)} />
      </span>
      <div {...stylex.props(styles.facts)}>
        <p {...stylex.props(styles.focusName)}>{card.name}</p>
        {facts.map(({ loud, slot, value }) => (
          <p
            // A changed fact mounts anew and settles in: the change shows.
            key={`${slot}:${String(value)}`}
            {...stylex.props(
              loud ? styles.loud : styles.fact,
              settleStyles.band,
            )}
          >
            {value}
          </p>
        ))}
      </div>
    </div>
  )
}

/** The open cards, sorted by the group their affiliation names at the point. */
export function GroupsView({ at, tour }: ViewProps): ReactElement {
  return (
    <div {...stylex.props(styles.groups)}>
      {groupsAt(tour.cast, at).map(([group, cards]) => (
        <section
          key={group}
          {...stylex.props(styles.group)}
        >
          <h3 {...stylex.props(styles.mono, styles.groupName)}>{group}</h3>
          <ul {...stylex.props(styles.members)}>
            {cards.map((card) => (
              <li
                key={card.id}
                {...stylex.props(styles.member, settleStyles.band)}
              >
                <span {...stylex.props(styles.memberCrest)}>
                  <Crest visual={latestStep(card.drawings, at)} />
                </span>
                <span {...stylex.props(styles.memberWords)}>
                  <span {...stylex.props(styles.cardName)}>{card.name}</span>
                  <span {...stylex.props(styles.fact)}>
                    {latestStep(card.role, at)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** One character's people at the point, and the Nen abilities under fog. */
export function BondsView({ at, tour }: ViewProps): ReactElement {
  const t = useT()
  const owner = tour.cast.find(({ id }) => id === tour.bonds?.of)
  const links = tour.bonds === undefined ? [] : linksAt(tour.bonds, at)

  return (
    <div {...stylex.props(styles.bonds)}>
      {owner !== undefined && (
        <Owner
          at={at}
          card={owner}
        />
      )}
      <ul {...stylex.props(styles.links)}>
        {links.map((link) => (
          <li
            key={`${link.id}:${link.type}`}
            {...stylex.props(styles.link, settleStyles.band)}
          >
            <span {...stylex.props(styles.cardName)}>{link.name}</span>
            <span {...stylex.props(styles.fact)}>{link.type}</span>
          </li>
        ))}
      </ul>
      <h3 {...stylex.props(styles.mono, styles.groupName)}>
        {t('hub.tour.nen')}
      </h3>
      <FogRun
        covered={tour.covered}
        mode="episode"
      />
    </div>
  )
}

type OwnerProps = Pick<OpenCardProps, 'at' | 'card'>

/** Whose list it is: named once the point reaches them, under fog before. */
function Owner({ at, card }: OwnerProps): ReactElement {
  const t = useT()
  const open = dialSees(at, card)

  return (
    <div {...stylex.props(styles.owner)}>
      <span {...stylex.props(styles.memberCrest)}>
        <Crest visual={open ? latestStep(card.drawings, at) : undefined} />
      </span>
      <p {...stylex.props(styles.focusName)}>
        {open ?
          t('hub.tour.bondsOf', { name: card.name })
        : t(EPISODE, { threshold: card.revealedAtEpisode })}
      </p>
    </div>
  )
}

interface RevealProps {
  onOpen: () => void
}

/** The bare seal and the Show button over it, which hands its focus on. */
function Reveal({ onOpen }: RevealProps): ReactElement {
  const t = useT()

  return (
    <>
      <CharacterCrest />
      <button
        onClick={onOpen}
        type="button"
        {...stylex.props(styles.reveal)}
      >
        {t('veil.revealShort')}
      </button>
    </>
  )
}

/** The address of a card opened by hand. */
function openedId(id: string): string {
  return `tour-opened-${id}`
}

/**
 * Hands the focus of the Show button, which leaves with its click, to the
 * card it opened, once that has rendered; only on the click, so coming back
 * to the step later leaves the focus where it is.
 */
function focusOpened(id: string): void {
  requestAnimationFrame(() => {
    document.querySelector<HTMLElement>(`#${openedId(id)}`)?.focus()
  })
}

interface CrestProps {
  visual: Drawing | undefined
}

/** A record's drawing in its seal, or the bare seal with none to draw. */
function Crest({ visual }: CrestProps): ReactElement {
  return visual === undefined ?
      <CharacterCrest />
    : <CharacterCrest visual={visual} />
}
