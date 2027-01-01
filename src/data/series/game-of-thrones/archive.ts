import { sagaArchive } from '~/data/sagaArchive'
import { aroundGates, gatesOf, sweepOf } from '~/data/sweep'
import type { Entity, SeriesArchive } from '~/data/types'
import { GAME_OF_THRONES_SERIES as SERIES } from '~/lib/progress/series'

import { DRAWINGS, REDRAWINGS } from './art'
import {
  thronesPointOf,
  thronesRegionsFor,
  thronesRegionShapesFor,
} from './map'
import { BODIES } from './power'
import { SEASON_1_PLACES } from './records/season-1'
import { SEASON_2_PLACES } from './records/season-2'
import { SEASON_3_PLACES } from './records/season-3'
import { SEASON_4_PLACES } from './records/season-4'
import { SEASON_5_PLACES } from './records/season-5'
import { SEASON_6_PLACES } from './records/season-6'
import { SEASON_7_PLACES } from './records/season-7'
import { SEASON_8_PLACES } from './records/season-8'
import { sagas as seasons } from './sagas'

/**
 * Game of Thrones' archive: its seasons, the first season's main cast
 * (#852), its other recurring characters (#1006, …) and its places (#853). A season with no record has nothing to
 * head, shelve or sweep, so the engine reads only the seasons that file one.
 * Each season's heading opens at the season's first episode in the show's
 * table (`Saga.headingEpisode`), as its page does (#2002): records an earlier
 * module files can debut in a season's first episode before the season's
 * own first record does, as three do in season 5's (#2065).
 */
const sagas: (typeof seasons)[number][] = []
for (const [at, season] of seasons.entries()) {
  const first = SERIES.seasons.find(({ number }) => number === at + 1)?.first
  if (first === undefined) {
    throw new Error(`${season.name.en} is no season of the show's table`)
  }
  if (season.entries.length > 0) {
    sagas.push({ ...season, headingEpisode: first })
  }
}

/**
 * The drawings, less the heading drawing of a season with no record yet.
 * Seasons 4 to 8 drew their landmarks before their first records (#1740,
 * #1835, #1938, #2356); no reader can reach a heading the archive does not
 * hold, so each stays out until its season files one.
 */
const unfiled = new Set<string>()
for (const { entries, heading } of seasons) {
  if (heading !== undefined && entries.length === 0) {
    unfiled.add(heading.id)
  }
}
const drawings = Object.fromEntries(
  Object.entries(DRAWINGS).filter(([id]) => !unfiled.has(id)),
)

/** The cast at the head of the landing chart and the featured row. */
const LEADS = [
  'eddard-stark',
  'jon-snow',
  'daenerys-targaryen',
  'tyrion-lannister',
  'arya-stark',
]

/**
 * Each season's cast row, by its heading's id. An empty row stays out of the
 * archive: a season with no record yet has no heading to key it. A filled
 * row is kept whatever its key, so the leads test catches a wrong one.
 */
