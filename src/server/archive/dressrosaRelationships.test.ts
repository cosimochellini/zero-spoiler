import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import {
  opRelationshipsPage as relationshipsPage,
  withoutDrawings,
} from '~/test/archive'
import { gateCases } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const ep = (episode: number): Bookmark => ({ mode: 'episode', episode })
const ch = (chapter: number): Bookmark => ({ mode: 'chapter', chapter })

/** Public page projection, including covered owners and source filtering. */
function projected(
  id: string,
  bookmark: Bookmark,
  locale: Locale,
): RelationshipView[] {
  return withoutDrawings(relationshipsPage(id, bookmark, locale))
}

describe.each(LOCALES)('Dressrosa story revelations in %s', (locale) => {
  const fiance = locale === 'en' ? 'Fiancé' : 'Fidanzato'
  const fiancee = locale === 'en' ? 'Fiancée' : 'Fidanzata'
  const husband = locale === 'en' ? 'Husband' : 'Marito'
  const wife = locale === 'en' ? 'Wife' : 'Moglie'

  it('keeps Rebecca’s mother behind the endpoint independently in each source', () => {
    expect(
      projected('rebecca', ep(650), locale).map(({ person }) => person.id),
    ).not.toContain('scarlett')
    expect(
      projected('rebecca', ep(651), locale).map(({ person }) => person.id),
    ).toContain('scarlett')
    expect(
      projected('rebecca', ch(721), locale).map(({ person }) => person.id),
    ).not.toContain('scarlett')
    expect(
      projected('rebecca', ch(741), locale).map(({ person }) => person.id),
    ).not.toContain('scarlett')
    expect(
      projected('rebecca', ch(742), locale).map(({ person }) => person.id),
    ).toContain('scarlett')
  })

  it('withholds the father reveal and restores the earlier selection after reading it', () => {
    const boundaries: [Bookmark, Bookmark][] = [
      [ep(674), ep(675)],
      [ch(741), ch(742)],
    ]
    for (const [before, at] of boundaries) {
      const earlier = projected('rebecca', before, locale)

      expect(earlier.map(({ person }) => person.id)).not.toContain('kyros')

      const family = projected('rebecca', at, locale)

      expect(family.map(({ person }) => person.id)).toStrictEqual([
        'kyros',
        'scarlett',
        'riku-doldo-iii',
        'violet',
        'monkey-d-luffy',
      ])
      expect(family[0]?.type).toBe(locale === 'en' ? 'Father' : 'Padre')
      expect(projected('rebecca', before, locale)).toStrictEqual(earlier)
    }
  })

  it('keeps Bartolomeo’s later confrontation out of his Dressrosa selection', () => {
    expect(
      projected('bartolomeo', ep(1155), locale).map(({ person }) => person.id),
    ).not.toContain('shanks')
    expect(
      projected('bartolomeo', ch(1125), locale).map(({ person }) => person.id),
    ).not.toContain('shanks')
    expect(
      projected('bartolomeo', ep(1156), locale).map(({ person }) => person.id),
    ).toStrictEqual([
      'monkey-d-luffy',
      'shanks',
      'gambia',
      'bellamy',
      'cavendish',
    ])
    expect(
      projected('bartolomeo', ch(1126), locale).map(({ person }) => person.id),
    ).toStrictEqual([
      'monkey-d-luffy',
      'shanks',
      'gambia',
      'bellamy',
      'cavendish',
    ])
  })

  it('reveals Kanjuro’s betrayal only at the reached turning point', () => {
    const boundaries: [Bookmark, Bookmark][] = [
      [ep(976), ep(977)],
      [ch(973), ch(974)],
    ]
    for (const [before, at] of boundaries) {
      const earlier = projected('kanjuro', before, locale)

      expect(earlier.map(({ person }) => person.id)).not.toContain(
        'kurozumi-orochi',
      )

      const betrayal = projected('kanjuro', at, locale)

      expect(betrayal[0]?.person.id).toBe('kurozumi-orochi')

      const kinemon = betrayal.find(({ person }) => person.id === 'kinemon')

      expect(kinemon?.type).toBe(
        locale === 'en' ? 'Comrade he betrays' : 'Compagno che tradisce',
      )
      expect(kinemon?.history.length).toBeGreaterThan(1)
      expect(projected('kanjuro', before, locale)).toStrictEqual(earlier)
    }
  })

  it('keeps the manga wedding independent through later shared-source selections', () => {
    expect(
      projected('baby-5', ch(880), locale).find(
        ({ person }) => person.id === 'sai',
      )?.type,
    ).toBe(fiance)
    expect(
      projected('baby-5', ch(881), locale).find(
        ({ person }) => person.id === 'sai',
      )?.type,
    ).toBe(husband)
    expect(
      projected('baby-5', ep(1180), locale).find(
        ({ person }) => person.id === 'sai',
      )?.type,
    ).toBe(fiance)
    expect(
      projected('sai', ch(1150), locale).find(
        ({ person }) => person.id === 'baby-5',
      )?.type,
    ).toBe(wife)
    expect(
      projected('sai', ep(1180), locale).find(
        ({ person }) => person.id === 'baby-5',
      )?.type,
    ).toBe(fiancee)
  })

  it('retains Mansherry’s existing rescue history throughout later sagas', () => {
    const rescue = projected('mansherry', ep(714), locale)

    expect(rescue.map(({ person }) => person.id)).toStrictEqual(['leo', 'jora'])
    expect(rescue[0]?.history).toHaveLength(2)
    expect(projected('mansherry', ep(1180), locale)).toStrictEqual(rescue)
    expect(projected('mansherry', ch(1150), locale)).toStrictEqual(
      projected('mansherry', ch(774), locale),
    )
  })
})

