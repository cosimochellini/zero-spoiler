import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Relationship } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { RelationshipView } from '~/lib/view/relationships'
import { relationshipsPage } from '~/server/archive/pages.server'
import { readerFor } from '~/server/archive/reader.server'
import { bookmarkAt, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'
import {
  cardOn,
  checkPins,
  people,
  pinnedSteps,
  type RelationshipPin,
  stageSixSteps,
  typeOn,
} from '~/test/thronesRelationships'

// The sixth stage in Braavos (#1967): one step per row, in the unit that
// tells it, and the count of the other medium that orders its entry.
// `checkPins` checks each row at its pin, one count before it, and in the
// other medium; that last check means something only for an owner both
// media tell, so the one-medium owners (Lady Crane, the waif) get their own
// checks below. Every stage-6 entry of an owner listed here has a row, and
// most have two, so a card hidden by its person's gate still leaves one
// that moves with the pin.
const PINS: RelationshipPin[] = [
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    at: 51,
    order: 317,
    words: {
      en: 'now she begs blind in the streets of Braavos',
      it: 'e ora chiede l’elemosina, cieca, per le strade di Braavos',
    },
  },
  {
    owner: 'arya-stark',
    person: 'meryn-trant',
    unit: 'episode',
    at: 51,
    order: 317,
    words: {
      en: 'Once a knight of the Kingsguard',
      it: 'Un tempo cavaliere della Guardia reale',
    },
  },
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    at: 52,
    order: 317,
    words: {
      en: 'Jaqen comes to her as she begs',
      it: 'Jaqen la raggiunge mentre chiede l’elemosina',
    },
  },
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    at: 53,
    order: 317,
    words: {
      en: 'Arya drinks it, sees again',
      it: 'Arya la beve, torna a vedere',
    },
  },
  {
    owner: 'arya-stark',
    person: 'sandor-clegane',
    unit: 'episode',
    at: 53,
    order: 317,
    words: {
      en: 'had left him to die instead of killing him',
      it: 'di averlo lasciato a morire invece di ucciderlo',
    },
  },
  {
    owner: 'arya-stark',
    person: 'lady-crane',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'poison the rum that no one else in the company drinks',
      it: 'avvelenare il rum che nessun altro della compagnia beve',
    },
  },
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'the first Faceless Men were slaves in Valyria',
      it: 'i primi Uomini senza volto erano schiavi a Valyria',
    },
  },
  {
    owner: 'arya-stark',
    person: 'lady-crane',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'knocked the rum from Lady Crane’s hand',
      it: 'le ha fatto cadere il rum di mano',
    },
  },
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'took Needle back and hid',
      it: 'ha ripreso Ago e si è nascosta',
    },
  },
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'Arya Stark of Winterfell, going home',
      it: 'Arya Stark di Grande Inverno, e di tornare a casa',
    },
  },
  {
    owner: 'arya-stark',
    person: 'lady-crane',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'come with the company to Pentos',
      it: 'partire con la compagnia per Pentos',
    },
  },
  {
    owner: 'arya-stark',
    person: 'walder-frey',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'a pie made from two of his sons',
      it: 'un pasticcio fatto con due dei figli di Walder',
    },
  },
  {
    owner: 'arya-stark',
    person: 'dareon',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'Arya of House Stark had cut Dareon’s throat',
      it: 'Arya della Casa Stark aveva tagliato la gola a Dareon',
    },
  },
  {
    owner: 'arya-stark',
    person: 'brusco',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'going back to the temple at each black moon',
      it: 'tornando al tempio a ogni luna nera',
    },
  },
  {
    owner: 'arya-stark',
    person: 'waif',
    unit: 'chapter',
    at: 317,
    order: 53,
    words: {
      en: 'the milk that kept Arya blind',
      it: 'il latte che teneva Arya cieca',
    },
  },
  {
    owner: 'arya-stark',
    person: 'brusco',
    unit: 'chapter',
    at: 317,
    order: 53,
    words: {
      en: 'until she was blinded in the House of Black and White',
      it: 'finché non è stata resa cieca alla Casa del Bianco e del Nero',
    },
  },
  {
    owner: 'arya-stark',
    person: 'waif',
    unit: 'chapter',
    at: 336,
    order: 49,
    words: {
      en: 'give Arya a new face in a chamber under the temple',
      it: 'dare ad Arya un volto nuovo in una sala sotto il tempio',
    },
  },
  {
    owner: 'arya-stark',
    person: 'brusco',
    unit: 'chapter',
    at: 336,
    order: 49,
    words: {
      en: 'as if she had never been away, to watch the man',
      it: 'come se non se ne fosse mai andata, per osservare l’uomo',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    at: 51,
    order: 317,
    words: {
      en: 'Arya lost her sight, and now she begs blind',
      it: 'Arya ha perso la vista, e ora chiede l’elemosina',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'gendry',
    unit: 'episode',
    at: 51,
    order: 317,
    words: {
      en: 'he let out through the gate',
      it: 'che ha fatto uscire dal cancello',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    at: 52,
    order: 317,
    words: {
      en: 'now begging blind in the streets',
      it: 'ora cieca a chiedere l’elemosina',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    at: 53,
    order: 317,
    words: {
      en: 'She learns to fight blind in the temple',
      it: 'Impara a combattere da cieca nel tempio',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'a servant does not ask', it: 'chi serve non fa domande' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'lady-crane',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'An actress in a company of players',
      it: 'Un’attrice di una compagnia teatrale',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'Told of it by a girl of the temple',
      it: 'Saputolo da una ragazza del tempio',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'lady-crane',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'before the actress could drink it',
      it: 'prima che l’attrice potesse berlo',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    at: 58,
    order: 344,
    words: { en: 'and Jaqen let her go', it: 'e Jaqen l’ha lasciata andare' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'lady-crane',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'killed Lady Crane in the actress’s rooms',
      it: 'ha ucciso Lady Crane nelle stanze dell’attrice',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'rorge',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'Rorge has since been killed',
      it: 'Rorge è stato poi ucciso',
    },
  },
  {
    owner: 'jaqen-hghar',
    person: 'robett-glover',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'Jaqen brought Robett the kettles',
      it: 'Jaqen gli ha portato i paioli',
    },
  },
  {
    owner: 'brusco',
    person: 'arya-stark',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'Brusco would have sent the girl away',
      it: 'Brusco voleva mandare via la ragazza',
    },
  },
  {
    owner: 'brusco',
    person: 'arya-stark',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'and went back to the House of Black and White at each black moon',
      it: 'e a ogni luna nera tornava alla Casa del Bianco e del Nero',
    },
  },
  {
    owner: 'brusco',
    person: 'arya-stark',
    unit: 'chapter',
    at: 317,
    order: 53,
    words: { en: 'and has stayed there since', it: 'e da allora è rimasta lì' },
  },
  {
    owner: 'brusco',
    person: 'arya-stark',
    unit: 'chapter',
    at: 336,
    order: 49,
    words: {
      en: 'once her poisoned coin reached that man',
      it: 'quando la moneta avvelenata di Arya è arrivata a quell’uomo',
    },
  },
  {
    owner: 'waif',
    person: 'arya-stark',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: {
      en: 'the next morning Arya woke blind',
      it: 'la mattina dopo Arya si è svegliata cieca',
    },
  },
  {
    owner: 'waif',
    person: 'arya-stark',
    unit: 'chapter',
    at: 317,
    order: 53,
    words: {
      en: 'until Arya could see again',
      it: 'finché Arya non è tornata a vedere',
    },
  },
  {
    owner: 'waif',
    person: 'arya-stark',
    unit: 'chapter',
    at: 336,
    order: 49,
    words: {
      en: 'the priest made Arya an acolyte',
      it: 'il sacerdote ha fatto di Arya un’accolita',
    },
  },
  {
    owner: 'lady-crane',
    person: 'arya-stark',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'A girl Lady Crane saw in the audience',
      it: 'Una ragazza che Lady Crane ha visto tra il pubblico',
    },
  },
  {
    owner: 'lady-crane',
    person: 'arya-stark',
    unit: 'episode',
    at: 58,
    order: 344,
    words: {
      en: 'join the company bound for Pentos',
      it: 'unirsi alla compagnia diretta a Pentos',
    },
  },
]

