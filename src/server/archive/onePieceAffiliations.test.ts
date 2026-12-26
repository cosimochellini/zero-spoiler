import { describe, expect, it } from 'vitest'

import type { Entity } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import type { Faction } from '~/lib/view/faction'
import { loadedSeries } from '~/test/series'

import { readerFor } from './reader.server'

const { archive } = loadedSeries('one-piece')

const UNITS = ['episode', 'chapter'] as const

/**
 * An affiliation step moved to the scene that tells it: its record, its pair,
 * the English line before it (`undefined` for none) and from it. A step on
 * its record's own chapter opens the record for a chapter reader, who sees
 * nothing before it.
 */
type Moved = [
  id: string,
  episode: number,
  chapter: number,
  from: string | undefined,
  to: string,
  onRecordChapter?: true,
]

// The Dressrosa saga's own are in `./dressrosaAffiliations.test` (#2016).
const MOVED: Moved[] = [
  // #2279: Spoil names the Victims’ Association; the two are pirates before.
  [
    'risky-brothers',
    375,
    483,
    'Rolling Pirates',
    'Rolling Pirates; Thriller Bark Victims’ Association',
  ],
  // #983: ch 608, the waitresses' dormitory; ep 529, her boss at the café.
  [
    'camie',
    529,
    608,
    'Staff at her friend Hatchan’s takoyaki stand',
    'Mermaid Café, Fish-Man Island',
  ],
  // #980: the steps filed later than their scene, or (Smoker, Tashigi)
  // earlier, at a promotion Smoker refused in ch 212.
  ['smoker', 324, 439, 'Marines, captain', 'Marines, commodore'],
  [
    'tashigi',
    324,
    439,
    'Marines, sergeant major under Smoker',
    'Marines, ensign',
  ],
  [
    'wapol',
    89,
    151,
    'King of Drum, in exile; Bliking Pirates, captain',
    'Deposed',
  ],
  // #2151: Krieg tells Zeff's past at ch 48 / ep 23. Jango enlists in the
  // cover of ch 172 and is first seen a Marine in ep 128, one entry each.
  [
    'zeff',
    23,
    48,
    'Baratie, owner and head chef',
    'Former pirate captain, now a chef',
  ],
  ['jango', 128, 172, 'Black Cat Pirates', 'Marines'],
  ['mr-3', 512, 593, 'Former Baroque Works officer agent', 'Buggy’s crew'],
  [
    'marco',
    890,
    909,
    'Whitebeard Pirates, acting captain',
    'Doctor on Whitebeard’s home island',
  ],
  [
    'kohza',
    127,
    211,
    'Rebel army of Alabasta, leader',
    'Rebel army of Alabasta, former leader',
  ],
  ['kaku', 244, 345, 'Galley-La Company, foreman of Dock One', 'Cipher Pol 9'],
  [
    'rob-lucci',
    244,
    345,
    'Galley-La Company, foreman of Dock One',
    'Cipher Pol 9',
  ],
  [
    'kalifa',
    244,
    345,
    'Galley-La Company, Iceburg’s secretary',
    'Cipher Pol 9',
  ],
  ['blueno', 244, 345, 'Blueno’s Bar, barkeeper', 'Cipher Pol 9'],
  [
    'hattori',
    244,
    345,
    'Rob Lucci, pigeon',
    'Cipher Pol 9, Rob Lucci’s pigeon',
  ],
  ['spandam', 250, 360, 'Cipher Pol No. 5', 'Cipher Pol 9, chief', true],
  // No demotion: still chief until Cipher Pol 0.
  ['spandam', 746, 801, 'Cipher Pol 9, chief', 'Cipher Pol 0'],
  ['nero', 262, 373, 'Cipher Pol 9', 'Former Cipher Pol 9 agent, expelled'],
  [
    'oimo-and-kashi',
    271,
    385,
    'Enies Lobby, gatekeepers under the World Government',
    'Giant Warrior Pirates, freed',
    true,
  ],
  [
    'franky',
    322,
    437,
    'Franky Family, boss; once Tom’s apprentice',
    'Straw Hat Pirates',
  ],
  [
    'shiryu',
    452,
    549,
    'Impel Down, former head jailer, imprisoned',
    'Blackbeard Pirates',
  ],
  ['jinbe', 466, 557, 'Seven Warlords of the Sea', 'Former Warlord'],
  [
    'jinbe',
    980,
    976,
    'Former captain of the Sun Pirates; former Warlord',
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'wadatsumi',
    790,
    830,
    'Flying Pirates, Vander Decken’s underling; banished from Fish-Man Island',
    'Sun Pirates',
  ],
  [
    'aladine',
    790,
    830,
    'Sun Pirates, doctor',
    'Sun Pirates, vice captain, under Big Mom',
  ],
  [
    'x-drake',
    957,
    956,
    'Beasts Pirates, Tobiroppo; Drake Pirates, captain',
    'Marines, SWORD captain',
  ],
  ['t-bone', 1116, 1082, 'Marines, captain', 'Marines, vice admiral'],
  ['jabra', 1117, 1083, 'Cipher Pol 9', 'Cipher Pol 0'],
  ['kumadori', 1117, 1083, 'Cipher Pol 9', 'Cipher Pol 0'],
  ['fukurou', 1117, 1083, 'Cipher Pol 9', 'Cipher Pol 0'],
  // #1196: the rank of governor-general is told at ch 922 p.10, ep 913, not
  // at the crew's debut.
  [
    'kaido',
    913,
    922,
    'Beasts Pirates; Emperor',
    'Beasts Pirates, governor-general; Emperor',
  ],
  [
    'kaido',
    1080,
    1053,
    'Beasts Pirates, governor-general; Emperor; once of the Rocks Pirates',
    'Beasts Pirates, governor-general; fell at Wano; once of the Rocks Pirates',
  ],
  // #2006: Shinobu names his family; Moria's officers gather as his crew.
  [
    'kurozumi-orochi',
    931,
    935,
    'Shogun of Wano',
    'Shogun of Wano; Kurozumi family',
  ],
  ['kurozumi-orochi', 1078, 1051, 'Shogun of Wano; Kurozumi family', 'Deposed'],
  ['perona', 349, 455, 'Thriller Bark', 'Thriller Bark Pirates'],
  [
    'absalom',
    349,
    455,
    'Thriller Bark, general of the zombie soldiers',
    'Thriller Bark Pirates, general of the zombie soldiers',
  ],
  // #2243: Miss Wednesday's duck at 65, Vivi's once she is (ch 114, ep 67),
  // and captain of Alabasta's duck squad at "Captain Karoo", ch 183 p. 13,
  // ep 113.
  ['karoo', 67, 114, 'Miss Wednesday’s mount', 'Vivi’s mount', true],
  [
    'karoo',
    113,
    183,
    'Vivi’s mount',
    'Vivi’s mount; Alabasta’s Super Spot-Billed Duck Squad, captain',
  ],
  // #1682: she opens on the beach, ep 893 / ch 911, as a girl of Kuri;
  // Hitetsu names Amigasa Village at ch 912, ep 894.
  ['tama', 893, 911, undefined, 'Kuri, Wano', true],
  ['tama', 894, 912, 'Kuri, Wano', 'Kuri, Wano, a child of Amigasa Village'],
  [
    'tama',
    1083,
    1056,
    'Kuri, Wano, a child of Amigasa Village; Ninja-Pirate-Mink-Samurai Alliance',
    'Kozuki retainers, apprentice',
  ],
  // #2008: the alliance of Wano, and the end of Doflamingo's crew.
  [
    'roronoa-zoro',
    772,
    820,
    'Straw Hat Pirates',
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'roronoa-zoro',
    1083,
    1056,
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
    'Straw Hat Pirates',
  ],
  [
    'nami',
    772,
    820,
    'Straw Hat Pirates',
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'nami',
    1083,
    1056,
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
    'Straw Hat Pirates',
  ],
  [
    'usopp',
    772,
    820,
    'Straw Hat Pirates',
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'usopp',
    1083,
    1056,
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
    'Straw Hat Pirates',
  ],
  [
    'tony-tony-chopper',
    772,
    820,
    'Straw Hat Pirates',
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'tony-tony-chopper',
    1083,
    1056,
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
    'Straw Hat Pirates',
  ],
  [
    'nico-robin',
    772,
    820,
    'Straw Hat Pirates',
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'nico-robin',
    1083,
    1056,
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
    'Straw Hat Pirates',
  ],
  [
    'franky',
    772,
    820,
    'Straw Hat Pirates',
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'franky',
    1083,
    1056,
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
    'Straw Hat Pirates',
  ],
  [
    'brook',
    772,
    820,
    'Straw Hat Pirates',
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'brook',
    1083,
    1056,
    'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
    'Straw Hat Pirates',
  ],
  [
    'sanji',
    996,
    987,
    'Straw Hat Pirates; born a Vinsmoke, disowned by his father',
    'Straw Hat Pirates; born a Vinsmoke, disowned by his father; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'sanji',
    1083,
    1056,
    'Straw Hat Pirates; born a Vinsmoke, disowned by his father; Ninja-Pirate-Mink-Samurai Alliance',
    'Straw Hat Pirates; born a Vinsmoke, disowned by his father',
  ],
  [
    'trafalgar-law',
    772,
    820,
    'Former Warlord; Heart Pirates; as a boy he got away from the Donquixote Pirates',
    'Former Warlord; Heart Pirates; as a boy he got away from the Donquixote Pirates; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'trafalgar-law',
    1083,
    1056,
    'Former Warlord; Heart Pirates; as a boy he got away from the Donquixote Pirates; Ninja-Pirate-Mink-Samurai Alliance',
    'Former Warlord; Heart Pirates; as a boy he got away from the Donquixote Pirates',
  ],
  [
    'bepo',
    772,
    820,
    'Heart Pirates, member',
    'Heart Pirates, member; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'bepo',
    1083,
    1056,
    'Heart Pirates, member; Ninja-Pirate-Mink-Samurai Alliance',
    'Heart Pirates, member',
  ],
  [
    'jean-bart',
    772,
    820,
    'Heart Pirates, member',
    'Heart Pirates, member; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'jean-bart',
    1083,
    1056,
    'Heart Pirates, member; Ninja-Pirate-Mink-Samurai Alliance',
    'Heart Pirates, member',
  ],
  [
    'momonosuke',
    772,
    820,
    'Kozuki Momonosuke, heir of Wano',
    'Kozuki Momonosuke, heir of Wano; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'momonosuke',
    1083,
    1056,
    'Kozuki Momonosuke, heir of Wano; Ninja-Pirate-Mink-Samurai Alliance',
    'Kozuki Momonosuke, heir of Wano',
  ],
  [
    'marco',
    992,
    984,
    'Doctor on Whitebeard’s home island',
    'Doctor on Whitebeard’s home island; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'marco',
    1083,
    1056,
    'Doctor on Whitebeard’s home island; Ninja-Pirate-Mink-Samurai Alliance',
    'Doctor on Whitebeard’s home island',
  ],
  [
    'x-drake',
    1002,
    991,
    'Marines, SWORD captain',
    'Marines, SWORD captain; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'x-drake',
    1083,
    1056,
    'Marines, SWORD captain; Ninja-Pirate-Mink-Samurai Alliance',
    'Marines, SWORD captain',
  ],
  [
    'tama',
    1077,
    1050,
    'Kuri, Wano, a child of Amigasa Village',
    'Kuri, Wano, a child of Amigasa Village; Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'yamato',
    1083,
    1056,
    'Ninja-Pirate-Mink-Samurai Alliance',
    'None: once of the Ninja-Pirate-Mink-Samurai Alliance',
  ],
  [
    'buffalo',
    736,
    793,
    'Donquixote Pirates, combatant',
    'Once of the Donquixote Pirates, under arrest',
  ],
  [
    'trebol',
    736,
    793,
    'Donquixote Pirates, elite officer',
    'Once an elite officer of the Donquixote Pirates, under arrest',
  ],
  [
    'pica',
    736,
    793,
    'Donquixote Pirates, elite officer',
    'Once an elite officer of the Donquixote Pirates, under arrest',
  ],
  [
    'diamante',
    736,
    793,
    'Donquixote Pirates, elite officer; colosseum hero',
    'Once an elite officer of the Donquixote Pirates, under arrest',
  ],
  [
    'sugar',
    736,
    793,
    'Donquixote Pirates, Trebol Army officer',
    'Once an officer of the Donquixote Pirates, under arrest',
  ],
  [
    'jora',
    736,
    793,
    'Donquixote Pirates, Trebol Army officer',
    'Once an officer of the Donquixote Pirates, under arrest',
  ],
  [
    'senor-pink',
    736,
    793,
    'Donquixote Pirates, Diamante Army officer',
    'Once an officer of the Donquixote Pirates, under arrest',
  ],
  [
    'machvise',
    736,
    793,
    'Donquixote Pirates, Diamante Army officer',
    'Once an officer of the Donquixote Pirates, under arrest',
  ],
  [
    'gladius',
    736,
    793,
    'Donquixote Pirates, Pica Army officer',
    'Once an officer of the Donquixote Pirates, under arrest',
  ],
  // #1091: the steps the crews' seats on the power page stand on.
  [
    'monkey-d-luffy',
    3,
    6,
    'Captain of a crew that does not exist yet',
    'Straw Hat Pirates',
  ],
  [
    'roronoa-zoro',
    3,
    6,
    'Pirate hunter on his own account',
    'Straw Hat Pirates',
  ],
  ['nami', 44, 95, 'On her own, against Arlong', 'Straw Hat Pirates'],
  [
    'tony-tony-chopper',
    90,
    152,
    'Doctor Kureha’s assistant',
    'Straw Hat Pirates',
  ],
  ['usopp', 17, 41, 'Usopp Pirates, captain', 'Straw Hat Pirates'],
  ['usopp', 235, 331, 'Straw Hat Pirates', 'Left the Straw Hat Pirates'],
  [
    'nico-robin',
    240,
    340,
    'Straw Hat Pirates; once vice-president of Baroque Works',
    'Left the Straw Hat Pirates',
  ],
  [
    'nico-robin',
    278,
    398,
    'Left the Straw Hat Pirates; once a scholar of Ohara',
    'Straw Hat Pirates',
  ],
  ['usopp', 323, 438, 'Left the Straw Hat Pirates', 'Straw Hat Pirates'],
  ['brook', 381, 489, 'Rumbar Pirates, once', 'Straw Hat Pirates'],
  [
    'portgas-d-ace',
    95,
    159,
    undefined,
    'Whitebeard Pirates, second division commander',
    true,
  ],
  [
    'marco',
    316,
    434,
    undefined,
    'Whitebeard Pirates, first division commander',
    true,
  ],
  [
    'jesus-burgess',
    634,
    704,
    'Blackbeard Pirates, helmsman and champion',
    'Blackbeard Pirates, first ship captain',
  ],
  [
    'shiryu',
    752,
    803,
    'Blackbeard Pirates',
    'Blackbeard Pirates, second ship captain',
  ],
  [
    'laffitte',
    752,
    803,
    'Blackbeard Pirates; former West Blue sheriff',
    'Blackbeard Pirates, fifth ship captain',
  ],
  [
    'kuzan',
    1114,
    1081,
    'Blackbeard Pirates',
    'Blackbeard Pirates, Titanic Captain',
  ],
  [
    'avalo-pizarro',
    917,
    925,
    'Blackbeard Pirates; former prisoner of Impel Down level 6',
    'Blackbeard Pirates, ship captain',
  ],
  // #2228: the Udon mine, taken by Luffy's alliance in ch 949 / ep 949; the
  // call to Blackbeard from Devon's ship, ch 1122 p. 4-5 / ep 1153.
  [
    'caribou',
    919,
    926,
    'Caribou Pirates, captain',
    'Caribou Pirates, captain; prisoner in the Udon mine',
  ],
  [
    'caribou',
    949,
    949,
    'Caribou Pirates, captain; prisoner in the Udon mine',
    'Caribou Pirates, captain',
  ],
  [
    'caribou',
    1153,
    1122,
    'Caribou Pirates, captain',
    'Caribou Pirates, captain, taken aboard by the Blackbeard Pirates',
  ],
  // #2228: home from the Reverie, ch 956 p. 2-4 / ep 957.
  [
    'shirahoshi',
    957,
    956,
    'Ryugu Kingdom, princess, at the Reverie',
    'Ryugu Kingdom, princess',
  ],
  // #2329: his crew is named in ch 487 p. 2 / ep 379.
  [
    'brook',
    379,
    487,
    'None: once a pirate, the last of his crew',
    'Rumbar Pirates, once',
  ],
  // #2329: the attack "led by Wyper", ch 251; inferred for ep 165.
  ['wyper', 165, 251, 'Shandia warriors', 'Shandia warriors, leader'],
]

