import { describe, expect, it } from 'vitest'

import { getCharacter } from '~/data/series/one-piece/characters'
import type { Entity } from '~/data/types'
import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import {
  opCharacterPage as characterPage,
  opReaderFor as readerFor,
} from '~/test/archive'

import { chronicleOf } from './chronicle.server'
import { factsOf } from './project.server'
import type { Reader } from './reader.server'

function ep(episode: number, locale: Locale = 'en'): Reader {
  return readerFor({ mode: 'episode', episode }, locale)
}

function ch(chapter: number): Reader {
  return readerFor({ mode: 'chapter', chapter }, 'en')
}

/** A character the archive is known to file, or the test is wrong. */
function onFile(id: string): Entity {
  const entity = getCharacter(id)
  if (entity === undefined) {
    throw new Error(`${id} is not filed`)
  }

  return entity
}

const LUFFY = onFile('monkey-d-luffy')
// Alive at 100, presumed dead at 125, back at 130.
const PELL = onFile('pell')
const VIVI = onFile('nefertari-vivi')
const GAN_FALL = onFile('gan-fall')

/**
 * Which fact the reader has reached. This is the half of the old
 * `CharacterFacts` test that was never about rendering: a fact above the
 * reader's episode used not to be in the DOM, and is now not in the payload.
 */