/**
 * A stale phrase or type, from an earlier card or an earlier wording, that
 * must stay off an owner's card on a person at every count of the stage from
 * `from` (or the stage's first count) to its edge. These are the cards the
 * stage's openings and snapshots replace: the earlier ones told ended scenes
 * in the present tense, typed the dead as living, or kept Arya blind or
 * selling clams after the reader knows otherwise (#2057).
 */
interface Stale {
  field: 'summary' | 'type'
  from?: number
  owner: string
  person: string
  stale: Record<Locale, string>
  unit: Unit
}

const STALE: Stale[] = [
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    field: 'summary',
    from: 53,
    stale: { en: 'lost her sight', it: 'perso la vista' },
  },
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'loses her sight', it: 'perde la vista' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    field: 'summary',
    from: 53,
    stale: { en: 'lost her sight', it: 'perso la vista' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'loses her sight', it: 'perde la vista' },
  },
  {
    owner: 'arya-stark',
    person: 'meryn-trant',
    unit: 'episode',
    field: 'type',
    stale: { en: 'Man she kills', it: 'Uomo che uccide' },
  },
  {
    owner: 'arya-stark',
    person: 'syrio-forel',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'Before she kills', it: 'Arya rinfaccia' },
  },
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'episode',
    field: 'type',
    from: 56,
    stale: { en: 'Teacher in the temple', it: 'Maestro del tempio' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    field: 'type',
    from: 56,
    stale: { en: 'Pupil', it: 'Allieva' },
  },
  {
    owner: 'arya-stark',
    person: 'lady-crane',
    unit: 'episode',
    field: 'type',
    from: 56,
    stale: { en: 'Target', it: 'Bersaglio' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'lady-crane',
    unit: 'episode',
    field: 'type',
    from: 56,
    stale: { en: 'Target', it: 'Bersaglio' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'gendry',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'he lets out', it: 'che fa uscire' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'hot-pie',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'he lets out', it: 'che fa uscire' },
  },
  {
    owner: 'brusco',
    person: 'arya-stark',
    unit: 'episode',
    field: 'summary',
    stale: { en: 'tells Brusco to let', it: 'non gli dice di far' },
  },
  {
    owner: 'arya-stark',
    person: 'brusco',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'She sleeps in a bed', it: 'Dorme in un letto' },
  },
  {
    owner: 'arya-stark',
    person: 'brusco',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Employer', it: 'Datore di lavoro' },
  },
  {
    owner: 'brusco',
    person: 'arya-stark',
    unit: 'chapter',
    field: 'summary',
    stale: {
      en: 'The girl who sells his clams',
      it: 'La ragazza che vende vongole',
    },
  },
  {
    owner: 'brusco',
    person: 'arya-stark',
    unit: 'chapter',
    field: 'summary',
    from: 317,
    stale: { en: 'at each black moon', it: 'a ogni luna nera' },
  },
  {
    owner: 'arya-stark',
    person: 'dareon',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Deserter she kills', it: 'Disertore che uccide' },
  },
  {
    owner: 'arya-stark',
    person: 'waif',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'Arya wakes blind', it: 'Arya si sveglia cieca' },
  },
  {
    owner: 'arya-stark',
    person: 'waif',
    unit: 'chapter',
    field: 'summary',
    from: 336,
    stale: { en: 'kept Arya blind', it: 'teneva Arya cieca' },
  },
  {
    owner: 'waif',
    person: 'arya-stark',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'Arya wakes blind', it: 'Arya si sveglia cieca' },
  },
  {
    owner: 'arya-stark',
    person: 'catelyn-stark',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'The Hound tells her', it: 'Il Mastino le dice' },
  },
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'When she asks the old priest', it: 'Quando Arya chiede' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'chapter',
    field: 'summary',
    stale: { en: 'She shows it to', it: 'Arya la mostra' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'robett-glover',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Prisoner he frees', it: 'Prigioniero che libera' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'rorge',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Companion', it: 'Compagno' },
  },
  {
    owner: 'jaqen-hghar',
    person: 'biter',
    unit: 'chapter',
    field: 'type',
    stale: { en: 'Companion', it: 'Compagno' },
  },
]

