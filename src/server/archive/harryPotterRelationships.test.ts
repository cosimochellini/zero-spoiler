import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import { withoutDrawings } from '~/test/archive'
import { FIFTH_CAST } from '~/test/harryPotterFifthStory'
import { FOURTH_CAST } from '~/test/harryPotterFourthStory'
import { SECOND_CAST } from '~/test/harryPotterSecondStory'
import { SIXTH_CAST } from '~/test/harryPotterSixthStory'
import { THIRD_CAST } from '~/test/harryPotterThirdStory'
import { loadedSeries } from '~/test/series'

import { relationshipsPage } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('harry-potter')

const ch = (chapter: number): Bookmark => ({ mode: 'chapter', chapter })
const ep = (episode: number): Bookmark => ({ mode: 'episode', episode })
const film = (count: number): Bookmark => ({ mode: 'film', film: count })

/** The page projection a reader at this bookmark receives. */
function projected(
  id: string,
  bookmark: Bookmark,
  locale: Locale = 'en',
): RelationshipView[] {
  return withoutDrawings(
    relationshipsPage(id, readerFor(archive, bookmark, locale)),
  )
}

const people = (owner: string, bookmark: Bookmark): string[] =>
  projected(owner, bookmark).map(({ person }) => person.id)

/** The words of an owner's whole section, history included. */
const words = (owner: string, bookmark: Bookmark, locale: Locale): string =>
  JSON.stringify(projected(owner, bookmark, locale))

/** The first story's own cast. */
const OWNERS = archive.characters
  .map(({ id }) => id)
  .filter(
    (id) =>
      !SECOND_CAST.has(id)
      && !THIRD_CAST.has(id)
      && !FOURTH_CAST.has(id)
      && !FIFTH_CAST.has(id)
      && !SIXTH_CAST.has(id),
  )

