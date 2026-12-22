import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import {
  opRelationshipsPage as relationshipsPage,
  withoutDrawings,
} from '~/test/archive'

const ep = (episode: number): Bookmark => ({ mode: 'episode', episode })
const ch = (chapter: number): Bookmark => ({ mode: 'chapter', chapter })

/** Public page projection, including covered owners and source filtering. */
function projected(
  id: string,
  bookmark: Bookmark | null,
  locale: Locale,
): RelationshipView[] {
  return withoutDrawings(relationshipsPage(id, bookmark, locale))
}

describe.each(LOCALES)(
  'Skypiea independently pinned revelations in %s',
  (locale) => {
    it('keeps Kuma’s fatherhood hidden even when Bonney is already known', () => {
      for (const [before, at] of [
        [ep(1091), ep(1092)],
        [ch(1062), ch(1063)],
      ] as const) {
        const earlier = projected('bartholomew-kuma', before, locale)

        expect(earlier.map(({ person }) => person.id)).not.toContain(
          'jewelry-bonney',
        )
        expect(
          projected('bartholomew-kuma', at, locale).find(
            ({ person }) => person.id === 'jewelry-bonney',
          )?.type,
        ).toBe(locale === 'en' ? 'Daughter' : 'Figlia')
        expect(projected('bartholomew-kuma', before, locale)).toStrictEqual(
          earlier,
        )
      }
    })

    it('does not expose adoption until Kuma’s history reveals it', () => {
      for (const [before, at] of [
        [ep(1131), ep(1132)],
        [ch(1097), ch(1098)],
      ] as const) {
        const pair = (bookmark: Bookmark): RelationshipView | undefined =>
          projected('bartholomew-kuma', bookmark, locale).find(
            ({ person }) => person.id === 'jewelry-bonney',
          )
        const earlier = pair(before)

        expect(earlier?.type).toBe(locale === 'en' ? 'Daughter' : 'Figlia')
        expect(pair(at)?.type).toBe(
          locale === 'en' ? 'Adopted daughter' : 'Figlia adottiva',
        )
        expect(pair(at)?.history.length).toBeGreaterThan(1)
        expect(pair(before)).toStrictEqual(earlier)
      }
    })

    it('waits for Sengoku’s parental bond with Rosinante to be disclosed', () => {
      for (const [before, at] of [
        [ep(741), ep(742)],
        [ch(797), ch(798)],
      ] as const) {
        const pair = (bookmark: Bookmark): RelationshipView | undefined =>
          projected('sengoku', bookmark, locale).find(
            ({ person }) => person.id === 'donquixote-rosinante',
          )
        const earlier = pair(before)

        expect(earlier?.type).toBe(
          locale === 'en' ? 'Undercover officer' : 'Ufficiale infiltrato',
        )
        expect(pair(at)?.type).toBe(
          locale === 'en' ? 'Son he raised' : 'Figlio che ha cresciuto',
        )
        expect(pair(before)).toStrictEqual(earlier)
      }
    })
  },
)