const { archive } = loadedSeries('game-of-thrones')

/** The owners this file pins. */
const OWNERS = [...new Set(PINS.map(({ owner }) => owner))]

const UNITS: Unit[] = ['episode', 'chapter']

/** The first count of stage 6 in each unit. */
const FIRST: Record<Unit, number> = { episode: 51, chapter: 272 }

/** The last count of stage 6 in each unit. */
const EDGE: Record<Unit, number> = { episode: 60, chapter: 344 }

/** The counts from `from` to `to`, both included. */
function countsOf(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index)
}

/** One card in force on an owner's page, over the counts it holds. */
interface InForce {
  card: Relationship
  counts: number[]
}

/**
 * Every card an owner's page shows in a unit during the stage, each over the
 * counts its snapshot is in force: from the snapshot (or the stage's first
 * count) to one before the next snapshot told in that unit (or the edge). A
 * card a later snapshot reuses is followed in each snapshot that has it, so
 * it is checked over its whole merged range.
 */
function inForce(owner: string, unit: Unit): InForce[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }
  const byCount = new Map<number, Relationship[]>()
  for (const entry of archive.datedOf(entity, 'relationships')) {
    const count = unit === 'episode' ? entry.episode : entry.chapter
    if (count !== undefined && toldIn(entry, unit)) {
      byCount.set(count, entry.value)
    }
  }
  const steps = [...byCount].toSorted(([a], [b]) => a - b)

  return steps.flatMap(([count, value], index) => {
    const next = steps[index + 1]?.[0] ?? EDGE[unit] + 1
    const counts = countsOf(
      Math.max(count, FIRST[unit]),
      Math.min(next - 1, EDGE[unit]),
    )

    return counts.length === 0 ? [] : value.map((card) => ({ card, counts }))
  })
}

