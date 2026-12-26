import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import { CORRECT, correctionIn } from '~/test/affiliationLines'
import {
  FACTION_UNITS,
  type FactionUnit,
  readerOf,
} from '~/test/factionMembers'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * The affiliations and roles of the Thriller Bark saga's characters that #2013
 * adds, moves or rewords: each scene in each medium, and the line before and
 * from it, in Italian and English. Who is in which group is pinned in
 * `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

/** A line in Italian and in English. */
type Line = [italian: string, english: string]

interface Step {
  chapter: number
  episode: number
  /** None where the step opens with the record in that medium. */
  from?: Line
  /** The record opens at this very chapter, or at this very episode too. */
  id: string
  onRecord?: 'both' | 'chapter'
  to: Line
}

const ASSOCIATION: Line = [
  'Associazione vittime del furto d’ombra',
  'Thriller Bark Victims’ Association',
]
/** Moria takes back every shadow. */
const SHADOWS_BACK = { episode: 373, chapter: 481 }
/** The Rumbar Pirates are buried, and Brook joins the Straw Hats. */
const BURIED = { episode: 381, chapter: 489 }

const AFFILIATIONS: Step[] = [
  {
    id: 'brook',
    episode: 379,
    chapter: 487,
    from: [
      'Nessuna: un tempo pirata, unico rimasto della sua ciurma',
      'None: once a pirate, the last of his crew',
    ],
    to: ['Pirati Rumbar, un tempo', 'Rumbar Pirates, once'],
  },
  {
    id: 'laboon',
    episode: 379,
    chapter: 487,
    from: [
      'Nessuna: aspetta una ciurma alla Reverse Mountain',
      'None: waits at Reverse Mountain for a crew',
    ],
    to: [
      'Aspetta ai Promontori Gemelli la sua ciurma di cinquant’anni fa, i Pirati Rumbar',
      'Waits at Twin Cape for his crew of fifty years ago, the Rumbar Pirates',
    ],
  },
  {
    id: 'laboon',
    ...BURIED,
    from: [
      'Aspetta ai Promontori Gemelli la sua ciurma di cinquant’anni fa, i Pirati Rumbar',
      'Waits at Twin Cape for his crew of fifty years ago, the Rumbar Pirates',
    ],
    to: [
      'Nessuna: sta ai Promontori Gemelli; un tempo con i Pirati Rumbar',
      'None: at Twin Cape; once with the Rumbar Pirates',
    ],
  },
  {
    id: 'yorki',
    episode: 380,
    chapter: 487,
    onRecord: 'both',
    to: ['Pirati Rumbar, capitano', 'Rumbar Pirates, captain'],
  },
  {
    id: 'yorki',
    ...BURIED,
    from: ['Pirati Rumbar, capitano', 'Rumbar Pirates, captain'],
    to: [
      'Ex capitano dei Pirati Rumbar',
      'Former captain of the Rumbar Pirates',
    ],
  },
  {
    id: 'lola',
    episode: 375,
    chapter: 483,
    from: ['Pirati Rolling, capitano', 'Rolling Pirates, captain'],
    to: [
      `Pirati Rolling, capitano; ${ASSOCIATION[0]}`,
      `Rolling Pirates, captain; ${ASSOCIATION[1]}`,
    ],
  },
  {
    id: 'lola',
    episode: 797,
    chapter: 835,
    from: [
      `Pirati Rolling, capitano; ${ASSOCIATION[0]}`,
      `Rolling Pirates, captain; ${ASSOCIATION[1]}`,
    ],
    to: [
      `Pirati Rolling, figlia di Big Mom; ${ASSOCIATION[0]}`,
      `Rolling Pirates, daughter of Big Mom; ${ASSOCIATION[1]}`,
    ],
  },
  {
    id: 'risky-brothers',
    episode: 370,
    chapter: 476,
    onRecord: 'both',
    to: ['Pirati Rolling', 'Rolling Pirates'],
  },
  {
    id: 'risky-brothers',
    episode: 375,
    chapter: 483,
    from: ['Pirati Rolling', 'Rolling Pirates'],
    to: [
      `Pirati Rolling; ${ASSOCIATION[0]}`,
      `Rolling Pirates; ${ASSOCIATION[1]}`,
    ],
  },
  {
    id: 'spoil',
    episode: 375,
    chapter: 483,
    onRecord: 'both',
    to: [`${ASSOCIATION[0]}, presidente`, `${ASSOCIATION[1]}, chairman`],
  },
  {
    id: 'gecko-moria',
    episode: 490,
    chapter: 581,
    from: [
      'Pirati di Thriller Bark, capitano; Flotta dei Sette',
      'Thriller Bark Pirates, captain; Seven Warlords of the Sea',
    ],
    to: [
      'Pirati di Thriller Bark, capitano; ex membro della Flotta dei Sette',
      'Thriller Bark Pirates, captain; former Warlord',
    ],
  },
  {
    id: 'hogback',
    episode: 349,
    chapter: 455,
    from: ['Thriller Bark, chirurgo', 'Thriller Bark, surgeon'],
    to: ['Pirati di Thriller Bark, chirurgo', 'Thriller Bark Pirates, surgeon'],
  },
  {
    id: 'tararan',
    episode: 349,
    chapter: 456,
    onRecord: 'both',
    to: [
      'Un tempo capitano dei topi-ragno dei Pirati di Thriller Bark',
      'Once captain of the spider mice of the Thriller Bark Pirates',
    ],
  },
  {
    id: 'jigoro',
    episode: 356,
    chapter: 461,
    from: ['Thriller Bark, generale zombie', 'Thriller Bark, zombie general'],
    to: [
      'Thriller Bark, generale zombie; guardia del corpo di Hogback',
      'Thriller Bark, zombie general; Hogback’s bodyguard',
    ],
  },
  {
    id: 'kumashi',
    episode: 360,
    chapter: 465,
    from: [
      'Thriller Bark, servitore di Perona',
      'Thriller Bark, Perona’s servant',
    ],
    to: [
      'Un tempo servitore di Perona nei Pirati di Thriller Bark',
      'Once Perona’s servant in the Thriller Bark Pirates',
    ],
  },
  {
    id: 'ryuma',
    episode: 362,
    chapter: 467,
    from: [
      'Thriller Bark, generale zombie; un tempo samurai di Wano',
      'Thriller Bark, zombie general; once a samurai of Wano',
    ],
    to: [
      'Un tempo generale zombie dei Pirati di Thriller Bark; in vita samurai di Wano',
      'Once a zombie general of the Thriller Bark Pirates; in life a samurai of Wano',
    ],
  },
  {
    id: 'victoria-cindry',
    ...SHADOWS_BACK,
    from: [
      'Thriller Bark, cameriera zombie; un tempo attrice di teatro',
      'Thriller Bark, zombie maid; once a stage actress',
    ],
    to: [
      'Un tempo cameriera zombie dei Pirati di Thriller Bark; in vita attrice di teatro',
      'Once a zombie maid of the Thriller Bark Pirates; in life a stage actress',
    ],
  },
  {
    id: 'oars',
    ...SHADOWS_BACK,
    from: ['Thriller Bark, zombie speciale', 'Thriller Bark, special zombie'],
    to: [
      'Un tempo zombie speciale dei Pirati di Thriller Bark',
      'Once a special zombie of the Thriller Bark Pirates',
    ],
  },
  {
    id: 'hildon',
    ...SHADOWS_BACK,
    from: [
      'Thriller Bark, messaggero di Gekko Moria',
      'Thriller Bark, Gecko Moria’s messenger',
    ],
    to: [
      'Un tempo messaggero di Gekko Moria nei Pirati di Thriller Bark',
      'Once Gecko Moria’s messenger in the Thriller Bark Pirates',
    ],
  },
  {
    id: 'cerberus-thriller-bark',
    ...SHADOWS_BACK,
    from: [
      'Thriller Bark, guardiano dell’ingresso',
      'Thriller Bark, guard of the entrance',
    ],
    to: [
      'Un tempo guardiano dell’ingresso per i Pirati di Thriller Bark',
      'Once guard of the entrance for the Thriller Bark Pirates',
    ],
  },
  {
    id: 'buhichuck',
    ...SHADOWS_BACK,
    from: [
      'Zombie a sorpresa, capo della sala da pranzo',
      'Surprise Zombies, leader in the dining room',
    ],
    to: [
      'Un tempo capo degli zombie della sala da pranzo dei Pirati di Thriller Bark',
      'Once leader of the dining-room zombies of the Thriller Bark Pirates',
    ],
  },
  {
    id: 'john',
    ...SHADOWS_BACK,
    from: [
      'Thriller Bark, generale zombie; un tempo pirata famigerato',
      'Thriller Bark, zombie general; once a notorious pirate',
    ],
    to: [
      'Un tempo generale zombie dei Pirati di Thriller Bark; in vita pirata famigerato',
      'Once a zombie general of the Thriller Bark Pirates; in life a notorious pirate',
    ],
  },
  {
    id: 'jigoro',
    ...SHADOWS_BACK,
    from: [
      'Thriller Bark, generale zombie; guardia del corpo di Hogback',
      'Thriller Bark, zombie general; Hogback’s bodyguard',
    ],
    to: [
      'Un tempo generale zombie dei Pirati di Thriller Bark',
      'Once a zombie general of the Thriller Bark Pirates',
    ],
  },
  {
    // The shadows go in chapter 481; their record opens at 486.
    id: 'gyoro-nin-and-bao',
    episode: 373,
    chapter: 486,
    onRecord: 'chapter',
    from: [
      'Thriller Bark, servitori di Moria',
      'Thriller Bark, Moria’s servants',
    ],
    to: [
      'Un tempo servitori di Moria nei Pirati di Thriller Bark',
      'Once Moria’s servants in the Thriller Bark Pirates',
    ],
  },
]

const ROLES: Step[] = [
  {
    id: 'yorki',
    episode: 380,
    chapter: 487,
    onRecord: 'both',
    to: ['Capitano dei Pirati Rumbar', 'Rumbar Pirates captain'],
  },
  {
    id: 'yorki',
    ...BURIED,
    from: ['Capitano dei Pirati Rumbar', 'Rumbar Pirates captain'],
    to: [
      'Ex capitano dei Pirati Rumbar',
      'Former captain of the Rumbar Pirates',
    ],
  },
]

const CASES = [
  ...AFFILIATIONS.map((step) => ({ ...step, field: 'affiliation' as const })),
  ...ROLES.map((step) => ({ ...step, field: 'role' as const })),
].flatMap(({ chapter, episode, from, onRecord, ...step }) => [
  {
    ...step,
    from: onRecord === 'both' ? undefined : from,
    gate: episode,
    unit: 'episode' as const,
  },
  {
    ...step,
    from: onRecord === undefined ? from : undefined,
    gate: chapter,
    unit: 'chapter' as const,
  },
])

/** A dated field's line at a count, none while the record is closed. */
function latest(
  id: string,
  field: 'affiliation' | 'epithet' | 'origin' | 'role' | 'status',
  [unit, count]: [FactionUnit, number],
): unknown {
  const reader = readerOf(archive, unit, count)
  const record = recordIn(archive, id)

  return reader.sees(record) ?
      archive.latestOf(reader, record, field)
    : undefined
}

const line = (text: Line | undefined): LocalizedText | undefined =>
  text === undefined ? undefined : { it: text[0], en: text[1] }

/** Yorki's record, in each medium. */
const YORKI = [
  ['episode', 380],
  ['chapter', 487],
] as const

describe('the affiliations and roles of the Thriller Bark saga’s characters', () => {
  it.each(CASES)(
    'change the $field of $id at $unit $gate, not before',
    ({ field, from, gate, id, to, unit }) => {
      expect(latest(id, field, [unit, gate - 1])).toStrictEqual(line(from))
      expect(latest(id, field, [unit, gate])).toStrictEqual(line(to))
    },
  )

  // A pin below its record's own gate changes nothing a reader sees, so the
  // numbers of the steps that open with a record are read as they are filed.
  it.each(AFFILIATIONS)(
    'file the affiliation of $id at $episode/$chapter',
    ({ chapter, episode, id, to }) => {
      const filed = archive
        .dossierOf(recordIn(archive, id))
        ?.affiliation.find(({ value }) => value.en === to[1])

      expect([filed?.episode, filed?.chapter]).toStrictEqual([episode, chapter])
    },
  )

  it('file every fact Yorki opens with at 380/487', () => {
    const { epithet, origin, relationships, role, status } =
      archive.dossierOf(recordIn(archive, 'yorki')) ?? {}

    expect(
      [epithet, origin, relationships, role, status].map((entries) => {
        const [first] = Array.isArray(entries) ? entries : []
        return [first?.episode, first?.chapter]
      }),
    ).toStrictEqual(Array.from({ length: 5 }, () => [380, 487]))
  })

  // Chapter readers met him at 489, once his crew's story was over.
  it.each(YORKI)('open Yorki’s facts with him at %s %i', (unit, gate) => {
    expect(latest('yorki', 'status', [unit, gate - 1])).toBeUndefined()
    expect(latest('yorki', 'status', [unit, gate])).toBe('unknown')
    expect(latest('yorki', 'origin', [unit, gate])).toStrictEqual(
      line(['West Blue', 'West Blue']),
    )
    expect(latest('yorki', 'epithet', [unit, gate])).toStrictEqual(
      line(['Calico', 'Calico']),
    )
  })

  it.each(YORKI)('put Yorki on Brook’s page at %s %i', (unit, gate) => {
    const cards = (count: number): string[] =>
      (
        archive.latestOf(
          readerOf(archive, unit, count),
          recordIn(archive, 'brook'),
          'relationships',
        ) ?? []
      ).map(({ character }) => character)

    expect(cards(gate - 1)).not.toContain('yorki')
    expect(cards(gate)).toContain('yorki')
  })

  it.each(YORKI)('put Yorki’s own cards on his page at %s %i', (unit, gate) => {
    expect(
      (
        archive.latestOf(
          readerOf(archive, unit, gate),
          recordIn(archive, 'yorki'),
          'relationships',
        ) ?? []
      ).map(({ character }) => character),
    ).toStrictEqual(['brook', 'laboon'])
  })

  it.each(YORKI)('tell Brook’s farewell to him at %s %i', (unit, gate) => {
    const titles = (count: number): string[] => {
      const reader = readerOf(archive, unit, count)
      return archive
        .datedOf(recordIn(archive, 'brook'), 'chronicle')
        .filter((story) => reader.sees(story.gate))
        .map(({ value }) => value.title.en)
    }

    expect(titles(gate - 1)).not.toContain('Play it for us one last time')
    expect(titles(gate)).toContain('Play it for us one last time')
  })

  // Chapter 485 tells the scene, in which Zoro does wound Kuma; chapter
  // readers met it at 489.
  it.each([
    ['roronoa-zoro', 'Nothing happened'],
    ['bartholomew-kuma', 'A bargain no one asked for'],
  ])('open %s’s “%s” at 377/485', (id, title) => {
    const story = archive
      .datedOf(recordIn(archive, id), 'chronicle')
      .find(({ value }) => value.title.en === title)

    expect(story?.gate).toStrictEqual({
      revealedAtEpisode: 377,
      revealedAtChapter: 485,
    })
    expect(story?.value.body.en).toContain('cuts his shoulder')
    expect(story?.value.body.it).toContain('gli ferisce una spalla')
  })

  const story = (id: string, title: string): LocalizedText | undefined =>
    archive
      .datedOf(recordIn(archive, id), 'chronicle')
      .find(({ value }) => value.title.en === title)?.value.body

  // Read against the pages of their scene: what each text must say, and the
  // mistake that must not come back.
  it.each<{
    never: Line
    of: string
    says: Line
    text: LocalizedText | undefined
  }>([
    {
      of: 'Yorki’s log',
      text: archive.dossierOf(recordIn(archive, 'yorki'))?.log,
      says: [
        'far sorridere i bambini che piangono',
        'make crying children smile',
      ],
      never: ['anche mentre combatteva', 'played while it fought'],
    },
    {
      of: 'Brook’s farewell',
      text: story('brook', 'Play it for us one last time'),
      says: ['gli chiede una cosa sola', 'he asks for only one thing'],
      never: ['violino', 'violin'],
    },
    {
      of: 'Brook’s card on Yorki',
      text: archive
        .latestOf(
          readerOf(archive, 'episode', 380),
          recordIn(archive, 'brook'),
          'relationships',
        )
        ?.find(({ character }) => character === 'yorki')?.summary,
      says: ['chiede a Brook di suonare', 'he asks Brook to play'],
      never: ['Brook suona', 'Brook plays'],
    },
    {
      of: 'Franky’s grave',
      text: story('franky', 'A grave of West Blue soil'),
      says: ['la ciurma di cinquant’anni fa', 'the crew of fifty years ago'],
      never: ['ciurma cinquantenne', 'fifty-year-old crew'],
    },
    {
      of: 'the Rumbar Pirates’ summary',
      text: recordIn(archive, 'rumbar-pirates').summary,
      says: ['cantava in ogni occasione', 'sang at every chance'],
      never: ['Pirati di Rumbar', 'fifty-year-old crew'],
    },
  ])('tell $of as its pages do', ({ never, says, text }) => {
    expect([
      correctionIn(text?.it, says[0], never[0]),
      correctionIn(text?.en, says[1], never[1]),
    ]).toStrictEqual([CORRECT, CORRECT])
  })

  // The dead are former members: no zombie may read so while it still serves.
  it('name no zombie’s crew before its shadow goes', () => {
    const served = AFFILIATIONS.filter(
      ({ to }) => to[1].startsWith('Once') && to[1].includes('Thriller Bark'),
    )
    expect(served).toHaveLength(11)
    for (const unit of FACTION_UNITS) {
      for (const step of served) {
        expect(
          JSON.stringify(
            latest(step.id, 'affiliation', [unit, step[unit] - 1]) ?? '',
          ),
          step.id,
        ).not.toContain('Thriller Bark Pirates')
      }
    }
  })

  // The record's Italian name, on every card that means the whale.
  it.each(['brook', 'yorki'])(
    'call the whale Lovon on the cards of %s',
    (id) => {
      const cards = JSON.stringify(
        archive.dossierOf(recordIn(archive, id))?.relationships,
      )

      expect(cards).toContain('Lovon')
      expect(cards).not.toContain('Lovoon')
    },
  )
})