const LEADS_BY_SEASON: Record<string, string[]> = {
  // The first stage's cast row (#2075): the five featured characters, then
  // whoever else carries a storyline, the twelve with the most stories of
  // their own in the season, both media counted.
  'season-1': [
    ...LEADS,
    // Winterfell and Robb's war: the lady of the house, her eldest son, and
    // the boy who sees too much.
    'catelyn-stark',
    'robb-stark',
    'bran-stark',
    // King's Landing: Eddard's elder daughter, the queen, and the prince
    // Sansa is promised to.
    'sansa-stark',
    'cersei-lannister',
    'joffrey-baratheon',
    // Essos: the exiled knight at Daenerys's side.
    'jorah-mormont',
  ],
  // The second stage's cast row (#1455): its filing children add each lead
  // as they file it. King's Landing and the Blackwater (#1463): the acting
  // Hand and the queen regent. The Wall and beyond (#1467): Jon Snow. Essos
  // and Qarth (#1468): Daenerys.
  'season-2': [
    'tyrion-lannister',
    'cersei-lannister',
    'stannis-baratheon',
    'davos-seaworth',
    'theon-greyjoy',
    'jon-snow',
    'daenerys-targaryen',
  ],
  // The third stage's cast row (#1626): its filing children (#1634–#1641)
  // add each lead as they file it. Essos (#1639): Daenerys. King's Landing
  // (#1634): the master of coin, his bride and the Tyrells' grandmother. Robb's
  // war and the Riverlands (#1635): the King in the North and his mother. The
  // Wall and beyond (#1638): Jon Snow and the King-Beyond-the-Wall. Arya, the
  // Brotherhood and the Hound (#1636): the outlaws' captive, their leader and
  // the Hound. Jaime, Brienne and Harrenhal (#1637): the Kingslayer and the
  // woman who guards him. Dragonstone (#1640): Davos. Bran's road and Theon
  // (#1641): Bran and Theon.
  'season-3': [
    'daenerys-targaryen',
    'tyrion-lannister',
    'sansa-stark',
    'olenna-tyrell',
    'robb-stark',
    'catelyn-stark',
    'jon-snow',
    'mance-rayder',
    'arya-stark',
    'beric-dondarrion',
    'sandor-clegane',
    'jaime-lannister',
    'brienne-of-tarth',
    'davos-seaworth',
    'bran-stark',
    'theon-greyjoy',
  ],
  // The fourth stage's cast row (#1739): its filing children (#1742) add
  // each lead as they file it. King's Landing (#1747): the accused, his
  // accuser and the judge who presides at his trial. The Eyrie (#1749): the
  // girl who flees the capital and the man who hides her in the Vale. The
  // other groups add their own commented blocks below.
  // Wall and beyond (#1752): the brother who holds the Wall, the king who
  // attacks it, and the boy who reaches the cave beyond it.
  'season-4': [
    'tyrion-lannister',
    'cersei-lannister',
    'tywin-lannister',
    // Dorne's visitors (#1748).
    'oberyn-martell',
    'gregor-clegane',
    // The Eyrie (#1749).
    'sansa-stark',
    'petyr-baelish',
    // Arya and the Hound (#1750).
    'arya-stark',
    'sandor-clegane',
    // Brienne, Pod and Jaime's road (#1751).
    'jaime-lannister',
    'brienne-of-tarth',
    'podrick-payne',
    // The Wall and beyond (#1752).
    'jon-snow',
    'mance-rayder',
    'bran-stark',
    // The Dreadfort (#1753).
    'ramsay-snow',
    'theon-greyjoy',
    // Essos and Meereen (#1754): the queen who stays to rule the city she
    // took, and the knight she banishes from it.
    'daenerys-targaryen',
    'jorah-mormont',
  ],
  // The fifth stage's cast row (#1834): its filing children (#1837) add
  // each lead as they file it. King's Landing (#1842): the queen regent,
  // the septon who turns the Faith against her, and the young queen she
  // schemes against. Dorne (#1843): the prince who will not go to war, his
  // daughter who plots in the books, and his brother's paramour who seeks
  // vengeance in the show. Braavos (#1844): Arya at the temple, the man who
  // wears Jaqen's face there, and the girl who serves beside her.
  // Winterfell (#1846): Sansa brought there to wed the Bolton heir, the
  // bridegroom, and the servant who gives her away.
  'season-5': [
    'cersei-lannister',
    'high-sparrow',
    'margaery-tyrell',
    'doran-martell',
    'arianne-martell',
    'ellaria-sand',
    'arya-stark',
    'jaqen-hghar',
    'waif',
    'sansa-stark',
    'ramsay-snow',
    'theon-greyjoy',
    // Meereen (#1847): the queen ruling the city, the nobleman she agrees
    // to marry, and the commander of her Unsullied.
    'daenerys-targaryen',
    'hizdahr-zo-loraq',
    'grey-worm',
    // The Wall (#1845): the Lord Commander, the brother he sends to the
    // Citadel, and the steward who turns on him.
    'jon-snow',
    'samwell-tarly',
    'olly',
    // Tyrion and Varys's road (#1848): the fugitive bound for Daenerys, the
    // former master of whisperers who sets him on the way, and the banished
    // knight who takes him captive.
    'tyrion-lannister',
    'varys',
    'jorah-mormont',
    // The Riverlands and the Iron Islands (#1849): the knight who searches
    // the riverlands for Sansa, the Lord Commander the books send to end the
    // siege of Riverrun, and the captain the kingsmoot chooses.
    'brienne-of-tarth',
    'jaime-lannister',
    'euron-greyjoy',
  ],
  // The sixth stage's cast row (#1937): its filing children (#1940) add
  // each lead as they file it.
  'season-6': [
    // King's Landing (#1945): the queen facing the Faith's trial, the king
    // the Faith wins over, and the septa who guards its prisoners.
    'cersei-lannister',
    'tommen-baratheon',
    'unella',
    // The Wall (#1947): the Lord Commander the show brings back, the priestess
    // who does it, and the heir who flees to Castle Black in the books.
    'jon-snow',
    'melisandre',
    'alys-karstark',
    // Braavos (#1953): the girl in training at the temple, the servant who
    // trains her in the books, and the actress the show sends her to kill.
    'arya-stark',
    'waif',
    'lady-crane',
    // Winterfell and the North (#1949): the sister who takes back her home,
    // the lord who holds it against her, the girl who rules Bear Island in
    // the show, and the widow who rules Barrowton in the books.
    'sansa-stark',
    'ramsay-snow',
    'lyanna-mormont',
    'barbrey-dustin',
    // Beyond the Wall (#1951): the boy who learns the greenseer's sight,
    // and the leader of the dead who comes for him.
    'bran-stark',
    'night-king',
    // Meereen and the Dothraki (#1955): the queen the Dothraki take and
    // who returns at their head, her adviser who keeps the city, the khal
    // who takes her in the show, and the prince of Dorne who comes to wed
    // her in the books.
    'daenerys-targaryen',
    'tyrion-lannister',
    'moro',
    'quentyn-martell',
    // Tyrion's road (#1957), the books' alone: the captain of the party that
    // takes him down the Rhoyne, and the young man in that party's charge.
    'griff',
    'young-griff',
    // The Riverlands and the Iron Islands (#1959): the commander sent to
    // retake Riverrun, the uncle who holds it, the daughter who claims her
    // father's throne, and her uncle, who claims it against her.
    'jaime-lannister',
    'brynden-tully',
    'asha-greyjoy',
    'euron-greyjoy',
    // Dorne and the Reach (#1961): the woman who takes Dorne in the show, the
    // prince who plans in secret in the books, the brother of the Watch who
    // reaches the Citadel in the show, and the Tyrells' matriarch.
    'ellaria-sand',
    'doran-martell',
    'samwell-tarly',
    'olenna-tyrell',
  ],
  // The seventh stage's cast row (#2548): its filing children (#2552) add
  // each lead as they file it.
  'season-7': [
    // Winterfell and the North (#2561): the sister who rules the North while
    // Jon is away, the sister and the brother who come home, and the lord
    // they put on trial. Season 7's Dragonstone stories (#2765) name the
    // three Starks, so only Petyr is still waived in `coverage.json`'s
    // `leadsNamed`, until the North's stories (#2767) name him.
    'sansa-stark',
    'arya-stark',
    'bran-stark',
    'petyr-baelish',
    // The war in the south (#2570): the ironborn princess and the Dornish
    // lady whose fleet Euron takes, the lady of Highgarden, and the lord who
    // turns from the Tyrells to the Lannisters. Season 7's Dragonstone
    // (#2765) and King's Landing (#2766) stories name all four, so none is
    // waived in `coverage.json`'s `leadsNamed`.
    'asha-greyjoy',
    'ellaria-sand',
    'olenna-tyrell',
    'randyll-tarly',
  ],
  // The eighth stage's cast row (#2631), added with its first record
  // (#2647). Until #2763 writes season 8's chronicles, each lead is waived in
  // `coverage.json`'s `leadsNamed`, but Jaime, Cersei, Varys and Tyrion, whom a
  // chapter-344 story already names.
  'season-8': [
    // Winterfell before the battle (#2639): the two claimants to the throne,
    // and the knight on trial and the knight he makes.
    'jon-snow',
    'daenerys-targaryen',
    'jaime-lannister',
    'brienne-of-tarth',
    // The Long Night (#2643): the girl who kills the Night King, and him.
    'arya-stark',
    'night-king',
    // King's Landing (#2647): the queen on the throne and the king of the
    // Iron Islands at her side.
    'cersei-lannister',
    'euron-greyjoy',
    // The road south and the fall (#2651): the master of whisperers and the
    // queen's adviser; a chapter-344 story already names Varys. Jaime, whose
    // return the group also tells, is Winterfell's lead (#2639).
    'varys',
    'missandei',
    // The aftermath (#2655): the king the Dragonpit council chooses, the
    // Hand he names, and the queen of the independent North.
    'bran-stark',
    'tyrion-lannister',
    'sansa-stark',
  ],
}

