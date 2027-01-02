import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import { type Locale, LOCALES } from '~/i18n/locales'
import { lastCountOf } from '~/test/cardRanges'
import type { Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The older cards on castellans, captains and lesser lords that went stale
// before season 8 (#2732, a batch of #2709): each names a title or office its
// person no longer holds, at the episode or site chapter where the person
// dies or leaves it. The rows, with the scene that makes each old card untrue,
// are in docs/content-provenance/game-of-thrones-older-stale-cards.md. A card
// whose own snapshot opens at the count is reworded in place; `snapshot` marks
// one the owner's page files a new snapshot for, copying the page before it
// with only that card swapped. `words` are new on the card at `at`; `type` is
// its type there, new at `at` unless `retyped` is false. `through` is the last
// count of the medium that shows the card. `both` marks a card the other
// medium rewords the same way, at its own count, in a pin of its own.
interface StalePin {
  at: number
  both?: true
  owner: string
  person: string
  retyped?: false
  snapshot?: true
  through: number
  type: Record<Locale, string>
  unit: Unit
  words?: Partial<Record<Locale, string>>
}

const LATE_CASTELLAN = { en: 'Late castellan', it: 'Castellano defunto' }

const JANOS_DISMISSED = {
  type: { en: 'Bought man', it: 'Uomo comprato' },
  words: {
    en: 'Janos Slynt, then commander of the City Watch, whose men Petyr paid',
    it: 'Janos Slynt, allora comandante della Guardia cittadina, i cui uomini Petyr ha pagato',
  },
}

const JORY_KINSMAN = {
  type: { en: 'Kinsman', it: 'Parente' },
  words: {
    en: 'Jory Cassel, then captain of Lord Eddard’s guard.',
    it: 'Jory Cassel, allora capitano della guardia di lord Eddard.',
  },
}

const JORY_MESSENGER = {
  type: { en: 'Rebuffed messenger', it: 'Messaggero respinto' },
  words: {
    en: 'Jory Cassel, then captain of Eddard Stark’s guard, sent to question him.',
    it: 'Jory Cassel, allora capitano delle guardie di Eddard Stark, mandato a interrogare Hugh',
  },
}

const PINS: StalePin[] = [
  // The show. Rodrik is beheaded in "The Old Gods and the New" (16).
  {
    owner: 'bran-stark',
    person: 'rodrik-cassel',
    unit: 'episode',
    at: 16,
    through: 19,
    type: LATE_CASTELLAN,
  },
  {
    owner: 'luwin',
    person: 'rodrik-cassel',
    unit: 'episode',
    at: 16,
    through: 17,
    type: LATE_CASTELLAN,
  },
  {
    owner: 'rickon-stark',
    person: 'rodrik-cassel',
    unit: 'episode',
    at: 16,
    through: 19,
    type: LATE_CASTELLAN,
  },
  // The Mountain dies in "The Bells" (72).
  {
    owner: 'lancel-lannister',
    person: 'gregor-clegane',
    unit: 'episode',
    at: 72,
    through: 73,
    snapshot: true,
    type: { en: 'Cersei’s late guard', it: 'Guardia defunta di Cersei' },
  },
  // Tyrion sends Janos to the Wall in "The Night Lands" (12) and Tyrion II
  // (82).
  {
    owner: 'petyr-baelish',
    person: 'janos-slynt',
    unit: 'episode',
    at: 12,
    through: 19,
    snapshot: true,
    both: true,
    retyped: false,
    ...JANOS_DISMISSED,
  },
  // Jory dies in "The Wolf and the Lion" (5) and Eddard IX (36).
  {
    owner: 'rodrik-cassel',
    person: 'jory-cassel',
    unit: 'episode',
    at: 5,
    through: 10,
    both: true,
    retyped: false,
    ...JORY_KINSMAN,
  },
  {
    owner: 'hugh-of-the-vale',
    person: 'jory-cassel',
    unit: 'episode',
    at: 5,
    through: 73,
    both: true,
    retyped: false,
    ...JORY_MESSENGER,
  },
  // Mag's body is found in the tunnel; his own card tells it, at 40.
  {
    owner: 'mance-rayder',
    person: 'mag-the-mighty',
    unit: 'episode',
    at: 40,
    through: 40,
    type: { en: 'Late king of the giants', it: 'Re dei giganti defunto' },
  },
  // Daario kills Mero and leads the Second Sons from "Second Sons" (28):
  // the card of that episode tells the killing, so it is retyped in place,
  // and the card of 29 keeps the type (independent verifier, #2732).
  {
    owner: 'daario-naharis',
    person: 'mero',
    unit: 'episode',
    at: 28,
    through: 28,
    type: { en: 'Late captain', it: 'Capitano defunto' },
    words: {
      en: 'Mero, then captain of the Second Sons, who had him draw the coin',
      it: 'Mero, allora capitano dei Secondi Figli, che ha fatto pescare a Daario la moneta',
    },
  },
  {
    owner: 'daario-naharis',
    person: 'mero',
    unit: 'episode',
    at: 29,
    through: 30,
    retyped: false,
    type: { en: 'Late captain', it: 'Capitano defunto' },
    words: {
      en: 'Mero, then captain of the Second Sons, who sent him',
      it: 'Mero, allora capitano dei Secondi Figli, che aveva mandato Daario',
    },
  },
  // Tormund kills the Smalljon in "Battle of the Bastards" (59).
  {
    owner: 'tormund',
    person: 'smalljon-umber',
    unit: 'episode',
    at: 59,
    through: 64,
    retyped: false,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Smalljon Umber, then lord of Last Hearth, who fought for Ramsay.',
      it: 'Smalljon Umber, allora lord di Ultimo Focolare, che combatteva per Ramsay.',
    },
  },
  // Daenerys dies in "The Iron Throne" (73).
  {
    owner: 'mero',
    person: 'daenerys-targaryen',
    unit: 'episode',
    at: 73,
    through: 73,
    snapshot: true,
    type: { en: 'Late queen', it: 'Regina defunta' },
  },

  // The books.
  {
    owner: 'rodrik-cassel',
    person: 'jory-cassel',
    unit: 'chapter',
    at: 36,
    through: 89,
    both: true,
    retyped: false,
    ...JORY_KINSMAN,
  },
  {
    owner: 'hugh-of-the-vale',
    person: 'jory-cassel',
    unit: 'chapter',
    at: 36,
    through: 344,
    snapshot: true,
    both: true,
    retyped: false,
    ...JORY_MESSENGER,
  },
  {
    owner: 'petyr-baelish',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 82,
    through: 90,
    snapshot: true,
    both: true,
    retyped: false,
    ...JANOS_DISMISSED,
  },
  {
    owner: 'tyrion-lannister',
    person: 'janos-slynt',
    unit: 'chapter',
    at: 82,
    through: 134,
    retyped: false,
    type: { en: 'Dismissed commander', it: 'Comandante destituito' },
    words: {
      en: 'Janos Slynt, then commander of the City Watch.',
      it: 'Janos Slynt, allora comandante della Guardia cittadina.',
    },
  },
  // Varys tells Tyrion how Cortnay died in Tyrion X (118).
  {
    owner: 'stannis-baratheon',
    person: 'cortnay-penrose',
    unit: 'chapter',
    at: 118,
    through: 179,
    snapshot: true,
    retyped: false,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Cortnay Penrose, then castellan of Storm’s End, who would not give up',
      it: 'Cortnay Penrose, allora castellano di Capo Tempesta, che non voleva cedere',
    },
  },
  // Vargo's men feed Amory to the bear in Arya IX (121).
  {
    owner: 'tywin-lannister',
    person: 'amory-lorch',
    unit: 'chapter',
    at: 121,
    through: 147,
    snapshot: true,
    type: LATE_CASTELLAN,
  },
  {
    owner: 'vargo-hoat',
    person: 'amory-lorch',
    unit: 'chapter',
    at: 121,
    through: 137,
    retyped: false,
    type: { en: 'Victim', it: 'Vittima' },
    words: {
      en: 'Amory Lorch, then the Lannister castellan of Harrenhal, whom Vargo’s men',
      it: 'Amory Lorch, allora castellano Lannister di Harrenhal, che gli uomini di Vargo',
    },
  },
  // Rodrik is killed outside Winterfell in Theon VI (140).
  {
    owner: 'dagmer',
    person: 'rodrik-cassel',
    unit: 'chapter',
    at: 140,
    through: 271,
    snapshot: true,
    type: LATE_CASTELLAN,
  },
  {
    owner: 'donella-hornwood',
    person: 'rodrik-cassel',
    unit: 'chapter',
    at: 140,
    through: 344,
    snapshot: true,
    type: LATE_CASTELLAN,
  },
  {
    owner: 'wyman-manderly',
    person: 'rodrik-cassel',
    unit: 'chapter',
    at: 140,
    through: 271,
    snapshot: true,
    type: LATE_CASTELLAN,
    words: {
      en: 'The castellan who had come back from the east with a prisoner. Manderly and Bolton men were fighting',
      it: 'Uomini dei Manderly e dei Bolton combattevano nelle terre degli Hornwood, e Rodrik non aveva',
    },
  },
  // Daario kills Prendahl in Daenerys IV (186), the card's own chapter.
  {
    owner: 'daario-naharis',
    person: 'prendahl-na-ghezn',
    unit: 'chapter',
    at: 186,
    through: 273,
    type: {
      en: 'Late fellow captain',
      it: 'Capitano defunto della sua compagnia',
    },
  },
  // Roose tells Robb that Ramsay holds Theon in Catelyn VI (193).
  {
    owner: 'asha-greyjoy',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 193,
    through: 236,
    snapshot: true,
    retyped: false,
    type: { en: 'Brother', it: 'Fratello' },
    words: {
      en: 'Her brother, who then called himself Prince of Winterfell.',
      it: 'Suo fratello, che allora si faceva chiamare principe di Grande Inverno.',
    },
  },
  {
    owner: 'ramsay-snow',
    person: 'theon-greyjoy',
    unit: 'chapter',
    at: 193,
    through: 271,
    snapshot: true,
    type: {
      en: 'Former Prince of Winterfell',
      it: 'Ex principe di Grande Inverno',
    },
    words: {
      en: 'Theon, then prince of Winterfell.',
      it: 'Theon, allora principe di Grande Inverno.',
    },
  },
  // The stair falls on Styr in Jon VII (199), the card's own chapter.
  {
    owner: 'donal-noye',
    person: 'styr',
    unit: 'chapter',
    at: 199,
    through: 344,
    retyped: false,
    type: { en: 'Enemy', it: 'Nemico' },
    words: {
      en: 'Styr, then Magnar of Thenn.',
      it: 'Styr, allora Magnar di Thenn.',
    },
  },
]