describe.each(LOCALES)(
  'Skypiea flashback and cover boundaries in %s',
  (locale) => {
    it('delays Noland’s manga history behind his endpoint and separates the anime stages', () => {
      expect(projected('montblanc-noland', ch(291), locale)).toStrictEqual([])
      expect(
        projected('montblanc-noland', ch(292), locale).map(
          ({ person }) => person.id,
        ),
      ).toStrictEqual(['kalgara', 'mousse', 'seto'])

      const pair = (episode: number): RelationshipView | undefined =>
        projected('montblanc-noland', ep(episode), locale).find(
          ({ person }) => person.id === 'kalgara',
        )

      expect(
        [187, 188, 189].map((episode) => pair(episode)?.type),
      ).toStrictEqual(
        {
          en: ['Opponent', 'Estranged friend', 'Friend he promises to revisit'],
          it: [
            'Avversario',
            'Amico allontanato',
            'Amico da cui promette di tornare',
          ],
        }[locale],
      )
      expect(pair(189)?.history).toHaveLength(3)
      expect(pair(188)?.history).toHaveLength(2)
    })

    it('keeps Seto’s marriage behind the flashback’s later revelation', () => {
      for (const [before, at] of [
        [ep(188), ep(189)],
        [ch(291), ch(292)],
      ] as const) {
        expect(
          projected('seto', before, locale).map(({ person }) => person.id),
        ).not.toContain('mousse')
        expect(
          projected('seto', at, locale).find(
            ({ person }) => person.id === 'mousse',
          )?.type,
        ).toBe(locale === 'en' ? 'Wife' : 'Moglie')
      }
    })

    it('keeps the chief’s cover-story wording out of the anime', () => {
      const pair = (bookmark: Bookmark): RelationshipView | undefined =>
        projected('shandia-chief', bookmark, locale).find(
          ({ person }) => person.id === 'gan-fall',
        )

      expect(pair(ch(301))).toBeUndefined()
      expect(pair(ep(194))).toBeUndefined()

      const supported =
        locale === 'en' ? 'Ruler he supports' : 'Governante che sostiene'

      expect(pair(ch(302))?.type).toBe(supported)
      expect(pair(ep(195))?.type).toBe(supported)
      expect(pair(ch(426))?.type).toBe(supported)
      expect(pair(ch(427))?.type).toBe(
        locale === 'en' ? 'Peaceful neighbour' : 'Vicino in pace',
      )
      expect(pair(ep(1180))).toStrictEqual(pair(ep(195)))
    })

    it.each([
      [
        'wyper',
        'gan-fall',
        { en: 'Ruler he serves', it: 'Governante che serve' },
      ],
      ['kamakiri', 'wyper', { en: 'Captain', it: 'Capitano' }],
      ['braham', 'wyper', { en: 'Captain', it: 'Capitano' }],
      ['genbo', 'wyper', { en: 'Captain', it: 'Capitano' }],
    ])(
      'keeps %s’s guard appointment manga-only after the later anime appearance',
      (owner, target, labels) => {
        const pair = (bookmark: Bookmark): RelationshipView | undefined =>
          projected(owner, bookmark, locale).find(
            ({ person }) => person.id === target,
          )
        const guardType = labels[locale]

        expect(pair(ch(647))?.type).not.toBe(guardType)
        expect(pair(ch(648))?.type).toBe(guardType)
        expect(pair(ch(1121))).toStrictEqual(pair(ch(648)))
        expect(pair(ep(1152))).toStrictEqual(pair(ep(1151)))
        expect(pair(ep(1300))?.type).not.toBe(guardType)
      },
    )

    it('keeps Conis’s cafe partnership manga-only after later shared appearances', () => {
      expect(
        projected('conis', ch(646), locale).map(({ person }) => person.id),
      ).not.toContain('laki')
      expect(
        projected('conis', ch(647), locale).map(({ person }) => person.id),
      ).toContain('laki')
      expect(
        projected('conis', ch(1150), locale).map(({ person }) => person.id),
      ).toContain('laki')
      expect(
        projected('conis', ep(1180), locale).map(({ person }) => person.id),
      ).not.toContain('laki')
    })

    it('dates Nola’s grief without changing its earlier companion history', () => {
      const [companion, missed] = {
        en: ['Old companion', 'Companion it misses'],
        it: ['Vecchio amico', 'Amico di cui sente la mancanza'],
      }[locale]

      for (const [before, at] of [
        [ep(190), ep(191)],
        [ch(295), ch(296)],
      ] as const) {
        const earlier = projected('nola', before, locale)
        const later = projected('nola', at, locale)

        expect(earlier.map(({ type }) => type)).toStrictEqual([
          companion,
          companion,
        ])
        expect(later.map(({ type }) => type)).toStrictEqual([missed, missed])
        expect(later.every(({ history }) => history.length === 2)).toBe(true)
        expect(projected('nola', before, locale)).toStrictEqual(earlier)
      }
    })
  },
)

/** Who Yama's cards show at a bookmark. */
function yamaCards(at: Bookmark | null, locale: Locale): string[] {
  return projected('yama', at, locale).map(({ person }) => person.id)
}

// #2335: chapter 261 ends as Yama steps up to Robin; he breaks the ruins at 264.
describe.each(LOCALES)('Yama’s card on Robin in %s', (locale) => {
  it('opens at episode 172 and chapter 264', () => {
    expect(yamaCards(null, locale)).toStrictEqual(['enel'])
    expect(yamaCards(ep(171), locale)).toStrictEqual([])
    expect(yamaCards(ep(172), locale)).toStrictEqual(['enel', 'nico-robin'])
    expect(yamaCards(ch(263), locale)).toStrictEqual(['enel'])
    expect(yamaCards(ch(264), locale)).toStrictEqual(['enel', 'nico-robin'])
  })
})

// #2329: Wyper leads from 165, the lost home is told at 166, and the warning
// about Enel at 173. A chapter reader opens the four after all three.
describe.each(LOCALES)(
  'the Shandia warriors’ cards on Wyper in %s',
  (locale) => {
    const fellow = { en: 'Fellow warrior', it: 'Compagno d’armi' }[locale]
    const leader = { en: 'Battle leader', it: 'Capo in battaglia' }[locale]
    const home = { en: /homeland/u, it: /riconquistare/u }[locale]
    const card = (id: string, at: Bookmark): RelationshipView | undefined =>
      projected(id, at, locale).find(({ person }) => person.id === 'wyper')

    it.each([
      ['kamakiri', 163],
      ['braham', 164],
      ['genbo', 164],
    ])('keep the lead and the homeland from %s’s until 166', (id, opens) => {
      expect(card(id, ep(opens - 1))).toBeUndefined()

      for (const at of [ep(opens), ep(165)]) {
        expect(card(id, at)?.type).toBe(fellow)
        expect(card(id, at)?.summary).not.toMatch(home)
      }
      expect(card(id, ch(279))).toBeUndefined()

      for (const at of [ep(166), ch(280)]) {
        expect(card(id, at)?.type).toBe(leader)
        expect(card(id, at)?.summary).toMatch(home)
      }
    })

    it('keeps the warning about Enel from Laki’s until 177', () => {
      const warning = { en: /Enel/u, it: /Ener/u }[locale]

      expect(card('laki', ep(165))?.type).toBe(fellow)
      expect(card('laki', ep(166))?.type).toBe(leader)
      expect(card('laki', ep(176))?.summary).not.toMatch(warning)
      expect(card('laki', ep(177))?.summary).toMatch(warning)
      expect(card('laki', ch(279))).toBeUndefined()
      expect(card('laki', ch(280))?.summary).toMatch(warning)
    })
  },
)