type Card = Record<Locale, [type: string, summary: string]>

const HACK_TELLS: [en: string, it: string] = [
  'Koala and Hack exchange information during the operation in Dressrosa.',
  'Koala e Hack si scambiano informazioni durante l’operazione a Dressrosa.',
]
const HACK_REPORTS: [en: string, it: string] = [
  'Hack tries to report to Koala after his defeat in the tournament.',
  'Hack cerca di fare rapporto a Koala dopo la sconfitta nel torneo.',
]
const KIN_COMES: Card = {
  en: [
    'Son',
    'Kin’emon has come for his son Momonosuke and refuses to leave without him.',
  ],
  it: [
    'Figlio',
    'Kin’emon è venuto a riprendere suo figlio Momonosuke e si rifiuta di partire senza di lui.',
  ],
}
const MOMO_MEETS: Card = {
  en: [
    'Father',
    'Momonosuke is reunited with his father Kin’emon on Punk Hazard.',
  ],
  it: ['Padre', 'Momonosuke ritrova suo padre Kin’emon a Punk Hazard.'],
}

/**
 * The cards #2016 corrects, on both sides of each gate: what the reader is
 * told one step before it, `null` for no card yet, and what from it on.
 */
const CORRECTED_CARDS: {
  after: Card
  chapter: number
  earlier: Card | null
  episode: number
  id: string
  person: string
}[] = [
  {
    id: 'koala',
    person: 'hack',
    episode: 678,
    chapter: 743,
    earlier: null,
    after: { en: ['Colleague', HACK_TELLS[0]], it: ['Collega', HACK_TELLS[1]] },
  },
  {
    id: 'koala',
    person: 'hack',
    episode: 679,
    chapter: 744,
    earlier: {
      en: ['Colleague', HACK_TELLS[0]],
      it: ['Collega', HACK_TELLS[1]],
    },
    after: {
      en: ['Revolutionary colleague', HACK_TELLS[0]],
      it: ['Compagno rivoluzionario', HACK_TELLS[1]],
    },
  },
  {
    id: 'hack',
    person: 'koala',
    episode: 669,
    chapter: 737,
    earlier: null,
    after: {
      en: ['Colleague', HACK_REPORTS[0]],
      it: ['Collega', HACK_REPORTS[1]],
    },
  },
  {
    id: 'hack',
    person: 'koala',
    episode: 679,
    chapter: 744,
    earlier: {
      en: ['Colleague', HACK_REPORTS[0]],
      it: ['Collega', HACK_REPORTS[1]],
    },
    after: {
      en: ['Revolutionary colleague', HACK_REPORTS[0]],
      it: ['Compagna rivoluzionaria', HACK_REPORTS[1]],
    },
  },
  {
    id: 'kinemon',
    person: 'momonosuke',
    episode: 622,
    chapter: 696,
    earlier: null,
    after: KIN_COMES,
  },
  {
    id: 'kinemon',
    person: 'momonosuke',
    episode: 768,
    chapter: 817,
    earlier: KIN_COMES,
    after: {
      en: [
        'Young lord',
        'Kin’emon serves Momonosuke and pretends to be his father to protect him.',
      ],
      it: [
        'Giovane signore',
        'Kin’emon serve Momonosuke e si finge suo padre per proteggerlo.',
      ],
    },
  },
  {
    id: 'momonosuke',
    person: 'kinemon',
    episode: 622,
    chapter: 696,
    earlier: null,
    after: MOMO_MEETS,
  },
  {
    id: 'momonosuke',
    person: 'kinemon',
    episode: 768,
    chapter: 817,
    earlier: MOMO_MEETS,
    after: {
      en: [
        'Retainer and protector',
        'Kin’emon protects Momonosuke and pretends to be his father during their journey.',
      ],
      it: [
        'Servitore e protettore',
        'Kin’emon protegge Momonosuke e si finge suo padre durante il viaggio.',
      ],
    },
  },
  {
    id: 'gerd',
    person: 'hajrudin',
    episode: 885,
    chapter: 901,
    earlier: {
      en: [
        'Childhood friend',
        'Gerd watches Hajrudin train to become a warrior while they are children on Elbaph.',
      ],
      it: [
        'Amico d’infanzia',
        'Gerd guarda Hajrudin allenarsi per diventare un guerriero quando sono bambini a Erbaf.',
      ],
    },
    after: {
      en: [
        'Captain and childhood friend',
        'Gerd sails under Hajrudin as his crew’s doctor.',
      ],
      it: [
        'Capitano e amico d’infanzia',
        'Gerd naviga sotto il comando di Hajrudin come medico della sua ciurma.',
      ],
    },
  },
]

describe('the cards the Dressrosa saga corrects', () => {
  const { series } = loadedSeries('one-piece').archive

  it.each(gateCases(CORRECTED_CARDS, series))(
    'tell $id’s tie to $person before and from $unit $gate ($locale)',
    ({ after, before, earlier, id, locale, person, reached }) => {
      const card = (bookmark: Bookmark): null | string[] => {
        const found = projected(id, bookmark, locale).find(
          (each) => each.person.id === person,
        )

        return found === undefined ? null : [found.type, found.summary]
      }

      expect(card(before)).toStrictEqual(earlier?.[locale] ?? null)
      expect(card(reached)).toStrictEqual(after[locale])
    },
  )
})