const { archive } = loadedSeries('game-of-thrones')

/** The medium a pin is not told in. */
function otherUnit(unit: Unit): Unit {
  return unit === 'episode' ? 'chapter' : 'episode'
}

/** An owner's relationship snapshots told in one medium, as its counts. */
function snapshotCounts(owner: string, unit: Unit): number[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter((entry) => toldIn(entry, unit))
    .map((entry) => (unit === 'episode' ? entry.episode : entry.chapter))
    .filter((count): count is number => count !== undefined)
}

/** The `source` of each of an owner's snapshots told at one count of a medium. */
function snapshotSources(
  owner: string,
  unit: Unit,
  at: number,
): (string | undefined)[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive
    .datedOf(entity, 'relationships')
    .filter(
      (entry) =>
        toldIn(entry, unit)
        && (unit === 'episode' ? entry.episode : entry.chapter) === at,
    )
    .map(({ source }) => source)
}

/** A card's type and words at a count, as one text. */
function cardAt(
  pair: [string, string],
  [unit, count]: [Unit, number],
  locale: Locale,
): string {
  const type = typeOn(pair, [unit, count], locale) ?? ''

  return `${type} · ${cardOn(pair, [unit, count], locale) ?? ''}`
}

/** Whether a pin changes a card on an owner's page at a count. */
function pinnedAt({
  owner,
  person,
  unit,
  at,
}: Pick<StalePin, 'at' | 'owner' | 'person' | 'unit'>): boolean {
  return PINS.some(
    (pin) =>
      pin.owner === owner
      && pin.person === person
      && pin.unit === unit
      && pin.at === at,
  )
}