describe('Harry Potter relationship cards', () => {
  it('gives every character cards at the end of the first story', () => {
    expect(OWNERS).toHaveLength(25)

    for (const owner of OWNERS) {
      expect(projected(owner, ch(17)), owner).not.toStrictEqual([])
    }
  })

  // The show has not told these four, and no film has Peeves.
  it('gives no card to an owner its medium has not told', () => {
    for (const owner of ['filch', 'peeves', 'flitwick', 'firenze']) {
      expect(projected(owner, ep(8)), owner).toStrictEqual([])
    }

    expect(projected('peeves', film(8))).toStrictEqual([])
    expect(people('filch', film(1))).not.toContain('peeves')
    expect(people('filch', ch(9))).toContain('peeves')
  })

  it.each([
    { owner: 'harry-potter', before: ch(6), at: ch(7), person: 'ron-weasley' },
    { owner: 'harry-potter', before: ep(1), at: ep(2), person: 'ron-weasley' },
    {
      owner: 'hermione-granger',
      before: ch(10),
      at: ch(11),
      person: 'severus-snape',
    },
    { owner: 'lord-voldemort', before: ch(16), at: ch(17), person: 'quirrell' },
    { owner: 'quirrell', before: ch(16), at: ch(17), person: 'lord-voldemort' },
    { owner: 'rubeus-hagrid', before: ch(16), at: ch(17), person: 'quirrell' },
    {
      owner: 'petunia-dursley',
      before: ch(1),
      at: ch(2),
      person: 'vernon-dursley',
    },
    {
      owner: 'hermione-granger',
      before: ch(13),
      at: ch(14),
      person: 'rubeus-hagrid',
    },
    { owner: 'severus-snape', before: ch(11), at: ch(12), person: 'filch' },
    {
      owner: 'draco-malfoy',
      before: ch(8),
      at: ch(9),
      person: 'neville-longbottom',
    },
  ])(
    'opens $owner’s card on $person only once it is told, at $at',
    ({ owner, before, at, person }) => {
      expect(people(owner, before)).not.toContain(person)
      expect(people(owner, at)).toContain(person)
    },
  )

  describe.each(LOCALES)('what Quirrell hides, in %s', (locale) => {
    const quirrell = locale === 'it' ? 'Raptor' : 'Quirrell'

    it('ties him to Voldemort for no book reader before chapter 17', () => {
      expect(words('quirrell', ch(16), locale)).not.toMatch(/voldemort/iu)
      expect(words('lord-voldemort', ch(16), locale)).not.toContain(quirrell)
      expect(words('harry-potter', ch(16), locale)).not.toContain(quirrell)
      expect(words('hermione-granger', ch(16), locale)).not.toContain(quirrell)
      expect(words('rubeus-hagrid', ch(16), locale)).not.toContain(quirrell)
    })

    it('never ties him to Voldemort for a reader of the show', () => {
      expect(words('quirrell', ep(8), locale)).not.toMatch(/voldemort/iu)
      expect(words('lord-voldemort', ep(8), locale)).not.toContain(quirrell)
      expect(words('harry-potter', ep(8), locale)).not.toContain(quirrell)
    })

    it('tells a film reader once the first film is over', () => {
      expect(people('quirrell', film(1))).toContain('lord-voldemort')
      expect(words('lord-voldemort', film(1), locale)).toContain(quirrell)
    })
  })

  // Late reveals, by the last chapter whose readers must not see the words.
  it.each([
    { told: 'the Stone', last: 12, said: /Philosopher|Filosofale/u },
    {
      told: 'who the traitor is and that Snape is innocent',
      last: 16,
      said: /wrongly|a torto|protects him|lo protegge|sotto la sua protezione|traitor|traditore|serve[ds]? |serviva|turban/iu,
    },
  ])('keeps $told out of every card up to chapter $last', ({ last, said }) => {
    for (const locale of LOCALES) {
      const early = OWNERS.map((owner) => words(owner, ch(last), locale))
      const after = OWNERS.map((owner) => words(owner, ch(last + 1), locale))

      expect(early.join('\n')).not.toMatch(said)
      expect(after.join('\n')).toMatch(said)
    }
  })

  it('names Hagrid’s hooded stranger to a book reader only', () => {
    expect(people('rubeus-hagrid', ch(17))).toContain('quirrell')
    expect(people('rubeus-hagrid', film(8))).not.toContain('quirrell')
    expect(people('quirrell', film(8))).not.toContain('rubeus-hagrid')
  })

  it('sends a film reader one state per card, and no show or book stage', () => {
    for (const owner of OWNERS) {
      const cards = projected(owner, film(1))
      for (const { history, person } of cards) {
        expect(history, `${owner} on ${person.id}`).toHaveLength(1)
        expect(history[0]?.revealedAtFilm).toBe(1)
      }
    }
  })

  // The second story's late reveals. Everyone's cards are read, and a show
  // reader, whom nobody has told any of it, must never see the words.
  it.each([
    { told: 'what the monster is', last: 32, said: /Basilisk|Basilisco/u },
    { told: 'who Tom Riddle is', last: 33, said: /sixteen|sedici anni/u },
    {
      told: 'who was behind the attacks',
      last: 33,
      said: /opened the Chamber of Secrets himself|uses her to open|È stato Riddle|la usa per aprire/u,
    },
    {
      told: 'who gave Ginny the diary',
      last: 34,
      said: /hid Tom Riddle’s diary|hides Tom Riddle’s diary|nascosto il diario|nasconde il diario/u,
    },
    { told: 'that Dobby goes free', last: 34, said: /a sock|un calzino/u },
  ])('keeps $told out of every card up to chapter $last', (secret) => {
    const everyone = archive.characters.map(({ id }) => id)
    const all = (bookmark: Bookmark, locale: Locale): string =>
      everyone.map((owner) => words(owner, bookmark, locale)).join('\n')

    for (const locale of LOCALES) {
      expect(all(ch(secret.last), locale)).not.toMatch(secret.said)
      expect(all(ch(secret.last + 1), locale)).toMatch(secret.said)
      expect(all(film(1), locale)).not.toMatch(secret.said)
      expect(all(film(2), locale)).toMatch(secret.said)
      expect(all(ep(8), locale)).not.toMatch(secret.said)
    }
  })

  it('ties Tom Riddle to Lord Voldemort only from chapter 34', () => {
    expect(people('tom-riddle', ch(33))).not.toContain('lord-voldemort')
    expect(people('lord-voldemort', ch(33))).not.toContain('tom-riddle')
    expect(people('tom-riddle', ch(34))).toContain('lord-voldemort')
    expect(people('lord-voldemort', ch(34))).toContain('tom-riddle')
    expect(people('tom-riddle', film(1))).toStrictEqual([])
    expect(people('tom-riddle', film(2))).toContain('lord-voldemort')
  })

  it.each([ch(17), ep(8), film(1), ch(35), film(2)])(
    'gives every stage of a card a key of its own at %j',
    (bookmark) => {
      const cards = OWNERS.flatMap((owner) => projected(owner, bookmark))

      for (const { history } of cards) {
        const keys = new Set(history.map(({ key }) => key))

        expect(keys.size).toBe(history.length)
      }
    },
  )
})