const CASES = MOVED.flatMap(([id, episode, chapter, from, to, onRecord]) =>
  UNITS.map((unit) => ({
    id,
    unit,
    gate: unit === 'episode' ? episode : chapter,
    from: unit === 'chapter' && onRecord ? undefined : from,
    to,
  })),
)

/** A faction a moved step joins (or, `false`, leaves) at its pair. */
const FACTIONS: [
  id: string,
  faction: Faction,
  joins: boolean,
  episode: number,
  chapter: number,
][] = [
  ['momonosuke', 'kozuki-family', true, 768, 817],
  ['mr-3', 'buggy-pirates', true, 512, 593],
  ['kaku', 'cp9', true, 244, 345],
  ['jabra', 'cp9', false, 1117, 1083],
  ['jabra', 'cp0', true, 1117, 1083],
  ['kumadori', 'cp9', false, 1117, 1083],
  ['kumadori', 'cp0', true, 1117, 1083],
  ['fukurou', 'cp9', false, 1117, 1083],
  ['fukurou', 'cp0', true, 1117, 1083],
  ['shiryu', 'blackbeard-pirates', true, 452, 549],
  ['bartolomeo', 'straw-hat-grand-fleet', true, 745, 800],
  ['x-drake', 'marines', true, 957, 956],
  ['kanjuro', 'nine-red-scabbards', true, 936, 939],
  ['kaido', 'emperors', false, 1080, 1053],
  ['charlotte-linlin', 'emperors', false, 1080, 1053],
  ['marco', 'whitebeard-pirates', false, 890, 909],
  ['baby-5', 'donquixote-pirates', false, 710, 771],
  ['violet', 'donquixote-pirates', false, 660, 728],
  ['leo', 'straw-hat-grand-fleet', true, 745, 800],
  ['nico-robin', 'straw-hat-pirates', false, 240, 340],
  ['nico-robin', 'straw-hat-pirates', true, 278, 398],
]