describe('the facts a bookmark reaches', () => {
  it('opens Hatchan’s officer caption at his record’s chapter', () => {
    const hatchan = onFile('hatchan')

    for (const locale of ['en', 'it'] as const) {
      const officer =
        locale === 'en' ?
          'Arlong Pirates, officer'
        : 'Pirati di Arlong, ufficiale'
      const crewman = locale === 'en' ? 'Arlong Pirates' : 'Pirati di Arlong'

      expect(factsOf(hatchan, ep(32, locale))).toMatchObject({
        affiliation: crewman,
      })
      expect(factsOf(hatchan, ep(33, locale))).toMatchObject({
        affiliation: officer,
      })
      expect(
        factsOf(hatchan, readerFor({ mode: 'chapter', chapter: 73 }, locale)),
      ).not.toHaveProperty('affiliation')
      expect(
        factsOf(hatchan, readerFor({ mode: 'chapter', chapter: 74 }, locale)),
      ).toMatchObject({ affiliation: officer })
    }
  })

  it('says Iceburg is mayor only from episode 231, where Kaku says it', () => {
    const iceburg = onFile('iceburg')

    for (const locale of ['en', 'it'] as const) {
      const mayor =
        locale === 'en' ?
          'Galley-La Company, president and mayor of Water Seven'
        : 'Galley-La Company, presidente e sindaco di Water Seven'

      expect(factsOf(iceburg, ep(230, locale))).not.toHaveProperty(
        'affiliation',
      )
      expect(factsOf(iceburg, ep(231, locale))).toMatchObject({
        affiliation: mayor,
      })
      expect(
        factsOf(iceburg, readerFor({ mode: 'chapter', chapter: 327 }, locale)),
      ).toMatchObject({ affiliation: mayor })
    }
  })

  it('says Kalifa is Iceburg’s secretary only from episode 231, where she is introduced', () => {
    const kalifa = onFile('kalifa')

    for (const locale of ['en', 'it'] as const) {
      const secretary =
        locale === 'en' ?
          'Galley-La Company, Iceburg’s secretary'
        : 'Galley-La Company, segretaria di Iceburg'

      expect(factsOf(kalifa, ep(230, locale))).not.toHaveProperty('affiliation')
      expect(factsOf(kalifa, ep(231, locale))).toMatchObject({
        affiliation: secretary,
      })
      expect(
        factsOf(kalifa, readerFor({ mode: 'chapter', chapter: 327 }, locale)),
      ).toMatchObject({ affiliation: secretary })
    }
  })

  it('calls Rob Lucci a foreman only from episode 232 and chapter 327, where Iceburg says it', () => {
    const lucci = onFile('rob-lucci')

    for (const locale of ['en', 'it'] as const) {
      const foreman =
        locale === 'en' ?
          'Galley-La Company, foreman of Dock One'
        : 'Galley-La Company, caposquadra del Dock 1'
      const chapter = (at: number): Reader =>
        readerFor({ mode: 'chapter', chapter: at }, locale)

      expect(factsOf(lucci, ep(230, locale))).toMatchObject({
        affiliation: 'Galley-La Company',
      })
      expect(factsOf(lucci, ep(231, locale))).toMatchObject({
        affiliation: 'Galley-La Company',
      })
      expect(factsOf(lucci, ep(232, locale))).toMatchObject({
        affiliation: foreman,
      })
      expect(factsOf(lucci, chapter(326))).toMatchObject({
        affiliation: 'Galley-La Company',
      })
      expect(factsOf(lucci, chapter(327))).toMatchObject({
        affiliation: foreman,
      })
    }
  })

  it('dates Paulie’s gambling and clothing complaints at episode 232 and chapter 327', () => {
    const paulie = onFile('paulie')

    for (const locale of ['en', 'it'] as const) {
      const title = locale === 'en' ? 'Gambling debts' : 'Debiti di gioco'
      const before = readerFor({ mode: 'chapter', chapter: 326 }, locale)
      const page = JSON.stringify(
        characterPage(paulie.id, { mode: 'chapter', chapter: 326 }, locale),
      )

      expect(chronicleOf(paulie, ep(231, locale)).entries).toStrictEqual([])
      expect(chronicleOf(paulie, before).entries).toStrictEqual([])
      expect(page).not.toContain(locale === 'en' ? 'gambling' : 'gioco')
      expect(page).not.toContain('indecent')

      const entry: unknown = expect.objectContaining({
        revealedAtEpisode: 232,
        revealedAtChapter: 327,
        title,
      })
      const after = readerFor({ mode: 'chapter', chapter: 327 }, locale)

      expect(chronicleOf(paulie, ep(232, locale)).entries).toContainEqual(entry)
      expect(chronicleOf(paulie, after).entries).toContainEqual(entry)
    }
  })

  it('keeps Lucci’s full name behind episode 232 and chapter 327', () => {
    const lucci = onFile('rob-lucci')

    for (const locale of ['en', 'it'] as const) {
      for (const bookmark of [
        { mode: 'episode', episode: 230 },
        { mode: 'episode', episode: 231 },
        { mode: 'chapter', chapter: 326 },
      ] as const) {
        const page = characterPage(lucci.id, bookmark, locale)

        expect(page?.detail.slot).toMatchObject({
          open: true,
          record: { name: 'Lucci' },
        })
        expect(JSON.stringify(page)).not.toContain('Rob Lucci')
      }
      const entry: unknown = expect.objectContaining({
        revealedAtEpisode: 232,
        revealedAtChapter: 327,
        title: 'Rob Lucci',
      })
      const after = readerFor({ mode: 'chapter', chapter: 327 }, locale)

      expect(chronicleOf(lucci, ep(232, locale)).entries).toContainEqual(entry)
      expect(chronicleOf(lucci, after).entries).toContainEqual(entry)
    }
  })

  it.each([
    {
      locale: 'en',
      letter: 'a letter of recommendation',
      track: 'the one track',
      contest: 'testing its strength against it',
      backways: 'city’s back ways',
    },
    {
      locale: 'it',
      letter: 'una lettera di raccomandazione',
      track: 'l’unico binario',
      contest: 'mettersi alla prova contro di lui',
      backways: 'passaggi della città',
    },
  ] as const)(
    'keeps the introductory station logs within their sourced scenes in $locale',
    ({ locale, letter, track, contest, backways }) => {
      for (const bookmark of [
        { mode: 'episode', episode: 229 },
        { mode: 'chapter', chapter: 323 },
      ] as const) {
        const kokoro = JSON.stringify(characterPage('kokoro', bookmark, locale))
        const chimney = JSON.stringify(
          characterPage('chimney', bookmark, locale),
        )

        expect(kokoro).toContain(letter)
        expect(kokoro).not.toContain(track)
        expect(chimney).toContain(contest)
        expect(chimney).not.toContain(backways)
      }
    },
  )

  it.each([
    ['en', 'cheering the shipwrights', 'a single man'],
    ['it', 'acclama i carpentieri', 'un solo uomo'],
  ] as const)(
    'describes the crowd cheering several shipwrights in %s',
    (locale, shipwrights, single) => {
      const crowd = JSON.stringify(
        chronicleOf(onFile('rob-lucci'), ep(230, locale)),
      )

      expect(crowd).toContain(shipwrights)
      expect(crowd).not.toContain(single)
    },
  )

  it('gives each fact as the reader knows it, and no fact not yet learned', () => {
    const found = factsOf(LUFFY, ep(3))

    expect(found).toStrictEqual({
      mode: 'facts',
      affiliation: 'Straw Hat Pirates',
      status: 'alive',
      devilFruit: [{ id: 'gum-gum-fruit', name: 'Gum-Gum Fruit' }],
    })
    // Origin (4), epithet (45) and bounty (45) are still ahead of the reader.
    expect(found).not.toHaveProperty('origin')
    expect(found).not.toHaveProperty('epithet')
    expect(found).not.toHaveProperty('bounty')
  })

  it('gives the latest bounty reached and never a later one', () => {
    expect(factsOf(LUFFY, ep(127))).toMatchObject({ bounty: 30_000_000 })
    expect(factsOf(LUFFY, ep(128))).toMatchObject({ bounty: 100_000_000 })
  })

  it('gives the state the reader has reached and never a later one', () => {
    // The episode before the fall and the episode of it: the pair is the whole
    // promise of the field, since a death is the one fact a wiki gives away.
    expect(factsOf(PELL, ep(124))).toMatchObject({ status: 'alive' })
    expect(factsOf(PELL, ep(125))).toMatchObject({ status: 'presumed-dead' })
  })

  it.each([
    [1080, 'alive'],
    [1081, 'missing'],
    [1105, 'missing'],
    [1106, 'alive'],
  ])('gives Vivi’s status at episode %i as %s', (episode, status) => {
    expect(factsOf(VIVI, ep(episode))).toMatchObject({ status })
  })

  it.each([
    [1053, 'alive'],
    [1054, 'missing'],
    [1073, 'missing'],
    [1074, 'alive'],
  ])('gives Vivi’s status at chapter %i as %s', (chapter, status) => {
    const reader = readerFor({ mode: 'chapter', chapter }, 'en')

    expect(factsOf(VIVI, reader)).toMatchObject({ status })
  })

  it.each([
    [177, 'Knight of the Sky'],
    [178, 'Knight of the Sky'],
    [194, 'Knight of the Sky'],
    [195, 'God of Skypiea, restored'],
  ])(
    'gives Gan Fall’s affiliation at episode %i as %s',
    (episode, affiliation) => {
      expect(factsOf(GAN_FALL, ep(episode))).toMatchObject({ affiliation })
    },
  )

  it.each([
    [301, 'Knight of the Sky'],
    [302, 'God of Skypiea, restored'],
  ])(
    'gives Gan Fall’s affiliation at chapter %i as %s',
    (chapter, affiliation) => {
      const reader = readerFor({ mode: 'chapter', chapter }, 'en')

      expect(factsOf(GAN_FALL, reader)).toMatchObject({ affiliation })
    },
  )

  it.each(['holy', 'yama'])(
    'keeps %s’s fate behind the exile episode and chapter',
    (id) => {
      const character = onFile(id)

      expect(factsOf(character, ep(192))).toMatchObject({ status: 'alive' })
      expect(factsOf(character, ep(193))).toMatchObject({ status: 'unknown' })
      expect(
        factsOf(character, readerFor({ mode: 'chapter', chapter: 299 }, 'en')),
      ).toMatchObject({ status: 'alive' })
      expect(
        factsOf(character, readerFor({ mode: 'chapter', chapter: 300 }, 'en')),
      ).toMatchObject({ status: 'unknown' })
    },
  )

  it.each(['charlotte-linlin', 'kaido', 'prometheus', 'napoleon'])(
    'keeps %s’s post-Wano fate behind its episode and chapter',
    (id) => {
      const character = onFile(id)

      for (const locale of ['en', 'it'] as const) {
        expect(factsOf(character, ep(1076, locale))).toMatchObject({
          status: 'alive',
        })
        expect(factsOf(character, ep(1077, locale))).toMatchObject({
          status: 'unknown',
        })
        expect(factsOf(character, ep(1100, locale))).toMatchObject({
          status: 'unknown',
        })
        expect(
          factsOf(
            character,
            readerFor({ mode: 'chapter', chapter: 1049 }, locale),
          ),
        ).toMatchObject({ status: 'alive' })
        expect(
          factsOf(
            character,
            readerFor({ mode: 'chapter', chapter: 1050 }, locale),
          ),
        ).toMatchObject({ status: 'unknown' })
        expect(
          factsOf(
            character,
            readerFor({ mode: 'chapter', chapter: 1100 }, locale),
          ),
        ).toMatchObject({ status: 'unknown' })
      }
    },
  )

  it.each([
    {
      id: 'sabo',
      episodes: [
        [1088, 'alive'],
        [1089, 'unknown'],
        [1115, 'unknown'],
        [1116, 'alive'],
      ],
      chapters: [
        [1059, 'alive'],
        [1060, 'unknown'],
        [1081, 'unknown'],
        [1082, 'alive'],
      ],
    },
    {
      // Frozen at Ohara (ch. 397); Robin learns he lived (ch. 1066).
      id: 'jaguar-d-saul',
      episodes: [
        [277, 'alive'],
        [278, 'presumed-dead'],
        [1096, 'presumed-dead'],
        [1097, 'alive'],
      ],
      chapters: [
        [396, 'alive'],
        [397, 'presumed-dead'],
        [1065, 'presumed-dead'],
        [1066, 'alive'],
      ],
    },
    {
      id: 'jean-bart',
      episodes: [
        [1114, 'alive'],
        [1115, 'unknown'],
      ],
      chapters: [
        [1080, 'alive'],
        [1081, 'unknown'],
      ],
    },
  ] as const)(
    'follows $id’s uncertain fate in both units and locales',
    ({ id, episodes, chapters }) => {
      const character = onFile(id)

      for (const locale of ['en', 'it'] as const) {
        for (const [episode, status] of episodes) {
          expect(factsOf(character, ep(episode, locale))).toMatchObject({
            status,
          })
        }
        for (const [chapter, status] of chapters) {
          expect(
            factsOf(character, readerFor({ mode: 'chapter', chapter }, locale)),
          ).toMatchObject({ status })
        }
      }
    },
  )

  it.each(['en', 'it'] as const)(
    'waits for Garp’s confirmed capture in both units (%s)',
    (locale) => {
      const garp = onFile('monkey-d-garp')
      const marks = [
        { bookmark: { mode: 'episode', episode: 1121 }, status: 'alive' },
        { bookmark: { mode: 'episode', episode: 1122 }, status: 'unknown' },
        { bookmark: { mode: 'episode', episode: 1155 }, status: 'unknown' },
        { bookmark: { mode: 'episode', episode: 1156 }, status: 'captured' },
        { bookmark: { mode: 'chapter', chapter: 1087 }, status: 'alive' },
        { bookmark: { mode: 'chapter', chapter: 1088 }, status: 'unknown' },
        { bookmark: { mode: 'chapter', chapter: 1125 }, status: 'unknown' },
        { bookmark: { mode: 'chapter', chapter: 1126 }, status: 'captured' },
      ] as const

      for (const { bookmark, status } of marks) {
        const affiliation =
          locale === 'en' ? 'Marines, vice admiral' : 'Marina, viceammiraglio'
        const captor =
          locale === 'en' ?
            ', captured by the Blackbeard Pirates'
          : ', catturato dai Pirati di Barbanera'

        expect(factsOf(garp, readerFor(bookmark, locale))).toMatchObject({
          status,
          affiliation: affiliation + (status === 'captured' ? captor : ''),
        })
      }
    },
  )

  it.each(['en', 'it'] as const)(
    'says Wyper’s land was once Jaya only from episode 166 and chapter 253 (%s)',
    (locale) => {
      const wyper = onFile('wyper')
      const once =
        locale === 'en' ? 'Skypiea, once Jaya' : 'Skypiea, un tempo Jaya'
      const marks = [
        { bookmark: { mode: 'episode', episode: 165 }, origin: 'Skypiea' },
        { bookmark: { mode: 'episode', episode: 166 }, origin: once },
        { bookmark: { mode: 'chapter', chapter: 252 }, origin: 'Skypiea' },
        { bookmark: { mode: 'chapter', chapter: 253 }, origin: once },
      ] as const

      for (const { bookmark, origin } of marks) {
        expect(factsOf(wyper, readerFor(bookmark, locale))).toMatchObject({
          origin,
        })
      }
    },
  )

  it.each(['en', 'it'] as const)(
    'says Rocks is from God Valley only from chapter 1159, and to no episode reader (%s)',
    (locale) => {
      // #2349: he tells Harald, ch 1159 p. 13-14; no episode adapts it yet.
      const rocks = onFile('rocks-d-xebec')
      const marks = [
        [{ mode: 'chapter', chapter: 1158 }, undefined],
        [{ mode: 'chapter', chapter: 1159 }, 'God Valley, West Blue'],
        [{ mode: 'episode', episode: 1180 }, undefined],
      ] as const

      for (const [bookmark, origin] of marks) {
        expect(factsOf(rocks, readerFor(bookmark, locale)).origin).toBe(origin)
      }
    },
  )

  it.each(['en', 'it'] as const)(
    'says Karoo is from Alabasta only from episode 113 and chapter 183 (%s)',
    (locale) => {
      // #2243: "Captain Karoo" of Alabasta's duck squad, ch 183 p. 13, ep 113.
      const karoo = onFile('karoo')
      const marks = [
        [{ mode: 'episode', episode: 112 }, undefined],
        [{ mode: 'episode', episode: 113 }, 'Alabasta'],
        [{ mode: 'chapter', chapter: 182 }, undefined],
        [{ mode: 'chapter', chapter: 183 }, 'Alabasta'],
      ] as const

      for (const [bookmark, origin] of marks) {
        expect(factsOf(karoo, readerFor(bookmark, locale)).origin).toBe(origin)
      }
    },
  )

  // #2335: chapter 234 tells what chapter 233, where both arrive, does not.
  it.each([
    ['bartholomew-kuma', 296_000_000],
    ['donquixote-doflamingo', 340_000_000],
  ])('says %s’s bounty from episode 151 and chapter 234', (id, bounty) => {
    const warlord = onFile(id)

    expect(factsOf(warlord, ch(233))).not.toHaveProperty('bounty')
    expect(factsOf(warlord, ch(234))).toMatchObject({ bounty })
    expect(factsOf(warlord, ep(151))).toMatchObject({ bounty })
  })

  it('ties Gan Fall to Skypiea only from episode 158 and chapter 244', () => {
    expect(factsOf(GAN_FALL, ep(157))).not.toHaveProperty('origin')
    expect(factsOf(GAN_FALL, ep(158))).toMatchObject({ origin: 'Skypiea' })
    expect(factsOf(GAN_FALL, ch(243))).not.toHaveProperty('origin')
    expect(factsOf(GAN_FALL, ch(244))).toMatchObject({ origin: 'Skypiea' })
  })

  it.each(['satori', 'shura', 'gedatsu', 'ohm'])(
    'gives %s no birthplace, which no page tells',
    (id) => {
      expect(factsOf(onFile(id), ep(1180))).not.toHaveProperty('origin')
    },
  )

  // #2297: the pair at which both media have said each epithet.
  it.each([
    // #2335: Moria's scene, not the summit where Kuma first appears.
    ['bartholomew-kuma', 369, 474, 'the Tyrant'],
    ['ryuma', 933, 937, 'the Sword God'],
    // #2344: the titles of episode 210 and chapter 305, before his record's.
    ['foxy', 210, 307, 'Silver Fox'],
    ['ideo', 645, 715, 'Destruction Cannon'],
    ['usopp', 258, 368, 'Sogeking'],
    ['boa-hancock', 410, 516, 'Pirate Empress'],
    ['caesar-clown', 588, 663, 'Master'],
    ['kureha', 85, 143, 'Doctorine'],
  ] as const)(
    'opens the epithet of %s at episode %i and chapter %i',
    (...[id, episode, chapter, epithet]) => {
      const shown = (bookmark: Bookmark): string | undefined =>
        factsOf(onFile(id), readerFor(bookmark, 'en')).epithet

      expect(shown({ mode: 'episode', episode: episode - 1 })).toBeUndefined()
      expect(shown({ mode: 'episode', episode })).toBe(epithet)
      expect(shown({ mode: 'chapter', chapter: chapter - 1 })).toBeUndefined()
      expect(shown({ mode: 'chapter', chapter })).toBe(epithet)
    },
  )

  // #2340: he names it to Vivi and the crew in his casino.
  it.each([
    [{ mode: 'episode', episode: 105 }, false],
    [{ mode: 'episode', episode: 106 }, true],
    [{ mode: 'chapter', chapter: 169 }, false],
    [{ mode: 'chapter', chapter: 170 }, true],
  ] as const)('at %o names Crocodile’s fruit: %s', (bookmark, named) => {
    const page = JSON.stringify(characterPage('crocodile', bookmark, 'en'))

    expect(page.includes('Sand-Sand Fruit')).toBe(named)
  })

  // #2329: ch 487 p. 9 / ep 379.
  it.each([
    [{ mode: 'episode', episode: 378 }, undefined],
    [{ mode: 'episode', episode: 379 }, 'West Blue'],
    [{ mode: 'chapter', chapter: 486 }, undefined],
    [{ mode: 'chapter', chapter: 487 }, 'West Blue'],
  ] as const)('at %o gives Brook the origin %s', (bookmark, origin) => {
    expect(factsOf(onFile('brook'), readerFor(bookmark, 'en')).origin).toBe(
      origin,
    )
  })

  // #2329: the fifty years are told in ch 459 / ep 353.
  it.each([
    ['en', /fifty|Rumbar/iu],
    ['it', /cinquant|Rumbar/iu],
  ] as const)(
    'introduces Brook without his crew or his years (%s)',
    (locale, early) => {
      const at: Bookmark = { mode: 'episode', episode: 339 }
      const page = JSON.stringify(characterPage('brook', at, locale))

      expect(page).toContain('Brook')
      expect(page).not.toMatch(early)
    },
  )

  it.each([
    ['en', 'Destruction Cannon'],
    ['it', 'Cannone Distruttore'],
  ] as const)('introduces Ideo without his epithet (%s)', (locale, epithet) => {
    const at: Bookmark = { mode: 'episode', episode: 639 }
    const page = JSON.stringify(characterPage('ideo', at, locale))

    expect(page).toContain('Ideo')
    expect(page).not.toContain(epithet)
  })

  it.each(['en', 'it'] as const)(
    'calls Wyper the Berserker only from episode 169 and chapter 256 (%s)',
    (locale) => {
      const wyper = onFile('wyper')
      const epithet = locale === 'en' ? 'the Berserker' : 'Il Berserker'
      const before = [
        { mode: 'episode', episode: 168 },
        { mode: 'chapter', chapter: 255 },
      ] as const
      const after = [
        { mode: 'episode', episode: 169 },
        { mode: 'chapter', chapter: 256 },
      ] as const

      for (const bookmark of before) {
        expect(factsOf(wyper, readerFor(bookmark, locale))).not.toHaveProperty(
          'epithet',
        )
      }
      for (const bookmark of after) {
        expect(factsOf(wyper, readerFor(bookmark, locale))).toMatchObject({
          epithet,
        })
      }
    },
  )

  // #2295: each opened before its medium said it.
  it.each([
    ['sabo', { mode: 'episode', episode: 1080 }, undefined],
    ['sabo', { mode: 'episode', episode: 1081 }, 'Flame Emperor'],
    ['sabo', { mode: 'chapter', chapter: 1053 }, undefined],
    ['sabo', { mode: 'chapter', chapter: 1054 }, 'Flame Emperor'],
    ['kiku', { mode: 'episode', episode: 935 }, undefined],
    ['kiku', { mode: 'episode', episode: 936 }, 'Kikunojo'],
    ['kiku', { mode: 'episode', episode: 947 }, 'Kikunojo'],
    [
      'kiku',
      { mode: 'episode', episode: 948 },
      'Kikunojo of the Lingering Snow',
    ],
    ['kiku', { mode: 'chapter', chapter: 947 }, undefined],
    [
      'kiku',
      { mode: 'chapter', chapter: 948 },
      'Kikunojo of the Lingering Snow',
    ],
  ] as const)('gives %s at %j the epithet %s', (id, bookmark, epithet) => {
    expect(factsOf(onFile(id), readerFor(bookmark, 'en')).epithet).toBe(epithet)
  })

  it('answers in the reader’s locale', () => {
    expect(factsOf(LUFFY, ep(45, 'it'))).toMatchObject({
      epithet: 'Cappello di Paglia',
      affiliation: 'Pirati di Cappello di Paglia',
      devilFruit: [{ id: 'gum-gum-fruit', name: 'Frutto Gom Gom' }],
      // The state is an id rather than prose, so it is the same in both
      // languages and the page is what translates it.
      status: 'alive',
    })
  })
})
