import { describe, expect, it } from 'vitest'

import { HUNTER_X_HUNTER_ARCHIVE as ARCHIVE } from '~/data/series/hunter-x-hunter/archive'
import { LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { gateCases, type Pin, recordIn } from '~/test/gates'

import { abilityPage, abilitySheet } from './abilities.server'
import { factsOf } from './project.server'
import { readerFor } from './reader.server'

/**
 * The scene each filed ability is first shown in, pinned by hand (#1410):
 * checked against the owners' links in `nen-timelines.test.ts`, and on the
 * wiki where the ability shows before its owner is named.
 */
const ABILITIES: (Pin & { id: string })[] = [
  { id: 'battle-waltz', episode: 29, chapter: 49 },
  { id: 'tornado-top', episode: 30, chapter: 50 },
  { id: 'shotgun-blues', episode: 34, chapter: 58 },
  { id: 'tiger-bite-fist', episode: 31, chapter: 53 },
  { id: 'aura-burst', episode: 34, chapter: 59 },
  { id: 'nen-stitches', episode: 32, chapter: 55 },
  { id: 'eleven-black-children', episode: 39, chapter: 67 },
  { id: 'bungee-gum', episode: 32, chapter: 54 },
  { id: 'texture-surprise', episode: 32, chapter: 54 },
  { id: 'instant-lover', episode: 39, chapter: 68 },
  { id: 'great-hiker', episode: 40, chapter: 68 },
  { id: 'dowsing-chain', episode: 40, chapter: 68 },
  { id: 'lovely-ghostwriter', episode: 41, chapter: 71 },
  { id: 'double-machine-gun', episode: 43, chapter: 73 },
  { id: 'blinky', episode: 43, chapter: 73 },
  { id: 'big-bang-impact', episode: 44, chapter: 76 },
  { id: 'chain-jail', episode: 44, chapter: 77 },
  { id: 'fun-fun-cloth', episode: 45, chapter: 77 },
  { id: 'emperor-time', episode: 47, chapter: 83 },
  { id: 'holy-chain', episode: 47, chapter: 84 },
  { id: 'judgment-chain', episode: 47, chapter: 84 },
  { id: 'skill-hunter', episode: 51, chapter: 97 },
  { id: 'indoor-fish', episode: 51, chapter: 97 },
  { id: 'dragon-head', episode: 52, chapter: 99 },
  { id: 'dragon-lance', episode: 52, chapter: 99 },
  { id: 'black-voice', episode: 53, chapter: 98 },
  { id: 'gallery-fake', episode: 53, chapter: 100 },
  { id: 'memory-bomb', episode: 56, chapter: 112 },
  { id: 'scissor-hands', episode: 63, chapter: 137 },
  { id: 'little-flower', episode: 64, chapter: 142 },
  { id: 'countdown-bomb', episode: 64, chapter: 143 },
  { id: 'rock', episode: 65, chapter: 145 },
  { id: 'paper', episode: 65, chapter: 145 },
  { id: 'fourteen-devils', episode: 69, chapter: 161 },
  { id: 'magical-esthetician', episode: 72, chapter: 171 },
  { id: 'lightning-palm', episode: 73, chapter: 178, source: 'chapter' },
  // Chimera Ant, chapters 186–222 (#2095). Crazy Slots opens in the 2011
  // anime's first Kite scene, chapter 193 in the manga.
  { id: 'crazy-slots', episode: 76, chapter: 193 },
  { id: 'red-arrow', episode: 79, chapter: 190 },
  { id: 'orange-arrow', episode: 80, chapter: 190 },
  { id: 'thunderbolt', episode: 81, chapter: 191 },
  { id: 'scissors', episode: 82, chapter: 193 },
  { id: 'silent-waltz', episode: 83, chapter: 196 },
  { id: 'doctor-blythe', episode: 86, chapter: 200 },
  { id: 'piano-massage', episode: 86, chapter: 201 },
  { id: 'hide-and-seek', episode: 86, chapter: 202 },
  { id: 'deep-purple', episode: 86, chapter: 202 },
  { id: 'hakoware', episode: 90, chapter: 210 },
  { id: 'hotel-rafflesia', episode: 90, chapter: 212 },
  // Chimera Ant, chapters 223–260 (#2146).
  { id: 'queen-shot', episode: 96, chapter: 224 },
  { id: 'battle-cantabile-prologue', episode: 96, chapter: 225 },
  { id: 'ripper-cyclotron', episode: 96, chapter: 226 },
  { id: 'dance-of-the-serpents-bite', episode: 96, chapter: 226 },
  { id: 'autopilot', episode: 96, chapter: 227 },
  { id: 'battle-cantabile-jupiter', episode: 96, chapter: 227 },
  { id: 'love-shower', episode: 97, chapter: 227 },
  { id: 'pain-packer', episode: 97, chapter: 229 },
  { id: 'rising-sun', episode: 97, chapter: 229 },
  { id: 'fleadom', episode: 100, chapter: 236 },
  { id: 'satellite-dragonflies', episode: 100, chapter: 237 },
  { id: 'super-eye', episode: 100, chapter: 237 },
  { id: 'living-dead-dolls', episode: 101, chapter: 238 },
  { id: 'perfect-plan', episode: 102, chapter: 242 },
  { id: 'gods-accomplice', episode: 102, chapter: 243 },
  { id: 'rental-pod', episode: 104, chapter: 248 },
  { id: 'scream', episode: 106, chapter: 251 },
  { id: 'inamura', episode: 107, chapter: 253 },
  { id: 'tornave', episode: 107, chapter: 253 },
  { id: 'big-wall', episode: 107, chapter: 254 },
  // Chimera Ant, chapters 261–318 (#2147).
  { id: 'dragon-dive', episode: 111, chapter: 263 },
  { id: 'terpsichora', episode: 111, chapter: 264 },
  { id: 'hundred-type-guanyin-bodhisattva', episode: 111, chapter: 264 },
  { id: 'smoky-jail', episode: 113, chapter: 270 },
  { id: 'spiritual-message', episode: 113, chapter: 270 },
  { id: 'missileman', episode: 115, chapter: 276 },
  { id: 'whirlwind', episode: 119, chapter: 281 },
  { id: 'speed-of-lightning', episode: 119, chapter: 281 },
  { id: 'beelzebub', episode: 120, chapter: 284 },
  { id: 'first-hand', episode: 122, chapter: 288 },
  { id: 'third-hand', episode: 122, chapter: 290 },
  { id: 'ninety-ninth-hand', episode: 125, chapter: 291 },
  { id: 'black-widow', episode: 124, chapter: 293 },
  { id: 'zero-hand', episode: 126, chapter: 297 },
  { id: 'wink-blue', episode: 128, chapter: 301 },
  // Election (#2096).
  { id: 'needle-people', episode: 142, chapter: 328 },
  { id: 'riders-high', episode: 142, chapter: 328 },
  // Kakin, chapters 340–370 (#2097). Cross Game and Priest Staff are shown
  // in the Election, both media; the rest in the manga alone.
  { id: 'cross-game', episode: 138, chapter: 321 },
  { id: 'priest-staff', episode: 139, chapter: 321 },
  { id: 'the-sun-and-moon', episode: 148, chapter: 351, source: 'chapter' },
  { id: 'double-face', episode: 148, chapter: 351, source: 'chapter' },
  { id: 'order-stamp', episode: 148, chapter: 352, source: 'chapter' },
  { id: 'convert-hands', episode: 148, chapter: 352, source: 'chapter' },
  { id: 'steal-chain', episode: 148, chapter: 361, source: 'chapter' },
  { id: 'stealth-dolphin', episode: 148, chapter: 361, source: 'chapter' },
  { id: 'secret-window', episode: 148, chapter: 366, source: 'chapter' },
  { id: 'little-eye', episode: 148, chapter: 361, source: 'chapter' },
  // Kakin, chapters 371–383 (#2162), all manga-only at episode 148.
  { id: 'the-touch', episode: 148, chapter: 368, source: 'chapter' },
  { id: 'hanzo-skill-4', episode: 148, chapter: 372, source: 'chapter' },
  { id: 'benjamin-baton', episode: 148, chapter: 373, source: 'chapter' },
  { id: 'cats-name', episode: 148, chapter: 373, source: 'chapter' },
  { id: 'air-blow', episode: 148, chapter: 373, source: 'chapter' },
  { id: 'magical-worm', episode: 148, chapter: 374, source: 'chapter' },
  { id: 'contagion', episode: 148, chapter: 378, source: 'chapter' },
  { id: 'predator', episode: 148, chapter: 381, source: 'chapter' },
  { id: 'stand-by-me', episode: 148, chapter: 381, source: 'chapter' },
  { id: 'culdcept', episode: 148, chapter: 382, source: 'chapter' },
  {
    id: 'grimmel-the-dissonance',
    episode: 148,
    chapter: 382,
    source: 'chapter',
  },
  { id: 'without-you', episode: 148, chapter: 383, source: 'chapter' },
  { id: 'laplace-devil', episode: 148, chapter: 385, source: 'chapter' },
  { id: 'erigeron', episode: 148, chapter: 388, source: 'chapter' },
  { id: 'bloody-mary', episode: 148, chapter: 390, source: 'chapter' },
  { id: 'body-and-soul', episode: 148, chapter: 390, source: 'chapter' },
  { id: 'biohazard', episode: 148, chapter: 390, source: 'chapter' },
  { id: 'fistful-of-weapons', episode: 148, chapter: 391, source: 'chapter' },
  { id: 'la-vie-en-rose', episode: 148, chapter: 392, source: 'chapter' },
  { id: 'sweet-home', episode: 148, chapter: 399, source: 'chapter' },
  { id: 'lsdf', episode: 148, chapter: 399, source: 'chapter' },
  { id: 'moonlight-act', episode: 148, chapter: 401, source: 'chapter' },
  { id: 'metamorphosen', episode: 148, chapter: 405, source: 'chapter' },
  { id: 'love-dial-6700', episode: 148, chapter: 406, source: 'chapter' },
  { id: 'combo-master', episode: 148, chapter: 415, source: 'chapter' },
]

const boundaries = gateCases(ABILITIES, ARCHIVE.series).map((row) => ({
  ...row,
  ability: recordIn(ARCHIVE, row.id),
}))

describe('the filed Hunter x Hunter Nen abilities', () => {
  it('pins every filed ability', () => {
    expect(
      ABILITIES.map(({ id }) => id).toSorted((a, b) => a.localeCompare(b)),
    ).toStrictEqual(
      ARCHIVE.entities
        .filter(({ kind }) => kind === 'ability')
        .map(({ id }) => id)
        .toSorted((a, b) => a.localeCompare(b)),
    )
  })

  it.each(ABILITIES)(
    'pins both dates for $id',
    ({ id, episode, chapter, source }) => {
      const ability = recordIn(ARCHIVE, id)
      expect([
        ability.revealedAtEpisode,
        ability.revealedAtChapter,
        ability.source,
      ]).toStrictEqual([episode, chapter, source])
    },
  )

  it.each(boundaries)(
    'opens $ability.id at its $unit gate ($locale)',
    ({ ability, before, locale, reached: after }) => {
      const covered = readerFor(ARCHIVE, before, locale)
      const reached = readerFor(ARCHIVE, after, locale)
      const closedPage = abilityPage(ability.id, covered)
      const closed = closedPage?.detail.slot
      const opened = abilityPage(ability.id, reached)?.detail.slot

      const listed = abilitySheet(covered).bands.flatMap(({ open }) => open)

      expect(closed?.open).toBe(false)
      expect(closed).toHaveProperty('covered.kind', 'ability')
      expect(
        Object.keys(closed?.open === false ? closed.covered : {}),
      ).toHaveLength(4)
      expect(JSON.stringify(closedPage)).not.toContain(ability.name[locale])
      expect(listed.map(({ id }) => id)).not.toContain(ability.id)
      expect(opened?.open).toBe(true)
      expect(opened).toHaveProperty('record.name', ability.name[locale])
      expect(opened).toHaveProperty(
        'record.visual.strokes',
        ARCHIVE.drawings[ability.id],
      )
    },
  )

  it.each([
    {
      id: 'pakunoda',
      before: { mode: 'episode', episode: 49 } as const,
      after: { mode: 'episode', episode: 50 } as const,
      expected: [undefined, 'unknown'],
    },
    {
      id: 'pakunoda',
      before: { mode: 'chapter', chapter: 91 } as const,
      after: { mode: 'chapter', chapter: 92 } as const,
      expected: [undefined, 'unknown'],
    },
    {
      id: 'shachmono-tocino',
      before: { mode: 'chapter', chapter: 72 } as const,
      after: { mode: 'chapter', chapter: 73 } as const,
      expected: ['unknown', 'emitter'],
    },
    {
      id: 'shachmono-tocino',
      before: { mode: 'episode', episode: 42 } as const,
      after: { mode: 'episode', episode: 43 } as const,
      expected: ['unknown', 'unknown'],
    },
  ])(
    'reveals $id’s Nen at the $after.mode pin',
    ({ id, before, after, expected }) => {
      const character = ARCHIVE.getEntity(id)
      const nen = [before, after].map((bookmark) => {
        const reader = readerFor(ARCHIVE, bookmark, 'en')
        return character === undefined ? undefined : (
            factsOf(character, reader).nen
          )
      })

      expect(character).toBeDefined()
      expect(nen).toStrictEqual(expected)
    },
  )

  it('leaves Holy Chain untyped at its first use', () => {
    const reader = readerFor(ARCHIVE, { mode: 'chapter', chapter: 84 }, 'en')
    const slot = abilityPage('holy-chain', reader)?.detail.slot

    expect(slot?.open).toBe(true)
    expect(slot).not.toHaveProperty('record.nen')
  })

  it.each(LOCALES)(
    'gates Chrollo’s use of the cloth separately (%s)',
    (locale) => {
      const usersAt = (bookmark: Bookmark): string[] => {
        const reader = readerFor(ARCHIVE, bookmark, locale)
        const slot = abilityPage('fun-fun-cloth', reader)?.detail.slot

        return slot?.open === true ? slot.record.users.map(({ id }) => id) : []
      }

      expect(usersAt({ mode: 'episode', episode: 53 })).toStrictEqual(['owl'])
      expect(usersAt({ mode: 'episode', episode: 54 })).toStrictEqual([
        'owl',
        'chrollo',
      ])
      expect(usersAt({ mode: 'chapter', chapter: 98 })).toStrictEqual(['owl'])
      expect(usersAt({ mode: 'chapter', chapter: 99 })).toStrictEqual([
        'owl',
        'chrollo',
      ])
    },
  )
})