const FACTION_CASES = FACTIONS.flatMap(
  ([id, faction, joins, episode, chapter]) =>
    UNITS.map((unit) => ({
      id,
      faction,
      joins,
      unit,
      gate: unit === 'episode' ? episode : chapter,
    })),
)

function entityOf(id: string): Entity {
  const entity = archive.getEntity(id)
  if (entity === undefined) {
    throw new Error(`Missing One Piece record: ${id}`)
  }

  return entity
}

function bookmark(unit: (typeof UNITS)[number], count: number): Bookmark {
  return unit === 'episode' ?
      { mode: 'episode', episode: count }
    : { mode: 'chapter', chapter: count }
}

function affiliationAt(id: string, at: Bookmark): string | undefined {
  return archive.latestOf(
    readerFor(archive, at, 'en'),
    entityOf(id),
    'affiliation',
  )?.en
}

/** A record's factions, which the fruit album groups its fruit by. */
function inFaction(id: string, faction: Faction, at: Bookmark): boolean {
  const r = readerFor(archive, at, 'en')
  return r.archive.factionsOf(r, entityOf(id))?.includes(faction) ?? false
}

/** Kaido's affiliation line in one language at a bookmark. */
function kaidoLineAt(at: Bookmark, locale: 'en' | 'it'): string | undefined {
  return archive.latestOf(
    readerFor(archive, at, locale),
    entityOf('kaido'),
    'affiliation',
  )?.[locale]
}

