import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import {
  opRelationshipsPage as relationshipsPage,
  withoutDrawings,
} from '~/test/archive'
import { ONE_PIECE_LOADED } from '~/test/series'

import { relationshipsPage as filedRelationshipsPage } from './pages.server'
import { pageReader } from './reader.server'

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

describe.each(LOCALES)('Whole Cake Island verified events in %s', (locale) => {
  function pair(
    owner: string,
    target: string,
    bookmark: Bookmark,
  ): RelationshipView | undefined {
    return projected(owner, bookmark, locale).find(
      ({ person }) => person.id === target,
    )
  }

  function puddingType(bookmark: Bookmark): string | undefined {
    return pair('charlotte-pudding', 'sanji', bookmark)?.type
  }

  it('changes Katakuri’s view of Luffy only when he rejects Flampe’s interference', () => {
    const opponent = locale === 'en' ? 'Opponent' : 'Avversario'
    const respected =
      locale === 'en' ? 'Respected opponent' : 'Avversario rispettato'
    for (const [before, at] of [
      [ep(867), ep(868)],
      [ch(892), ch(893)],
    ] as const) {
      expect(pair('charlotte-katakuri', 'monkey-d-luffy', before)?.type).toBe(
        opponent,
      )
      expect(pair('charlotte-katakuri', 'monkey-d-luffy', at)?.type).toBe(
        respected,
      )
      expect(
        pair('charlotte-katakuri', 'monkey-d-luffy', at)?.history.map(
          ({ type }) => type,
        ),
      ).toStrictEqual([opponent, respected])
      expect(pair('charlotte-katakuri', 'monkey-d-luffy', before)?.type).toBe(
        opponent,
      )
    }
  })

  it('keeps Pudding’s assassination plan and farewell memory behind separate revelations', () => {
    const arranged = locale === 'en' ? 'Arranged fiancé' : 'Promesso sposo'
    const victim = locale === 'en' ? 'Intended victim' : 'Vittima designata'
    const love =
      locale === 'en' ? 'Man she falls for' : 'Uomo di cui si innamora'
    const farewell =
      locale === 'en' ?
        'Man whose farewell memory she removes'
      : 'Uomo a cui cancella il ricordo dell’addio'
    for (const [before, plot, wedding, beforeFarewell, afterFarewell] of [
      [ep(816), ep(817), ep(832), ep(876), ep(877)],
      [ch(849), ch(850), ch(862), ch(901), ch(902)],
    ] as const) {
      expect(puddingType(before)).toBe(arranged)
      expect(puddingType(plot)).toBe(victim)
      expect(puddingType(wedding)).toBe(love)
      expect(puddingType(beforeFarewell)).toBe(love)
      expect(puddingType(afterFarewell)).toBe(farewell)
      expect(pair('charlotte-pudding', 'sanji', before)?.history).toHaveLength(
        1,
      )
    }
  })

  it('keeps Stussy’s identity and betrayal separate from her CP0 colleagues', () => {
    const [colleague, former, incapacitated] =
      locale === 'en' ?
        ['CP0 colleague', 'Former CP0 colleague', 'Colleague she incapacitates']
      : ['Collega della CP0', 'Ex collega della CP0', 'Collega che neutralizza']
    for (const [before, kaku, lucci] of [
      [ep(1103), ep(1104), ep(1105)],
      [ch(1071), ch(1072), ch(1073)],
    ] as const) {
      expect(pair('stussy', 'kaku', before)?.type).toBe(colleague)
      expect(pair('stussy', 'bakkin', before)).toBeUndefined()
      expect(pair('stussy', 'kaku', kaku)?.type).toBe(incapacitated)
      expect(pair('stussy', 'rob-lucci', before)?.type).toBe(colleague)
      expect(pair('stussy', 'rob-lucci', kaku)?.type).toBe(former)
      expect(pair('stussy', 'bakkin', kaku)).toBeUndefined()
      expect(pair('stussy', 'bakkin', lucci)).toBeDefined()
      expect(pair('stussy', 'rob-lucci', lucci)?.type).toBe(incapacitated)
      expect(pair('stussy', 'bakkin', before)).toBeUndefined()
    }
  })

  it('respects existing endpoint delays independently from the earlier events', () => {
    expect(projected('raizo', ch(816), locale)).toStrictEqual([])
    expect(
      projected('raizo', ch(817), locale).map(({ person }) => person.id),
    ).toStrictEqual(['inuarashi', 'nekomamushi', 'kinemon'])
    expect(projected('raizo', ep(767), locale)).toStrictEqual([])
    expect(projected('raizo', ep(768), locale)).toHaveLength(2)
    expect(projected('raizo', ep(769), locale)).toHaveLength(3)
    expect(pair('jack', 'nekomamushi', ch(812))).toBeUndefined()
    expect(pair('jack', 'nekomamushi', ch(813))).toBeDefined()
  })

  it('preserves Weevil’s disputed parentage instead of claiming a proven father', () => {
    const claimed = locale === 'en' ? 'Claimed father' : 'Padre dichiarato'

    expect(pair('edward-weevil', 'edward-newgate', ep(751))?.type).toBe(claimed)
    expect(pair('edward-weevil', 'bakkin', ep(751))).toBeUndefined()
    expect(pair('edward-weevil', 'bakkin', ep(752))).toBeDefined()
    expect(pair('edward-weevil', 'bakkin', ch(802))).toBeDefined()
    expect(pair('edward-weevil', 'edward-newgate', ch(1150))?.type).toBe(
      claimed,
    )
  })

  it('keeps the cover-story marriage and family reunion out of anime', () => {
    const wife = locale === 'en' ? 'Wife' : 'Moglie'
    const reunited =
      locale === 'en' ? 'Daughter he reunites with' : 'Figlia che ritrova'

    expect(pair('gotti', 'lola', ch(992))).toBeUndefined()
    expect(pair('gotti', 'lola', ch(993))?.type).toBe(wife)
    expect(pair('gotti', 'lola', ep(1180))).toBeUndefined()
    expect(pair('pound', 'charlotte-chiffon', ch(990))?.type).not.toBe(reunited)
    expect(pair('pound', 'charlotte-chiffon', ch(991))?.type).toBe(reunited)
    expect(pair('pound', 'charlotte-chiffon', ep(1180))?.type).not.toBe(
      reunited,
    )
  })

  it('replaces Carrot’s selection at the succession without erasing reached history', () => {
    for (const [before, at] of [
      [ep(1082), ep(1083)],
      [ch(1055), ch(1056)],
    ] as const) {
      expect(
        projected('carrot', before, locale).map(({ person }) => person.id),
      ).toStrictEqual([
        'pedro',
        'wanda',
        'tony-tony-chopper',
        'charlotte-perospero',
      ])
      expect(
        projected('carrot', at, locale).map(({ person }) => person.id),
      ).toStrictEqual([
        'pedro',
        'wanda',
        'inuarashi',
        'nekomamushi',
        'tony-tony-chopper',
      ])
      expect(pair('carrot', 'pedro', at)?.history).toHaveLength(2)
      expect(pair('carrot', 'charlotte-perospero', at)).toBeUndefined()
      expect(projected('carrot', before, locale)).toHaveLength(4)
    }
  })

  // Chapter 882 has Niji pose as Nusstorte too, so manga readers get the card.
  it('tells Niji’s impersonation of Nusstorte to both sources', () => {
    expect(projected('charlotte-nusstorte', ep(854), locale)).toStrictEqual([])
    expect(pair('charlotte-nusstorte', 'vinsmoke-niji', ep(855))).toBeDefined()
    expect(projected('charlotte-nusstorte', ch(881), locale)).toStrictEqual([])
    expect(pair('charlotte-nusstorte', 'vinsmoke-niji', ch(882))).toBeDefined()
  })

  it('updates Im’s selection at the archived Elbaph possession and transformation', () => {
    for (const [before, possession, transformation] of [
      [ep(1178), ep(1179), ep(1180)],
      [ch(1148), ch(1149), ch(1150)],
    ] as const) {
      expect(pair('im', 'gunko', before)).toBeUndefined()
      expect(pair('im', 'gunko', possession)).toBeDefined()
      expect(pair('im', 'dorry', possession)).toBeUndefined()
      expect(
        projected('im', transformation, locale).map(({ person }) => person.id),
      ).toStrictEqual(['gunko', 'dorry', 'brogy', 'figarland-garling', 'sabo'])
      expect(pair('im', 'dorry', before)).toBeUndefined()
    }
  })

  // #2347: the two homies were filed with attacks told after their records.
  it('tells how Big Mom uses Prometheus and Napoleon only once she does', () => {
    for (const [homie, before, at, words] of [
      ['prometheus', ep(822), ep(823), /hurls|scaglia/u],
      ['prometheus', ch(854), ch(855), /hurls|scaglia/u],
      ['napoleon', ep(843), ep(844), /sword|spada/u],
      ['napoleon', ch(872), ch(873), /sword|spada/u],
    ] as const) {
      expect(pair(homie, 'charlotte-linlin', before)?.summary).not.toMatch(
        words,
      )
      expect(pair(homie, 'charlotte-linlin', at)?.summary).toMatch(words)
    }
  })

  it('shows Napoleon’s mistress to a reader with no bookmark, and Brook later', () => {
    const visitor = pageReader(ONE_PIECE_LOADED.archive, null, {
      id: 'napoleon',
      locale,
    })
    expect(
      filedRelationshipsPage('napoleon', visitor).map(
        ({ person }) => person.id,
      ),
    ).toStrictEqual(['charlotte-linlin'])

    for (const [before, at] of [
      [ep(819), ep(820)],
      [ch(853), ch(854)],
    ] as const) {
      expect(pair('napoleon', 'brook', before)).toBeUndefined()
      expect(pair('napoleon', 'brook', at)).toBeDefined()
    }
  })

  it('changes Stussy’s view of Kaku when she releases him', () => {
    const released =
      locale === 'en' ? 'Colleague she releases' : 'Collega che libera'
    for (const [before, at] of [
      [ep(1150), ep(1151)],
      [ch(1118), ch(1119)],
    ] as const) {
      expect(pair('stussy', 'kaku', before)?.type).not.toBe(released)
      expect(pair('stussy', 'kaku', at)?.type).toBe(released)
      expect(pair('stussy', 'kaku', at)?.history).toHaveLength(3)
      expect(pair('stussy', 'kaku', before)?.history).toHaveLength(2)
    }
  })
})
