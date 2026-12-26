import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import {
  opCharacterPage,
  opRelationshipsPage as relationshipsPage,
  withoutDrawings,
} from '~/test/archive'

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

/**
 * The royal family's cards past the anime (#2446): owner, target, the chapter
 * that tells the step, and its type before and from that chapter.
 */
const ROYAL_STEPS: {
  at: Record<Locale, string>
  before?: Record<Locale, string>
  chapter: number
  owner: string
  target: string
}[] = [
  {
    owner: 'loki',
    target: 'harald',
    chapter: 1169,
    before: {
      en: 'Father who comes to his aid',
      it: 'Padre che corre in suo aiuto',
    },
    at: {
      en: 'Father who begs him to kill him',
      it: 'Padre che lo supplica di ucciderlo',
    },
  },
  {
    owner: 'loki',
    target: 'harald',
    chapter: 1170,
    before: {
      en: 'Father who begs him to kill him',
      it: 'Padre che lo supplica di ucciderlo',
    },
    at: {
      en: 'Father he is forced to kill',
      it: 'Padre che è costretto a uccidere',
    },
  },
  {
    owner: 'loki',
    target: 'harald',
    chapter: 1172,
    before: {
      en: 'Father he is forced to kill',
      it: 'Padre che è costretto a uccidere',
    },
    at: {
      en: 'Father he is cleared of murdering',
      it: 'Padre del cui omicidio viene scagionato',
    },
  },
  {
    owner: 'loki',
    target: 'hajrudin',
    chapter: 1171,
    before: { en: 'Half-brother he bullies', it: 'Fratellastro che maltratta' },
    at: { en: 'Half-brother who frees him', it: 'Fratellastro che lo libera' },
  },
  {
    owner: 'harald',
    target: 'loki',
    chapter: 1169,
    before: {
      en: 'Son he asks to cooperate',
      it: 'Figlio a cui chiede di collaborare',
    },
    at: {
      en: 'Son he begs to kill him',
      it: 'Figlio che supplica di ucciderlo',
    },
  },
  {
    owner: 'harald',
    target: 'loki',
    chapter: 1170,
    before: {
      en: 'Son he begs to kill him',
      it: 'Figlio che supplica di ucciderlo',
    },
    at: {
      en: 'Son who kills him at his request',
      it: 'Figlio che lo uccide su sua richiesta',
    },
  },
  {
    owner: 'harald',
    target: 'jarul',
    chapter: 1169,
    before: { en: 'Elder he consults', it: 'Anziano che consulta' },
    at: { en: 'Elder he wounds', it: 'Anziano che ferisce' },
  },
  {
    owner: 'hajrudin',
    target: 'loki',
    chapter: 1171,
    before: {
      en: 'Half-brother he resents',
      it: 'Fratellastro verso cui prova rancore',
    },
    at: { en: 'Half-brother he frees', it: 'Fratellastro che libera' },
  },
  {
    owner: 'jarul',
    target: 'loki',
    chapter: 1169,
    before: {
      en: 'Prince accused of attacking him',
      it: 'Principe accusato di averlo aggredito',
    },
    at: { en: 'Prince he helps', it: 'Principe che aiuta' },
  },
  {
    owner: 'jarul',
    target: 'harald',
    chapter: 1169,
    at: { en: 'King who wounds him', it: 'Re che lo ferisce' },
  },
  {
    owner: 'jarul',
    target: 'loki',
    chapter: 1171,
    before: { en: 'Prince he helps', it: 'Principe che aiuta' },
    at: {
      en: 'Prince whose secret he keeps',
      it: 'Principe di cui mantiene il segreto',
    },
  },
  {
    owner: 'jarul',
    target: 'loki',
    chapter: 1172,
    before: {
      en: 'Prince whose secret he keeps',
      it: 'Principe di cui mantiene il segreto',
    },
    at: { en: 'Prince he clears', it: 'Principe che scagiona' },
  },
]