/** An owner's card on a person at a count, if any. */
function cardAt(
  [owner, person]: [string, string],
  [unit, count]: [Unit, number],
  locale: Locale,
): RelationshipView | undefined {
  return relationshipsPage(
    owner,
    readerFor(archive, bookmarkAt(unit, count), locale),
  ).find((relation) => relation.person.id === person)
}

describe('Game of Thrones sixth-stage Braavos pin table', () => {
  it.each(OWNERS)('lists a row for every stage-6 entry of %s', (owner) => {
    expect(
      pinnedSteps(PINS, owner).toSorted((a, b) => a.localeCompare(b)),
    ).toStrictEqual(stageSixSteps(owner).toSorted((a, b) => a.localeCompare(b)))
  })
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage Braavos relationships in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(OWNERS.flatMap((owner) => UNITS.map((unit) => ({ owner, unit }))))(
      'keeps every card on $owner’s $unit page unchanged while it is in force',
      ({ owner, unit }) => {
        const forced = inForce(owner, unit)

        for (const { card, counts } of forced) {
          for (const count of counts) {
            const shown = cardAt([owner, card.character], [unit, count], locale)
            const where = `${card.character} at ${unit} ${String(count)}`

            expect(shown?.summary, where).toBe(card.summary[locale])
            expect(shown?.type, where).toBe(card.type[locale])
          }
        }
      },
    )

    it.each(STALE)(
      'keeps the stale $field off $owner’s card on $person in the $unit',
      ({ owner, person, unit, field, from, stale }) => {
        const counts = countsOf(from ?? FIRST[unit], EDGE[unit])

        for (const count of counts) {
          const where = `${unit} ${String(count)}`
          const carried =
            field === 'type' ?
              typeOn([owner, person], [unit, count], locale) === stale[locale]
            : (cardOn([owner, person], [unit, count], locale) ?? '').includes(
                stale[locale],
              )

          expect(carried, where).toBe(false)
        }
      },
    )

    it('gives Lady Crane no book page and no cards before episode 56', () => {
      expect(people('lady-crane', ['chapter', 344], locale)).toStrictEqual([])
      expect(people('lady-crane', ['episode', 55], locale)).toStrictEqual([])
      expect(people('lady-crane', ['episode', 56], locale)).toStrictEqual([
        'arya-stark',
      ])
    })

    it('keeps the cards Lady Crane dies with in the show', () => {
      expect(people('lady-crane', ['episode', 73], locale)).toStrictEqual(
        people('lady-crane', ['episode', 58], locale),
      )
      expect(
        cardOn(['lady-crane', 'arya-stark'], ['episode', 73], locale),
      ).toBe(cardOn(['lady-crane', 'arya-stark'], ['episode', 58], locale))
    })

    it('gives the waif no show page', () => {
      for (const count of [51, 60, 73]) {
        expect(people('waif', ['episode', count], locale)).toStrictEqual([])
      }
    })

    it('keeps the show’s Lady Crane and Walder at the Twins off book pages', () => {
      const arya = people('arya-stark', ['chapter', 344], locale)
      const jaqen = people('jaqen-hghar', ['chapter', 344], locale)

      expect(arya).not.toContain('lady-crane')
      expect(arya).not.toContain('walder-frey')
      expect(jaqen).not.toContain('lady-crane')
    })

    it('keeps the books’ waif off show pages', () => {
      for (const count of countsOf(FIRST.episode, EDGE.episode)) {
        expect(people('arya-stark', ['episode', count], locale)).not.toContain(
          'waif',
        )
        expect(people('jaqen-hghar', ['episode', count], locale)).not.toContain(
          'waif',
        )
      }
    })
  },
)