const SNAPSHOTS = PINS.filter(({ snapshot }) => snapshot === true)

const RETYPED = PINS.filter(({ retyped }) => retyped !== false)

const WORDED = PINS.filter(({ words }) => words !== undefined)

/** The pins whose card leaves the page before the medium ends. */
const ENDED = PINS.filter(
  ({ unit, through }) => through < lastCountOf(archive, unit),
)

describe('Game of Thrones older cards on castellans, captains and lesser lords', () => {
  it.each(SNAPSHOTS)(
    'files a snapshot for $owner at $unit $at',
    ({ owner, unit, at }) => {
      expect(snapshotCounts(owner, unit)).toContain(at)
    },
  )

  // A new snapshot is told in its own medium alone: an entry that lost its
  // `source` would also reach the other medium, where the card's person may
  // not be on the page to catch it, but the rest of the page would change.
  it.each(SNAPSHOTS)(
    'tells $owner’s $unit-$at snapshot in that medium alone',
    ({ owner, unit, at }) => {
      expect(snapshotSources(owner, unit, at)).toStrictEqual([unit])
    },
  )

  // A card reworded in place sits in a snapshot that already opened at the
  // count: the card was written after the change, so no new one is filed.
  it.each(PINS.filter(({ snapshot }) => snapshot === undefined))(
    'rewords $owner’s card on $person in the snapshot already open at $unit $at',
    ({ owner, unit, at }) => {
      expect(snapshotCounts(owner, unit)).toContain(at)
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older cards on castellans, captains and lesser lords, in %s',
  (locale) => {
    it.each(PINS)(
      'types $owner’s card on $person at $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at], locale)).toBe(type[locale])
      },
    )

    it.each(RETYPED)(
      'retypes $owner’s card on $person at $unit $at, and not before',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at - 1], locale)).not.toBe(
          type[locale],
        )
      },
    )

    it.each(PINS.filter(({ retyped }) => retyped === false))(
      'keeps $owner’s type on $person across $unit $at',
      ({ owner, person, unit, at, type }) => {
        const before = typeOn([owner, person], [unit, at - 1], locale)

        expect(before === undefined || before === type[locale]).toBe(true)
      },
    )

    it.each(WORDED)(
      'opens $owner’s new words on $person at $unit $at',
      ({ owner, person, unit, at, words }) => {
        const said = words?.[locale] ?? ''

        expect(said).not.toBe('')
        expect(
          cardOn([owner, person], [unit, at - 1], locale) ?? '',
        ).not.toContain(said)
        expect(cardOn([owner, person], [unit, at], locale)).toContain(said)
      },
    )

    it.each(PINS)(
      'carries $owner’s card on $person unchanged from $unit $at to $through',
      ({ owner, person, unit, at, through }) => {
        const opened = cardAt([owner, person], [unit, at], locale)

        for (let count = at + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], [unit, count], locale),
            `${unit} ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(ENDED)(
      'shows $owner’s new card on $person no further than $unit $through',
      ({ owner, person, unit, at, through }) => {
        expect(cardAt([owner, person], [unit, through + 1], locale)).not.toBe(
          cardAt([owner, person], [unit, at], locale),
        )
      },
    )

    // A change in one medium leaves the other alone: a new type or new words
    // never reach the other medium at any count, unless the other medium
    // rewords the card the same way in a pin of its own (`both`). Every
    // count is read, so an entry that lost its `source` shows here.
    it.each(RETYPED.filter(({ both }) => both === undefined))(
      'keeps $owner’s $unit-$at type on $person out of the other medium',
      ({ owner, person, unit, type }) => {
        const other = otherUnit(unit)

        for (let count = 1; count <= lastCountOf(archive, other); count += 1) {
          expect(
            typeOn([owner, person], [other, count], locale),
            `${other} ${String(count)}`,
          ).not.toBe(type[locale])
        }
      },
    )

    it.each(WORDED.filter(({ both }) => both === undefined))(
      'keeps $owner’s $unit-$at words on $person out of the other medium',
      ({ owner, person, unit, words }) => {
        const other = otherUnit(unit)
        const said = words?.[locale] ?? ''

        expect(said).not.toBe('')
        for (let count = 1; count <= lastCountOf(archive, other); count += 1) {
          expect(
            cardOn([owner, person], [other, count], locale) ?? '',
            `${other} ${String(count)}`,
          ).not.toContain(said)
        }
      },
    )

    it.each(SNAPSHOTS)(
      'keeps $owner’s people, in order, at the $unit-$at snapshot',
      ({ owner, unit, at }) => {
        expect(people(owner, [unit, at], locale)).toStrictEqual(
          people(owner, [unit, at - 1], locale),
        )
      },
    )

    // A snapshot copies the page before it: every card no pin swaps there is
    // the card the page showed one count before, type and words alike.
    it.each(SNAPSHOTS)(
      'copies $owner’s unpinned cards into the $unit-$at snapshot',
      ({ owner, unit, at }) => {
        const unpinned = people(owner, [unit, at], locale).filter(
          (person) => !pinnedAt({ owner, person, unit, at }),
        )
        const page = (count: number): string[] =>
          unpinned.map(
            (person) =>
              `${person}: ${cardAt([owner, person], [unit, count], locale)}`,
          )

        expect(page(at)).toStrictEqual(page(at - 1))
      },
    )
  },
)