/** All that Gunko's page sends, as one text. */
function gunkoPage(bookmark: Bookmark, locale: Locale): string {
  return JSON.stringify(opCharacterPage('gunko', bookmark, locale))
}

describe.each(LOCALES)('Elbaf verified revelations in %s', (locale) => {
  function pair(
    owner: string,
    target: string,
    bookmark: Bookmark,
  ): RelationshipView | undefined {
    return projected(owner, bookmark, locale).find(
      ({ person }) => person.id === target,
    )
  }

  it('delays Harald and Gaban identities behind their filed endpoints', () => {
    for (const [before, at] of [
      [ep(1166), ep(1167)],
      [ch(1136), ch(1137)],
    ] as const) {
      expect(pair('loki', 'harald', before)).toBeUndefined()
      expect(pair('loki', 'harald', at)).toBeDefined()
    }
    for (const [before, at] of [
      [ep(1168), ep(1169)],
      [ch(1138), ch(1139)],
    ] as const) {
      expect(pair('colon', 'scopper-gaban', before)).toBeUndefined()
      expect(pair('ripley', 'scopper-gaban', before)).toBeUndefined()
      expect(pair('colon', 'scopper-gaban', at)?.type).toBe(
        locale === 'en' ? 'Father' : 'Padre',
      )
      expect(pair('ripley', 'scopper-gaban', at)?.type).toBe(
        locale === 'en' ? 'Partner' : 'Compagno',
      )
    }
  })

  it('keeps Gunko’s surname off her page until episode 1167', () => {
    expect(gunkoPage(ep(1166), locale)).toContain('"Gunko"')
    expect(gunkoPage(ep(1166), locale)).not.toMatch(/manmayer[^-]/iu)
    expect(gunkoPage(ep(1167), locale)).toContain('Manmayer Gunko')
    expect(gunkoPage(ch(1137), locale)).toContain('Manmayer Gunko')
  })

  it('reveals the twin relationship and sword at the reached event', () => {
    for (const [before, at] of [
      [ep(1167), ep(1168)],
      [ch(1137), ch(1138)],
    ] as const) {
      expect(pair('figarland-shamrock', 'shanks', before)).toBeUndefined()
      expect(pair('figarland-shamrock', 'cerberus', before)).toBeUndefined()
      expect(pair('figarland-shamrock', 'shanks', at)?.type).toBe(
        locale === 'en' ? 'Younger twin brother' : 'Fratello gemello minore',
      )
      expect(pair('cerberus', 'figarland-shamrock', at)?.type).toBe(
        locale === 'en' ? 'Wielder' : 'Portatore',
      )
    }
  })

  it('separates the anime-only early mission from the delayed manga endpoints', () => {
    for (const id of ['shepherd-sommers', 'rimoshifu-killingham']) {
      expect(projected(id, ep(1169), locale)).toStrictEqual([])
      expect(
        projected(id, ep(1170), locale).map(({ person }) => person.id),
      ).toStrictEqual(['figarland-shamrock', 'gunko'])
      expect(projected(id, ch(1142), locale)).toStrictEqual([])
      expect(projected(id, ch(1143), locale)).toHaveLength(3)
    }
  })

  it('keeps Shanks’ role in Loki’s capture behind the later account', () => {
    for (const [before, at] of [
      [ep(1165), ep(1166)],
      [ch(1135), ch(1136)],
    ] as const) {
      expect(pair('loki', 'shanks', before)?.type).toBe(
        locale === 'en' ? 'Pirate he insults' : 'Pirata che insulta',
      )
      expect(pair('loki', 'shanks', at)?.type).toBe(
        locale === 'en' ? 'Captor he resents' : 'Carceriere che detesta',
      )
      expect(pair('loki', 'shanks', at)?.history).toHaveLength(2)
      expect(pair('loki', 'shanks', before)?.history).toHaveLength(1)
    }
  })

  it('replaces Lola only when Loki recalls Rocks, without claiming the bond ended', () => {
    for (const [before, at] of [
      [ep(1174), ep(1175)],
      [ch(1144), ch(1145)],
    ] as const) {
      expect(pair('loki', 'lola', before)).toBeDefined()
      expect(pair('loki', 'rocks-d-xebec', before)).toBeUndefined()
      expect(pair('loki', 'lola', at)).toBeUndefined()
      expect(pair('loki', 'rocks-d-xebec', at)).toBeDefined()
      expect(pair('loki', 'lola', before)).toBeDefined()
    }
  })

  it('updates Gunko’s Brook connection and possession independently', () => {
    const fan =
      locale === 'en' ? 'Musician she admires' : 'Musicista che ammira'
    const attacker =
      locale === 'en' ?
        'Musician she tries to enslave'
      : 'Musicista che vuole rendere schiavo'
    for (const [fanAt, attackAt, before, at] of [
      [ep(1174), ep(1177), ep(1178), ep(1179)],
      [ch(1144), ch(1147), ch(1148), ch(1149)],
    ] as const) {
      expect(pair('gunko', 'brook', fanAt)?.type).toBe(fan)
      expect(pair('gunko', 'brook', attackAt)?.type).toBe(attacker)
      expect(pair('gunko', 'im', before)).toBeUndefined()
      expect(pair('gunko', 'im', at)).toBeDefined()
      expect(pair('gunko', 'brook', at)?.history).toHaveLength(3)
      expect(pair('gunko', 'im', before)).toBeUndefined()
    }
  })

  it('keeps unadapted Harald history and Shakky’s assault out of anime', () => {
    expect(pair('harald', 'rocks-d-xebec', ch(1154))).toBeUndefined()
    expect(pair('harald', 'rocks-d-xebec', ch(1155))?.type).toBe(
      locale === 'en' ?
        'Pirate he refuses to join'
      : 'Pirata a cui rifiuta di unirsi',
    )
    expect(pair('harald', 'rocks-d-xebec', ch(1166))?.type).toBe(
      locale === 'en' ?
        'Friend he regrets abandoning'
      : 'Amico che rimpiange di aver abbandonato',
    )
    expect(pair('harald', 'jaguar-d-saul', ch(1166))).toBeUndefined()
    expect(pair('harald', 'jaguar-d-saul', ch(1167))).toBeDefined()
    expect(pair('shepherd-sommers', 'shakky', ch(1158))).toBeUndefined()
    expect(pair('shepherd-sommers', 'shakky', ch(1161))?.type).toBe(
      locale === 'en' ? 'Woman he attacks' : 'Donna che aggredisce',
    )

    for (const bookmark of [ep(1180), ep(1300)]) {
      expect(pair('harald', 'rocks-d-xebec', bookmark)).toBeUndefined()
      expect(pair('harald', 'jaguar-d-saul', bookmark)).toBeUndefined()
      expect(pair('shepherd-sommers', 'shakky', bookmark)).toBeUndefined()
    }
  })

  it.each(ROYAL_STEPS)(
    'moves $owner’s card on $target at chapter $chapter, never in the anime',
    ({ at, before, chapter, owner, target }) => {
      expect(pair(owner, target, ch(chapter - 1))?.type).toBe(before?.[locale])
      expect(pair(owner, target, ch(chapter))?.type).toBe(at[locale])

      expect(pair(owner, target, ep(1300))?.type).not.toBe(at[locale])
    },
  )

  it('keeps Ragnir’s later living identity outside the authored cutoff', () => {
    expect(projected('ragnir', ch(1140), locale)).toStrictEqual([])
    expect(
      projected('ragnir', ch(1141), locale).map(({ person }) => person.id),
    ).toStrictEqual(['loki'])
    expect(projected('ragnir', ch(1300), locale)).toStrictEqual(
      projected('ragnir', ch(1141), locale),
    )
  })
})