const { core } = sagaArchive({
  featured: LEADS,
  placeDossiers: {
    ...SEASON_1_PLACES,
    ...SEASON_2_PLACES,
    ...SEASON_3_PLACES,
    ...SEASON_4_PLACES,
    ...SEASON_5_PLACES,
    ...SEASON_6_PLACES,
    ...SEASON_7_PLACES,
    ...SEASON_8_PLACES,
  },
  redrawings: REDRAWINGS,
  sagas,
  series: SERIES,
})

/**
 * A season's page (#2002): its heading, opening at the season's first
 * episode in the show's table, as the heading itself does (`headingEpisode`,
 * #2065), so season 5 opens at episode 41. The chapter, the stage's first in the books, only
 * gates it for a reader with no bookmark. No source, even for a season the
 * show alone tells: a page is the show's and the books are kept from it by
 * their copy (`copyIn`), so a visitor meets it plain, as seasons 1 to 6,
 * never as a one-source record.
 */
export function seasonPageOf(heading: Entity): Entity {
  const season = SERIES.seasons.find(
    ({ first, last }) =>
      first <= heading.revealedAtEpisode
      && heading.revealedAtEpisode <= (last ?? Infinity),
  )
  if (season === undefined) {
    throw new Error(`${heading.id} starts in no season of the show`)
  }
  const page: Entity = { ...heading, revealedAtEpisode: season.first }
  delete page.source
  return page
}

const seasonPages = core.arcs.map((heading) => seasonPageOf(heading))

/** One dynamically loaded archive; its public description contains no records. */
export const GAME_OF_THRONES_ARCHIVE: SeriesArchive = {
  series: SERIES,
  // Both sides of every gate, then the demo's last episode and the first
  // past it.
  bookmarks: sweepOf(sagas, SERIES, [
    ...aroundGates(gatesOf(core), SERIES),
    { mode: 'season', season: 1, episode: 10 },
    { mode: 'season', season: 2, episode: 1 },
  ]),
  drawings,
  ...core,
  // The ranks page's bodies, filed by #2506 to #2509 (#2505).
  features: { ...core.features, power: { bodies: BODIES } },
  // The map's regions (#1734): each dossier's region opens itself, and its
  // outline stays here until then. The map is on since #1736
  // (`features.worldMap`); the places page names each region it sends.
  regionsFor: thronesRegionsFor,
  regionShapesFor: thronesRegionShapesFor,
  // Each place's point (#1735), sent with a reached place only.
  chartPointOf: thronesPointOf,
  seasonPages,
  leads: Object.fromEntries(
    Object.entries(LEADS_BY_SEASON).filter(([, ids]) => ids.length > 0),
  ),
}