describe('Kaido’s rank', () => {
  it.each([
    ['episode', 913],
    ['chapter', 922],
  ] as const)(
    'is told from %s %i, in both languages, not before',
    (unit, gate) => {
      expect(kaidoLineAt(bookmark(unit, gate - 1), 'en')).toBe(
        'Beasts Pirates; Emperor',
      )
      expect(kaidoLineAt(bookmark(unit, gate - 1), 'it')).toBe(
        'Pirati delle Cento Bestie; Imperatore',
      )
      expect(kaidoLineAt(bookmark(unit, gate), 'en')).toBe(
        'Beasts Pirates, governor-general; Emperor',
      )
      expect(kaidoLineAt(bookmark(unit, gate), 'it')).toBe(
        'Pirati delle Cento Bestie, governatore generale; Imperatore',
      )
    },
  )
})

describe('One Piece affiliations moved to the scene that tells them', () => {
  it.each(CASES)(
    'gives $id the new affiliation from $unit $gate, not before',
    ({ from, gate, id, to, unit }) => {
      expect(affiliationAt(id, bookmark(unit, gate - 1))).toBe(from)
      expect(affiliationAt(id, bookmark(unit, gate))).toBe(to)
    },
  )

  it.each(FACTION_CASES)(
    'moves $id’s $faction faction to $unit $gate',
    ({ faction, gate, id, joins, unit }) => {
      expect(inFaction(id, faction, bookmark(unit, gate - 1))).toBe(!joins)
      expect(inFaction(id, faction, bookmark(unit, gate))).toBe(joins)
    },
  )

  // Blackbeard only agrees to hear him out: aboard, not one of the crew.
  it.each([
    ['episode', 1153],
    ['chapter', 1122],
  ] as const)(
    'keeps Caribou out of the Blackbeard Pirates from %s %i',
    (unit, gate) => {
      const at = bookmark(unit, gate)

      expect(inFaction('caribou', 'blackbeard-pirates', at)).toBe(false)
      expect(inFaction('caribou', 'caribou-pirates', at)).toBe(true)
    },
  )
})
