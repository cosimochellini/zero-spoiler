import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Dated, Entity, Relationship } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { Source } from '~/lib/progress/spoiler'
import type { RelationshipView } from '~/lib/view/relationships'
import { withoutDrawings } from '~/test/archive'
import { loadedSeries } from '~/test/series'
import { checkHeld, type HeldRow } from '~/test/thronesRelationships'

// eslint-disable-next-line no-restricted-imports -- The omissions live beside the factual evidence.
import coverage from '../../../docs/content-provenance/game-of-thrones-relationships.json' with { type: 'json' }
import { relationshipsPage } from './pages.server'
import { readerFor } from './reader.server'

/** A relationship card's words, as `wordsOf` gives them. */
interface CallsHandOptions {
  summary?: string
  type?: string
}

/**
 * Whether a card names Tyrion's post as the current one: "Hand" or "Primo
 * Cavaliere" without "former" or "ex" before it.
 * @param card The card, if any.
 * @param locale The locale it is read in.
 * @returns Whether it does.
 */
function callsHand(
  card: CallsHandOptions | undefined,
  locale: 'en' | 'it',
): boolean {
  const hand =
    locale === 'en' ?
      /(?<![Ff]ormer )\bHand\b/u
    : /(?<![Ee]x )\bPrimo Cavaliere\b/u

  return hand.test(`${card?.type ?? ''} ${card?.summary ?? ''}`)
}

const { archive } = loadedSeries('game-of-thrones')

const ep = (episode: number): Bookmark => ({ mode: 'episode', episode })
const ch = (chapter: number): Bookmark => ({ mode: 'chapter', chapter })

const characters = archive.entities.filter(({ kind }) => kind === 'character')
const owners = characters.filter(
  (owner) => archive.datedOf(owner, 'relationships').length > 0,
)

/** The page projection a reader at this bookmark receives. */
function projected(
  id: string,
  bookmark: Bookmark,
  locale: Locale,
): RelationshipView[] {
  return withoutDrawings(
    relationshipsPage(id, readerFor(archive, bookmark, locale)),
  )
}

/**
 * One stage's edge, its last episode and its last chapter, as pairs of
 * bookmarks: the stage's last number in each unit, and the first past it,
 * the next season's first episode among them. The last season has no next
 * one, so its edge has no season pair.
 */
function edgeBookmarks(edge: Edge): [Bookmark, Bookmark][] {
  const { seasons } = archive.series
  const season = seasons.find(({ last }) => last === edge.episode)
  if (season === undefined) {
    throw new Error(`No season ends at episode ${String(edge.episode)}`)
  }
  const hasNext = seasons.some(({ number }) => number === season.number + 1)

  return [
    [ep(edge.episode), ep(edge.episode + 1)],
    [ch(edge.chapter), ch(edge.chapter + 1)],
    ...(hasNext ?
      [
        [
          {
            mode: 'season',
            season: season.number,
            episode: edge.episode - season.first + 1,
          },
          { mode: 'season', season: season.number + 1, episode: 1 },
        ] satisfies [Bookmark, Bookmark],
      ]
    : []),
  ]
}

/** A stage's last episode and last chapter. */
interface Edge {
  chapter: number
  episode: number
}

/** Each stage's edge, oldest first. */
const STAGES: (Edge & { stage: number })[] = [
  { stage: 1, episode: 10, chapter: 73 },
  { stage: 2, episode: 20, chapter: 143 },
  { stage: 3, episode: 30, chapter: 196 },
  { stage: 4, episode: 40, chapter: 225 },
  { stage: 5, episode: 50, chapter: 271 },
  { stage: 6, episode: 60, chapter: 344 },
  { stage: 7, episode: 67, chapter: 344 },
  { stage: 8, episode: 73, chapter: 344 },
]

/**
 * The owners each stage-2 relationships child authors (#1461), one row per
 * cast group: its new characters and the season-1 characters it gives a
 * stage-2 snapshot. Each later child (#1479–#1483) adds its row.
 */
const STAGE_2_GROUPS: { group: string; issue: string; owners: string[] }[] = [
  {
    group: 'Essos and Qarth',
    issue: '#1477',
    owners: [
      'kovarro',
      'xaro-xhoan-daxos',
      'pyat-pree',
      'quaithe',
      'malakho',
      'drogon',
      'rhaegal',
      'viserion',
      'strong-belwas',
      'arstan-whitebeard',
      'daenerys-targaryen',
      'jorah-mormont',
      'illyrio-mopatis',
      'irri',
      'jhiqui',
      'doreah',
      'rakharo',
      'jhogo',
      'aggo',
    ],
  },
  {
    group: 'King’s Landing and the Blackwater',
    issue: '#1479',
    owners: [
      'daisy',
      'jacelyn-bywater',
      'hallyne',
      'lollys-stokeworth',
      'osmund-kettleblack',
      'alayaya',
      'garlan-tyrell',
      'tyrion-lannister',
      'cersei-lannister',
      'joffrey-baratheon',
      'myrcella-baratheon',
      'sansa-stark',
      'bronn',
      'shae',
      'ros',
      'petyr-baelish',
      'varys',
      'pycelle',
      'sandor-clegane',
      'janos-slynt',
      'lancel-lannister',
    ],
  },
  {
    group: 'The Wall and beyond',
    issue: '#1483',
    owners: [
      'thoren-smallwood',
      'eddison-tollett',
      'jarman-buckwell',
      'mallador-locke',
      'craster',
      'gilly',
      'qhorin-halfhand',
      'stonesnake',
      'ygritte',
      'ebben',
      'dalbridge',
      'lord-of-bones',
      'jon-snow',
      'jeor-mormont',
      'samwell-tarly',
      'grenn',
      'ghost-direwolf',
    ],
  },
  {
    group: 'Winterfell and the Iron Islands',
    issue: '#1482',
    owners: [
      'balon-greyjoy',
      'asha-greyjoy',
      'aeron-greyjoy',
      'victarion-greyjoy',
      'dagmer',
      'black-lorren',
      'wex-pyke',
      'farlen',
      'meera-reed',
      'jojen-reed',
      'ramsay-snow',
      'big-walder-frey',
      'little-walder-frey',
      'wyman-manderly',
      'donella-hornwood',
      'bran-stark',
      'rickon-stark',
      'theon-greyjoy',
      'luwin',
      'osha',
      'hodor',
      'old-nan',
      'summer-direwolf',
      'shaggydog',
      'rodrik-cassel',
      'mikken',
    ],
  },
  {
    group: 'Robb’s war, the Riverlands and Harrenhal',
    issue: '#1481',
    owners: [
      'alton-lannister',
      'cleos-frey',
      'talisa-maegyr',
      'amory-lorch',
      'polliver',
      'tickler',
      'chiswyck',
      'weese',
      'vargo-hoat',
      'jaqen-hghar',
      'rorge',
      'biter',
      'lommy',
      'arya-stark',
      'gendry',
      'hot-pie',
      'yoren',
      'robb-stark',
      'tywin-lannister',
      'gregor-clegane',
      'roose-bolton',
      'edmure-tully',
      'catelyn-stark',
      'jaime-lannister',
    ],
  },
  {
    group: 'Stannis, Renly and the stormlands',
    issue: '#1480',
    owners: [
      'stannis-baratheon',
      'melisandre',
      'davos-seaworth',
      'cressen',
      'matthos-seaworth',
      'salladhor-saan',
      'selyse-baratheon',
      'shireen-baratheon',
      'brienne-of-tarth',
      'margaery-tyrell',
      'mace-tyrell',
      'cortnay-penrose',
      'renly-baratheon',
      'loras-tyrell',
    ],
  },
  // Older book cards on the crown and the south (#2720): Kevan's page gets
  // a snapshot at Tyrion XV (141), where Tywin takes over as Hand. The show's
  // snapshot at "Valar Morghulis" (20), which rewords his card on Tyrion
  // (#2718), falls in the same stage.
  {
    group: 'Older book cards on the crown and the south',
    issue: '#2720',
    owners: ['kevan-lannister'],
  },
]

/**
 * Season-1 owners with a stage-2 card filed before the stage-2 children, by
 * the issue that filed it: each leaves this list for its group's row.
 */
/**
 * Randyll Tarly, a stage-6 record whose book gate, Catelyn II (96), sits in
 * stage 2, gets his book cards from the stage-6 Dorne and Reach child
 * (#1971), as Mag the Mighty does in `STAGE_3_EARLY`.
 */
const STAGE_2_EARLY: Record<string, string> = {
  'dontos-hollard': '#1434',
  'randyll-tarly': '#1971',
}

/**
 * The owners each stage-3 relationships child authors (#1632), one row per
 * cast group of #1626: its new characters and the earlier characters it
 * gives a stage-3 snapshot. Each child fills its own row's `owners`.
 */
const STAGE_3_GROUPS: { group: string; issue: string; owners: string[] }[] = [
  {
    group: 'Essos',
    issue: '#1650',
    owners: [
      'missandei',
      'kraznys-mo-nakloz',
      'grey-worm',
      'grazdan-mo-eraz',
      'mero',
      'daario-naharis',
      'prendahl-na-ghezn',
      'daenerys-targaryen',
      'jorah-mormont',
      'barristan-selmy',
      'arstan-whitebeard',
      'drogon',
    ],
  },
  {
    group: 'King’s Landing',
    issue: '#1651',
    owners: [
      'olenna-tyrell',
      'megga-tyrell',
      'alla-tyrell',
      'elinor-tyrell',
      'oberyn-martell',
      'ellaria-sand',
      'tyrion-lannister',
      'sansa-stark',
      'tywin-lannister',
      'cersei-lannister',
      'joffrey-baratheon',
      'petyr-baelish',
      'varys',
      'pycelle',
      'loras-tyrell',
      'margaery-tyrell',
      'garlan-tyrell',
      'shae',
      'ros',
      'bronn',
      'daisy',
      'janos-slynt',
    ],
  },
  {
    group: 'Robb’s war and the Riverlands',
    issue: '#1653',
    owners: [
      'jeyne-westerling',
      'rolph-spicer',
      'raynald-westerling',
      'willem-lannister',
      'martyn-lannister',
      'lothar-frey',
      'walder-rivers',
      'roslin-frey',
      'ryman-frey',
      'aegon-frey',
      'robb-stark',
      'catelyn-stark',
      'talisa-maegyr',
      'edmure-tully',
      'brynden-tully',
      'hoster-tully',
      'rickard-karstark',
      'walder-frey',
      'grey-wind',
      'greatjon-umber',
      'smalljon-umber',
      'maege-mormont',
      'dacey-mormont',
      'galbart-glover',
      'robett-glover',
      'jason-mallister',
      'wendel-manderly',
      'stevron-frey',
      'lysa-arryn',
      'robin-arryn',
      'donnel-waynwood',
      'mya-stone',
      'nestor-royce',
      'marillion',
      'willis-wode',
      'hallis-mollen',
      'masha-heddle',
    ],
  },
  {
    group: 'Arya, the Brotherhood Without Banners and the Hound',
    issue: '#1654',
    owners: [
      'anguy',
      'tom-of-sevenstreams',
      'lem',
      'jack-be-lucky',
      'greenbeard',
      'mad-huntsman',
      'edric-dayne',
      'ghost-of-high-heart',
      'arya-stark',
      'sandor-clegane',
      'gendry',
      'hot-pie',
      'beric-dondarrion',
      'thoros-of-myr',
      'harwin',
    ],
  },
  {
    group: 'Jaime, Brienne and Harrenhal',
    issue: '#1655',
    owners: [
      'qyburn',
      'steelshanks-walton',
      'jaime-lannister',
      'brienne-of-tarth',
      'roose-bolton',
      'vargo-hoat',
      'rorge',
      'cleos-frey',
    ],
  },
  {
    group: 'The Wall and beyond',
    issue: '#1656',
    owners: [
      'mance-rayder',
      'tormund',
      'orell',
      'styr',
      'dalla',
      'val',
      'jarl',
      'small-paul',
      'dirk',
      'ollo-lophand',
      'clubfoot-karl',
      'jon-snow',
      'ygritte',
      'samwell-tarly',
      'gilly',
      'jeor-mormont',
      'craster',
      'eddison-tollett',
      'grenn',
      'ghost-direwolf',
      'aemon',
      'alliser-thorne',
      'dareon',
      'halder',
      'bowen-marsh',
      'jarman-buckwell',
      'mallador-locke',
      'stonesnake',
      'jaremy-rykker',
      'chett',
      'lord-of-bones',
      'thoren-smallwood',
      'rast',
      'pypar',
    ],
  },
  {
    group: 'Dragonstone',
    issue: '#1657',
    owners: [
      'axell-florent',
      'alester-florent',
      'edric-storm',
      'stannis-baratheon',
      'davos-seaworth',
      'melisandre',
      'selyse-baratheon',
      'shireen-baratheon',
      'salladhor-saan',
    ],
  },
  {
    group: 'Bran’s road and Theon',
    issue: '#1658',
    owners: [
      'myranda',
      'bran-stark',
      'rickon-stark',
      'osha',
      'hodor',
      'jojen-reed',
      'meera-reed',
      'summer-direwolf',
      'shaggydog',
      'theon-greyjoy',
      'ramsay-snow',
      'balon-greyjoy',
      'asha-greyjoy',
      'aeron-greyjoy',
      'victarion-greyjoy',
      'dagmer',
    ],
  },
  // The older book cards on the North, the Wall and Essos (#2719), a batch
  // of #2709: the page it gives a first stage-3 snapshot, where Jeor dies
  // in Samwell II (177).
  {
    group: 'Older book cards on the North, the Wall and Essos',
    issue: '#2719',
    owners: ['othor'],
  },
]

/**
 * Owners with a stage-3 card filed outside the stage-3 relationships
 * children, by the issue that filed it, as `STAGE_2_EARLY`. Mag the Mighty
 * is a stage-4 record whose book gate, Jon II (159), sits in stage 3
 * (#1752); the stage-4 Wall child gives him his card there (#1768).
 */
const STAGE_3_EARLY: Record<string, string> = { 'mag-the-mighty': '#1768' }

/**
 * The owners each stage-4 relationships child authors (#1745), one row per
 * cast group of #1739: its new characters and the earlier characters it
 * gives a stage-4 snapshot. Each child fills its own row's `owners`.
 */
const STAGE_4_GROUPS: { group: string; issue: string; owners: string[] }[] = [
  {
    group: 'King’s Landing',
    issue: '#1763',
    owners: [
      'taena-merryweather',
      'tyrion-lannister',
      'cersei-lannister',
      'joffrey-baratheon',
      'tommen-baratheon',
      'tywin-lannister',
      'kevan-lannister',
      'varys',
      'pycelle',
      'shae',
      'bronn',
      'loras-tyrell',
      'dontos-hollard',
      'margaery-tyrell',
      'mace-tyrell',
      'garlan-tyrell',
      'lollys-stokeworth',
      'olenna-tyrell',
      'meryn-trant',
      'ilyn-payne',
      'boros-blount',
      'arys-oakheart',
      'osmund-kettleblack',
      'hallyne',
      'daisy',
      'mandon-moore',
    ],
  },
  {
    group: 'Dorne’s visitors',
    issue: '#1764',
    owners: ['oberyn-martell', 'ellaria-sand', 'gregor-clegane'],
  },
  {
    group: 'The Eyrie',
    issue: '#1765',
    owners: [
      'oswell-kettleblack',
      'sansa-stark',
      'petyr-baelish',
      'lysa-arryn',
      'robin-arryn',
      'marillion',
      'yohn-royce',
      'anya-waynwood',
      'nestor-royce',
      'mord',
      'lyn-corbray',
      'brynden-tully',
    ],
  },
  {
    group: 'Arya and the Hound',
    issue: '#1766',
    owners: [
      'arya-stark',
      'sandor-clegane',
      'polliver',
      'tickler',
      'rorge',
      'lommy',
    ],
  },
  {
    group: 'Brienne, Pod and Jaime’s road',
    issue: '#1767',
    owners: [
      'jaime-lannister',
      'brienne-of-tarth',
      'podrick-payne',
      'qyburn',
      'hot-pie',
      'steelshanks-walton',
    ],
  },
  {
    group: 'The Wall and beyond',
    issue: '#1768',
    owners: [
      'karl-tanner',
      'coldhands',
      'cotter-pyke',
      'three-eyed-crow',
      'mag-the-mighty',
      'jon-snow',
      'samwell-tarly',
      'gilly',
      'ygritte',
      'tormund',
      'mance-rayder',
      'styr',
      'val',
      'dalla',
      'lord-of-bones',
      'alliser-thorne',
      'janos-slynt',
      'othell-yarwyck',
      'bowen-marsh',
      'grenn',
      'pypar',
      'eddison-tollett',
      'donal-noye',
      'aemon',
      'rast',
      'ghost-direwolf',
      'bran-stark',
      'hodor',
      'meera-reed',
      'jojen-reed',
      'stannis-baratheon',
      'davos-seaworth',
      'melisandre',
    ],
  },
  {
    group: 'The Dreadfort',
    issue: '#1769',
    owners: [
      'theon-greyjoy',
      'ramsay-snow',
      'roose-bolton',
      'myranda',
      'asha-greyjoy',
      'balon-greyjoy',
    ],
  },
  {
    group: 'Essos and Meereen',
    issue: '#1770',
    owners: [
      'oznak-zo-pahl',
      'daenerys-targaryen',
      'jorah-mormont',
      'barristan-selmy',
      'arstan-whitebeard',
      'daario-naharis',
      'missandei',
      'grey-worm',
      'mero',
      'strong-belwas',
      'drogon',
      'illyrio-mopatis',
    ],
  },
  {
    group: 'Stale cards outside the groups',
    issue: '#1825',
    owners: [
      'jaqen-hghar',
      'xaro-xhoan-daxos',
      'quaithe',
      'kovarro',
      'drogo',
      'qotho',
      'mirri-maz-duur',
      'viserys-targaryen',
      'jhogo',
      'rakharo',
      'aggo',
      'irri',
      'jhiqui',
      'robert-baratheon',
      'craster',
      'selyse-baratheon',
      'shireen-baratheon',
    ],
  },
  // The pages from before season 7 whose only stage-4 snapshots reword a
  // stale card: Eddard's card on Joffrey, at the king's death in "The Lion
  // and the Rose" (32) in the show (#2717) and in Tyrion VIII (204) in the
  // books (#2720).
  {
    group: 'Older stale cards on the crown',
    issue: '#2717',
    owners: ['eddard-stark'],
  },
  // The pages from before season 7 whose only snapshot in this stage rewords a
  // stale show card (#2718): Amory’s card on Tywin, who dies in "The Children"
  // (40). Addam’s show snapshot there is filed in #2720's row below.
  {
    group: 'Older stale cards on the crown and the south',
    issue: '#2718',
    owners: ['amory-lorch'],
  },
  // Older book cards on the crown and the south (#2720), each page given
  // only the snapshot that rewords one card: Jacelyn's at Jaime IX (216),
  // Addam's and Masha's at Tyrion XI (221), and the Tyrell cousins' at
  // Tyrion VIII (204). Eddard's at Tyrion VIII is filed in #2717's row above.
  // Addam's show snapshot at "The Children" (40) (#2718) is filed here too.
  {
    group: 'Older book cards on the crown and the south',
    issue: '#2720',
    owners: [
      'addam-marbrand',
      'alla-tyrell',
      'elinor-tyrell',
      'jacelyn-bywater',
      'masha-heddle',
      'megga-tyrell',
    ],
  },
  // The older book cards on the North, the Wall and Essos (#2719), a batch
  // of #2709: the pages it gives a first stage-4 snapshot, where Lysa dies
  // in Sansa VII (224).
  {
    group: 'Older book cards on the North, the Wall and Essos',
    issue: '#2719',
    owners: ['hoster-tully', 'vardis-egen'],
  },
]

/**
 * Earlier owners with a stage-4 card filed before the stage-4 relationships
 * children, by the issue that filed it, as `STAGE_2_EARLY`.
 */
const STAGE_4_EARLY: Record<string, string> = {}

/**
 * The owners each stage-5 relationships child authors (#1840), one row per
 * cast group of #1834: its new characters and the earlier characters it
 * gives a stage-5 snapshot. Each child fills its own row's `owners`.
 */
const STAGE_5_GROUPS: { group: string; issue: string; owners: string[] }[] = [
  {
    group: 'King’s Landing',
    issue: '#1858',
    owners: [
      'high-sparrow',
      'osney-kettleblack',
      'aurane-waters',
      // #2506, filed with the Iron Throne's ranks.
      'paxter-redwyne',
      'orton-merryweather',
      'harys-swyft',
      'gyles-rosby',
      'falyse-stokeworth',
      'balman-byrch',
      'blue-bard',
      'cersei-lannister',
      'tommen-baratheon',
      'margaery-tyrell',
      'loras-tyrell',
      'lancel-lannister',
      'kevan-lannister',
      'qyburn',
      'pycelle',
      'mace-tyrell',
      'olenna-tyrell',
      'osmund-kettleblack',
      'taena-merryweather',
      // #1917: his card on Gregor turns past at Cersei IV (243).
      'sandor-clegane',
    ],
  },
  {
    group: 'Dorne',
    issue: '#1859',
    owners: [
      'doran-martell',
      'areo-hotah',
      'trystane-martell',
      'obara-sand',
      'nymeria-sand',
      'tyene-sand',
      'arianne-martell',
      'gerold-dayne',
      'myrcella-baratheon',
      'arys-oakheart',
      'balon-swann',
      'ellaria-sand',
      'jaime-lannister',
      'bronn',
      'lollys-stokeworth',
    ],
  },
  {
    group: 'Braavos',
    issue: '#1860',
    owners: [
      'waif',
      'ternesio-terys',
      'brusco',
      'arya-stark',
      'jaqen-hghar',
      'meryn-trant',
    ],
  },
  {
    group: 'The Wall',
    issue: '#1861',
    owners: [
      'olly',
      'denys-mallister',
      'xhondo',
      'pate',
      'marwyn',
      'alleras',
      'jon-snow',
      'samwell-tarly',
      'aemon',
      'alliser-thorne',
      'janos-slynt',
      'dareon',
      'stannis-baratheon',
      'selyse-baratheon',
      'shireen-baratheon',
      'melisandre',
      'davos-seaworth',
      'gilly',
      'tormund',
      'mance-rayder',
      'othell-yarwyck',
      'eddison-tollett',
      'ghost-direwolf',
    ],
  },
  {
    group: 'Winterfell',
    issue: '#1862',
    owners: [
      'walda-frey',
      'lothor-brune',
      'sansa-stark',
      'petyr-baelish',
      'theon-greyjoy',
      'roose-bolton',
      'ramsay-snow',
      'myranda',
      'brienne-of-tarth',
      'podrick-payne',
      'robin-arryn',
      'yohn-royce',
      'anya-waynwood',
      'lyn-corbray',
      'nestor-royce',
      'marillion',
      'mya-stone',
      'oswell-kettleblack',
    ],
  },
  {
    group: 'Meereen',
    issue: '#1863',
    owners: [
      'hizdahr-zo-loraq',
      'daenerys-targaryen',
      'barristan-selmy',
      'daario-naharis',
      'grey-worm',
      'missandei',
      'drogon',
      'rhaegal',
      'viserion',
    ],
  },
  {
    group: 'Tyrion and Varys’s road',
    issue: '#1864',
    owners: ['tyrion-lannister', 'varys', 'jorah-mormont'],
  },
  {
    group: 'The Riverlands and the Iron Islands',
    issue: '#1865',
    owners: [
      'hyle-hunt',
      'nimble-dick',
      'euron-greyjoy',
      'genna-lannister',
      'emmon-frey',
      'daven-lannister',
      'catelyn-stark',
      'thoros-of-myr',
      'gendry',
      'lem',
      'harwin',
      'edric-dayne',
      'ghost-of-high-heart',
      'tom-of-sevenstreams',
      'rorge',
      'biter',
      'brynden-tully',
      'edmure-tully',
      'jeyne-westerling',
      'ryman-frey',
      'ilyn-payne',
      'asha-greyjoy',
      'aeron-greyjoy',
      'victarion-greyjoy',
      'beric-dondarrion',
      'vargo-hoat',
      'raynald-westerling',
    ],
  },
  // Older show pages whose present-state card ends in season 5 (#2725), each
  // given only the snapshot that rewords it: Joffrey's card on Sansa at 46,
  // Ygritte's on Jon at 50.
  {
    group: 'Older show cards whose present state ended',
    issue: '#2725',
    owners: ['joffrey-baratheon', 'ygritte'],
  },
  // The pages from before season 7 whose only snapshot in this stage rewords a
  // stale show card (#2718): Cressen’s card on Stannis, who dies in "Mother’s
  // Mercy" (50), and Illyrio’s on Varys, gone from the Red Keep by "The House of
  // Black and White" (42).
  {
    group: 'Older stale cards on the crown and the south',
    issue: '#2718',
    owners: ['cressen', 'illyrio-mopatis'],
  },
  // Older book pages whose present-state card ends in the fifth stage
  // (#2726), each given only the snapshot that rewords it: Gregor's card on
  // Oberyn at Cersei IV (243).
  {
    group: 'Older book cards whose present state ended',
    issue: '#2726',
    owners: ['gregor-clegane'],
  },
  // The show's older stale cards on the North, the Wall and Essos (#2716),
  // the last batch of #2709: Mag's and Orell's first stage-5 snapshots,
  // at Mance's death in "The Wars to Come" (41).
  {
    group: 'Older stale cards on the North, the Wall and Essos',
    issue: '#2716',
    owners: ['mag-the-mighty', 'orell'],
  },
]

/**
 * Owners with a stage-5 card filed outside the stage-5 relationships
 * children, as `STAGE_2_EARLY`: Randyll Tarly's Brienne III (240).
 */
const STAGE_5_EARLY: Record<string, string> = { 'randyll-tarly': '#1971' }

/**
 * The owners each stage-6 relationships child authors (#1943), one row per
 * cast group of #1937: its new characters and the earlier characters it
 * gives a stage-6 snapshot. Each child fills its own row's `owners`. An
 * owner several groups step (Jaime, Varys, Olenna) sits in one row only, the
 * first group's; a later group's issue adds that owner's stage-6 steps without
 * a row of its own.
 */
const STAGE_6_GROUPS: { group: string; issue: string; owners: string[] }[] = [
  {
    group: 'King’s Landing',
    issue: '#1963',
    // Jaime's show side from "The Broken Man" (57) is the Riverlands
    // group's (#1970), Varys's show side the Meereen group's (#1968) and
    // Olenna's Dorne alliance at 60 the Dorne and the Reach group's (#1971).
    owners: [
      'blue-bard',
      'cersei-lannister',
      'falyse-stokeworth',
      'gregor-clegane',
      'harys-swyft',
      'high-sparrow',
      'jaime-lannister',
      'kevan-lannister',
      'lancel-lannister',
      'loras-tyrell',
      'mace-tyrell',
      'margaery-tyrell',
      'olenna-tyrell',
      'orton-merryweather',
      'osmund-kettleblack',
      'osney-kettleblack',
      // #2506: Kevan's council at 326.
      'paxter-redwyne',
      'pycelle',
      'qyburn',
      'robert-strong',
      'taena-merryweather',
      'tommen-baratheon',
      'unella',
      'varys',
    ],
  },
  {
    group: 'The Wall',
    issue: '#1964',
    // Davos's book side is the Winterfell and the North group's (#1965),
    // which adds his book steps without a row of its own.
    owners: [
      'alliser-thorne',
      'alys-karstark',
      'bowen-marsh',
      'cotter-pyke',
      'davos-seaworth',
      'denys-mallister',
      'eddison-tollett',
      'gerrick-kingsblood',
      'ghost-direwolf',
      'jack-bulwer',
      'janos-slynt',
      'jon-snow',
      'leathers',
      'lord-of-bones',
      'mance-rayder',
      'melisandre',
      'olly',
      'othell-yarwyck',
      'patrek-of-kings-mountain',
      'selyse-baratheon',
      'shireen-baratheon',
      'sigorn',
      'tormund',
      'val',
      'wun-weg-wun-dar-wun',
    ],
  },
  {
    group: 'Winterfell and the North',
    issue: '#1965',
    // Theon's show side from "Book of the Stranger" (54) and Asha's show
    // side are the Meereen and Iron Islands groups' (#1968, #1970);
    // Brienne's and Podrick's show side from "The Broken Man" (57) the
    // Riverlands group's (#1970). Davos's book steps are this group's, but
    // he is listed in the Wall's row (#1964), the first group's; Stannis
    // steps here in the books' North chapters only.
    owners: [
      'arnolf-karstark',
      'asha-greyjoy',
      'barbrey-dustin',
      'big-walder-frey',
      'brienne-of-tarth',
      'harald-karstark',
      'jeyne-poole',
      'little-walder-frey',
      'lyanna-mormont',
      'osha',
      'petyr-baelish',
      'podrick-payne',
      'ramsay-snow',
      'rickon-stark',
      'robett-glover',
      'robin-arryn',
      'roose-bolton',
      'sansa-stark',
      'smalljon-umber',
      'stannis-baratheon',
      'theon-greyjoy',
      'walda-frey',
      'wolkan',
      'wylla-manderly',
      'wyman-manderly',
      'yohn-royce',
    ],
  },
  {
    group: 'Beyond the Wall',
    issue: '#1966',
    owners: [
      'benjen-stark',
      'bran-stark',
      'coldhands',
      'hodor',
      'jojen-reed',
      'meera-reed',
      'night-king',
      'summer-direwolf',
      'three-eyed-crow',
    ],
  },
  {
    group: 'Braavos',
    issue: '#1967',
    // Arya's show page at the Twins (60) is hers alone: Walder Frey's own
    // page is the Riverlands group's (#1970).
    owners: ['arya-stark', 'brusco', 'jaqen-hghar', 'lady-crane', 'waif'],
  },
  {
    group: 'Meereen and the Dothraki',
    issue: '#1968',
    // Tyrion's and Jorah's book sides are Tyrion's road's (#1969), Theon's
    // and Asha's show sides to 56 the Iron Islands group's (#1970). Theon
    // and Asha step here from "The Broken Man" (57), but are listed in the
    // North row (#1965), which merged first.
    owners: [
      'aggo',
      'barristan-selmy',
      'daario-naharis',
      'daenerys-targaryen',
      'drogon',
      'grazdan-mo-eraz',
      'grey-worm',
      'hizdahr-zo-loraq',
      'irri',
      'jhiqui',
      'jhogo',
      'jorah-mormont',
      'missandei',
      'moro',
      'quaithe',
      'quentyn-martell',
      'rakharo',
      'rhaegal',
      'skahaz-mo-kandaq',
      'strong-belwas',
      'tattered-prince',
      'tyrion-lannister',
      'victarion-greyjoy',
      'viserion',
      'xaro-xhoan-daxos',
    ],
  },
  {
    group: 'Tyrion’s road and the Golden Company',
    issue: '#1969',
    // Tyrion's and Jorah's show sides are the Meereen group's (#1968), whose
    // row lists them; their book steps are pinned in this group's table.
    owners: [
      'ben-plumm',
      'duck',
      'griff',
      'haldon',
      'harry-strickland',
      'illyrio-mopatis',
      'lemore',
      'moqorro',
      'widow-of-the-waterfront',
      'yezzan-zo-qaggaz',
      'young-griff',
    ],
  },
  {
    group: 'The Riverlands and the Iron Islands',
    issue: '#1970',
    // Jaime’s show side from "The Broken Man" (57) and his book side are
    // this group’s, but he stays in the King’s Landing row. Theon’s show steps
    // at 54 and 55, Asha’s at 52, 54 and 55, and Brienne’s and Podrick’s
    // Riverrun steps are this group’s too, with the owners in the North row
    // (#1965); thronesSeason6RiverlandsRelationships.test.ts pins those steps.
    owners: [
      'aeron-greyjoy',
      'balon-greyjoy',
      'beric-dondarrion',
      'bronn',
      'brynden-tully',
      'dagmer',
      'edmure-tully',
      'euron-greyjoy',
      'lothar-frey',
      'roslin-frey',
      'sandor-clegane',
      'thoros-of-myr',
      'walder-frey',
      'walder-rivers',
    ],
  },
  {
    group: 'Dorne and the Reach',
    issue: '#1971',
    // Olenna's card on Ellaria at 60 is this group's, in her King's Landing
    // entry; she stays in that row.
    owners: [
      'areo-hotah',
      'arianne-martell',
      'balon-swann',
      'doran-martell',
      'ellaria-sand',
      'gerold-dayne',
      'gilly',
      'myrcella-baratheon',
      'nymeria-sand',
      'obara-sand',
      'randyll-tarly',
      'samwell-tarly',
      'trystane-martell',
      'tyene-sand',
    ],
  },
  // The pages from before season 7 whose only snapshot in this stage rewords a
  // stale show card (#2718): Meryn’s card on Cersei, queen from that episode,
  // and on Mace, who dies there.
  {
    group: 'Older stale cards on the crown and the south',
    issue: '#2718',
    owners: ['meryn-trant'],
  },
  // Older book cards on the crown and the south (#2720), each page given
  // only the snapshots that reword its cards: Aurane's and Balman's at
  // Cersei I (326), and Aurane's at the Epilogue (344).
  {
    group: 'Older book cards on the crown and the south',
    issue: '#2720',
    owners: ['aurane-waters', 'balman-byrch'],
  },
  // Older book pages whose present-state card ends in the sixth stage
  // (#2726), each given only the snapshot that rewords it: Salladhor's card on
  // Stannis at Davos I (281).
  {
    group: 'Older book cards whose present state ended',
    issue: '#2726',
    owners: ['salladhor-saan'],
  },
  // The show's older stale cards on the North, the Wall and Essos (#2716),
  // the last batch of #2709: the first stage-6 snapshots of Aemon, where
  // Jon gives up his command in "Oathbreaker" (53), of Othor and Jafer
  // Flowers, where Benjen turns up beyond the Wall in "Blood of My Blood"
  // (56), and of Catelyn, Robb, Stevron and Talisa, at Walder's death in "The
  // Winds of Winter" (60).
  {
    group: 'Older stale cards on the North, the Wall and Essos',
    issue: '#2716',
    owners: [
      'aemon',
      'jafer-flowers',
      'othor',
      'catelyn-stark',
      'robb-stark',
      'stevron-frey',
      'talisa-maegyr',
    ],
  },
  // The older book cards on the North, the Wall and Essos (#2719), a batch
  // of #2709: the pages it gives a first stage-6 snapshot, where Mance burns
  // in Jon III (282) and is found alive in Melisandre I (303).
  {
    group: 'Older book cards on the North, the Wall and Essos',
    issue: '#2719',
    owners: ['dalla', 'jarl', 'mag-the-mighty', 'styr', 'ygritte'],
  },
]

/**
 * The owners each stage-7 relationships child authors (#2554), one row per
 * cast group of #2548: its new characters and the earlier characters it
 * gives a stage-7 snapshot. Each child fills its own row's `owners`, and the
 * returning characters' children of #2603 add theirs (Dragonstone, #2613;
 * Beyond the Wall, #2616; the war in the south, #2618; King's Landing,
 * #2614). The stage is the show's alone, so its snapshots are all told in
 * episodes.
 */
const STAGE_7_GROUPS: { group: string; issue: string; owners: string[] }[] = [
  {
    group: 'Dragonstone',
    issue: '#2613',
    owners: [
      'asha-greyjoy',
      'daenerys-targaryen',
      'davos-seaworth',
      'grey-worm',
      'jon-snow',
      'jorah-mormont',
      'melisandre',
      'missandei',
      'theon-greyjoy',
      'tyrion-lannister',
      'varys',
    ],
  },
  {
    group: 'King’s Landing',
    issue: '#2560, #2614',
    // Jaime and Bronn are the war in the south's row (#2618), though their
    // snapshots from 65, Jaime's at 61 and his cards on Cersei are this
    // group's.
    owners: [
      'cersei-lannister',
      'ellaria-sand',
      'euron-greyjoy',
      'gregor-clegane',
      'qyburn',
    ],
  },
  {
    group: 'Winterfell and the North',
    issue: '#2563',
    owners: ['lyanna-stark', 'ned-umber', 'rhaegar-targaryen'],
  },
  {
    group: 'Winterfell and the North, returning characters',
    issue: '#2615',
    // Jon is the Dragonstone row's (#2613), though his Winterfell steps
    // (61, 62) and his cards on Sansa, Arya, Bran and his parents are this
    // group's.
    owners: [
      'arya-stark',
      'bran-stark',
      'brienne-of-tarth',
      'hot-pie',
      'lyanna-mormont',
      'meera-reed',
      'nymeria',
      'petyr-baelish',
      'podrick-payne',
      'robett-glover',
      'sansa-stark',
      'wolkan',
      'yohn-royce',
    ],
  },
  {
    group: 'Oldtown and the Citadel',
    issue: '#2617',
    owners: ['gilly', 'samwell-tarly'],
  },
  {
    group: 'Beyond the Wall',
    issue: '#2616',
    // Jon and Jorah are the Dragonstone row's (#2613), though the hunt for a
    // wight is this group's.
    owners: [
      'benjen-stark',
      'beric-dondarrion',
      'gendry',
      'sandor-clegane',
      'thoros-of-myr',
      'tormund',
    ],
  },
  {
    group: 'The war in the south',
    issue: '#2572, #2618',
    owners: [
      'bronn',
      'dickon-tarly',
      'jaime-lannister',
      'olenna-tyrell',
      'randyll-tarly',
    ],
  },
  // A stage-5 record whose show side opens in season 7.
  { group: 'Tyene Sand’s show side', issue: '#2599', owners: ['tyene-sand'] },
]

/**
 * The owners each stage-8 relationships child authors (#2638), one row per
 * cast group of #2631: its new characters' child and its returning
 * characters' child fill the row's `owners` between them. The stage is the
 * show's alone, so its snapshots are all told in episodes.
 */
const STAGE_8_GROUPS: { group: string; issue: string; owners: string[] }[] = [
  {
    group: 'Winterfell before the battle',
    issue: '#2641, #2642',
    // Arya's, Bran's, Daenerys's, Jorah's, Lyanna Mormont's, Sam's, Sansa's and
    // Theon's snapshots at "The Long Night" (70) are the Long Night's
    // (#2646), built on this group's pages at 69.
    owners: [
      'arya-stark',
      'bran-stark',
      'brienne-of-tarth',
      'daenerys-targaryen',
      'gendry',
      'gilly',
      'grey-worm',
      'jaime-lannister',
      'jon-snow',
      'jorah-mormont',
      'lyanna-mormont',
      'missandei',
      'podrick-payne',
      'samwell-tarly',
      'sansa-stark',
      'theon-greyjoy',
    ],
  },
  {
    group: 'The Long Night',
    issue: '#2645, #2646',
    // Its returning characters' snapshots at "The Long Night" (70); Jorah's,
    // Melisandre's and Sandor's merge into #2634's there. The owners it shares
    // with Winterfell before the battle are filed in that row.
    owners: [
      'beric-dondarrion',
      'davos-seaworth',
      'eddison-tollett',
      'melisandre',
      'night-king',
      'sandor-clegane',
    ],
  },
  {
    group: 'King’s Landing',
    issue: '#2649, #2650',
    // Arya's and Jaime's snapshots at "The Bells" (72) are this group's
    // (#2650), built on their pages in Winterfell before the battle's row,
    // and the Hound's on his page in the Long Night's.
    owners: [
      'alanna',
      'bronn',
      'cersei-lannister',
      'eddie',
      'euron-greyjoy',
      'gregor-clegane',
      'qyburn',
      'tyrion-lannister',
    ],
  },
  {
    group: 'The road south and the fall',
    issue: '#2653, #2654',
    // Arya's, Brienne's, Daenerys's, Grey Worm's, Jaime's, Jon's, Missandei's
    // and Sansa's snapshots at "The Last of the Starks" (71) and "The Bells"
    // (72) are this group's (#2654), built on their pages in Winterfell before
    // the battle's row, and Tyrion's on his page in King's Landing's.
    owners: ['drogon', 'martha', 'rhaegal', 'varys'],
  },
  {
    group: 'The aftermath',
    issue: '#2657, #2658',
    // Arya's, Bran's, Brienne's, Daenerys's, Grey Worm's, Jon's, Podrick's,
    // Sam's and Sansa's snapshots at "The Iron Throne" (73) are this group's
    // (#2658), built on their pages in Winterfell before the battle's row;
    // Bronn's and Tyrion's on theirs in King's Landing's, Davos's in the Long
    // Night's and Drogon's in the road south's.
    owners: [
      'asha-greyjoy',
      'ebrose',
      'edmure-tully',
      'ghost-direwolf',
      'tormund',
    ],
  },
  // The season-7 pages season 8 makes untrue (#2634), each given only the
  // snapshot that rewords its stale card. A group's child that authors one
  // of these owners moves it into its own row.
  {
    group: 'Season-7 cards season 8 makes untrue',
    issue: '#2634',
    owners: [
      'dickon-tarly',
      'ellaria-sand',
      'meera-reed',
      'ned-umber',
      'olenna-tyrell',
      'petyr-baelish',
      'randyll-tarly',
      'robett-glover',
      'thoros-of-myr',
      'tyene-sand',
      'wolkan',
      'yohn-royce',
    ],
  },
  // The pages from before season 7 that season 8 makes untrue (#2692), each
  // given only the snapshot that rewords its stale card.
  {
    group: 'Older cards season 8 makes untrue',
    issue: '#2692',
    owners: [
      'aeron-greyjoy',
      'aggo',
      'alton-lannister',
      'barristan-selmy',
      'brynden-tully',
      'daario-naharis',
      'eddard-stark',
      'grazdan-mo-eraz',
      'illyrio-mopatis',
      'irri',
      'jhiqui',
      'kovarro',
      'lady-direwolf',
      'loras-tyrell',
      'mace-tyrell',
      'mago',
      'malakho',
      'mero',
      'meryn-trant',
      'oberyn-martell',
      'othell-yarwyck',
      'pycelle',
      'qotho',
      'rakharo',
      'robert-baratheon',
      'roslin-frey',
      'salladhor-saan',
      'three-eyed-crow',
      'unella',
      'walder-frey',
      'wyman-manderly',
    ],
  },
  // The older cards on castellans, captains and lesser lords (#2732), a
  // batch of #2709: the one page it gives a first season-8 snapshot. Mero's
  // snapshot at "The Iron Throne" (73) is the batch's too, on a page the
  // #2692 row already lists.
  {
    group: 'Older cards on castellans, captains and lesser lords',
    issue: '#2732',
    owners: ['lancel-lannister'],
  },
  // The show's older stale cards on the North, the Wall and Essos (#2716),
  // the last batch of #2709: Luwin's first stage-8 snapshot, at Theon's
  // death in "The Long Night" (70), and Hot Pie's, where Jon has bent the
  // knee, "Winterfell" (68).
  {
    group: 'Older stale cards on the North, the Wall and Essos',
    issue: '#2716',
    owners: ['luwin', 'hot-pie'],
  },
]

/** Ids in alphabetical order. */
function byId(a: string, b: string): number {
  return a.localeCompare(b)
}

/** A snapshot's counts: its episode, and its chapter when one is pinned. */
interface SnapshotCounts {
  chapter?: number
  episode: number
}

/** A snapshot's number in one unit; a chapter left unpinned counts as none. */
function dateIn(entry: SnapshotCounts, unit: Source): number {
  return unit === 'episode' ? entry.episode : (entry.chapter ?? 0)
}

interface UnitAtResult {
  at: number
  unit: Source
}

/** The unit a bookmark counts in and its number there, seasons as episodes. */
function unitAt(bookmark: Bookmark): UnitAtResult {
  if (bookmark === null || bookmark.mode === 'film') {
    throw new Error('An edge bookmark is an episode or a chapter')
  }
  if (bookmark.mode === 'chapter') {
    return { unit: 'chapter', at: bookmark.chapter }
  }
  if (bookmark.mode === 'episode') {
    return { unit: 'episode', at: bookmark.episode }
  }
  const { season, episode } = bookmark
  const first =
    archive.series.seasons.find(({ number }) => number === season)?.first ?? 1

  return { unit: 'episode', at: first + episode - 1 }
}

/**
 * Whether one of the owner's snapshots told in the bookmark's unit is pinned
 * at exactly its number: the one bookmark where a selection may change.
 */
function pinnedAt(owner: string, bookmark: Bookmark): boolean {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    return false
  }
  const { unit, at } = unitAt(bookmark)

  return archive
    .datedOf(entity, 'relationships')
    .some((entry) => toldIn(entry, unit) && dateIn(entry, unit) === at)
}

/** One stage's edge. */
function stageEdge(number: number): Edge {
  const edge = STAGES.find(({ stage }) => stage === number)
  if (edge === undefined) {
    throw new Error(`No stage-${String(number)} edge`)
  }
  return edge
}

/** The edge's bookmark pairs at whose far side the owner pins nothing. */
function unpinnedEdges(owner: string, edge: Edge): [Bookmark, Bookmark][] {
  return edgeBookmarks(edge).filter(([, next]) => !pinnedAt(owner, next))
}

/** The owners with a snapshot told inside the stage, in either medium. */
function stageOwners(number: number): string[] {
  return owners
    .filter((owner) =>
      archive
        .datedOf(owner, 'relationships')
        .some((entry) => inStage(entry, number)),
    )
    .map(({ id }) => id)
}

/** Whether a snapshot is told, in some medium, inside the stage. */
function inStage(entry: Dated<Relationship[]>, number: number): boolean {
  const previous = stageEdge(number - 1)
  const edge = stageEdge(number)
  const units: Source[] = ['episode', 'chapter']

  return units.some(
    (unit) =>
      toldIn(entry, unit)
      && dateIn(entry, unit) > previous[unit]
      && dateIn(entry, unit) <= edge[unit],
  )
}

/** An owner's snapshots pinned past the last stage in a medium that tells them, as labels. */
function lateEntries(owner: Entity): string[] {
  const last = STAGES.at(-1)
  if (last === undefined) {
    return []
  }
  const units: Source[] = ['episode', 'chapter']
  const late = (entry: Dated<Relationship[]>): boolean =>
    units.some(
      (unit) => toldIn(entry, unit) && dateIn(entry, unit) > last[unit],
    )

  return archive
    .datedOf(owner, 'relationships')
    .filter((entry) => late(entry))
    .map(
      (entry) =>
        `${owner.id} ${String(entry.episode)}/${String(entry.chapter)}`,
    )
}

describe('Game of Thrones relationship stages', () => {
  it('pins no snapshot past the last stage in the medium that tells it', () => {
    const late = owners.flatMap((owner) => lateEntries(owner))

    expect(late).toStrictEqual([])
  })

  it.each([
    { stage: 2, groups: STAGE_2_GROUPS, early: STAGE_2_EARLY },
    { stage: 3, groups: STAGE_3_GROUPS, early: STAGE_3_EARLY },
    { stage: 4, groups: STAGE_4_GROUPS, early: STAGE_4_EARLY },
    { stage: 5, groups: STAGE_5_GROUPS, early: STAGE_5_EARLY },
    { stage: 6, groups: STAGE_6_GROUPS, early: {} },
    { stage: 7, groups: STAGE_7_GROUPS, early: {} },
    { stage: 8, groups: STAGE_8_GROUPS, early: {} },
  ])(
    'files every stage-$stage owner in exactly one group row',
    ({ stage, groups, early }) => {
      const grouped = [
        ...groups.flatMap(({ owners: ids }) => ids),
        ...Object.keys(early),
      ]

      expect(new Set(grouped)).toHaveProperty('size', grouped.length)
      expect(stageOwners(stage).toSorted(byId)).toStrictEqual(
        grouped.toSorted(byId),
      )
    },
  )

  it.each([
    ...STAGE_2_GROUPS,
    ...STAGE_3_GROUPS,
    ...STAGE_4_GROUPS,
    ...STAGE_5_GROUPS,
    ...STAGE_6_GROUPS,
    ...STAGE_7_GROUPS,
    ...STAGE_8_GROUPS,
  ])('moves the $group group ($issue) out of pending', ({ owners: ids }) => {
    for (const id of ids) {
      expect(Object.keys(coverage.authored), id).toContain(id)
    }
  })
})

describe.each(LOCALES)(
  'Game of Thrones verified revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    // The type Daenerys's selection gives Mirri at a bookmark.
    const mirriType = (bookmark: Bookmark): string | undefined =>
      projected('daenerys-targaryen', bookmark, locale).find(
        ({ person }) => person.id === 'mirri-maz-duur',
      )?.type

    // A selection crosses a stage's edge unchanged, unless the next stage
    // pins a snapshot at the first number past it.
    it.each(STAGES)(
      'keeps the last stage-$stage selection across both stage edges',
      (edge) => {
        for (const owner of owners) {
          for (const [last, next] of unpinnedEdges(owner.id, edge)) {
            expect(projected(owner.id, next, locale), owner.id).toStrictEqual(
              projected(owner.id, last, locale),
            )
          }
        }
      },
    )

    // Each stage's group shows its reached selection at the stage's last
    // episode or chapter, and keeps it past the edge, unless the next stage
    // pins a snapshot at the first number past it (Daenerys at episode 21).
    it.each([
      ...STAGE_2_GROUPS.map((row) => ({ ...row, stage: 2 })),
      ...STAGE_3_GROUPS.map((row) => ({ ...row, stage: 3 })),
      ...STAGE_4_GROUPS.map((row) => ({ ...row, stage: 4 })),
      ...STAGE_5_GROUPS.map((row) => ({ ...row, stage: 5 })),
      ...STAGE_6_GROUPS.map((row) => ({ ...row, stage: 6 })),
      ...STAGE_7_GROUPS.map((row) => ({ ...row, stage: 7 })),
      ...STAGE_8_GROUPS.map((row) => ({ ...row, stage: 8 })),
    ])(
      'holds the $group selections at the stage-$stage edge',
      ({ owners: ids, stage }) => {
        const edge = stageEdge(stage)
        for (const id of ids) {
          const shown = [ep(edge.episode), ch(edge.chapter)].some(
            (bookmark) => projected(id, bookmark, locale).length > 0,
          )

          expect(shown, id).toBe(true)

          for (const [last, next] of unpinnedEdges(id, edge)) {
            expect(projected(id, next, locale), id).toStrictEqual(
              projected(id, last, locale),
            )
          }
        }
      },
    )

    it('tells why Jorah fled Eddard in episode 2 and chapter 37', () => {
      expect(people('jorah-mormont', ep(1))).not.toContain('eddard-stark')
      expect(people('jorah-mormont', ep(2))).toContain('eddard-stark')
      expect(people('jorah-mormont', ch(36))).not.toContain('eddard-stark')
      expect(people('jorah-mormont', ch(37))).toContain('eddard-stark')
    })

    it('gives Jorah his wedding links at episode 1 but chapter 12', () => {
      expect(people('jorah-mormont', ep(1))).toContain('viserys-targaryen')
      expect(projected('jorah-mormont', ch(11), locale)).toStrictEqual([])
      expect(people('jorah-mormont', ch(12))).toContain('viserys-targaryen')
    })

    it('gives Qotho his books-only wedding card at chapter 12 (#1355)', () => {
      const bride = locale === 'it' ? 'Sposa del khal' : 'Khal’s bride'
      const types = (bookmark: Bookmark): string[] =>
        projected('qotho', bookmark, locale).map(({ type }) => type)

      expect(projected('qotho', ch(11), locale)).toStrictEqual([])
      expect(people('qotho', ch(12))).toStrictEqual([
        'drogo',
        'daenerys-targaryen',
      ])
      expect(types(ch(12))).toContain(bride)

      expect(types(ep(6))).not.toContain(bride)
      expect(types(ep(archive.series.episodeCeiling))).not.toContain(bride)
    })

    it('keeps Varys a show-only link', () => {
      expect(people('jorah-mormont', ep(4))).not.toContain('varys')
      expect(people('jorah-mormont', ep(5))).toContain('varys')
      expect(people('illyrio-mopatis', ep(4))).not.toContain('varys')
      expect(people('illyrio-mopatis', ep(5))).toContain('varys')

      expect(
        people('jorah-mormont', ch(archive.series.chapterCeiling)),
      ).not.toContain('varys')
      // The books link the two from Tyrion I (273), where Varys sends Tyrion
      // to Illyrio's house (#1969).
      expect(people('illyrio-mopatis', ch(272))).not.toContain('varys')
      expect(people('illyrio-mopatis', ch(273))).toContain('varys')
      expect(
        people('illyrio-mopatis', ch(archive.series.chapterCeiling)),
      ).toContain('varys')
    })

    it('hands the whip on Viserys to Rakharo in the show and Jhogo in the books', () => {
      expect(people('viserys-targaryen', ep(3))).toContain('rakharo')
      expect(people('viserys-targaryen', ep(3))).not.toContain('jhogo')
      expect(people('viserys-targaryen', ch(24))).toContain('jhogo')
      expect(people('viserys-targaryen', ch(24))).not.toContain('rakharo')
    })

    it('tells Mago’s fate apart in the two media', () => {
      const words = (bookmark: Bookmark): string[] =>
        projected('drogo', bookmark, locale)
          .filter(({ person }) => person.id === 'mago')
          .map(({ summary }) => summary)

      expect(words(ep(8))).toStrictEqual([magoWords('episode', locale)])
      expect(words(ch(62))).toStrictEqual([magoWords('chapter', locale)])
      expect(words(ep(8))).not.toStrictEqual(words(ch(62)))
      expect(people('mago', ep(archive.series.episodeCeiling))).not.toContain(
        'eroeh',
      )
      expect(people('mago', ch(68))).not.toContain('eroeh')
      expect(people('mago', ch(69))).toContain('eroeh')
    })

    it('keeps the books-only roster out of show pages', () => {
      for (const id of ['cohollo', 'haggo', 'jhogo', 'quaro', 'eroeh']) {
        expect(
          projected(id, ep(archive.series.episodeCeiling), locale),
        ).toStrictEqual([])
        expect(projected(id, ch(73), locale)).not.toStrictEqual([])
      }

      // The show names Aggo only in season 2, where his show cards open
      // (#1477).
      expect(projected('aggo', ep(10), locale)).toStrictEqual([])
      expect(projected('aggo', ep(11), locale)).not.toStrictEqual([])
      expect(projected('aggo', ch(73), locale)).not.toStrictEqual([])
    })

    it('opens Mirri’s revenge at chapter 69 and the pyre at chapter 73', () => {
      expect(people('daenerys-targaryen', ch(68))).not.toContain('rakharo')
      expect(mirriType(ch(68))).toBeDefined()
      expect(mirriType(ch(69))).toBeDefined()
      expect(mirriType(ch(69))).not.toBe(mirriType(ch(68)))
      expect(people('daenerys-targaryen', ch(69))).not.toContain('rakharo')
      expect(people('daenerys-targaryen', ch(73))).toContain('rakharo')
      expect(people('daenerys-targaryen', ep(9))).not.toContain('rakharo')
      expect(people('daenerys-targaryen', ep(10))).toContain('rakharo')
    })
  },
)

/** The words Drogo's latest selection in one medium gives Mago. */
function magoWords(mode: 'chapter' | 'episode', locale: Locale): string {
  const drogo = archive.getCharacter('drogo')
  if (drogo === undefined) {
    throw new Error('no drogo')
  }
  const relation = archive
    .datedOf(drogo, 'relationships')
    .filter((dated) => toldIn(dated, mode))
    .flatMap(({ value }) => value)
    .findLast(({ character }) => character === 'mago')
  if (relation === undefined) {
    throw new Error('no mago on drogo')
  }

  return relation.summary[locale]
}

// Winterfell and the North (#1345): each link the two media time or word
// apart, checked just before its pin and at it.
describe.each(LOCALES)(
  'Game of Thrones northern revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    // What one owner's card says about one person at a bookmark.
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const typed = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.type

    it('has Jaime push Bran in episode 1 but chapter 9', () => {
      expect(people('bran-stark', ep(1))).toContain('jaime-lannister')
      expect(people('bran-stark', ch(8))).not.toContain('jaime-lannister')
      expect(people('bran-stark', ch(9))).toContain('jaime-lannister')
    })

    it('names Sansa’s wolf at episode 1 but chapter 16', () => {
      expect(people('sansa-stark', ep(1))).toContain('lady-direwolf')
      expect(people('sansa-stark', ch(15))).not.toContain('lady-direwolf')
      expect(people('sansa-stark', ch(16))).toContain('lady-direwolf')
    })

    it('has Nymeria bite Joffrey at her show gate but in chapter 17', () => {
      expect(people('nymeria', ep(2))).toContain('joffrey-baratheon')
      expect(people('nymeria', ch(8))).toStrictEqual(['arya-stark'])
      expect(people('nymeria', ch(16))).not.toContain('joffrey-baratheon')
      expect(people('nymeria', ch(17))).toContain('joffrey-baratheon')
      expect(said('nymeria', 'arya-stark', ch(17))).not.toBe(
        said('nymeria', 'arya-stark', ep(2)),
      )
    })

    it('gives Grey Wind his master at chapter 11 and the Greatjon at 8 / 54', () => {
      expect(projected('grey-wind', ch(10), locale)).toStrictEqual([])
      expect(people('grey-wind', ch(11))).toStrictEqual(['robb-stark'])
      expect(people('grey-wind', ch(53))).not.toContain('greatjon-umber')
      expect(people('grey-wind', ch(54))).toContain('greatjon-umber')
      expect(projected('grey-wind', ep(7), locale)).toStrictEqual([])
      expect(people('grey-wind', ep(8))).toContain('greatjon-umber')
    })

    it('names Rickon’s wolf at chapter 25 but episode 10', () => {
      expect(people('rickon-stark', ch(24))).not.toContain('shaggydog')
      expect(people('rickon-stark', ch(25))).toContain('shaggydog')
      expect(people('rickon-stark', ep(9))).not.toContain('shaggydog')
      expect(people('rickon-stark', ep(10))).toContain('shaggydog')
    })

    it('has Luwin lead the crypt visit in the books alone', () => {
      expect(people('rickon-stark', ep(9))).not.toContain('osha')
      expect(people('rickon-stark', ep(10))).toContain('osha')
      expect(people('rickon-stark', ep(10))).not.toContain('luwin')
      expect(people('rickon-stark', ch(66))).not.toContain('luwin')
      expect(people('rickon-stark', ch(67))).toContain('luwin')
      expect(people('rickon-stark', ch(67))).toContain('osha')
      expect(people('shaggydog', ep(10))).toContain('bran-stark')
      expect(people('shaggydog', ch(66))).not.toContain('luwin')
      expect(people('shaggydog', ch(67))).toContain('luwin')
    })

    it('brings Osha into the crypts at episode 10 and chapter 67', () => {
      expect(people('osha', ep(9))).not.toContain('rickon-stark')
      expect(people('osha', ep(10))).toContain('rickon-stark')
      expect(people('osha', ch(66))).not.toContain('rickon-stark')
      expect(people('osha', ch(67))).toContain('rickon-stark')
    })

    it('kills Tomard in chapter 50 and lets the show’s survive', () => {
      const lord = ['tomard', 'eddard-stark'] as const

      expect(said(...lord, ch(50))).not.toBe(said(...lord, ch(49)))
      expect(said(...lord, ep(9))).not.toBe(said(...lord, ep(8)))
      expect(said(...lord, ep(9))).not.toBe(said(...lord, ch(50)))
    })

    it('opens Vayon Poole at his death in the show and alive in the books', () => {
      expect(projected('vayon-poole', ch(16), locale)).toStrictEqual([])
      expect(people('vayon-poole', ch(17))).toContain('jeyne-poole')
      expect(people('vayon-poole', ep(8))).toStrictEqual(['eddard-stark'])

      const lord = ['vayon-poole', 'eddard-stark'] as const

      expect(said(...lord, ch(52))).not.toBe(said(...lord, ch(51)))
      expect(said(...lord, ep(8))).toBe(said(...lord, ch(52)))
    })

    it('tells the Twins at chapter 60 and Eddard’s death at 66', () => {
      expect(people('catelyn-stark', ch(59))).not.toContain('walder-frey')
      expect(people('catelyn-stark', ch(60))).toContain('walder-frey')
      expect(people('catelyn-stark', ep(8))).not.toContain('walder-frey')
      expect(people('catelyn-stark', ep(9))).toContain('walder-frey')

      const husband = ['catelyn-stark', 'eddard-stark'] as const

      expect(said(...husband, ch(66))).not.toBe(said(...husband, ch(65)))
      expect(said(...husband, ep(9))).toBe(said(...husband, ch(66)))
      expect(people('robb-stark', ch(63))).not.toContain('jaime-lannister')
      expect(people('robb-stark', ch(64))).toContain('jaime-lannister')
    })

    it('opens Old Nan with Bran in the show and Catelyn in the books', () => {
      expect(people('old-nan', ep(3))).toStrictEqual(['bran-stark'])
      expect(people('old-nan', ch(15))).toStrictEqual(['catelyn-stark'])
      expect(people('old-nan', ch(24))).not.toContain('bran-stark')
      expect(people('old-nan', ch(25))).toContain('bran-stark')
    })

    it('keeps the show’s own scenes out of the books', () => {
      expect(people('benjen-stark', ep(2))).not.toContain('yoren')
      expect(people('benjen-stark', ep(3))).toContain('yoren')
      expect(people('rickon-stark', ep(7))).toStrictEqual(
        people('rickon-stark', ep(1)),
      )
      expect(said('rickon-stark', 'robb-stark', ep(8))).not.toBe(
        said('rickon-stark', 'robb-stark', ep(7)),
      )
      expect(people('osha', ep(6))).not.toContain('luwin')
      expect(people('osha', ep(7))).toContain('luwin')
      expect(people('mordane', ep(7))).toStrictEqual(people('mordane', ep(1)))
      expect(said('mordane', 'sansa-stark', ep(8))).not.toBe(
        said('mordane', 'sansa-stark', ep(7)),
      )
      expect(people('galbart-glover', ep(8))).toContain('greatjon-umber')
      expect(people('galbart-glover', ch(56))).toStrictEqual(['robb-stark'])
    })

    it('swears Theon to King Robb and keeps the show’s scenes out of the books', () => {
      const king = ['theon-greyjoy', 'robb-stark'] as const

      expect(typed(...king, ep(10))).not.toBe(typed(...king, ep(9)))
      expect(typed(...king, ch(73))).toBe(typed(...king, ep(9)))

      for (const id of ['benjen-stark', 'osha', 'galbart-glover']) {
        const last = people(id, ch(73))

        expect(last, id).not.toContain('yoren')
        expect(last, id).not.toContain('luwin')
        expect(last, id).not.toContain('greatjon-umber')
      }
    })

    it('tells Smalljon, Dacey and Jeyne Poole in the books alone', () => {
      expect(people('greatjon-umber', ch(63))).not.toContain('smalljon-umber')
      expect(people('greatjon-umber', ch(64))).toContain('smalljon-umber')
      expect(people('maege-mormont', ch(63))).not.toContain('dacey-mormont')
      expect(people('maege-mormont', ch(64))).toContain('dacey-mormont')
      expect(people('mordane', ch(8))).toContain('jeyne-poole')

      for (const id of ['greatjon-umber', 'maege-mormont', 'mordane']) {
        const last = people(id, ep(archive.series.episodeCeiling))

        expect(last, id).not.toContain('smalljon-umber')
        expect(last, id).not.toContain('dacey-mormont')
        expect(last, id).not.toContain('jeyne-poole')
      }
    })

    it('has Maege proclaim Robb at episode 10 and chapter 72', () => {
      const liege = ['maege-mormont', 'robb-stark'] as const

      expect(typed(...liege, ep(10))).not.toBe(typed(...liege, ep(9)))
      expect(typed(...liege, ch(72))).not.toBe(typed(...liege, ch(71)))
      expect(typed(...liege, ch(72))).toBe(typed(...liege, ep(10)))
    })

    it('gives Harwin his father’s death at chapter 51', () => {
      expect(said('harwin', 'hullen', ch(51))).not.toBe(
        said('harwin', 'hullen', ch(50)),
      )
    })

    it('turns Eddard to the past tense on Rickon’s and Luwin’s pages at 9 / 66', () => {
      for (const owner of ['rickon-stark', 'luwin']) {
        const father = [owner, 'eddard-stark'] as const

        expect(said(...father, ch(66)), owner).not.toBe(said(...father, ch(65)))
        expect(said(...father, ep(9)), owner).not.toBe(said(...father, ep(8)))
        expect(said(...father, ep(9)), owner).toBe(said(...father, ch(66)))
      }
    })

    it('holds Sansa on Arya’s page at episode 8 but chapter 52', () => {
      const sister = ['arya-stark', 'sansa-stark'] as const

      expect(said(...sister, ch(52))).not.toBe(said(...sister, ch(51)))
      expect(said(...sister, ch(51))).not.toBe(said(...sister, ep(8)))
      expect(said(...sister, ep(8))).toBe(said(...sister, ch(52)))
    })

    it('opens Mikken in each medium at its own gate', () => {
      expect(projected('mikken', ep(1), locale)).toStrictEqual([])
      expect(people('mikken', ep(2))).toContain('arya-stark')
      expect(projected('mikken', ch(53), locale)).toStrictEqual([])
      expect(people('mikken', ch(54))).toContain('arya-stark')
    })

    it('keeps the book-only roster and the late northern lords out of show pages', () => {
      for (const id of [
        'hullen',
        'jeyne-poole',
        'hallis-mollen',
        'dacey-mormont',
        'harwin',
        'alyn',
        'wendel-manderly',
      ]) {
        expect(
          projected(id, ep(archive.series.episodeCeiling), locale),
          id,
        ).toStrictEqual([])
        expect(projected(id, ch(73), locale), id).not.toStrictEqual([])
      }

      // The Smalljon's and Robett's show cards open with the North's stage
      // 6 (#1965), at 53 and 57.
      for (const [id, last] of [
        ['smalljon-umber', 52],
        ['robett-glover', 56],
      ] as const) {
        expect(projected(id, ep(last), locale), id).toStrictEqual([])
        expect(projected(id, ch(73), locale), id).not.toStrictEqual([])
      }

      // Rickard Karstark's show cards open in episode 22 (#1653).
      expect(projected('rickard-karstark', ep(21), locale)).toStrictEqual([])
      expect(projected('rickard-karstark', ep(22), locale)).not.toStrictEqual(
        [],
      )
      expect(projected('rickard-karstark', ch(73), locale)).not.toStrictEqual(
        [],
      )

      // Roose's show cards open with episode 14 (#1481): stage 1 has none.
      expect(projected('roose-bolton', ep(10), locale)).toStrictEqual([])
      expect(projected('roose-bolton', ch(73), locale)).not.toStrictEqual([])
    })
  },
)

/**
 * A card's label and summary, empty when there is no card.
 * @param pair The page's owner and the card's person.
 * @param bookmark The reader's bookmark.
 * @param locale The page's locale.
 * @returns The label and summary.
 */
function labelAndWords(
  pair: [string, string],
  bookmark: Bookmark,
  locale: Locale = 'en',
): string {
  const card = wordsOf(pair, bookmark, locale)

  return `${card?.type ?? ''} ${card?.summary ?? ''}`
}

/** The current card one owner shows for one person at a bookmark. */
function wordsOf(
  [owner, person]: [string, string],
  bookmark: Bookmark,
  locale: Locale,
): RelationshipView | undefined {
  return projected(owner, bookmark, locale).find(
    (relation) => relation.person.id === person,
  )
}

// The Night's Watch cast (#1347): the links the two media time or word
// differently. Each check compares the bookmark before a pin with the pin.
describe.each(LOCALES)(
  'Game of Thrones Night’s Watch revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    // The card an owner's selection gives one person at a bookmark.
    const card = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): RelationshipView | undefined =>
      projected(owner, bookmark, locale).find(
        (relation) => relation.person.id === person,
      )
    // Yoren's whole card on Arya, type and words, at a bookmark.
    const yorenOnArya = (bookmark: Bookmark): string => {
      const view = card('yoren', 'arya-stark', bookmark)

      return view === undefined ? '' : `${view.type} · ${view.summary}`
    }
    // Ned's words on Jon's page, Jafer's type on Jaremy's, Jon's on Halder's.
    const ned = (bookmark: Bookmark): string | undefined =>
      card('jon-snow', 'eddard-stark', bookmark)?.summary
    const jafer = (bookmark: Bookmark): string | undefined =>
      card('jaremy-rykker', 'jafer-flowers', bookmark)?.type
    const halderJon = (bookmark: Bookmark): string | undefined =>
      card('halder', 'jon-snow', bookmark)?.summary

    it('has the show’s Ned behead Will and the book’s behead Gared', () => {
      expect(people('will', ep(1))).toContain('eddard-stark')
      expect(people('will', ch(archive.series.chapterCeiling))).not.toContain(
        'eddard-stark',
      )
      expect(people('gared', ch(1))).not.toContain('eddard-stark')
      expect(people('gared', ch(2))).toContain('eddard-stark')
      expect(people('gared', ep(archive.series.episodeCeiling))).not.toContain(
        'eddard-stark',
      )
    })

    it('lets Tyrion stop the armory fight in the show and Donal Noye in the books', () => {
      expect(people('jon-snow', ep(2))).not.toContain('alliser-thorne')
      expect(people('jon-snow', ep(3))).toContain('alliser-thorne')

      const tyrionShow = card('jon-snow', 'tyrion-lannister', ep(3))?.summary
      const tyrionBooks = card('jon-snow', 'tyrion-lannister', ch(20))?.summary

      expect(tyrionShow).toBeDefined()
      expect(tyrionBooks).toBeDefined()
      expect(tyrionShow).not.toBe(tyrionBooks)
      expect(people('jon-snow', ep(3))).not.toContain('donal-noye')
      expect(people('jon-snow', ch(19))).not.toContain('donal-noye')
      expect(people('jon-snow', ch(20))).toContain('donal-noye')
    })

    it('tells Ned’s death on Jon’s page at episode 9 and chapter 66', () => {
      expect(ned(ep(8))).toBeDefined()
      expect(ned(ep(9))).not.toBe(ned(ep(8)))
      expect(ned(ch(65))).toBeDefined()
      expect(ned(ch(66))).not.toBe(ned(ch(65)))
      // The books name Ned by the lordship he held then and tell his arrest
      // as its own sentence (#2719); the show names him the same way in its
      // own words (#2716).
      const { show, books } = {
        en: {
          show: 'Eddard Stark, then Lord of Winterfell, whose bastard son Jon is. Arrested for treason, he was beheaded in King’s Landing.',
          books:
            'Eddard Stark, then Lord of Winterfell, whose bastard son Jon is. Eddard was arrested for treason and beheaded in King’s Landing.',
        },
        it: {
          show: 'Eddard Stark, allora lord di Grande Inverno, di cui Jon è il figlio bastardo. Arrestato per tradimento, è stato decapitato ad Approdo del Re.',
          books:
            'Eddard Stark, allora lord di Grande Inverno, di cui Jon è il figlio bastardo. Eddard è stato arrestato per tradimento e decapitato ad Approdo del Re.',
        },
      }[locale]

      expect(ned(ep(9))).toBe(show)
      expect(ned(ch(66))).toBe(books)
    })

    it('gives Jeor the letter for Jon in the books alone', () => {
      expect(projected('jeor-mormont', ch(19), locale)).toStrictEqual([])
      expect(people('jeor-mormont', ch(20))).toContain('jon-snow')
      expect(people('jeor-mormont', ep(6))).not.toContain('jon-snow')
      expect(people('jeor-mormont', ep(7))).toContain('jon-snow')
    })

    it('opens Rast at episode 3 but chapter 27', () => {
      expect(projected('rast', ep(2), locale)).toStrictEqual([])
      expect(people('rast', ep(3))).toContain('jon-snow')
      expect(people('rast', ep(3))).not.toContain('samwell-tarly')
      expect(people('rast', ep(4))).toContain('samwell-tarly')
      expect(projected('rast', ch(26), locale)).toStrictEqual([])
      expect(people('rast', ch(27))).toContain('samwell-tarly')
    })

    it('sends Yoren north with Gendry in the show alone', () => {
      expect(people('yoren', ep(8))).not.toContain('arya-stark')
      expect(people('yoren', ep(9))).toContain('arya-stark')
      expect(people('yoren', ch(65))).not.toContain('arya-stark')
      expect(people('yoren', ch(66))).toContain('arya-stark')
      expect(people('yoren', ep(9))).not.toContain('gendry')
      expect(people('yoren', ep(10))).toContain('gendry')
      expect(people('yoren', ch(73))).not.toContain('gendry')
    })

    // The books' card on Arya at chapter 93 stays out of the show: an entry
    // that lost its `source` would reach the episodes from 13.
    it('keeps Yoren’s chapter-93 card on Arya out of the show', () => {
      const books = yorenOnArya(ch(93))

      expect(books).not.toBe('')
      for (let count = 13; count <= 73; count += 1) {
        expect(yorenOnArya(ep(count)), `episode ${String(count)}`).not.toBe(
          books,
        )
      }
    })

    it('kills Jaremy by Jafer’s corpse in the books alone', () => {
      expect(jafer(ch(60))).toBeDefined()
      expect(jafer(ch(61))).not.toBe(jafer(ch(60)))
      expect(people('jafer-flowers', ch(60))).not.toContain('jaremy-rykker')
      expect(people('jafer-flowers', ch(61))).toContain('jaremy-rykker')
      expect(
        people('jafer-flowers', ep(archive.series.episodeCeiling)),
      ).not.toContain('jaremy-rykker')
    })

    it('opens Othell’s show cards where the show names him', () => {
      // "Mockingbird" (37), #2514: the show's season 1 officer is unnamed.
      expect(projected('othell-yarwyck', ep(36), locale)).toStrictEqual([])
      expect(people('othell-yarwyck', ep(37))).toContain('jon-snow')
      // The choosing (42): Othell counts the votes, and Sam's card opens.
      expect(people('othell-yarwyck', ep(41))).not.toContain('samwell-tarly')
      expect(people('othell-yarwyck', ep(42))).toContain('samwell-tarly')
      // Othell's first book cards are the choosing of Jon XII (223, #1768),
      // none of them the oath.
      expect(projected('othell-yarwyck', ch(222), locale)).toStrictEqual([])
      expect(people('othell-yarwyck', ch(223))).toContain('jon-snow')
      expect(
        wordsOf(['othell-yarwyck', 'jon-snow'], ch(223), locale)?.summary,
      ).not.toBe(
        wordsOf(['othell-yarwyck', 'jon-snow'], ep(37), locale)?.summary,
      )
      expect(people('jaremy-rykker', ep(6))).not.toContain('jon-snow')
      expect(people('jaremy-rykker', ep(7))).toContain('jon-snow')
      expect(
        people('jaremy-rykker', ch(archive.series.chapterCeiling)),
      ).not.toContain('jon-snow')
    })

    it('has Halder ride after Jon in the books alone', () => {
      expect(halderJon(ch(70))).toBeDefined()
      expect(halderJon(ch(71))).not.toBe(halderJon(ch(70)))
      expect(halderJon(ep(archive.series.episodeCeiling))).toBeDefined()
      expect(halderJon(ep(archive.series.episodeCeiling))).not.toBe(
        halderJon(ch(71)),
      )
    })

    it('names Jorah on Jeor’s page in the show alone until his death', () => {
      expect(people('jeor-mormont', ep(8))).not.toContain('jorah-mormont')
      expect(people('jeor-mormont', ep(9))).toContain('jorah-mormont')
      expect(people('jeor-mormont', ep(10))).toContain('jorah-mormont')
      expect(people('jeor-mormont', ch(61))).toContain('jon-snow')
      expect(people('jeor-mormont', ch(61))).not.toContain('jorah-mormont')
      // The books name Jorah on his page only at Jeor's death, in Samwell
      // II (177, #1656).
      expect(people('jeor-mormont', ch(176))).not.toContain('jorah-mormont')
      expect(people('jeor-mormont', ch(177))).toContain('jorah-mormont')
    })

    it('has Sam bring Jon word of Robb in the show alone', () => {
      const samShow = card('jon-snow', 'samwell-tarly', ep(9))?.summary
      const samBooks = card('jon-snow', 'samwell-tarly', ch(66))?.summary

      expect(samShow).toBeDefined()
      expect(samBooks).toBeDefined()
      expect(samShow).not.toBe(
        card('jon-snow', 'samwell-tarly', ep(8))?.summary,
      )
      expect(samBooks).not.toBe(samShow)
      expect(samBooks).toBe(card('jon-snow', 'samwell-tarly', ch(53))?.summary)
    })

    it('keeps the Wall’s books-only roster out of show pages', () => {
      for (const id of ['donal-noye', 'chett', 'todder', 'bowen-marsh']) {
        expect(
          projected(id, ep(archive.series.episodeCeiling), locale),
        ).toStrictEqual([])
        expect(projected(id, ch(73), locale)).not.toStrictEqual([])
      }
    })

    it.each([
      // owner, the chapter of an entry, a person it adds there
      ['donal-noye', 20, 'jon-snow'],
      ['todder', 20, 'jon-snow'],
      ['todder', 71, 'samwell-tarly'],
      ['bowen-marsh', 22, 'tyrion-lannister'],
      ['bowen-marsh', 49, 'samwell-tarly'],
      ['chett', 42, 'aemon'],
      ['chett', 49, 'samwell-tarly'],
    ])('opens %s’s chapter %i entry with %s', (owner, chapter, person) => {
      expect(people(owner, ch(chapter - 1))).not.toContain(person)
      expect(people(owner, ch(chapter))).toContain(person)
    })
  },
)

// King's Landing, the riverlands and the Vale (#1346): the links the two
// media time or word differently. Each check compares the bookmark before a
// pin with the pin, so moving the entry fails it.
describe.each(LOCALES)(
  'Game of Thrones King’s Landing revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const type = (
      pair: [string, string],
      bookmark: Bookmark,
    ): string | undefined => wordsOf(pair, bookmark, locale)?.type
    const summary = (
      pair: [string, string],
      bookmark: Bookmark,
    ): string | undefined => wordsOf(pair, bookmark, locale)?.summary

    it('tells the twins are lovers at episode 1 but chapter 9', () => {
      const twins: [string, string] = ['cersei-lannister', 'jaime-lannister']
      const lover = type(twins, ep(1))

      expect(lover).toBeDefined()
      expect(type(twins, ch(8))).not.toBe(lover)
      expect(type(twins, ch(9))).toBe(lover)
      expect(people('jaime-lannister', ep(1))).toContain('bran-stark')
      expect(people('jaime-lannister', ch(8))).not.toContain('bran-stark')
      expect(people('jaime-lannister', ch(9))).toContain('bran-stark')
    })

    it('names Jaime the children’s father at episode 7 and chapter 50', () => {
      for (const child of [
        'joffrey-baratheon',
        'myrcella-baratheon',
        'tommen-baratheon',
      ]) {
        expect(people(child, ep(6)), child).not.toContain('jaime-lannister')
        expect(people(child, ep(7)), child).toContain('jaime-lannister')
        expect(people(child, ch(49)), child).not.toContain('jaime-lannister')
        expect(people(child, ch(50)), child).toContain('jaime-lannister')
      }
    })

    it('puts Robert in the past tense at his death in each medium', () => {
      for (const owner of [
        'cersei-lannister',
        'joffrey-baratheon',
        'ilyn-payne',
        'barristan-selmy',
        'gendry',
      ]) {
        const robert: [string, string] = [owner, 'robert-baratheon']

        expect(summary(robert, ep(7)), owner).toBeDefined()
        expect(summary(robert, ep(7)), owner).not.toBe(summary(robert, ep(6)))
        expect(summary(robert, ch(50)), owner).not.toBe(summary(robert, ch(49)))
      }
    })

    it('tells Eddard’s death at episode 9 and chapter 66', () => {
      for (const owner of ['cersei-lannister', 'pycelle', 'renly-baratheon']) {
        const ned: [string, string] = [owner, 'eddard-stark']

        expect(summary(ned, ep(9)), owner).toBeDefined()
        expect(summary(ned, ep(9)), owner).not.toBe(summary(ned, ep(8)))
        expect(summary(ned, ch(66)), owner).not.toBe(summary(ned, ch(65)))
      }

      expect(people('ilyn-payne', ch(65))).not.toContain('eddard-stark')
      expect(people('ilyn-payne', ch(66))).toContain('eddard-stark')
      expect(people('ilyn-payne', ep(8))).not.toContain('eddard-stark')
      expect(people('ilyn-payne', ep(9))).toContain('eddard-stark')
    })

    it('tells Sansa’s plea to Joffrey at episode 8 and chapter 58', () => {
      const sansa: [string, string] = ['joffrey-baratheon', 'sansa-stark']

      expect(summary(sansa, ep(7))).toBeDefined()
      expect(summary(sansa, ep(8))).not.toBe(summary(sansa, ep(7)))
      expect(summary(sansa, ch(57))).toBeDefined()
      expect(summary(sansa, ch(58))).not.toBe(summary(sansa, ch(57)))
      expect(summary(sansa, ep(8))).toBe(summary(sansa, ch(58)))
    })

    it('tells Robin’s wish to see Tyrion fly at episode 5 and chapter 39', () => {
      const tyrion: [string, string] = ['robin-arryn', 'tyrion-lannister']
      const robin: [string, string] = ['lysa-arryn', 'robin-arryn']

      expect(summary(tyrion, ch(38))).toBeDefined()
      expect(summary(tyrion, ch(39))).not.toBe(summary(tyrion, ch(38)))
      expect(summary(tyrion, ep(5))).toBe(summary(tyrion, ch(39)))
      expect(summary(robin, ch(38))).toBeDefined()
      expect(summary(robin, ch(39))).not.toBe(summary(robin, ch(38)))
      expect(summary(robin, ep(5))).toBe(summary(robin, ch(39)))
    })

    it('stops calling Robert the children’s father at his death', () => {
      for (const child of [
        'joffrey-baratheon',
        'myrcella-baratheon',
        'tommen-baratheon',
      ]) {
        const robert: [string, string] = [child, 'robert-baratheon']

        expect(type(robert, ch(50)), child).not.toBe(type(robert, ch(49)))
        expect(type(robert, ep(7)), child).not.toBe(type(robert, ep(6)))
      }
    })

    it('has Sandor guard a king from Robert’s death', () => {
      const joffrey: [string, string] = ['sandor-clegane', 'joffrey-baratheon']

      expect(summary(joffrey, ep(7))).not.toBe(summary(joffrey, ep(6)))
      expect(summary(joffrey, ch(50))).not.toBe(summary(joffrey, ch(49)))
    })

    it('keeps Varys’s meeting with Illyrio and his informer to the show', () => {
      expect(people('varys', ep(4))).not.toContain('illyrio-mopatis')
      expect(people('varys', ep(5))).toContain('illyrio-mopatis')
      expect(people('varys', ep(4))).not.toContain('jorah-mormont')
      expect(people('varys', ep(5))).toContain('jorah-mormont')
      expect(people('varys', ch(archive.series.chapterCeiling))).not.toContain(
        'illyrio-mopatis',
      )
      // The books bring Jorah's reports to the council in Eddard VIII.
      expect(people('varys', ch(33))).not.toContain('jorah-mormont')
      expect(people('varys', ch(34))).toContain('jorah-mormont')
      expect(type(['varys', 'eddard-stark'], ch(59))).not.toBe(
        type(['varys', 'eddard-stark'], ch(58)),
      )
    })

    it('makes Renly and Loras lovers in the show alone', () => {
      const pair: [string, string] = ['renly-baratheon', 'loras-tyrell']
      const lover = type(pair, ep(5))

      expect(people('renly-baratheon', ep(4))).not.toContain('loras-tyrell')
      expect(lover).toBeDefined()
      expect(people('renly-baratheon', ch(49))).not.toContain('loras-tyrell')
      expect(people('renly-baratheon', ch(50))).toContain('loras-tyrell')
      expect(type(pair, ch(50))).not.toBe(lover)
      expect(people('loras-tyrell', ep(4))).not.toContain('renly-baratheon')
      expect(people('loras-tyrell', ep(5))).toContain('renly-baratheon')
      expect(people('loras-tyrell', ch(49))).not.toContain('renly-baratheon')
      expect(people('loras-tyrell', ch(50))).toContain('renly-baratheon')
    })

    it('gives the rose at chapter 30 and the fight with Gregor at 31', () => {
      expect(people('loras-tyrell', ch(29))).toStrictEqual([])
      expect(people('loras-tyrell', ch(30))).toStrictEqual(['sansa-stark'])
      expect(people('loras-tyrell', ch(31))).toContain('gregor-clegane')
      expect(people('loras-tyrell', ep(5))).toContain('gregor-clegane')
      expect(people('gregor-clegane', ch(30))).not.toContain('loras-tyrell')
      expect(people('gregor-clegane', ch(31))).toContain('loras-tyrell')
      expect(people('sandor-clegane', ch(30))).not.toContain('gregor-clegane')
      expect(people('sandor-clegane', ch(31))).toContain('gregor-clegane')
    })

    // The books give the two cards on each other only at Tywin's funeral,
    // Cersei II (233), in stage 5 (#1858).
    it('keeps Cersei’s and Lancel’s affair to the show until chapter 233', () => {
      expect(people('cersei-lannister', ep(9))).not.toContain(
        'lancel-lannister',
      )
      expect(people('cersei-lannister', ep(10))).toContain('lancel-lannister')
      expect(people('lancel-lannister', ep(9))).not.toContain(
        'cersei-lannister',
      )
      expect(people('lancel-lannister', ep(10))).toContain('cersei-lannister')

      for (const chapter of [73, 232]) {
        expect(people('cersei-lannister', ch(chapter))).not.toContain(
          'lancel-lannister',
        )
        expect(people('lancel-lannister', ch(chapter))).not.toContain(
          'cersei-lannister',
        )
      }

      expect(people('cersei-lannister', ch(233))).toContain('lancel-lannister')
      expect(people('lancel-lannister', ch(233))).toContain('cersei-lannister')

      // The books tell the bedding only at Darry, Jaime IV (256).
      const affair = {
        en: /affair|lover|bedd|lay with|lain with/u,
        it: /relazione|amant|a letto|giaciut/u,
      } as const

      for (const chapter of [233, 255]) {
        for (const [owner, person] of [
          ['cersei-lannister', 'lancel-lannister'],
          ['lancel-lannister', 'cersei-lannister'],
        ] as const) {
          for (const lang of ['en', 'it'] as const) {
            const words = labelAndWords([owner, person], ch(chapter), lang)

            expect(words).not.toMatch(affair[lang])
            expect(words).not.toBe(labelAndWords([owner, person], ep(41), lang))
          }
        }
      }
    })

    it('has Robb kill Wallen in the show and Grey Wind in the books', () => {
      expect(people('wallen', ep(6))).toContain('robb-stark')
      expect(people('wallen', ep(6))).not.toContain('grey-wind')
      expect(people('wallen', ch(38))).toContain('grey-wind')
      expect(people('wallen', ch(38))).not.toContain('robb-stark')
    })

    it('splits Tywin’s first links between episode 7 and chapter 57', () => {
      const jaime: [string, string] = ['tywin-lannister', 'jaime-lannister']

      expect(people('tywin-lannister', ep(7))).not.toContain('kevan-lannister')
      expect(people('tywin-lannister', ep(8))).toContain('kevan-lannister')
      expect(people('tywin-lannister', ch(57))).toContain('kevan-lannister')
      expect(summary(jaime, ep(7))).toBeDefined()
      expect(summary(jaime, ep(7))).not.toBe(summary(jaime, ch(57)))
    })

    it.each([
      // owner, the chapter of an entry, a person it adds there
      ['tyrion-lannister', 6, 'jon-snow'],
      ['petyr-baelish', 21, 'eddard-stark'],
      ['varys', 21, 'eddard-stark'],
      ['mycah', 17, 'sandor-clegane'],
      ['sandor-clegane', 17, 'mycah'],
      ['masha-heddle', 57, 'tywin-lannister'],
      ['beric-dondarrion', 44, 'thoros-of-myr'],
      ['stevron-frey', 72, 'robb-stark'],
      ['brynden-tully', 56, 'robb-stark'],
      ['mandon-moore', 58, 'barristan-selmy'],
      ['lyn-corbray', 43, 'lysa-arryn'],
      ['shagga', 57, 'tywin-lannister'],
    ])('opens %s’s chapter %i entry with %s', (owner, chapter, person) => {
      expect(people(owner, ch(chapter - 1))).not.toContain(person)
      expect(people(owner, ch(chapter))).toContain(person)
    })

    it('pins the show’s side of those links to its episodes', () => {
      expect(people('tyrion-lannister', ep(1))).toContain('jon-snow')
      expect(people('petyr-baelish', ep(2))).toStrictEqual([])
      expect(people('petyr-baelish', ep(3))).toContain('eddard-stark')
      expect(people('mycah', ep(3))).not.toContain('sandor-clegane')
      expect(people('mycah', ep(4))).toContain('sandor-clegane')
      expect(
        people('masha-heddle', ep(archive.series.episodeCeiling)),
      ).not.toContain('tywin-lannister')
      // The show's Beric names Thoros from the hollow hill, "And Now His
      // Watch Is Ended" (episode 24, #1654).
      expect(people('beric-dondarrion', ep(23))).not.toContain('thoros-of-myr')
      expect(people('beric-dondarrion', ep(24))).toContain('thoros-of-myr')
    })

    it('keeps the show-only recruits out of book pages', () => {
      expect(projected('hot-pie', ep(9), locale)).toStrictEqual([])
      expect(projected('hot-pie', ep(10), locale)).not.toStrictEqual([])
      expect(projected('hot-pie', ch(73), locale)).toStrictEqual([])
      // Lommy's show record opens at episode 31, past stage 2 (#1457), with
      // his show cards (#1766).
      expect(projected('lommy', ep(30), locale)).toStrictEqual([])
      expect(projected('lommy', ep(31), locale)).not.toStrictEqual([])
    })

    // Yohn Royce's and Anya Waynwood's show cards open at the lords'
    // questions, episode 38 (#1765).
    it.each(['yohn-royce', 'anya-waynwood'])(
      'opens %s’s show cards at episode 38',
      (id) => {
        expect(projected(id, ep(37), locale)).toStrictEqual([])
        expect(projected(id, ep(38), locale)).not.toStrictEqual([])
        expect(projected(id, ch(73), locale)).not.toStrictEqual([])
      },
    )

    // Podrick's show cards open as he waits with Tyrion for the Dornish,
    // episode 31 (#1767).
    it('opens Podrick’s show cards at episode 31', () => {
      expect(projected('podrick-payne', ep(30), locale)).toStrictEqual([])
      expect(projected('podrick-payne', ep(31), locale)).not.toStrictEqual([])
      expect(projected('podrick-payne', ch(73), locale)).not.toStrictEqual([])
    })

    it('keeps the riverlands and Vale books-only roster out of show pages', () => {
      for (const id of [
        'boros-blount',
        'mandon-moore',
        'arys-oakheart',
        'balon-swann',
        'robar-royce',
        'jason-mallister',
        'donnel-waynwood',
        'nestor-royce',
        'mya-stone',
        'lyn-corbray',
      ]) {
        expect(
          projected(id, ep(archive.series.episodeCeiling), locale),
          id,
        ).toStrictEqual([])
        expect(projected(id, ch(73), locale), id).not.toStrictEqual([])
      }

      // Dontos's show cards open at his death, episode 33 (#1763).
      expect(projected('dontos-hollard', ep(32), locale)).toStrictEqual([])
      expect(projected('dontos-hollard', ep(33), locale)).not.toStrictEqual([])
      expect(projected('dontos-hollard', ch(73), locale)).not.toStrictEqual([])

      // Thoros's show cards open at his show gate, episode 22 (#1654).
      expect(projected('thoros-of-myr', ep(21), locale)).toStrictEqual([])
      expect(projected('thoros-of-myr', ep(22), locale)).not.toStrictEqual([])
      expect(projected('thoros-of-myr', ch(73), locale)).not.toStrictEqual([])

      // The Tullys' show cards open at Hoster's funeral, episode 23 (#1653).
      for (const id of ['edmure-tully', 'hoster-tully', 'brynden-tully']) {
        expect(projected(id, ep(22), locale), id).toStrictEqual([])
        expect(projected(id, ep(23), locale), id).not.toStrictEqual([])
        expect(projected(id, ch(73), locale), id).not.toStrictEqual([])
      }
    })
  },
)

/**
 * Dontos's book cards, by their English text (#1424): Sansa V (chapter 58)
 * shows him only drunk at court, and Sansa saves him and Joffrey makes him a
 * fool in Sansa I of A Clash of Kings (chapter 76).
 */
const DONTOS_CARDS: { chapter: number; texts: string[] }[] = [
  {
    chapter: 58,
    texts: [
      'Noblewoman at court',
      'Eddard Stark’s daughter, whom he starts to hail, drunk, until Ser Balon Swann warns him away.',
      'The young king, at whose court he turns up drunk.',
    ],
  },
  {
    chapter: 76,
    texts: [
      'Saviour',
      'Eddard Stark’s daughter, who talks the king out of killing him.',
      'The young king, who wants him killed for coming to court drunk, then makes him his fool.',
    ],
  },
]

describe.each(
  DONTOS_CARDS.flatMap(({ chapter, texts }) =>
    texts.map((text) => ({ chapter, text })),
  ),
)('Dontos’s card “$text”', ({ chapter, text }) => {
  const shown = (count: number): boolean =>
    JSON.stringify(projected('dontos-hollard', ch(count), 'en')).includes(
      JSON.stringify(text),
    )

  it('opens at its chapter, not one before', () => {
    expect(shown(chapter - 1)).toBe(false)
    expect(shown(chapter)).toBe(true)
  })
})

// Essos and Qarth in stage 2 (#1477): each link the two media time or tell
// apart, checked just before its pin and at it.
describe.each(LOCALES)(
  'Game of Thrones stage-2 Essos revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const typed = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.type
    // What Daenerys's card says of Rakharo at a bookmark.
    const rakharoWords = (bookmark: Bookmark): string | undefined =>
      wordsOf(['daenerys-targaryen', 'rakharo'], bookmark, locale)?.summary
    // What an owner's own card says of Daenerys at a bookmark.
    const ownWords = (owner: string, bookmark: Bookmark): string | undefined =>
      wordsOf([owner, 'daenerys-targaryen'], bookmark, locale)?.summary

    it('opens Quaithe’s cards at chapter 86, where she introduces herself', () => {
      expect(projected('quaithe', ch(85), locale)).toStrictEqual([])
      expect(people('quaithe', ch(86))).toStrictEqual([
        'daenerys-targaryen',
        'jhogo',
      ])
      expect(people('jhogo', ch(85))).not.toContain('quaithe')
      expect(people('jhogo', ch(86))).toContain('quaithe')
      expect(
        projected('quaithe', ep(archive.series.episodeCeiling), locale),
      ).toStrictEqual([])
    })

    it('names the dragons on Daenerys’s book page at chapter 86 alone', () => {
      for (const dragon of ['drogon', 'rhaegal', 'viserion']) {
        expect(people('daenerys-targaryen', ch(85))).not.toContain(dragon)
        expect(people('daenerys-targaryen', ch(86))).toContain(dragon)
        expect(projected(dragon, ch(86), locale)).not.toStrictEqual([])
        // The show names Drogon at episode 40 and his brothers in season 5;
        // before that no dragon has a show card (#1770).
        expect(projected(dragon, ep(39), locale)).toStrictEqual([])
      }
      // Rhaegal and Viserion's show cards open at "The Wars To Come" (41),
      // the episode that names them (#1863).
      for (const dragon of ['rhaegal', 'viserion']) {
        expect(projected(dragon, ep(40), locale)).toStrictEqual([])
        expect(projected(dragon, ep(41), locale)).not.toStrictEqual([])
      }
    })

    it('turns Rakharo’s and Irri’s own show cards to the past where each dies', () => {
      expect(ownWords('rakharo', ep(12))).not.toBe(ownWords('rakharo', ep(11)))
      expect(ownWords('irri', ep(16))).not.toBe(ownWords('irri', ep(15)))

      expect(people('irri', ep(16))).toStrictEqual([
        'daenerys-targaryen',
        'doreah',
      ])
    })

    it('ends Doreah in the Red Waste at chapter 86 but in Xaro’s vault at episode 20', () => {
      expect(typed('daenerys-targaryen', 'doreah', ch(86))).toBeDefined()
      expect(people('daenerys-targaryen', ch(86))).not.toContain(
        'xaro-xhoan-daxos',
      )
      expect(people('doreah', ep(14))).not.toContain('xaro-xhoan-daxos')
      expect(people('doreah', ep(15))).toContain('xaro-xhoan-daxos')
      expect(typed('doreah', 'xaro-xhoan-daxos', ep(19))).not.toBe(
        typed('doreah', 'xaro-xhoan-daxos', ep(20)),
      )
      expect(people('doreah', ch(archive.series.chapterCeiling))).not.toContain(
        'xaro-xhoan-daxos',
      )
    })

    it('kills Rakharo on Daenerys’s show page at episode 12', () => {
      expect(people('daenerys-targaryen', ep(10))).not.toContain('kovarro')
      expect(people('daenerys-targaryen', ep(11))).toContain('kovarro')
      expect(rakharoWords(ep(11))).toBeDefined()
      expect(rakharoWords(ep(12))).not.toBe(rakharoWords(ep(11)))
    })

    it('gives Xaro his show and book cards at their own gates', () => {
      expect(projected('xaro-xhoan-daxos', ep(14), locale)).toStrictEqual([])
      expect(people('xaro-xhoan-daxos', ep(15))).toContain('kovarro')
      expect(projected('xaro-xhoan-daxos', ch(113), locale)).toStrictEqual([])
      expect(people('xaro-xhoan-daxos', ch(114))).toContain('pyat-pree')
      expect(people('xaro-xhoan-daxos', ch(114))).not.toContain('kovarro')
      expect(people('xaro-xhoan-daxos', ep(19))).not.toContain('malakho')
      expect(people('xaro-xhoan-daxos', ep(20))).toContain('malakho')
      expect(people('xaro-xhoan-daxos', ch(137))).not.toContain('doreah')
    })

    it('keeps Pyat Pree, Quaithe and the books’ rescuers off show pages', () => {
      for (const owner of ['daenerys-targaryen', 'jorah-mormont']) {
        const shown = people(owner, ep(20))
        for (const id of [
          'pyat-pree',
          'quaithe',
          'strong-belwas',
          'arstan-whitebeard',
          'drogon',
        ]) {
          expect(shown, `${owner} ${id}`).not.toContain(id)
        }
      }

      expect(people('daenerys-targaryen', ch(136))).not.toContain(
        'strong-belwas',
      )
      expect(people('daenerys-targaryen', ch(137))).toContain('strong-belwas')
    })

    it('has Jhogo and Rakharo stop Pyat Pree in chapter 122', () => {
      for (const owner of ['jhogo', 'rakharo']) {
        expect(people(owner, ch(121))).not.toContain('pyat-pree')
        expect(people(owner, ch(122))).toContain('pyat-pree')
      }
    })

    it('keeps Kovarro and Malakho out of book pages', () => {
      for (const id of ['kovarro', 'malakho']) {
        expect(
          projected(id, ch(archive.series.chapterCeiling), locale),
        ).toStrictEqual([])
        expect(people('daenerys-targaryen', ch(143))).not.toContain(id)
      }
    })
  },
)

// The King's Landing and Blackwater cast in stage 2 (#1479): each new
// character's cards open at its gate, and each medium keeps its own.
describe.each(LOCALES)(
  'Game of Thrones stage-2 King’s Landing revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)

    it('opens each new book character’s cards at the chapter that names them', () => {
      for (const [id, gate] of [
        ['jacelyn-bywater', 82],
        ['hallyne', 94],
        ['lollys-stokeworth', 118],
        ['osmund-kettleblack', 123],
        ['alayaya', 128],
        ['garlan-tyrell', 139],
      ] as const) {
        expect(projected(id, ch(gate - 1), locale), id).toStrictEqual([])
        expect(projected(id, ch(gate), locale), id).not.toStrictEqual([])
        expect(
          projected(id, ep(archive.series.episodeCeiling), locale),
          id,
        ).toStrictEqual([])
      }
    })

    it('keeps Daisy to the show and gives her three steps', () => {
      expect(projected('daisy', ep(10), locale)).toStrictEqual([])
      expect(people('daisy', ep(11))).toStrictEqual(['ros'])
      expect(people('daisy', ep(12))).not.toContain('pycelle')
      expect(people('daisy', ep(13))).toContain('pycelle')
      expect(people('daisy', ep(13))).not.toContain('joffrey-baratheon')
      expect(people('daisy', ep(14))).toContain('joffrey-baratheon')
      expect(
        projected('daisy', ch(archive.series.chapterCeiling), locale),
      ).toStrictEqual([])
    })

    it('turns the City Watch over in Tyrion’s cards at 12 in the show and 82 in the books', () => {
      expect(people('tyrion-lannister', ep(11))).not.toContain('janos-slynt')
      expect(people('tyrion-lannister', ep(12))).toContain('janos-slynt')
      expect(people('tyrion-lannister', ep(12))).not.toContain(
        'jacelyn-bywater',
      )
      expect(people('tyrion-lannister', ch(81))).not.toContain(
        'jacelyn-bywater',
      )
      expect(people('tyrion-lannister', ch(82))).toContain('jacelyn-bywater')
    })

    it('keeps the books’ King’s Landing cast off show pages and the show’s off book pages', () => {
      expect(people('tyrion-lannister', ep(20))).not.toContain(
        'jacelyn-bywater',
      )
      expect(people('tyrion-lannister', ep(20))).not.toContain(
        'osmund-kettleblack',
      )

      expect(people('cersei-lannister', ep(18))).toContain('ros')
      expect(people('cersei-lannister', ep(18))).not.toContain('alayaya')
      expect(people('cersei-lannister', ch(127))).not.toContain('alayaya')
      expect(people('cersei-lannister', ch(128))).toContain('alayaya')
      expect(people('cersei-lannister', ch(128))).not.toContain('ros')
    })

    it('has the show’s Pycelle arrested at 13 and Sansa freed of Joffrey at 20', () => {
      expect(people('pycelle', ep(12))).not.toContain('daisy')
      expect(people('pycelle', ep(13))).toContain('daisy')
      expect(people('pycelle', ch(99))).toContain('shagga')
      expect(people('pycelle', ep(13))).not.toContain('shagga')
      expect(people('sansa-stark', ep(19))).not.toContain('petyr-baelish')
      expect(people('sansa-stark', ep(20))).toContain('petyr-baelish')
      expect(people('sansa-stark', ch(139))).toContain('dontos-hollard')
      expect(people('sansa-stark', ch(139))).not.toContain('petyr-baelish')
    })

    it('opens Sansa’s beating and rescue cards at episodes 14 and 16 and Joffrey’s match at 20', () => {
      expect(people('sansa-stark', ep(13))).toContain('shae')
      expect(people('sansa-stark', ep(13))).not.toContain('tyrion-lannister')
      expect(people('sansa-stark', ep(14))).toContain('tyrion-lannister')
      expect(people('sansa-stark', ch(105))).not.toContain('tyrion-lannister')
      expect(people('sansa-stark', ch(106))).toContain('tyrion-lannister')
      expect(people('sansa-stark', ep(15))).not.toContain('sandor-clegane')
      expect(people('sansa-stark', ep(16))).toContain('sandor-clegane')
      expect(people('sansa-stark', ep(18))).not.toContain('cersei-lannister')
      expect(people('sansa-stark', ep(19))).toContain('cersei-lannister')
      expect(people('joffrey-baratheon', ep(19))).not.toContain(
        'margaery-tyrell',
      )
      expect(people('joffrey-baratheon', ep(20))).toContain('margaery-tyrell')
    })
  },
)

// Winterfell and the Iron Islands (#1482): the show and the books tell the
// castle's fall in their own words, and the books alone have the Reeds, the
// Walders and the Hornwood.
describe.each(LOCALES)(
  'Game of Thrones Winterfell and Iron Islands revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary

    it('opens Balon with Theon and his daughter in the show and Aeron in the books', () => {
      expect(projected('balon-greyjoy', ep(11), locale)).toStrictEqual([])
      expect(people('balon-greyjoy', ep(12))).toStrictEqual([
        'theon-greyjoy',
        'asha-greyjoy',
      ])
      expect(projected('balon-greyjoy', ch(84), locale)).toStrictEqual([])
      expect(people('balon-greyjoy', ch(85))).toStrictEqual([
        'theon-greyjoy',
        'aeron-greyjoy',
      ])
      expect(people('balon-greyjoy', ch(98))).toContain('victarion-greyjoy')
      expect(people('balon-greyjoy', ep(20))).not.toContain('victarion-greyjoy')
    })

    it('keeps the books’ Winterfell cast off show pages', () => {
      for (const id of [
        'aeron-greyjoy',
        'victarion-greyjoy',
        'black-lorren',
        'wex-pyke',
        'farlen',
        'meera-reed',
        'jojen-reed',
        'ramsay-snow',
        'big-walder-frey',
        'little-walder-frey',
        'wyman-manderly',
        'donella-hornwood',
      ]) {
        expect(projected(id, ep(20), locale), id).toStrictEqual([])
        expect(projected(id, ch(143), locale), id).not.toStrictEqual([])
      }

      for (const owner of ['bran-stark', 'theon-greyjoy', 'rickon-stark']) {
        const shown = people(owner, ep(20))
        for (const id of ['meera-reed', 'jojen-reed', 'ramsay-snow']) {
          expect(shown, `${owner} ${id}`).not.toContain(id)
        }
      }
    })

    it('gives the Reeds their cards at the harvest feast and not before', () => {
      for (const id of ['meera-reed', 'jojen-reed']) {
        expect(projected(id, ch(94), locale), id).toStrictEqual([])
        expect(people(id, ch(95)), id).toContain('bran-stark')
      }

      expect(people('bran-stark', ch(101))).not.toContain('jojen-reed')
      expect(people('bran-stark', ch(102))).toContain('jojen-reed')
    })

    it('tells the fall of Winterfell at episode 16 and chapter 120', () => {
      expect(people('bran-stark', ep(15))).not.toContain('theon-greyjoy')
      expect(people('bran-stark', ep(16))).toContain('theon-greyjoy')
      expect(people('bran-stark', ch(119))).not.toContain('theon-greyjoy')
      expect(people('bran-stark', ch(120))).toContain('theon-greyjoy')
      expect(said('bran-stark', 'theon-greyjoy', ep(16))).not.toBe(
        said('bran-stark', 'theon-greyjoy', ch(120)),
      )
    })

    it('has Ramsay name himself to Theon at chapter 140 in the books alone', () => {
      expect(projected('ramsay-snow', ch(139), locale)).toStrictEqual([])
      expect(people('ramsay-snow', ch(140))).toContain('theon-greyjoy')
      expect(people('theon-greyjoy', ch(139))).not.toContain('ramsay-snow')
      expect(people('theon-greyjoy', ch(140))).toContain('ramsay-snow')
      expect(people('theon-greyjoy', ep(20))).not.toContain('ramsay-snow')
    })

    it('ends the Hornwood widow in the past tense at chapter 109', () => {
      expect(people('donella-hornwood', ch(101))).toStrictEqual([
        'bran-stark',
        'rodrik-cassel',
        'wyman-manderly',
      ])
      expect(said('wyman-manderly', 'donella-hornwood', ch(108))).not.toBe(
        said('wyman-manderly', 'donella-hornwood', ch(109)),
      )
      expect(people('donella-hornwood', ch(109))).toStrictEqual([
        'wyman-manderly',
        'rodrik-cassel',
      ])
    })

    it('lays Farlen, Black Lorren and Mikken to rest at their deaths', () => {
      expect(said('farlen', 'theon-greyjoy', ch(129))).not.toBe(
        said('farlen', 'theon-greyjoy', ch(130)),
      )
      expect(said('black-lorren', 'theon-greyjoy', ch(142))).not.toBe(
        said('black-lorren', 'theon-greyjoy', ch(143)),
      )
      expect(people('mikken', ch(119))).not.toContain('theon-greyjoy')
      expect(people('mikken', ch(120))).toContain('theon-greyjoy')
    })

    it('splits Dagmer’s show and book cards', () => {
      expect(projected('dagmer', ep(14), locale)).toStrictEqual([])
      expect(people('dagmer', ep(15))).toStrictEqual(['theon-greyjoy'])
      expect(people('dagmer', ep(20))).toContain('luwin')
      expect(projected('dagmer', ch(110), locale)).toStrictEqual([])
      expect(people('dagmer', ch(111))).toContain('aeron-greyjoy')
      expect(people('dagmer', ch(143))).not.toContain('luwin')
    })
  },
)

// Stannis, Renly and the stormlands in stage 2 (#1480): each link the two
// media time or tell apart, checked just before its pin and at it.
describe.each(LOCALES)(
  'Game of Thrones stage-2 stormlands revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    // What an owner's card says of a person at a bookmark.
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const lastEpisode = ep(archive.series.episodeCeiling)

    it('opens the Dragonstone cast at episode 11 and chapter 74, not before', () => {
      for (const id of ['stannis-baratheon', 'melisandre', 'davos-seaworth']) {
        expect(projected(id, ep(10), locale), id).toStrictEqual([])
        expect(projected(id, ep(11), locale), id).not.toStrictEqual([])
        expect(projected(id, ch(73), locale), id).toStrictEqual([])
        expect(projected(id, ch(74), locale), id).not.toStrictEqual([])
      }
    })

    it('keeps Selyse, Shireen and Mace on book pages in this stage', () => {
      for (const id of ['selyse-baratheon', 'shireen-baratheon']) {
        expect(projected(id, ep(20), locale), id).toStrictEqual([])
        expect(projected(id, ch(73), locale), id).toStrictEqual([])
        expect(projected(id, ch(74), locale), id).not.toStrictEqual([])
      }

      expect(projected('mace-tyrell', ep(20), locale)).toStrictEqual([])
      expect(projected('mace-tyrell', ch(138), locale)).toStrictEqual([])
      expect(people('mace-tyrell', ch(139))).toStrictEqual([
        'joffrey-baratheon',
        'loras-tyrell',
      ])
    })

    it('names the queen and princess on book pages alone', () => {
      expect(people('stannis-baratheon', ch(74))).toContain('selyse-baratheon')
      expect(people('stannis-baratheon', ep(11))).not.toContain(
        'selyse-baratheon',
      )
      expect(people('stannis-baratheon', ep(20))).not.toContain(
        'selyse-baratheon',
      )
      expect(people('cressen', ch(74))).toContain('shireen-baratheon')
      expect(people('cressen', ep(20))).not.toContain('shireen-baratheon')
    })

    it('opens Matthos on the show at episode 11 and on the books at chapter 132', () => {
      expect(projected('matthos-seaworth', ep(10), locale)).toStrictEqual([])
      expect(people('matthos-seaworth', ep(11))).toStrictEqual([
        'stannis-baratheon',
        'davos-seaworth',
      ])
      expect(projected('matthos-seaworth', ch(131), locale)).toStrictEqual([])
      expect(people('matthos-seaworth', ch(132))).toStrictEqual([
        'davos-seaworth',
      ])
      expect(people('davos-seaworth', ch(131))).not.toContain(
        'matthos-seaworth',
      )
      expect(people('davos-seaworth', ch(132))).toContain('matthos-seaworth')
    })

    it('turns Davos’s card for Matthos to the past where he dies', () => {
      expect(said('davos-seaworth', 'matthos-seaworth', ep(19))).not.toBe(
        said('davos-seaworth', 'matthos-seaworth', ep(18)),
      )
    })

    it('opens Salladhor at episode 12 and chapter 84', () => {
      expect(projected('salladhor-saan', ep(11), locale)).toStrictEqual([])
      expect(people('salladhor-saan', ep(12))).toContain('davos-seaworth')
      expect(projected('salladhor-saan', ch(83), locale)).toStrictEqual([])
      expect(people('salladhor-saan', ch(84))).toStrictEqual([
        'davos-seaworth',
        'stannis-baratheon',
      ])
      expect(people('davos-seaworth', ch(83))).not.toContain('salladhor-saan')
      expect(people('davos-seaworth', ch(84))).toContain('salladhor-saan')
    })

    it('keeps Cortnay off show pages and turns his card at chapter 118', () => {
      expect(projected('cortnay-penrose', lastEpisode, locale)).toStrictEqual(
        [],
      )
      expect(projected('cortnay-penrose', ch(115), locale)).toStrictEqual([])
      expect(people('cortnay-penrose', ch(116))).toStrictEqual([
        'stannis-baratheon',
      ])
      expect(people('stannis-baratheon', ch(115))).not.toContain(
        'cortnay-penrose',
      )
      expect(people('stannis-baratheon', ch(116))).toContain('cortnay-penrose')
      expect(said('cortnay-penrose', 'stannis-baratheon', ch(118))).not.toBe(
        said('cortnay-penrose', 'stannis-baratheon', ch(117)),
      )
      expect(people('stannis-baratheon', ep(20))).not.toContain(
        'cortnay-penrose',
      )
    })

    it('opens Brienne and Margaery at episode 13 and chapter 96', () => {
      for (const id of ['brienne-of-tarth', 'margaery-tyrell']) {
        expect(projected(id, ep(12), locale), id).toStrictEqual([])
        expect(projected(id, ep(13), locale), id).not.toStrictEqual([])
        expect(projected(id, ch(95), locale), id).toStrictEqual([])
        expect(projected(id, ch(96), locale), id).not.toStrictEqual([])
      }
    })

    it('sends Brienne with Jaime in the show and to Catelyn’s side in the books', () => {
      expect(people('brienne-of-tarth', ep(17))).not.toContain(
        'jaime-lannister',
      )
      expect(people('brienne-of-tarth', ep(18))).toContain('jaime-lannister')
      expect(people('brienne-of-tarth', ch(143))).not.toContain(
        'jaime-lannister',
      )
      expect(said('brienne-of-tarth', 'catelyn-stark', ch(113))).not.toBe(
        said('brienne-of-tarth', 'catelyn-stark', ch(112)),
      )
    })

    it('has Renly die in the show at episode 15 and in the books at chapter 107', () => {
      expect(people('renly-baratheon', ep(14))).toContain('petyr-baelish')
      expect(people('renly-baratheon', ep(14))).not.toContain('margaery-tyrell')
      expect(people('renly-baratheon', ep(15))).toContain('margaery-tyrell')
      expect(said('renly-baratheon', 'stannis-baratheon', ep(15))).not.toBe(
        said('renly-baratheon', 'stannis-baratheon', ep(14)),
      )
      expect(people('renly-baratheon', ch(106))).toContain('stannis-baratheon')
      expect(people('renly-baratheon', ch(107))).not.toContain(
        'stannis-baratheon',
      )
    })

    it('has Margaery’s hand asked for at episode 20 and chapter 139', () => {
      expect(people('margaery-tyrell', ep(19))).not.toContain(
        'joffrey-baratheon',
      )
      expect(people('margaery-tyrell', ep(20))).toContain('joffrey-baratheon')
      expect(people('margaery-tyrell', ch(138))).not.toContain(
        'joffrey-baratheon',
      )
      expect(people('margaery-tyrell', ch(139))).toContain('joffrey-baratheon')
      expect(people('loras-tyrell', ch(138))).not.toContain('mace-tyrell')
      expect(people('loras-tyrell', ch(139))).toContain('mace-tyrell')
      expect(people('loras-tyrell', ep(20))).not.toContain('mace-tyrell')
    })

    it('tells Renly’s killing by Melisandre’s shadow in the show alone', () => {
      expect(people('melisandre', ep(14))).not.toContain('renly-baratheon')
      expect(people('melisandre', ep(15))).toContain('renly-baratheon')
      expect(people('melisandre', ch(143))).not.toContain('renly-baratheon')
    })
  },
)

// Essos in stage 3 (#1650): each link the two media time or tell apart,
// checked just before its pin and at it.
describe.each(LOCALES)(
  'Game of Thrones stage-3 Essos revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)

    it('opens Missandei’s cards at episode 23 and chapter 171', () => {
      expect(projected('missandei', ep(22), locale)).toStrictEqual([])
      expect(people('missandei', ep(23))).toStrictEqual(['daenerys-targaryen'])
      expect(projected('missandei', ch(170), locale)).toStrictEqual([])
      expect(people('missandei', ch(171))).toStrictEqual([
        'daenerys-targaryen',
        'kraznys-mo-nakloz',
      ])
      expect(people('daenerys-targaryen', ep(22))).not.toContain('missandei')
      expect(people('daenerys-targaryen', ep(23))).toContain('missandei')
      expect(people('daenerys-targaryen', ch(170))).not.toContain('missandei')
      expect(people('daenerys-targaryen', ch(171))).toContain('missandei')
    })

    it('keeps Kraznys and Prendahl, named in the books alone, off show pages', () => {
      expect(
        projected('kraznys-mo-nakloz', showCeiling, locale),
        'kraznys-mo-nakloz',
      ).toStrictEqual([])
      expect(
        projected('prendahl-na-ghezn', showCeiling, locale),
        'prendahl-na-ghezn',
      ).toStrictEqual([])

      expect(projected('kraznys-mo-nakloz', ch(170), locale)).toStrictEqual([])
      expect(people('kraznys-mo-nakloz', ch(171))).toContain('drogon')
      expect(projected('prendahl-na-ghezn', ch(185), locale)).toStrictEqual([])
      expect(people('prendahl-na-ghezn', ch(186))).toContain('daario-naharis')
      expect(people('missandei', ep(30))).not.toContain('kraznys-mo-nakloz')
      expect(people('daario-naharis', ep(30))).not.toContain(
        'prendahl-na-ghezn',
      )
    })

    it('has Barristan join Daenerys at episode 21 in the show alone', () => {
      expect(people('barristan-selmy', ep(20))).not.toContain(
        'daenerys-targaryen',
      )
      expect(people('barristan-selmy', ep(21))).toContain('daenerys-targaryen')
      expect(people('daenerys-targaryen', ep(20))).not.toContain(
        'barristan-selmy',
      )
      expect(people('daenerys-targaryen', ep(21))).toContain('barristan-selmy')
      expect(people('jorah-mormont', ep(21))).toContain('barristan-selmy')

      // The books bring him as Arstan Whitebeard through the stage.
      const ceiling = ch(196)

      expect(people('barristan-selmy', ceiling)).not.toContain(
        'daenerys-targaryen',
      )
      expect(people('daenerys-targaryen', ceiling)).not.toContain(
        'barristan-selmy',
      )
      expect(people('daenerys-targaryen', ceiling)).toContain(
        'arstan-whitebeard',
      )
    })

    it('opens Grey Worm at episode 25 and chapter 186', () => {
      expect(projected('grey-worm', ep(24), locale)).toStrictEqual([])
      expect(people('grey-worm', ep(25))).toContain('daenerys-targaryen')
      expect(projected('grey-worm', ch(185), locale)).toStrictEqual([])
      expect(people('grey-worm', ch(186))).toContain('jorah-mormont')
      expect(people('jorah-mormont', ch(185))).not.toContain('grey-worm')
      expect(people('jorah-mormont', ch(186))).toContain('grey-worm')
    })

    it('has the show’s Daario kill Mero and the book’s kill Prendahl', () => {
      expect(projected('daario-naharis', ep(27), locale)).toStrictEqual([])
      expect(people('daario-naharis', ep(28))).toContain('mero')
      expect(said('daario-naharis', 'mero', ep(29))).not.toBe(
        said('daario-naharis', 'mero', ep(28)),
      )
      expect(projected('daario-naharis', ch(185), locale)).toStrictEqual([])
      expect(people('daario-naharis', ch(186))).toContain('prendahl-na-ghezn')
      expect(people('daario-naharis', ch(186))).not.toContain('mero')
      expect(people('daenerys-targaryen', ep(28))).toContain('mero')
      expect(people('daenerys-targaryen', ch(186))).not.toContain('mero')
      expect(said('mero', 'daenerys-targaryen', ch(186))).not.toBe(
        said('mero', 'daenerys-targaryen', ep(28)),
      )
    })

    it('gives the envoy of Yunkai his show and book cards at their own gates', () => {
      expect(projected('grazdan-mo-eraz', ep(26), locale)).toStrictEqual([])
      expect(people('grazdan-mo-eraz', ep(27))).toStrictEqual([
        'daenerys-targaryen',
        'missandei',
      ])
      expect(projected('grazdan-mo-eraz', ch(185), locale)).toStrictEqual([])
      expect(people('grazdan-mo-eraz', ch(186))).toStrictEqual([
        'daenerys-targaryen',
        'drogon',
      ])
    })

    it('has Drogon burn Kraznys at chapter 171 on book pages alone', () => {
      expect(people('drogon', ch(170))).not.toContain('kraznys-mo-nakloz')
      expect(people('drogon', ch(171))).toContain('kraznys-mo-nakloz')
      expect(people('drogon', ch(185))).not.toContain('grazdan-mo-eraz')
      expect(people('drogon', ch(186))).toContain('grazdan-mo-eraz')
      expect(said('drogon', 'kraznys-mo-nakloz', ch(186))).not.toBe(
        said('drogon', 'kraznys-mo-nakloz', ch(171)),
      )
      // His show page opens only at episode 40, with no book card (#1770).
      expect(people('drogon', showCeiling)).not.toContain('kraznys-mo-nakloz')
      expect(people('drogon', showCeiling)).not.toContain('grazdan-mo-eraz')
    })

    it('opens the books’ voyage to Astapor at chapter 152', () => {
      expect(
        said('jorah-mormont', 'daenerys-targaryen', ch(152)),
        'jorah-mormont',
      ).not.toBe(said('jorah-mormont', 'daenerys-targaryen', ch(151)))
      expect(
        said('arstan-whitebeard', 'daenerys-targaryen', ch(152)),
        'arstan-whitebeard',
      ).not.toBe(said('arstan-whitebeard', 'daenerys-targaryen', ch(151)))

      expect(people('daenerys-targaryen', ch(151))).not.toContain(
        'illyrio-mopatis',
      )
      expect(people('daenerys-targaryen', ch(152))).toContain('illyrio-mopatis')
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 25,
        person: 'grey-worm',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 28,
        person: 'daario-naharis',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'chapter',
        at: 186,
        person: 'daario-naharis',
      },
      {
        owner: 'jorah-mormont',
        unit: 'episode',
        at: 21,
        person: 'barristan-selmy',
      },
      {
        owner: 'jorah-mormont',
        unit: 'episode',
        at: 29,
        person: 'daario-naharis',
      },
      { owner: 'barristan-selmy', unit: 'episode', at: 28, person: 'mero' },
      {
        owner: 'barristan-selmy',
        unit: 'episode',
        at: 28,
        person: 'daario-naharis',
      },
      { owner: 'grey-worm', unit: 'episode', at: 29, person: 'daario-naharis' },
      {
        owner: 'daario-naharis',
        unit: 'episode',
        at: 29,
        person: 'jorah-mormont',
      },
      { owner: 'missandei', unit: 'episode', at: 25, person: 'grey-worm' },
      { owner: 'missandei', unit: 'episode', at: 28, person: 'daario-naharis' },
      { owner: 'mero', unit: 'episode', at: 28, person: 'daenerys-targaryen' },
      { owner: 'mero', unit: 'chapter', at: 186, person: 'daenerys-targaryen' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'jorah-mormont',
        unit: 'episode',
        at: 25,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'jorah-mormont',
        unit: 'episode',
        at: 29,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'barristan-selmy',
        unit: 'episode',
        at: 23,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'barristan-selmy',
        unit: 'episode',
        at: 28,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'arstan-whitebeard',
        unit: 'chapter',
        at: 186,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'grey-worm',
        unit: 'episode',
        at: 29,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'daario-naharis',
        unit: 'episode',
        at: 29,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'missandei',
        unit: 'episode',
        at: 25,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'missandei',
        unit: 'episode',
        at: 28,
        person: 'daenerys-targaryen',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// King's Landing in stage 3 (#1651): every snapshot the group adds,
// checked just before its pin and at it, and the links one medium alone
// tells.
describe.each(LOCALES)(
  'Game of Thrones stage-3 King’s Landing revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)

    it('keeps the books’ Tyrell cousins, Oberyn and Ellaria off show pages', () => {
      for (const id of ['megga-tyrell', 'alla-tyrell', 'elinor-tyrell']) {
        expect(projected(id, showCeiling, locale), id).toStrictEqual([])
        expect(projected(id, ch(196), locale), id).not.toStrictEqual([])
      }
      // Oberyn and Ellaria get show cards of their own in stage 4 (#1764),
      // and none of the books' stage-3 cards.
      for (const id of ['oberyn-martell', 'ellaria-sand']) {
        const bookCards = projected(id, ch(196), locale).map(
          ({ summary }) => summary,
        )

        expect(bookCards, id).not.toStrictEqual([])
        expect(projected(id, ep(30), locale), id).toStrictEqual([])

        for (const { summary } of projected(id, showCeiling, locale)) {
          expect(bookCards, id).not.toContain(summary)
        }
      }

      expect(projected('oberyn-martell', ch(181), locale)).toStrictEqual([])
      expect(people('tyrion-lannister', ep(30))).not.toContain('oberyn-martell')
    })

    it('opens Olenna at episode 22 and chapter 150, with Mace on book pages alone', () => {
      expect(projected('olenna-tyrell', ep(21), locale)).toStrictEqual([])
      expect(projected('olenna-tyrell', ch(149), locale)).toStrictEqual([])
      expect(people('olenna-tyrell', ch(150))).toContain('mace-tyrell')

      for (const episode of [22, 24, 26, 30]) {
        expect(people('olenna-tyrell', ep(episode))).not.toContain(
          'mace-tyrell',
        )
      }
    })

    it('tells the Red Wedding in King’s Landing on show pages alone', () => {
      for (const owner of [
        'sansa-stark',
        'tywin-lannister',
        'joffrey-baratheon',
      ]) {
        expect(people(owner, ep(29)), owner).not.toContain('robb-stark')
        expect(people(owner, ep(30)), owner).toContain('robb-stark')
        expect(people(owner, ch(196)), owner).not.toContain('robb-stark')
      }

      expect(people('tywin-lannister', ep(30))).toContain('walder-frey')
    })

    it('turns Ros to the past tense at her death in episode 26', () => {
      for (const owner of ['daisy', 'varys', 'shae']) {
        expect(said(owner, 'ros', ep(26)), owner).toBeDefined()
        expect(said(owner, 'ros', ep(26)), owner).not.toBe(
          said(owner, 'ros', ep(25)),
        )
      }
    })

    it('gives Garlan the wedding feast on book pages alone', () => {
      expect(people('sansa-stark', ch(171))).not.toContain('garlan-tyrell')
      expect(people('sansa-stark', ch(172))).toContain('garlan-tyrell')

      expect(people('sansa-stark', ep(28))).not.toContain('garlan-tyrell')
      expect(people('sansa-stark', ep(30))).not.toContain('garlan-tyrell')
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 22,
        person: 'sansa-stark',
      },
      { owner: 'olenna-tyrell', unit: 'episode', at: 24, person: 'varys' },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 26,
        person: 'tywin-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 150,
        person: 'sansa-stark',
      },
      {
        owner: 'megga-tyrell',
        unit: 'chapter',
        at: 150,
        person: 'margaery-tyrell',
      },
      {
        owner: 'megga-tyrell',
        unit: 'chapter',
        at: 160,
        person: 'elinor-tyrell',
      },
      {
        owner: 'megga-tyrell',
        unit: 'chapter',
        at: 172,
        person: 'tommen-baratheon',
      },
      {
        owner: 'alla-tyrell',
        unit: 'chapter',
        at: 150,
        person: 'margaery-tyrell',
      },
      {
        owner: 'alla-tyrell',
        unit: 'chapter',
        at: 160,
        person: 'elinor-tyrell',
      },
      {
        owner: 'elinor-tyrell',
        unit: 'chapter',
        at: 150,
        person: 'margaery-tyrell',
      },
      {
        owner: 'elinor-tyrell',
        unit: 'chapter',
        at: 160,
        person: 'megga-tyrell',
      },
      {
        owner: 'oberyn-martell',
        unit: 'chapter',
        at: 182,
        person: 'tyrion-lannister',
      },
      {
        owner: 'ellaria-sand',
        unit: 'chapter',
        at: 182,
        person: 'oberyn-martell',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 25,
        person: 'sansa-stark',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 28,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 148,
        person: 'cersei-lannister',
      },
      { owner: 'tyrion-lannister', unit: 'chapter', at: 156, person: 'shae' },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 163,
        person: 'sansa-stark',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 172,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 182,
        person: 'oberyn-martell',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 22,
        person: 'olenna-tyrell',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 26,
        person: 'tyrion-lannister',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 28,
        person: 'joffrey-baratheon',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 30, person: 'robb-stark' },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 150,
        person: 'olenna-tyrell',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 172,
        person: 'tyrion-lannister',
      },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 21,
        person: 'tyrion-lannister',
      },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 23,
        person: 'petyr-baelish',
      },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 26,
        person: 'olenna-tyrell',
      },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 30,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'tywin-lannister',
        unit: 'chapter',
        at: 148,
        person: 'tyrion-lannister',
      },
      {
        owner: 'tywin-lannister',
        unit: 'chapter',
        at: 163,
        person: 'cersei-lannister',
      },
      {
        owner: 'tywin-lannister',
        unit: 'chapter',
        at: 176,
        person: 'mace-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 21,
        person: 'margaery-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 25,
        person: 'tywin-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 28,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 163,
        person: 'tywin-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 172,
        person: 'sansa-stark',
      },
      { owner: 'joffrey-baratheon', unit: 'episode', at: 26, person: 'ros' },
      {
        owner: 'joffrey-baratheon',
        unit: 'episode',
        at: 28,
        person: 'tyrion-lannister',
      },
      {
        owner: 'joffrey-baratheon',
        unit: 'episode',
        at: 30,
        person: 'robb-stark',
      },
      {
        owner: 'joffrey-baratheon',
        unit: 'chapter',
        at: 172,
        person: 'tyrion-lannister',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 23,
        person: 'tywin-lannister',
      },
      { owner: 'petyr-baelish', unit: 'episode', at: 26, person: 'varys' },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 163,
        person: 'tywin-lannister',
      },
      { owner: 'varys', unit: 'episode', at: 24, person: 'olenna-tyrell' },
      { owner: 'varys', unit: 'episode', at: 30, person: 'shae' },
      { owner: 'varys', unit: 'chapter', at: 156, person: 'shae' },
      { owner: 'pycelle', unit: 'episode', at: 23, person: 'tywin-lannister' },
      { owner: 'pycelle', unit: 'chapter', at: 163, person: 'tywin-lannister' },
      { owner: 'loras-tyrell', unit: 'episode', at: 22, person: 'sansa-stark' },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 150,
        person: 'sansa-stark',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 22,
        person: 'olenna-tyrell',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 28,
        person: 'cersei-lannister',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 150,
        person: 'sansa-stark',
      },
      {
        owner: 'garlan-tyrell',
        unit: 'chapter',
        at: 172,
        person: 'sansa-stark',
      },
      { owner: 'shae', unit: 'episode', at: 22, person: 'petyr-baelish' },
      { owner: 'ros', unit: 'episode', at: 21, person: 'sansa-stark' },
      { owner: 'ros', unit: 'episode', at: 26, person: 'joffrey-baratheon' },
      { owner: 'bronn', unit: 'episode', at: 27, person: 'podrick-payne' },
      { owner: 'bronn', unit: 'chapter', at: 148, person: 'podrick-payne' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      { owner: 'alla-tyrell', unit: 'chapter', at: 172, person: 'sansa-stark' },
      {
        owner: 'elinor-tyrell',
        unit: 'chapter',
        at: 172,
        person: 'sansa-stark',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 21,
        person: 'tywin-lannister',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 30,
        person: 'tywin-lannister',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 24,
        person: 'margaery-tyrell',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 160,
        person: 'margaery-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 30,
        person: 'jaime-lannister',
      },
      {
        owner: 'joffrey-baratheon',
        unit: 'episode',
        at: 21,
        person: 'margaery-tyrell',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 21,
        person: 'sansa-stark',
      },
      { owner: 'varys', unit: 'episode', at: 26, person: 'petyr-baelish' },
      { owner: 'loras-tyrell', unit: 'episode', at: 26, person: 'sansa-stark' },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 24,
        person: 'sansa-stark',
      },
      { owner: 'shae', unit: 'episode', at: 26, person: 'tyrion-lannister' },
      { owner: 'shae', unit: 'episode', at: 27, person: 'tyrion-lannister' },
      { owner: 'shae', unit: 'episode', at: 30, person: 'varys' },
      { owner: 'shae', unit: 'chapter', at: 156, person: 'tyrion-lannister' },
      { owner: 'ros', unit: 'episode', at: 24, person: 'varys' },
      { owner: 'bronn', unit: 'episode', at: 21, person: 'tyrion-lannister' },
      { owner: 'bronn', unit: 'chapter', at: 176, person: 'tyrion-lannister' },
      { owner: 'daisy', unit: 'episode', at: 26, person: 'ros' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// Robb's war and the Riverlands in stage 3 (#1653): every snapshot the
// group adds, checked just before its pin and at it, and the links one
// medium alone tells.
describe.each(LOCALES)(
  'Game of Thrones stage-3 Riverlands revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)
    const bookCeiling = ch(archive.series.chapterCeiling)

    it('keeps the books’ Westerlings, Ryman and Aegon off show pages', () => {
      for (const id of [
        'jeyne-westerling',
        'rolph-spicer',
        'raynald-westerling',
        'ryman-frey',
        'aegon-frey',
      ]) {
        expect(projected(id, showCeiling, locale), id).toStrictEqual([])
        expect(projected(id, ch(196), locale), id).not.toStrictEqual([])
      }

      expect(people('robb-stark', ep(30))).not.toContain('jeyne-westerling')
      expect(people('robb-stark', ch(195))).toContain('jeyne-westerling')
    })

    it('keeps Talisa and Martyn off book pages, and Lothar and Walder Rivers off show pages', () => {
      expect(
        projected('talisa-maegyr', bookCeiling, locale),
        'talisa-maegyr',
      ).toStrictEqual([])
      expect(
        projected('martyn-lannister', bookCeiling, locale),
        'martyn-lannister',
      ).toStrictEqual([])
      for (const id of ['lothar-frey', 'walder-rivers']) {
        expect(projected(id, ep(30), locale), id).toStrictEqual([])
        expect(projected(id, ch(178), locale), id).toStrictEqual([])
        expect(projected(id, ch(179), locale), id).not.toStrictEqual([])
      }

      expect(people('robb-stark', ch(196))).not.toContain('talisa-maegyr')
      expect(people('robb-stark', ep(29))).toContain('talisa-maegyr')
    })

    it('names Robb’s killer on show pages alone', () => {
      for (const owner of ['robb-stark', 'catelyn-stark']) {
        expect(people(owner, ep(28)), owner).not.toContain('roose-bolton')
        expect(people(owner, ep(29)), owner).toContain('roose-bolton')
      }

      expect(people('robb-stark', ch(193))).toContain('roose-bolton')
      expect(people('robb-stark', ch(195))).not.toContain('roose-bolton')
    })

    it('turns Robb and Catelyn to the past tense at the Red Wedding in each medium', () => {
      for (const [owner, person] of [
        ['edmure-tully', 'robb-stark'],
        ['brynden-tully', 'catelyn-stark'],
        ['walder-frey', 'robb-stark'],
      ] as const) {
        expect(said(owner, person, ep(29)), owner).toBeDefined()
        expect(said(owner, person, ep(29)), owner).not.toBe(
          said(owner, person, ep(28)),
        )
        expect(said(owner, person, ch(195)), owner).toBeDefined()
        expect(said(owner, person, ch(195)), owner).not.toBe(
          said(owner, person, ch(194)),
        )
      }
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      {
        owner: 'jeyne-westerling',
        unit: 'chapter',
        at: 158,
        person: 'robb-stark',
      },
      {
        owner: 'rolph-spicer',
        unit: 'chapter',
        at: 158,
        person: 'jeyne-westerling',
      },
      {
        owner: 'raynald-westerling',
        unit: 'chapter',
        at: 158,
        person: 'jeyne-westerling',
      },
      {
        owner: 'raynald-westerling',
        unit: 'chapter',
        at: 193,
        person: 'grey-wind',
      },
      {
        owner: 'willem-lannister',
        unit: 'episode',
        at: 23,
        person: 'talisa-maegyr',
      },
      {
        owner: 'willem-lannister',
        unit: 'episode',
        at: 25,
        person: 'rickard-karstark',
      },
      {
        owner: 'willem-lannister',
        unit: 'chapter',
        at: 164,
        person: 'rickard-karstark',
      },
      {
        owner: 'martyn-lannister',
        unit: 'episode',
        at: 23,
        person: 'talisa-maegyr',
      },
      {
        owner: 'martyn-lannister',
        unit: 'episode',
        at: 25,
        person: 'rickard-karstark',
      },
      { owner: 'lothar-frey', unit: 'chapter', at: 179, person: 'walder-frey' },
      { owner: 'lothar-frey', unit: 'chapter', at: 193, person: 'grey-wind' },
      {
        owner: 'walder-rivers',
        unit: 'chapter',
        at: 179,
        person: 'walder-frey',
      },
      { owner: 'roslin-frey', unit: 'episode', at: 26, person: 'walder-frey' },
      { owner: 'roslin-frey', unit: 'chapter', at: 179, person: 'walder-frey' },
      { owner: 'roslin-frey', unit: 'episode', at: 29, person: 'robb-stark' },
      { owner: 'roslin-frey', unit: 'chapter', at: 195, person: 'lothar-frey' },
      { owner: 'ryman-frey', unit: 'chapter', at: 193, person: 'robb-stark' },
      {
        owner: 'ryman-frey',
        unit: 'chapter',
        at: 195,
        person: 'dacey-mormont',
      },
      {
        owner: 'aegon-frey',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      { owner: 'robb-stark', unit: 'episode', at: 22, person: 'roose-bolton' },
      { owner: 'robb-stark', unit: 'episode', at: 23, person: 'edmure-tully' },
      {
        owner: 'robb-stark',
        unit: 'episode',
        at: 25,
        person: 'rickard-karstark',
      },
      { owner: 'robb-stark', unit: 'episode', at: 26, person: 'walder-frey' },
      { owner: 'robb-stark', unit: 'episode', at: 29, person: 'roose-bolton' },
      {
        owner: 'robb-stark',
        unit: 'chapter',
        at: 158,
        person: 'jeyne-westerling',
      },
      {
        owner: 'robb-stark',
        unit: 'chapter',
        at: 164,
        person: 'willem-lannister',
      },
      {
        owner: 'robb-stark',
        unit: 'chapter',
        at: 179,
        person: 'catelyn-stark',
      },
      { owner: 'robb-stark', unit: 'chapter', at: 189, person: 'jon-snow' },
      { owner: 'robb-stark', unit: 'chapter', at: 193, person: 'walder-frey' },
      {
        owner: 'robb-stark',
        unit: 'chapter',
        at: 195,
        person: 'smalljon-umber',
      },
      { owner: 'catelyn-stark', unit: 'episode', at: 22, person: 'jon-snow' },
      {
        owner: 'catelyn-stark',
        unit: 'episode',
        at: 23,
        person: 'hoster-tully',
      },
      {
        owner: 'catelyn-stark',
        unit: 'episode',
        at: 25,
        person: 'rickard-karstark',
      },
      {
        owner: 'catelyn-stark',
        unit: 'episode',
        at: 27,
        person: 'walder-frey',
      },
      {
        owner: 'catelyn-stark',
        unit: 'episode',
        at: 29,
        person: 'roose-bolton',
      },
      {
        owner: 'catelyn-stark',
        unit: 'chapter',
        at: 146,
        person: 'hoster-tully',
      },
      {
        owner: 'catelyn-stark',
        unit: 'chapter',
        at: 158,
        person: 'robb-stark',
      },
      {
        owner: 'catelyn-stark',
        unit: 'chapter',
        at: 164,
        person: 'hoster-tully',
      },
      {
        owner: 'catelyn-stark',
        unit: 'chapter',
        at: 179,
        person: 'lothar-frey',
      },
      { owner: 'catelyn-stark', unit: 'chapter', at: 189, person: 'jon-snow' },
      {
        owner: 'catelyn-stark',
        unit: 'chapter',
        at: 193,
        person: 'walder-frey',
      },
      {
        owner: 'catelyn-stark',
        unit: 'chapter',
        at: 195,
        person: 'aegon-frey',
      },
      {
        owner: 'talisa-maegyr',
        unit: 'episode',
        at: 22,
        person: 'catelyn-stark',
      },
      {
        owner: 'talisa-maegyr',
        unit: 'episode',
        at: 23,
        person: 'willem-lannister',
      },
      {
        owner: 'talisa-maegyr',
        unit: 'episode',
        at: 25,
        person: 'rickard-karstark',
      },
      {
        owner: 'talisa-maegyr',
        unit: 'episode',
        at: 29,
        person: 'walder-frey',
      },
      {
        owner: 'edmure-tully',
        unit: 'episode',
        at: 23,
        person: 'hoster-tully',
      },
      {
        owner: 'edmure-tully',
        unit: 'episode',
        at: 25,
        person: 'rickard-karstark',
      },
      { owner: 'edmure-tully', unit: 'episode', at: 26, person: 'roslin-frey' },
      {
        owner: 'edmure-tully',
        unit: 'episode',
        at: 29,
        person: 'catelyn-stark',
      },
      {
        owner: 'edmure-tully',
        unit: 'chapter',
        at: 146,
        person: 'hoster-tully',
      },
      { owner: 'edmure-tully', unit: 'chapter', at: 158, person: 'robb-stark' },
      {
        owner: 'edmure-tully',
        unit: 'chapter',
        at: 164,
        person: 'rickard-karstark',
      },
      {
        owner: 'edmure-tully',
        unit: 'chapter',
        at: 179,
        person: 'hoster-tully',
      },
      {
        owner: 'edmure-tully',
        unit: 'chapter',
        at: 193,
        person: 'walder-frey',
      },
      {
        owner: 'brynden-tully',
        unit: 'episode',
        at: 23,
        person: 'hoster-tully',
      },
      {
        owner: 'brynden-tully',
        unit: 'episode',
        at: 25,
        person: 'rickard-karstark',
      },
      {
        owner: 'brynden-tully',
        unit: 'episode',
        at: 29,
        person: 'walder-frey',
      },
      {
        owner: 'brynden-tully',
        unit: 'chapter',
        at: 158,
        person: 'edmure-tully',
      },
      {
        owner: 'brynden-tully',
        unit: 'chapter',
        at: 164,
        person: 'rickard-karstark',
      },
      {
        owner: 'brynden-tully',
        unit: 'chapter',
        at: 179,
        person: 'hoster-tully',
      },
      {
        owner: 'brynden-tully',
        unit: 'chapter',
        at: 195,
        person: 'lysa-arryn',
      },
      {
        owner: 'hoster-tully',
        unit: 'episode',
        at: 23,
        person: 'brynden-tully',
      },
      {
        owner: 'rickard-karstark',
        unit: 'episode',
        at: 22,
        person: 'robb-stark',
      },
      {
        owner: 'rickard-karstark',
        unit: 'episode',
        at: 25,
        person: 'willem-lannister',
      },
      {
        owner: 'rickard-karstark',
        unit: 'chapter',
        at: 158,
        person: 'catelyn-stark',
      },
      {
        owner: 'rickard-karstark',
        unit: 'chapter',
        at: 164,
        person: 'willem-lannister',
      },
      {
        owner: 'walder-frey',
        unit: 'episode',
        at: 29,
        person: 'talisa-maegyr',
      },
      { owner: 'walder-frey', unit: 'episode', at: 30, person: 'roose-bolton' },
      {
        owner: 'walder-frey',
        unit: 'chapter',
        at: 193,
        person: 'edmure-tully',
      },
      { owner: 'walder-frey', unit: 'chapter', at: 195, person: 'aegon-frey' },
      {
        owner: 'grey-wind',
        unit: 'chapter',
        at: 158,
        person: 'jeyne-westerling',
      },
      {
        owner: 'grey-wind',
        unit: 'chapter',
        at: 193,
        person: 'raynald-westerling',
      },
      {
        owner: 'greatjon-umber',
        unit: 'chapter',
        at: 195,
        person: 'roslin-frey',
      },
      {
        owner: 'dacey-mormont',
        unit: 'chapter',
        at: 195,
        person: 'ryman-frey',
      },
      {
        owner: 'jason-mallister',
        unit: 'chapter',
        at: 189,
        person: 'robb-stark',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'jeyne-westerling',
        unit: 'chapter',
        at: 164,
        person: 'catelyn-stark',
      },
      {
        owner: 'jeyne-westerling',
        unit: 'chapter',
        at: 189,
        person: 'robb-stark',
      },
      {
        owner: 'jeyne-westerling',
        unit: 'chapter',
        at: 195,
        person: 'robb-stark',
      },
      { owner: 'rolph-spicer', unit: 'chapter', at: 189, person: 'robb-stark' },
      { owner: 'rolph-spicer', unit: 'chapter', at: 195, person: 'robb-stark' },
      {
        owner: 'raynald-westerling',
        unit: 'chapter',
        at: 195,
        person: 'robb-stark',
      },
      { owner: 'lothar-frey', unit: 'chapter', at: 195, person: 'walder-frey' },
      {
        owner: 'walder-rivers',
        unit: 'chapter',
        at: 195,
        person: 'robb-stark',
      },
      { owner: 'robb-stark', unit: 'episode', at: 27, person: 'talisa-maegyr' },
      { owner: 'talisa-maegyr', unit: 'episode', at: 27, person: 'robb-stark' },
      {
        owner: 'edmure-tully',
        unit: 'chapter',
        at: 195,
        person: 'roslin-frey',
      },
      {
        owner: 'hoster-tully',
        unit: 'chapter',
        at: 146,
        person: 'catelyn-stark',
      },
      {
        owner: 'hoster-tully',
        unit: 'chapter',
        at: 179,
        person: 'catelyn-stark',
      },
      { owner: 'grey-wind', unit: 'episode', at: 29, person: 'robb-stark' },
      { owner: 'grey-wind', unit: 'chapter', at: 195, person: 'robb-stark' },
      {
        owner: 'greatjon-umber',
        unit: 'episode',
        at: 29,
        person: 'robb-stark',
      },
      {
        owner: 'smalljon-umber',
        unit: 'chapter',
        at: 195,
        person: 'robb-stark',
      },
      { owner: 'maege-mormont', unit: 'episode', at: 29, person: 'robb-stark' },
      {
        owner: 'maege-mormont',
        unit: 'chapter',
        at: 195,
        person: 'robb-stark',
      },
      {
        owner: 'galbart-glover',
        unit: 'episode',
        at: 29,
        person: 'robb-stark',
      },
      {
        owner: 'galbart-glover',
        unit: 'chapter',
        at: 195,
        person: 'robb-stark',
      },
      {
        owner: 'robett-glover',
        unit: 'chapter',
        at: 195,
        person: 'robb-stark',
      },
      {
        owner: 'jason-mallister',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      {
        owner: 'wendel-manderly',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      {
        owner: 'stevron-frey',
        unit: 'episode',
        at: 29,
        person: 'catelyn-stark',
      },
      { owner: 'lysa-arryn', unit: 'episode', at: 29, person: 'catelyn-stark' },
      {
        owner: 'lysa-arryn',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      {
        owner: 'robin-arryn',
        unit: 'episode',
        at: 29,
        person: 'catelyn-stark',
      },
      {
        owner: 'robin-arryn',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      {
        owner: 'donnel-waynwood',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      { owner: 'mya-stone', unit: 'chapter', at: 195, person: 'catelyn-stark' },
      {
        owner: 'nestor-royce',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      { owner: 'marillion', unit: 'episode', at: 29, person: 'catelyn-stark' },
      { owner: 'marillion', unit: 'chapter', at: 195, person: 'catelyn-stark' },
      {
        owner: 'willis-wode',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      {
        owner: 'hallis-mollen',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      {
        owner: 'masha-heddle',
        unit: 'episode',
        at: 29,
        person: 'catelyn-stark',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// Dragonstone (#1657): stage 3's cards for Stannis's court, season 3 and
// Davos II to IV (chapters 154, 169 and 180). Each check compares the
// bookmark before a pin with the pin.
describe.each(LOCALES)(
  'Game of Thrones stage-3 Dragonstone revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)

    it('opens the books’ Axell, Alester and Edric at Davos IV, off show pages', () => {
      for (const id of ['axell-florent', 'alester-florent', 'edric-storm']) {
        expect(projected(id, showCeiling, locale), id).toStrictEqual([])
        expect(projected(id, ch(179), locale), id).toStrictEqual([])
        expect(projected(id, ch(180), locale), id).not.toStrictEqual([])
      }

      for (const owner of ['stannis-baratheon', 'davos-seaworth']) {
        expect(people(owner, ch(179)), owner).not.toContain('axell-florent')
        expect(people(owner, ch(180)), owner).toContain('axell-florent')
        expect(people(owner, showCeiling), owner).not.toContain('edric-storm')
      }
    })

    it('gives Selyse and Shireen their first show cards at episode 25', () => {
      for (const id of ['selyse-baratheon', 'shireen-baratheon']) {
        expect(projected(id, ep(24), locale), id).toStrictEqual([])
        expect(projected(id, ep(25), locale), id).not.toStrictEqual([])
      }
    })

    it('keeps Gendry’s sacrifice on show pages alone', () => {
      for (const owner of [
        'stannis-baratheon',
        'davos-seaworth',
        'melisandre',
      ]) {
        expect(people(owner, ep(30)), owner).toContain('gendry')
        expect(people(owner, ch(196)), owner).not.toContain('gendry')
      }
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 25,
        person: 'selyse-baratheon',
      },
      { owner: 'stannis-baratheon', unit: 'episode', at: 28, person: 'gendry' },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 30,
        person: 'robb-stark',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'chapter',
        at: 180,
        person: 'axell-florent',
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 21,
        person: 'salladhor-saan',
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 25,
        person: 'shireen-baratheon',
      },
      { owner: 'davos-seaworth', unit: 'episode', at: 28, person: 'gendry' },
      {
        owner: 'davos-seaworth',
        unit: 'chapter',
        at: 154,
        person: 'salladhor-saan',
      },
      {
        owner: 'davos-seaworth',
        unit: 'chapter',
        at: 180,
        person: 'axell-florent',
      },
      { owner: 'melisandre', unit: 'episode', at: 26, person: 'thoros-of-myr' },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 28,
        person: 'davos-seaworth',
      },
      { owner: 'melisandre', unit: 'chapter', at: 180, person: 'edric-storm' },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 25,
        person: 'stannis-baratheon',
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 25,
        person: 'davos-seaworth',
      },
      {
        owner: 'shireen-baratheon',
        unit: 'chapter',
        at: 180,
        person: 'edric-storm',
      },
      {
        owner: 'salladhor-saan',
        unit: 'episode',
        at: 21,
        person: 'melisandre',
      },
      {
        owner: 'salladhor-saan',
        unit: 'chapter',
        at: 154,
        person: 'melisandre',
      },
      {
        owner: 'axell-florent',
        unit: 'chapter',
        at: 180,
        person: 'davos-seaworth',
      },
      {
        owner: 'alester-florent',
        unit: 'chapter',
        at: 180,
        person: 'axell-florent',
      },
      {
        owner: 'edric-storm',
        unit: 'chapter',
        at: 180,
        person: 'shireen-baratheon',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 21,
        person: 'davos-seaworth',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 23,
        person: 'melisandre',
      },
      { owner: 'davos-seaworth', unit: 'episode', at: 30, person: 'gendry' },
      {
        owner: 'davos-seaworth',
        unit: 'chapter',
        at: 169,
        person: 'melisandre',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 21,
        person: 'davos-seaworth',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 23,
        person: 'stannis-baratheon',
      },
      { owner: 'melisandre', unit: 'episode', at: 27, person: 'gendry' },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 30,
        person: 'davos-seaworth',
      },
      {
        owner: 'melisandre',
        unit: 'chapter',
        at: 169,
        person: 'davos-seaworth',
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 30,
        person: 'davos-seaworth',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// Bran's road and Theon in stage 3 (#1658): the Reeds' first show cards,
// the parting from Rickon and Osha, the Nightfort, Theon's captivity (the
// show's alone), Ramsay's show gate, Dagmer's show death and Balon's book
// death. Each check compares the bookmark before a pin with the pin.
describe.each(LOCALES)(
  'Game of Thrones stage-3 Bran’s road and Theon revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const bookCeiling = ch(archive.series.chapterCeiling)

    it('keeps Theon’s captivity and Myranda off book pages', () => {
      expect(projected('myranda', bookCeiling, locale)).toStrictEqual([])
      expect(people('theon-greyjoy', bookCeiling)).not.toContain('myranda')
      expect(people('ramsay-snow', ch(196))).not.toContain('balon-greyjoy')
      expect(people('asha-greyjoy', ch(196))).not.toContain('ramsay-snow')
    })

    it('names Ramsay on show pages only from episode 30', () => {
      for (const owner of ['theon-greyjoy', 'balon-greyjoy', 'dagmer']) {
        expect(people(owner, ep(29)), owner).not.toContain('ramsay-snow')
        expect(people(owner, ep(30)), owner).toContain('ramsay-snow')
      }

      expect(projected('ramsay-snow', ep(29), locale)).toStrictEqual([])
      expect(people('ramsay-snow', ep(30))).toContain('theon-greyjoy')
    })

    it('turns Balon to the past tense at his book death, on book pages alone', () => {
      for (const owner of ['aeron-greyjoy', 'victarion-greyjoy']) {
        expect(said(owner, 'balon-greyjoy', ch(189)), owner).toBeDefined()
        expect(said(owner, 'balon-greyjoy', ch(189)), owner).not.toBe(
          said(owner, 'balon-greyjoy', ch(188)),
        )
      }

      expect(said('asha-greyjoy', 'balon-greyjoy', ep(30))).toBeDefined()
      expect(said('balon-greyjoy', 'theon-greyjoy', ep(30))).not.toBe(
        said('balon-greyjoy', 'theon-greyjoy', ch(189)),
      )
    })

    it('opens the Reeds’ show cards at episode 22', () => {
      for (const id of ['jojen-reed', 'meera-reed']) {
        expect(projected(id, ep(21), locale), id).toStrictEqual([])
        expect(people(id, ep(22)), id).toContain('bran-stark')
      }
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      { owner: 'bran-stark', unit: 'episode', at: 22, person: 'jojen-reed' },
      { owner: 'bran-stark', unit: 'episode', at: 29, person: 'hodor' },
      { owner: 'bran-stark', unit: 'episode', at: 30, person: 'samwell-tarly' },
      {
        owner: 'bran-stark',
        unit: 'chapter',
        at: 153,
        person: 'summer-direwolf',
      },
      { owner: 'rickon-stark', unit: 'episode', at: 29, person: 'shaggydog' },
      { owner: 'osha', unit: 'episode', at: 22, person: 'meera-reed' },
      { owner: 'osha', unit: 'episode', at: 29, person: 'shaggydog' },
      { owner: 'hodor', unit: 'episode', at: 22, person: 'jojen-reed' },
      { owner: 'hodor', unit: 'episode', at: 30, person: 'samwell-tarly' },
      {
        owner: 'summer-direwolf',
        unit: 'episode',
        at: 22,
        person: 'jojen-reed',
      },
      { owner: 'summer-direwolf', unit: 'episode', at: 29, person: 'jon-snow' },
      {
        owner: 'shaggydog',
        unit: 'episode',
        at: 29,
        person: 'summer-direwolf',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 22,
        person: 'balon-greyjoy',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 24,
        person: 'eddard-stark',
      },
      { owner: 'theon-greyjoy', unit: 'episode', at: 27, person: 'myranda' },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 30,
        person: 'ramsay-snow',
      },
      { owner: 'jojen-reed', unit: 'episode', at: 22, person: 'bran-stark' },
      { owner: 'jojen-reed', unit: 'episode', at: 29, person: 'jon-snow' },
      { owner: 'jojen-reed', unit: 'episode', at: 30, person: 'samwell-tarly' },
      {
        owner: 'jojen-reed',
        unit: 'chapter',
        at: 153,
        person: 'summer-direwolf',
      },
      { owner: 'meera-reed', unit: 'episode', at: 22, person: 'jojen-reed' },
      { owner: 'meera-reed', unit: 'episode', at: 29, person: 'hodor' },
      { owner: 'meera-reed', unit: 'episode', at: 30, person: 'samwell-tarly' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 30,
        person: 'theon-greyjoy',
      },
      { owner: 'myranda', unit: 'episode', at: 27, person: 'theon-greyjoy' },
      {
        owner: 'balon-greyjoy',
        unit: 'episode',
        at: 30,
        person: 'ramsay-snow',
      },
      {
        owner: 'asha-greyjoy',
        unit: 'episode',
        at: 30,
        person: 'balon-greyjoy',
      },
      { owner: 'dagmer', unit: 'episode', at: 30, person: 'ramsay-snow' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      { owner: 'bran-stark', unit: 'chapter', at: 184, person: 'hodor' },
      { owner: 'osha', unit: 'episode', at: 27, person: 'jojen-reed' },
      { owner: 'hodor', unit: 'episode', at: 29, person: 'bran-stark' },
      { owner: 'hodor', unit: 'chapter', at: 153, person: 'bran-stark' },
      { owner: 'hodor', unit: 'chapter', at: 184, person: 'bran-stark' },
      {
        owner: 'summer-direwolf',
        unit: 'chapter',
        at: 153,
        person: 'bran-stark',
      },
      {
        owner: 'summer-direwolf',
        unit: 'chapter',
        at: 184,
        person: 'bran-stark',
      },
      { owner: 'meera-reed', unit: 'chapter', at: 153, person: 'jojen-reed' },
      { owner: 'meera-reed', unit: 'chapter', at: 168, person: 'bran-stark' },
      {
        owner: 'balon-greyjoy',
        unit: 'chapter',
        at: 189,
        person: 'theon-greyjoy',
      },
      {
        owner: 'aeron-greyjoy',
        unit: 'chapter',
        at: 189,
        person: 'balon-greyjoy',
      },
      {
        owner: 'victarion-greyjoy',
        unit: 'chapter',
        at: 189,
        person: 'balon-greyjoy',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// The Wall and beyond in stage 3 (#1656): every snapshot the group adds,
// checked just before its pin and at it, and the links one medium alone
// tells.
describe.each(LOCALES)(
  'Game of Thrones stage-3 Wall revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)

    it('keeps the books’ wildlings and mutineers off show pages', () => {
      for (const id of [
        'styr',
        'dalla',
        'val',
        'jarl',
        'small-paul',
        'dirk',
        'ollo-lophand',
        'clubfoot-karl',
      ]) {
        expect(projected(id, showCeiling, locale), id).toStrictEqual([])
        expect(projected(id, ch(196), locale), id).not.toStrictEqual([])
      }

      expect(people('jon-snow', ep(30))).not.toContain('styr')
      expect(people('jon-snow', ch(151))).toContain('styr')
    })

    it('opens Tormund’s show cards at 23, and Orell’s at 22 but dead in the books', () => {
      expect(projected('tormund', ep(22), locale)).toStrictEqual([])
      expect(projected('tormund', ep(23), locale)).not.toStrictEqual([])
      expect(projected('tormund', ch(150), locale)).toStrictEqual([])
      expect(projected('tormund', ch(151), locale)).not.toStrictEqual([])

      expect(projected('orell', ep(21), locale)).toStrictEqual([])
      expect(people('orell', ep(22))).toContain('mance-rayder')
      expect(projected('orell', ch(150), locale)).toStrictEqual([])
      expect(people('orell', ch(196))).toStrictEqual(['jon-snow', 'ygritte'])
    })

    it('keeps Rast’s and Pyp’s stage-3 cards on show pages', () => {
      expect(people('rast', ep(24))).toContain('craster')
      expect(people('rast', ch(196))).not.toContain('craster')
      expect(people('pypar', ep(30))).toContain('jon-snow')
      expect(said('pypar', 'jon-snow', ch(196))).toBe(
        said('pypar', 'jon-snow', ch(143)),
      )
    })

    it('turns Jeor and Craster to the past tense at the mutiny in each medium', () => {
      for (const [owner, person] of [
        ['aemon', 'jeor-mormont'],
        ['alliser-thorne', 'jeor-mormont'],
        ['dareon', 'jeor-mormont'],
        ['eddison-tollett', 'craster'],
        ['gilly', 'craster'],
      ] as const) {
        expect(said(owner, person, ep(24)), owner).toBeDefined()
        expect(said(owner, person, ep(24)), owner).not.toBe(
          said(owner, person, ep(23)),
        )
        expect(said(owner, person, ch(177)), owner).toBeDefined()
        expect(said(owner, person, ch(177)), owner).not.toBe(
          said(owner, person, ch(176)),
        )
      }
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      { owner: 'mance-rayder', unit: 'episode', at: 21, person: 'jon-snow' },
      { owner: 'mance-rayder', unit: 'episode', at: 23, person: 'tormund' },
      { owner: 'mance-rayder', unit: 'chapter', at: 151, person: 'jon-snow' },
      { owner: 'mance-rayder', unit: 'chapter', at: 159, person: 'ygritte' },
      { owner: 'tormund', unit: 'episode', at: 23, person: 'mance-rayder' },
      { owner: 'tormund', unit: 'episode', at: 26, person: 'orell' },
      { owner: 'tormund', unit: 'chapter', at: 151, person: 'mance-rayder' },
      { owner: 'tormund', unit: 'chapter', at: 159, person: 'ygritte' },
      { owner: 'orell', unit: 'episode', at: 22, person: 'mance-rayder' },
      { owner: 'orell', unit: 'episode', at: 25, person: 'tormund' },
      { owner: 'orell', unit: 'episode', at: 27, person: 'ygritte' },
      { owner: 'orell', unit: 'chapter', at: 151, person: 'jon-snow' },
      { owner: 'styr', unit: 'chapter', at: 151, person: 'mance-rayder' },
      { owner: 'styr', unit: 'chapter', at: 159, person: 'jarl' },
      { owner: 'dalla', unit: 'chapter', at: 151, person: 'mance-rayder' },
      { owner: 'val', unit: 'chapter', at: 151, person: 'dalla' },
      { owner: 'jarl', unit: 'chapter', at: 151, person: 'val' },
      { owner: 'jarl', unit: 'chapter', at: 159, person: 'styr' },
      { owner: 'small-paul', unit: 'chapter', at: 144, person: 'chett' },
      {
        owner: 'small-paul',
        unit: 'chapter',
        at: 162,
        person: 'samwell-tarly',
      },
      { owner: 'dirk', unit: 'chapter', at: 144, person: 'chett' },
      { owner: 'dirk', unit: 'chapter', at: 177, person: 'craster' },
      { owner: 'ollo-lophand', unit: 'chapter', at: 144, person: 'chett' },
      { owner: 'ollo-lophand', unit: 'chapter', at: 177, person: 'craster' },
      { owner: 'clubfoot-karl', unit: 'chapter', at: 144, person: 'chett' },
      { owner: 'clubfoot-karl', unit: 'chapter', at: 177, person: 'craster' },
      { owner: 'jon-snow', unit: 'episode', at: 21, person: 'mance-rayder' },
      { owner: 'jon-snow', unit: 'episode', at: 23, person: 'tormund' },
      { owner: 'jon-snow', unit: 'episode', at: 30, person: 'samwell-tarly' },
      { owner: 'jon-snow', unit: 'chapter', at: 151, person: 'mance-rayder' },
      { owner: 'jon-snow', unit: 'chapter', at: 159, person: 'orell' },
      { owner: 'jon-snow', unit: 'chapter', at: 170, person: 'ghost-direwolf' },
      { owner: 'jon-snow', unit: 'chapter', at: 192, person: 'aemon' },
      { owner: 'ygritte', unit: 'episode', at: 21, person: 'mance-rayder' },
      { owner: 'ygritte', unit: 'episode', at: 25, person: 'orell' },
      { owner: 'ygritte', unit: 'chapter', at: 151, person: 'mance-rayder' },
      { owner: 'ygritte', unit: 'chapter', at: 159, person: 'tormund' },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 21,
        person: 'jeor-mormont',
      },
      { owner: 'samwell-tarly', unit: 'episode', at: 23, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'episode', at: 24, person: 'rast' },
      { owner: 'samwell-tarly', unit: 'episode', at: 30, person: 'bran-stark' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 162, person: 'grenn' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 177, person: 'craster' },
      {
        owner: 'samwell-tarly',
        unit: 'chapter',
        at: 190,
        person: 'small-paul',
      },
      { owner: 'gilly', unit: 'episode', at: 30, person: 'aemon' },
      { owner: 'jeor-mormont', unit: 'episode', at: 22, person: 'rast' },
      { owner: 'jeor-mormont', unit: 'episode', at: 24, person: 'grenn' },
      {
        owner: 'jeor-mormont',
        unit: 'chapter',
        at: 144,
        person: 'mallador-locke',
      },
      {
        owner: 'jeor-mormont',
        unit: 'chapter',
        at: 162,
        person: 'samwell-tarly',
      },
      {
        owner: 'jeor-mormont',
        unit: 'chapter',
        at: 177,
        person: 'ollo-lophand',
      },
      { owner: 'craster', unit: 'episode', at: 23, person: 'samwell-tarly' },
      { owner: 'craster', unit: 'episode', at: 24, person: 'rast' },
      { owner: 'craster', unit: 'chapter', at: 177, person: 'clubfoot-karl' },
      {
        owner: 'eddison-tollett',
        unit: 'episode',
        at: 24,
        person: 'jeor-mormont',
      },
      { owner: 'eddison-tollett', unit: 'chapter', at: 177, person: 'grenn' },
      { owner: 'grenn', unit: 'episode', at: 24, person: 'jeor-mormont' },
      { owner: 'grenn', unit: 'chapter', at: 162, person: 'small-paul' },
      { owner: 'grenn', unit: 'chapter', at: 192, person: 'jeor-mormont' },
      { owner: 'ghost-direwolf', unit: 'chapter', at: 170, person: 'ygritte' },
      { owner: 'aemon', unit: 'episode', at: 30, person: 'gilly' },
      { owner: 'chett', unit: 'chapter', at: 144, person: 'jeor-mormont' },
      {
        owner: 'lord-of-bones',
        unit: 'chapter',
        at: 151,
        person: 'mance-rayder',
      },
      {
        owner: 'thoren-smallwood',
        unit: 'chapter',
        at: 162,
        person: 'mallador-locke',
      },
      { owner: 'rast', unit: 'episode', at: 22, person: 'jeor-mormont' },
      { owner: 'rast', unit: 'episode', at: 24, person: 'craster' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      { owner: 'tormund', unit: 'episode', at: 29, person: 'jon-snow' },
      { owner: 'orell', unit: 'episode', at: 29, person: 'jon-snow' },
      { owner: 'styr', unit: 'chapter', at: 174, person: 'jon-snow' },
      { owner: 'styr', unit: 'chapter', at: 185, person: 'jon-snow' },
      { owner: 'val', unit: 'chapter', at: 174, person: 'jarl' },
      { owner: 'jarl', unit: 'chapter', at: 174, person: 'styr' },
      { owner: 'jon-snow', unit: 'episode', at: 25, person: 'ygritte' },
      { owner: 'jon-snow', unit: 'episode', at: 26, person: 'ygritte' },
      { owner: 'jon-snow', unit: 'episode', at: 29, person: 'orell' },
      { owner: 'jon-snow', unit: 'chapter', at: 185, person: 'styr' },
      { owner: 'ygritte', unit: 'episode', at: 29, person: 'jon-snow' },
      { owner: 'ygritte', unit: 'episode', at: 30, person: 'jon-snow' },
      { owner: 'ygritte', unit: 'chapter', at: 170, person: 'jon-snow' },
      { owner: 'ygritte', unit: 'chapter', at: 185, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'episode', at: 28, person: 'gilly' },
      { owner: 'gilly', unit: 'episode', at: 23, person: 'craster' },
      { owner: 'gilly', unit: 'episode', at: 24, person: 'samwell-tarly' },
      { owner: 'gilly', unit: 'episode', at: 28, person: 'samwell-tarly' },
      { owner: 'gilly', unit: 'chapter', at: 177, person: 'samwell-tarly' },
      { owner: 'gilly', unit: 'chapter', at: 190, person: 'samwell-tarly' },
      {
        owner: 'ghost-direwolf',
        unit: 'episode',
        at: 21,
        person: 'samwell-tarly',
      },
      { owner: 'aemon', unit: 'episode', at: 24, person: 'jeor-mormont' },
      { owner: 'aemon', unit: 'chapter', at: 177, person: 'jeor-mormont' },
      { owner: 'aemon', unit: 'chapter', at: 192, person: 'jon-snow' },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 24,
        person: 'jeor-mormont',
      },
      {
        owner: 'alliser-thorne',
        unit: 'chapter',
        at: 177,
        person: 'jeor-mormont',
      },
      { owner: 'dareon', unit: 'episode', at: 24, person: 'jeor-mormont' },
      { owner: 'dareon', unit: 'chapter', at: 177, person: 'jeor-mormont' },
      { owner: 'halder', unit: 'episode', at: 24, person: 'jeor-mormont' },
      {
        owner: 'bowen-marsh',
        unit: 'chapter',
        at: 177,
        person: 'jeor-mormont',
      },
      { owner: 'bowen-marsh', unit: 'chapter', at: 190, person: 'chett' },
      {
        owner: 'jarman-buckwell',
        unit: 'chapter',
        at: 162,
        person: 'thoren-smallwood',
      },
      { owner: 'jarman-buckwell', unit: 'chapter', at: 177, person: 'craster' },
      {
        owner: 'mallador-locke',
        unit: 'chapter',
        at: 162,
        person: 'thoren-smallwood',
      },
      {
        owner: 'mallador-locke',
        unit: 'chapter',
        at: 177,
        person: 'jeor-mormont',
      },
      { owner: 'stonesnake', unit: 'chapter', at: 177, person: 'jeor-mormont' },
      {
        owner: 'jaremy-rykker',
        unit: 'episode',
        at: 24,
        person: 'jeor-mormont',
      },
      { owner: 'chett', unit: 'chapter', at: 177, person: 'jeor-mormont' },
      { owner: 'chett', unit: 'chapter', at: 190, person: 'samwell-tarly' },
      { owner: 'pypar', unit: 'episode', at: 30, person: 'jon-snow' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

describe.each(LOCALES)(
  'Game of Thrones stage-3 Harrenhal revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)

    it('opens Qyburn at episode 21 and chapter 175, and Steelshanks in the books alone', () => {
      expect(projected('qyburn', ep(20), locale)).toStrictEqual([])
      expect(people('qyburn', ep(21))).toContain('robb-stark')
      expect(projected('qyburn', ch(174), locale)).toStrictEqual([])
      expect(people('qyburn', ch(175))).toContain('jaime-lannister')

      expect(
        projected('steelshanks-walton', showCeiling, locale),
      ).toStrictEqual([])
      expect(projected('steelshanks-walton', ch(180), locale)).toStrictEqual([])
      expect(people('steelshanks-walton', ch(181))).toStrictEqual([
        'roose-bolton',
      ])
      expect(people('jaime-lannister', ep(30))).not.toContain(
        'steelshanks-walton',
      )
    })

    it('keeps the Brave Companions’ captain on book pages alone', () => {
      for (const owner of ['jaime-lannister', 'brienne-of-tarth']) {
        expect(people(owner, ep(30)), owner).not.toContain('vargo-hoat')
        expect(people(owner, ch(165)), owner).toContain('vargo-hoat')
      }
    })

    it('turns Catelyn and Robb to the past tense at the Twins in each medium', () => {
      for (const [owner, person, mark, at] of [
        ['brienne-of-tarth', 'catelyn-stark', ep, 29],
        ['roose-bolton', 'robb-stark', ep, 29],
        ['jaime-lannister', 'catelyn-stark', ch, 195],
        ['brienne-of-tarth', 'catelyn-stark', ch, 195],
      ] as const) {
        expect(said(owner, person, mark(at - 1)), owner).toBeDefined()
        expect(said(owner, person, mark(at)), owner).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      }
    })

    it('names no killer on Roose’s book card on Robb', () => {
      expect(said('roose-bolton', 'robb-stark', ch(195))).not.toMatch(
        /stab|pugnal/iu,
      )
      expect(said('roose-bolton', 'robb-stark', ep(29))).toMatch(
        /stab|pugnal/iu,
      )
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      { owner: 'qyburn', unit: 'episode', at: 21, person: 'robb-stark' },
      { owner: 'qyburn', unit: 'episode', at: 25, person: 'jaime-lannister' },
      { owner: 'qyburn', unit: 'episode', at: 27, person: 'brienne-of-tarth' },
      { owner: 'qyburn', unit: 'chapter', at: 175, person: 'jaime-lannister' },
      {
        owner: 'qyburn',
        unit: 'chapter',
        at: 188,
        person: 'steelshanks-walton',
      },
      {
        owner: 'steelshanks-walton',
        unit: 'chapter',
        at: 181,
        person: 'roose-bolton',
      },
      {
        owner: 'steelshanks-walton',
        unit: 'chapter',
        at: 188,
        person: 'jaime-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 23,
        person: 'tywin-lannister',
      },
      { owner: 'jaime-lannister', unit: 'episode', at: 25, person: 'qyburn' },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 145,
        person: 'cleos-frey',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 165,
        person: 'vargo-hoat',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 175,
        person: 'roose-bolton',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 181,
        person: 'rickard-karstark',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 188,
        person: 'steelshanks-walton',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 26,
        person: 'roose-bolton',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 145,
        person: 'jaime-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 165,
        person: 'vargo-hoat',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 181,
        person: 'roose-bolton',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 188,
        person: 'steelshanks-walton',
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 25,
        person: 'jaime-lannister',
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 29,
        person: 'catelyn-stark',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 30, person: 'ramsay-snow' },
      {
        owner: 'roose-bolton',
        unit: 'chapter',
        at: 175,
        person: 'jaime-lannister',
      },
      {
        owner: 'roose-bolton',
        unit: 'chapter',
        at: 181,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'roose-bolton',
        unit: 'chapter',
        at: 188,
        person: 'steelshanks-walton',
      },
      { owner: 'roose-bolton', unit: 'chapter', at: 195, person: 'robb-stark' },
      {
        owner: 'vargo-hoat',
        unit: 'chapter',
        at: 165,
        person: 'jaime-lannister',
      },
      { owner: 'rorge', unit: 'chapter', at: 165, person: 'jaime-lannister' },
      {
        owner: 'cleos-frey',
        unit: 'chapter',
        at: 145,
        person: 'jaime-lannister',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 22,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 26,
        person: 'roose-bolton',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 27,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 30,
        person: 'cersei-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 22,
        person: 'jaime-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 25,
        person: 'jaime-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 27,
        person: 'jaime-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 29,
        person: 'catelyn-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 195,
        person: 'catelyn-stark',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 22, person: 'robb-stark' },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 26,
        person: 'jaime-lannister',
      },
      { owner: 'vargo-hoat', unit: 'chapter', at: 175, person: 'roose-bolton' },
      {
        owner: 'vargo-hoat',
        unit: 'chapter',
        at: 188,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'cleos-frey',
        unit: 'chapter',
        at: 165,
        person: 'jaime-lannister',
      },
      { owner: 'varys', unit: 'chapter', at: 148, person: 'jacelyn-bywater' },
      {
        owner: 'janos-slynt',
        unit: 'chapter',
        at: 148,
        person: 'jacelyn-bywater',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// Arya, the Brotherhood Without Banners and the Hound in stage 3 (#1654):
// every snapshot the group adds, checked just before its pin and at it, and
// the links one medium alone tells.
describe.each(LOCALES)(
  'Game of Thrones stage-3 Brotherhood revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)

    it('keeps the books’ outlaws off show pages', () => {
      for (const id of [
        'anguy',
        'tom-of-sevenstreams',
        'lem',
        'jack-be-lucky',
        'greenbeard',
        'mad-huntsman',
        'edric-dayne',
        'ghost-of-high-heart',
        'harwin',
      ]) {
        expect(projected(id, showCeiling, locale), id).toStrictEqual([])
        expect(projected(id, ch(196), locale), id).not.toStrictEqual([])
      }

      expect(people('arya-stark', showCeiling)).not.toContain('anguy')
      expect(people('arya-stark', ch(157))).toContain('anguy')
    })

    it('opens Thoros’s show cards at his show gate, episode 22', () => {
      expect(projected('thoros-of-myr', ep(21), locale)).toStrictEqual([])
      expect(people('thoros-of-myr', ep(22))).toContain('arya-stark')
    })

    it('names Robb and Catelyn on Arya’s page only after the Twins', () => {
      for (const id of ['robb-stark', 'catelyn-stark']) {
        expect(people('arya-stark', ep(29)), id).not.toContain(id)
        expect(people('arya-stark', ep(30)), id).toContain(id)
        expect(people('arya-stark', ch(195)), id).not.toContain(id)
        expect(people('arya-stark', ch(196)), id).toContain(id)
      }
    })

    it('leaves Hot Pie at the inn at episode 23 and chapter 161', () => {
      expect(said('arya-stark', 'hot-pie', ep(23))).not.toBe(
        said('arya-stark', 'hot-pie', ep(22)),
      )
      expect(said('arya-stark', 'hot-pie', ch(160))).toBeUndefined()
      expect(said('arya-stark', 'hot-pie', ch(161))).toBeDefined()
    })

    it('keeps Gendry’s road to Dragonstone on show pages', () => {
      for (const id of ['melisandre', 'stannis-baratheon', 'davos-seaworth']) {
        expect(people('gendry', ch(196)), id).not.toContain(id)
      }

      expect(people('gendry', ep(26))).toContain('melisandre')
      expect(people('gendry', ep(30))).toContain('davos-seaworth')
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      { owner: 'arya-stark', unit: 'episode', at: 22, person: 'thoros-of-myr' },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 25,
        person: 'beric-dondarrion',
      },
      { owner: 'arya-stark', unit: 'episode', at: 26, person: 'melisandre' },
      { owner: 'arya-stark', unit: 'episode', at: 29, person: 'grey-wind' },
      { owner: 'arya-stark', unit: 'episode', at: 30, person: 'robb-stark' },
      { owner: 'arya-stark', unit: 'chapter', at: 157, person: 'harwin' },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 161,
        person: 'beric-dondarrion',
      },
      { owner: 'arya-stark', unit: 'chapter', at: 173, person: 'mad-huntsman' },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 178,
        person: 'thoros-of-myr',
      },
      { owner: 'arya-stark', unit: 'chapter', at: 187, person: 'edric-dayne' },
      { owner: 'arya-stark', unit: 'chapter', at: 196, person: 'robb-stark' },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 22,
        person: 'thoros-of-myr',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 25,
        person: 'beric-dondarrion',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 30,
        person: 'sansa-stark',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 173,
        person: 'mad-huntsman',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 178,
        person: 'beric-dondarrion',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 196,
        person: 'gregor-clegane',
      },
      { owner: 'gendry', unit: 'episode', at: 22, person: 'thoros-of-myr' },
      { owner: 'gendry', unit: 'episode', at: 25, person: 'beric-dondarrion' },
      { owner: 'gendry', unit: 'episode', at: 26, person: 'melisandre' },
      { owner: 'gendry', unit: 'episode', at: 27, person: 'robert-baratheon' },
      { owner: 'gendry', unit: 'episode', at: 28, person: 'stannis-baratheon' },
      { owner: 'gendry', unit: 'episode', at: 30, person: 'davos-seaworth' },
      {
        owner: 'gendry',
        unit: 'chapter',
        at: 157,
        person: 'tom-of-sevenstreams',
      },
      { owner: 'gendry', unit: 'chapter', at: 166, person: 'thoros-of-myr' },
      { owner: 'gendry', unit: 'chapter', at: 183, person: 'beric-dondarrion' },
      { owner: 'hot-pie', unit: 'episode', at: 23, person: 'thoros-of-myr' },
      {
        owner: 'hot-pie',
        unit: 'chapter',
        at: 157,
        person: 'tom-of-sevenstreams',
      },
      {
        owner: 'beric-dondarrion',
        unit: 'episode',
        at: 24,
        person: 'sandor-clegane',
      },
      {
        owner: 'beric-dondarrion',
        unit: 'episode',
        at: 26,
        person: 'melisandre',
      },
      {
        owner: 'beric-dondarrion',
        unit: 'chapter',
        at: 178,
        person: 'sandor-clegane',
      },
      { owner: 'beric-dondarrion', unit: 'chapter', at: 183, person: 'gendry' },
      {
        owner: 'beric-dondarrion',
        unit: 'chapter',
        at: 187,
        person: 'ghost-of-high-heart',
      },
      { owner: 'thoros-of-myr', unit: 'episode', at: 22, person: 'arya-stark' },
      {
        owner: 'thoros-of-myr',
        unit: 'episode',
        at: 25,
        person: 'beric-dondarrion',
      },
      { owner: 'thoros-of-myr', unit: 'episode', at: 26, person: 'melisandre' },
      {
        owner: 'thoros-of-myr',
        unit: 'chapter',
        at: 178,
        person: 'sandor-clegane',
      },
      { owner: 'harwin', unit: 'chapter', at: 157, person: 'arya-stark' },
      { owner: 'anguy', unit: 'chapter', at: 157, person: 'arya-stark' },
      {
        owner: 'tom-of-sevenstreams',
        unit: 'chapter',
        at: 157,
        person: 'arya-stark',
      },
      {
        owner: 'tom-of-sevenstreams',
        unit: 'chapter',
        at: 187,
        person: 'ghost-of-high-heart',
      },
      { owner: 'lem', unit: 'chapter', at: 157, person: 'arya-stark' },
      {
        owner: 'jack-be-lucky',
        unit: 'chapter',
        at: 161,
        person: 'arya-stark',
      },
      { owner: 'greenbeard', unit: 'chapter', at: 166, person: 'arya-stark' },
      {
        owner: 'mad-huntsman',
        unit: 'chapter',
        at: 173,
        person: 'sandor-clegane',
      },
      {
        owner: 'edric-dayne',
        unit: 'chapter',
        at: 187,
        person: 'beric-dondarrion',
      },
      {
        owner: 'ghost-of-high-heart',
        unit: 'chapter',
        at: 187,
        person: 'beric-dondarrion',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      { owner: 'arya-stark', unit: 'episode', at: 23, person: 'hot-pie' },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 27,
        person: 'sandor-clegane',
      },
      { owner: 'arya-stark', unit: 'chapter', at: 183, person: 'gendry' },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 27,
        person: 'arya-stark',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 183,
        person: 'thoros-of-myr',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 187,
        person: 'arya-stark',
      },
      {
        owner: 'beric-dondarrion',
        unit: 'episode',
        at: 25,
        person: 'sandor-clegane',
      },
      {
        owner: 'beric-dondarrion',
        unit: 'episode',
        at: 27,
        person: 'arya-stark',
      },
      {
        owner: 'thoros-of-myr',
        unit: 'chapter',
        at: 183,
        person: 'beric-dondarrion',
      },
      { owner: 'harwin', unit: 'chapter', at: 161, person: 'arya-stark' },
      { owner: 'harwin', unit: 'chapter', at: 187, person: 'arya-stark' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// King's Landing in stage 4 (#1763): every snapshot the group adds, checked
// just before its pin and at it, and the links one medium alone tells.
describe.each(LOCALES)(
  'Game of Thrones stage-4 King’s Landing revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)

    it('opens Taena at chapter 210 and keeps her and Lollys off show pages', () => {
      expect(projected('taena-merryweather', ch(209), locale)).toStrictEqual([])
      expect(
        people('taena-merryweather', ch(210)).toSorted(byId),
      ).toStrictEqual(['cersei-lannister', 'tyrion-lannister'])
      expect(
        projected('taena-merryweather', showCeiling, locale),
      ).toStrictEqual([])
      expect(people('cersei-lannister', showCeiling)).not.toContain(
        'taena-merryweather',
      )
      expect(people('bronn', showCeiling)).not.toContain('lollys-stokeworth')
      expect(people('bronn', ch(210))).toContain('lollys-stokeworth')
      expect(projected('lollys-stokeworth', showCeiling, locale)).toStrictEqual(
        [],
      )
    })

    // The same card at both bookmarks, and not missing at either.
    it.each([{ owner: 'joffrey-baratheon', person: 'tyrion-lannister' }])(
      'tells the king’s death on $owner’s one card for $person at 32 and 204',
      ({ owner, person }) => {
        const card = said(owner, person, ep(32))

        expect(card).toBeDefined()
        expect(said(owner, person, ch(204))).toBe(card)
      },
    )

    // The show's cards name Joffrey as the king he then was (#2717), and the
    // books' do the same from his death (#2720): each medium opens its card
    // on its own count, pinned to the words it now opens with.
    it.each([
      {
        owner: 'tyrion-lannister',
        person: 'joffrey-baratheon',
        words: {
          en: 'His nephew Joffrey, then king.',
          it: 'Suo nipote Joffrey, allora re.',
        },
      },
      {
        owner: 'cersei-lannister',
        person: 'joffrey-baratheon',
        words: { en: 'Her son, then king.', it: 'Suo figlio, allora re.' },
      },
      {
        owner: 'meryn-trant',
        person: 'joffrey-baratheon',
        words: {
          en: 'Joffrey, then the young king,',
          it: 'Joffrey, allora giovane re,',
        },
      },
      {
        owner: 'ilyn-payne',
        person: 'joffrey-baratheon',
        words: {
          en: 'Joffrey, then the young king,',
          it: 'Joffrey, allora giovane re,',
        },
      },
    ])(
      'tells the king’s death on $owner’s card for $person at 32 and 204, in each medium',
      ({ owner, person, words }) => {
        const shown = said(owner, person, ep(32))
        const told = said(owner, person, ch(204))
        const death = { en: /\bdie[sd]\b/u, it: /\b(?:muore|morto)\b/u }[locale]

        expect(shown).toMatch(death)
        expect(told).toMatch(death)
        expect(shown?.startsWith(words[locale])).toBe(true)
        expect(told?.startsWith(words[locale])).toBe(true)
        expect(said(owner, person, ep(31))).not.toBe(shown)
        expect(said(owner, person, ch(203))).not.toBe(told)
      },
    )

    it('sends the show’s Shae to a ship and keeps the books’ in the castle', () => {
      expect(said('tyrion-lannister', 'shae', ep(32))).toBeDefined()
      expect(said('tyrion-lannister', 'shae', ch(204))).toBeDefined()
      expect(said('tyrion-lannister', 'shae', ep(32))).not.toBe(
        said('tyrion-lannister', 'shae', ch(204)),
      )
      expect(people('shae', ep(32))).toContain('bronn')
      expect(people('shae', ch(213))).not.toContain('bronn')
    })

    it.each([
      // owner, person, the medium, and the words its card says at 40 or
      // 221 and not one number before: Tywin killed, Shae strangled
      {
        owner: 'tyrion-lannister',
        person: 'tywin-lannister',
        unit: 'episode',
        en: 'crossbow',
        it: 'balestra',
      },
      {
        owner: 'tyrion-lannister',
        person: 'tywin-lannister',
        unit: 'chapter',
        en: 'crossbow',
        it: 'balestra',
      },
      {
        owner: 'tyrion-lannister',
        person: 'shae',
        unit: 'episode',
        en: 'strangles',
        it: 'strangola',
      },
      {
        owner: 'tyrion-lannister',
        person: 'shae',
        unit: 'chapter',
        en: 'strangles',
        it: 'strangola',
      },
      {
        owner: 'cersei-lannister',
        person: 'tywin-lannister',
        unit: 'episode',
        en: 'Tyrion kills him',
        it: 'Tyrion lo uccide',
      },
      {
        owner: 'cersei-lannister',
        person: 'tywin-lannister',
        unit: 'chapter',
        en: 'Tyrion kills him',
        it: 'Tyrion lo uccide',
      },
      {
        owner: 'tywin-lannister',
        person: 'tyrion-lannister',
        unit: 'episode',
        en: 'crossbow',
        it: 'balestra',
      },
      {
        owner: 'tywin-lannister',
        person: 'tyrion-lannister',
        unit: 'chapter',
        en: 'crossbow',
        it: 'balestra',
      },
      {
        owner: 'tywin-lannister',
        person: 'shae',
        unit: 'episode',
        en: 'strangled',
        it: 'strangolata',
      },
      {
        owner: 'tywin-lannister',
        person: 'shae',
        unit: 'chapter',
        en: 'strangled',
        it: 'strangolata',
      },
      {
        owner: 'pycelle',
        person: 'tywin-lannister',
        unit: 'episode',
        en: 'killed by Tyrion',
        it: 'ucciso da Tyrion',
      },
      {
        owner: 'pycelle',
        person: 'tywin-lannister',
        unit: 'chapter',
        en: 'killed by Tyrion',
        it: 'ucciso da Tyrion',
      },
      {
        owner: 'varys',
        person: 'tywin-lannister',
        unit: 'episode',
        en: 'killed by Tyrion',
        it: 'ucciso da Tyrion',
      },
      {
        owner: 'varys',
        person: 'tywin-lannister',
        unit: 'chapter',
        en: 'killed by Tyrion',
        it: 'ucciso da Tyrion',
      },
      {
        owner: 'varys',
        person: 'shae',
        unit: 'episode',
        en: 'strangled',
        it: 'strangolata',
      },
      {
        owner: 'varys',
        person: 'shae',
        unit: 'chapter',
        en: 'strangled',
        it: 'strangolata',
      },
      {
        owner: 'shae',
        person: 'tyrion-lannister',
        unit: 'episode',
        en: 'strangled',
        it: 'strangolata',
      },
      {
        owner: 'shae',
        person: 'tyrion-lannister',
        unit: 'chapter',
        en: 'strangled',
        it: 'strangolata',
      },
      {
        owner: 'kevan-lannister',
        person: 'tywin-lannister',
        unit: 'chapter',
        en: 'crossbow',
        it: 'balestra',
      },
    ] as const)(
      'tells on $owner’s $unit card for $person what happened at 40 and 221',
      (row) => {
        const [last, at] =
          row.unit === 'episode' ? [ep(39), ep(40)] : [ch(220), ch(221)]
        const words = row[locale]

        expect(said(row.owner, row.person, at)).toContain(words)
        expect(said(row.owner, row.person, last) ?? '').not.toContain(words)
      },
    )

    // The gaps between a death and an owner's next snapshot (#1795, round
    // 2): wherever a King's Landing page still names the dead, its card
    // tells the death.
    const deathWords = {
      en: /\b(?:died|dies|dead|killed|kills|strangled|strangles)\b/u,
      it: /\b(?:mort[ao]|muore|moriva|uccis[ao]|uccide|strangol)/u,
    }

    it.each([
      // owner, the medium, a bookmark past the death, the dead person
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 33,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 34,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 205,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 215,
        person: 'joffrey-baratheon',
      },
      { owner: 'varys', unit: 'episode', at: 33, person: 'joffrey-baratheon' },
      { owner: 'varys', unit: 'episode', at: 36, person: 'joffrey-baratheon' },
      { owner: 'varys', unit: 'episode', at: 39, person: 'joffrey-baratheon' },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'tywin-lannister',
        unit: 'chapter',
        at: 215,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 34,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 205,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 215,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 206,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'dontos-hollard',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 34,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'garlan-tyrell',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 34,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 36,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'meryn-trant',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'ilyn-payne',
        unit: 'episode',
        at: 36,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'ilyn-payne',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'boros-blount',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'mandon-moore',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'hallyne',
        unit: 'chapter',
        at: 210,
        person: 'joffrey-baratheon',
      },
      { owner: 'daisy', unit: 'episode', at: 36, person: 'joffrey-baratheon' },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 39,
        person: 'oberyn-martell',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 39,
        person: 'oberyn-martell',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 215,
        person: 'oberyn-martell',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 40,
        person: 'tywin-lannister',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 225,
        person: 'tywin-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 40,
        person: 'tywin-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 225,
        person: 'tywin-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 40,
        person: 'tywin-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 225,
        person: 'tywin-lannister',
      },
      { owner: 'varys', unit: 'episode', at: 40, person: 'tywin-lannister' },
      { owner: 'varys', unit: 'chapter', at: 225, person: 'tywin-lannister' },
      { owner: 'pycelle', unit: 'episode', at: 40, person: 'tywin-lannister' },
      { owner: 'pycelle', unit: 'chapter', at: 225, person: 'tywin-lannister' },
      { owner: 'shae', unit: 'episode', at: 40, person: 'tywin-lannister' },
      { owner: 'shae', unit: 'chapter', at: 225, person: 'tywin-lannister' },
      { owner: 'tyrion-lannister', unit: 'episode', at: 40, person: 'shae' },
      { owner: 'tyrion-lannister', unit: 'chapter', at: 225, person: 'shae' },
      { owner: 'tywin-lannister', unit: 'episode', at: 40, person: 'shae' },
      { owner: 'tywin-lannister', unit: 'chapter', at: 225, person: 'shae' },
      { owner: 'varys', unit: 'episode', at: 40, person: 'shae' },
      { owner: 'varys', unit: 'chapter', at: 225, person: 'shae' },
    ] as const)(
      'tells $person’s death on $owner’s $unit $at card',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, unit === 'episode' ? ep(at) : ch(at))

        expect(card).toBeDefined()
        expect(card).toMatch(deathWords[locale])
      },
    )

    it.each([
      // owner, the medium, a bookmark past Tyrion's arrest at 32 / 204
      { owner: 'daisy', unit: 'episode', at: 36 },
      { owner: 'kevan-lannister', unit: 'episode', at: 36 },
      { owner: 'kevan-lannister', unit: 'chapter', at: 205 },
      { owner: 'lollys-stokeworth', unit: 'chapter', at: 205 },
      { owner: 'lollys-stokeworth', unit: 'chapter', at: 215 },
      { owner: 'osmund-kettleblack', unit: 'chapter', at: 210 },
    ] as const)(
      'no longer calls Tyrion the Hand on $owner’s $unit $at card',
      ({ owner, unit, at }) => {
        const bookmark = unit === 'episode' ? ep(at) : ch(at)
        const card = wordsOf([owner, 'tyrion-lannister'], bookmark, locale)

        expect(card).toBeDefined()
        expect(card?.summary).toMatch(
          locale === 'en' ? /accused|arrested/u : /accusato|arrestato/u,
        )

        expect(callsHand(card, locale)).toBe(false)
      },
    )

    it.each([
      // Tywin's plans, told in the past once he is dead (#1795 review).
      {
        owner: 'tywin-lannister',
        person: 'tommen-baratheon',
        unit: 'chapter',
        at: 221,
      },
      {
        owner: 'tywin-lannister',
        person: 'cersei-lannister',
        unit: 'chapter',
        at: 221,
      },
      {
        owner: 'cersei-lannister',
        person: 'loras-tyrell',
        unit: 'episode',
        at: 40,
      },
    ] as const)(
      'tells Tywin’s plan in the past on $owner’s $unit $at card for $person',
      ({ owner, person, unit, at }) => {
        const bookmark = unit === 'episode' ? ep(at) : ch(at)
        const card = wordsOf([owner, person], bookmark, locale)

        expect(card?.summary).toMatch(
          locale === 'en' ? /\bmeant\b/u : /\bvoleva\b/u,
        )
      },
    )

    it('closes Olenna’s show card on the match with Cersei at 40', () => {
      const card = (episode: number): ReturnType<typeof wordsOf> =>
        wordsOf(['olenna-tyrell', 'cersei-lannister'], ep(episode), locale)

      expect(card(39)?.summary).toBe(
        locale === 'en' ?
          'Tywin’s daughter, whom Loras is now to marry. Olenna doubts she can still give the Tyrells heirs.'
        : 'La figlia di Tywin, che ora Loras dovrà sposare. Olenna dubita che possa ancora dare eredi ai Tyrell.',
      )
      expect(card(40)?.summary).toBe(
        locale === 'en' ?
          'Tywin’s daughter, whom Loras was to marry. She refused the match.'
        : 'La figlia di Tywin, che Loras avrebbe dovuto sposare. Ha rifiutato le nozze.',
      )
    })

    it('closes Olenna’s show card on Loras’s match at 40', () => {
      const card = (episode: number): ReturnType<typeof wordsOf> =>
        wordsOf(['olenna-tyrell', 'loras-tyrell'], ep(episode), locale)

      expect(card(39)?.summary).toMatch(
        locale === 'en' ? /agrees to give/u : /accetta di dare/u,
      )
      expect(card(40)?.summary).toBe(
        locale === 'en' ?
          'Her grandson, whom she agreed to give to Cersei. Cersei refused the match.'
        : 'Suo nipote, che aveva accettato di dare in sposo a Cersei. Cersei ha rifiutato le nozze.',
      )
    })

    it.each([
      // Sansa's vanishing, told in the medium's own scenes (#1795 review).
      {
        owner: 'olenna-tyrell',
        at: ep(32),
        en: 'The Stark girl she walked with in the gardens, now Tyrion’s wife. She vanished on the night of the wedding feast.',
      },
      {
        owner: 'tywin-lannister',
        at: ch(204),
        en: 'The Stark girl he gave to Tyrion. She vanished on the night of the wedding feast.',
      },
    ])('tells Sansa vanished on $owner’s card', ({ owner, at, en }) => {
      expect(wordsOf([owner, 'sansa-stark'], at, 'en')?.summary).toBe(en)
    })

    it('opens Cersei’s books 206 card on Jaime with his return, not his capture', () => {
      const card = wordsOf(
        ['cersei-lannister', 'jaime-lannister'],
        ch(206),
        locale,
      )

      expect(card?.summary).toMatch(
        locale === 'en' ? /one hand/u : /una mano sola/u,
      )
      expect(
        wordsOf(['cersei-lannister', 'jaime-lannister'], ch(204), locale),
      ).toBeUndefined()
    })

    // Each medium names Tywin as the Hand he then was, on a card of its
    // own: the show's from #2718, the books' from #2720. Each is pinned to
    // its own words, and the show's new words are kept off the books in
    // thronesOlderStaleSouth.test.ts.
    it('tells Tywin’s death on Kevan’s card in each medium at 40 and 221', () => {
      const shown = said('kevan-lannister', 'tywin-lannister', ep(40))
      const told = said('kevan-lannister', 'tywin-lannister', ch(221))
      const killed = locale === 'it' ? /ucciso da Tyrion/u : /killed by Tyrion/u
      const [show, book] =
        locale === 'en' ?
          [
            'His elder brother, then Hand of the King,',
            'His elder brother, then Hand,',
          ]
        : [
            'Il fratello maggiore, allora Primo Cavaliere,',
            'Il fratello maggiore, allora Primo Cavaliere,',
          ]

      expect(shown).toMatch(killed)
      expect(told).toMatch(killed)
      expect(shown?.startsWith(show)).toBe(true)
      expect(told?.startsWith(book)).toBe(true)
      // The two read alike in Italian, where "then Hand" and "then Hand of
      // the King" are one phrase.
      expect(shown === told).toBe(locale === 'it')
      expect(shown).not.toBe(said('kevan-lannister', 'tywin-lannister', ep(39)))
      expect(told).not.toBe(said('kevan-lannister', 'tywin-lannister', ch(220)))
    })

    it.each([
      // owner, the medium and number of a one-medium snapshot, a person on it
      { owner: 'tyrion-lannister', unit: 'episode', at: 32, person: 'shae' },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 34,
        person: 'jaime-lannister',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 38,
        person: 'tywin-lannister',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 210,
        person: 'oberyn-martell',
      },
      { owner: 'tyrion-lannister', unit: 'chapter', at: 214, person: 'shae' },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 40,
        person: 'jaime-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 214,
        person: 'gregor-clegane',
      },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 36,
        person: 'jaime-lannister',
      },
      {
        owner: 'tywin-lannister',
        unit: 'chapter',
        at: 216,
        person: 'gregor-clegane',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 35,
        person: 'margaery-tyrell',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 216,
        person: 'tommen-baratheon',
      },
      { owner: 'bronn', unit: 'episode', at: 37, person: 'tyrion-lannister' },
      { owner: 'pycelle', unit: 'chapter', at: 221, person: 'gregor-clegane' },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 32,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 210,
        person: 'tywin-lannister',
      },
      { owner: 'daisy', unit: 'episode', at: 32, person: 'joffrey-baratheon' },
      {
        owner: 'boros-blount',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
    ] as const)(
      'keeps $owner’s $unit $at card for $person out of the other medium',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, unit === 'episode' ? ep(at) : ch(at))
        const others =
          unit === 'episode' ?
            [ch(197), ch(210), ch(221), ch(225)]
          : [ep(31), ep(36), ep(40)]

        expect(card).toBeDefined()

        for (const other of others) {
          expect(said(owner, person, other)).not.toBe(card)
        }
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds there
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 210,
        person: 'cersei-lannister',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 34,
        person: 'jaime-lannister',
      },
      { owner: 'tyrion-lannister', unit: 'episode', at: 36, person: 'varys' },
      { owner: 'tyrion-lannister', unit: 'episode', at: 37, person: 'bronn' },
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 38,
        person: 'gregor-clegane',
      },
      { owner: 'tyrion-lannister', unit: 'episode', at: 40, person: 'varys' },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 210,
        person: 'kevan-lannister',
      },
      {
        owner: 'tyrion-lannister',
        unit: 'chapter',
        at: 214,
        person: 'gregor-clegane',
      },
      { owner: 'tyrion-lannister', unit: 'chapter', at: 221, person: 'varys' },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 32,
        person: 'tyrion-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 37,
        person: 'gregor-clegane',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 40,
        person: 'loras-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 204,
        person: 'margaery-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 214,
        person: 'taena-merryweather',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 221,
        person: 'tommen-baratheon',
      },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 33,
        person: 'tommen-baratheon',
      },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 36,
        person: 'jaime-lannister',
      },
      {
        owner: 'tywin-lannister',
        unit: 'episode',
        at: 40,
        person: 'tommen-baratheon',
      },
      {
        owner: 'tywin-lannister',
        unit: 'chapter',
        at: 206,
        person: 'jaime-lannister',
      },
      {
        owner: 'tywin-lannister',
        unit: 'chapter',
        at: 216,
        person: 'tommen-baratheon',
      },
      { owner: 'tywin-lannister', unit: 'chapter', at: 221, person: 'shae' },
      {
        owner: 'joffrey-baratheon',
        unit: 'episode',
        at: 32,
        person: 'margaery-tyrell',
      },
      {
        owner: 'joffrey-baratheon',
        unit: 'chapter',
        at: 204,
        person: 'tywin-lannister',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 35,
        person: 'margaery-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 216,
        person: 'kevan-lannister',
      },
      { owner: 'varys', unit: 'episode', at: 40, person: 'jaime-lannister' },
      { owner: 'varys', unit: 'chapter', at: 221, person: 'jaime-lannister' },
      { owner: 'pycelle', unit: 'episode', at: 40, person: 'qyburn' },
      { owner: 'pycelle', unit: 'chapter', at: 221, person: 'gregor-clegane' },
      { owner: 'shae', unit: 'episode', at: 32, person: 'bronn' },
      { owner: 'shae', unit: 'chapter', at: 214, person: 'sansa-stark' },
      { owner: 'shae', unit: 'episode', at: 40, person: 'tywin-lannister' },
      { owner: 'shae', unit: 'chapter', at: 221, person: 'tywin-lannister' },
      { owner: 'bronn', unit: 'episode', at: 37, person: 'jaime-lannister' },
      { owner: 'bronn', unit: 'chapter', at: 210, person: 'lollys-stokeworth' },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 216,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'dontos-hollard',
        unit: 'episode',
        at: 33,
        person: 'petyr-baelish',
      },
      {
        owner: 'dontos-hollard',
        unit: 'chapter',
        at: 205,
        person: 'petyr-baelish',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 35,
        person: 'tommen-baratheon',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 216,
        person: 'tommen-baratheon',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 36,
        person: 'tyrion-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 210,
        person: 'tyrion-lannister',
      },
      { owner: 'lollys-stokeworth', unit: 'chapter', at: 210, person: 'bronn' },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 34,
        person: 'tommen-baratheon',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 32,
        person: 'cersei-lannister',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'tyrion-lannister',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 210,
        person: 'tyrion-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 221,
        person: 'tywin-lannister',
      },
      { owner: 'shae', unit: 'episode', at: 36, person: 'tyrion-lannister' },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'garlan-tyrell',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 204,
        person: 'margaery-tyrell',
      },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'meryn-trant',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'ilyn-payne',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'ilyn-payne',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'boros-blount',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'hallyne',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      { owner: 'daisy', unit: 'episode', at: 32, person: 'joffrey-baratheon' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// Dorne's visitors (#1764): Oberyn, Ellaria and Gregor through season 4
// and chapters 197–225. Oberyn dies at 38 / 214, the one pair both media
// share; Tywin at 40 / 221.
describe.each(LOCALES)(
  'Game of Thrones stage-4 Dorne’s visitors revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const deathWords = {
      en: /\b(?:died|dies|dead|killed|kills|kill)\b/u,
      it: /\b(?:mort[ao]|muore|uccis[ao]|uccide)/u,
    }

    // One card in both media at the death, and a new one there.
    it.each([
      { owner: 'oberyn-martell', person: 'gregor-clegane' },
      { owner: 'oberyn-martell', person: 'tyrion-lannister' },
      { owner: 'oberyn-martell', person: 'ellaria-sand' },
      { owner: 'ellaria-sand', person: 'oberyn-martell' },
      { owner: 'ellaria-sand', person: 'tyrion-lannister' },
      { owner: 'gregor-clegane', person: 'oberyn-martell' },
      { owner: 'gregor-clegane', person: 'cersei-lannister' },
    ])(
      'tells Oberyn’s death on $owner’s one card for $person at 38 and 214',
      ({ owner, person }) => {
        const card = said(owner, person, ep(38))

        expect(card).toBeDefined()
        expect(said(owner, person, ch(214))).toBe(card)
        expect(said(owner, person, ep(37))).not.toBe(card)
        expect(said(owner, person, ch(213))).not.toBe(card)
      },
    )

    // Every card on the group's pages that names Oberyn after his death
    // tells it, up to the stage's last episode and chapter.
    it.each([
      { owner: 'ellaria-sand', unit: 'episode', at: 38 },
      { owner: 'ellaria-sand', unit: 'episode', at: 40 },
      { owner: 'ellaria-sand', unit: 'chapter', at: 214 },
      { owner: 'ellaria-sand', unit: 'chapter', at: 225 },
      { owner: 'gregor-clegane', unit: 'episode', at: 38 },
      { owner: 'gregor-clegane', unit: 'episode', at: 40 },
      { owner: 'gregor-clegane', unit: 'chapter', at: 214 },
      { owner: 'gregor-clegane', unit: 'chapter', at: 216 },
      { owner: 'gregor-clegane', unit: 'chapter', at: 225 },
    ] as const)(
      'tells Oberyn’s death on $owner’s $unit $at card',
      ({ owner, unit, at }) => {
        const bookmark = unit === 'episode' ? ep(at) : ch(at)

        expect(said(owner, 'oberyn-martell', bookmark)).toMatch(
          deathWords[locale],
        )
      },
    )

    it.each([
      { unit: 'episode', at: 38 },
      { unit: 'episode', at: 40 },
      { unit: 'chapter', at: 214 },
      { unit: 'chapter', at: 225 },
    ] as const)(
      'holds Oberyn’s page at his death, every card in the past, at $unit $at',
      ({ unit, at: number }) => {
        const at = unit === 'episode' ? ep(number) : ch(number)

        expect(people('oberyn-martell', at).toSorted(byId)).toStrictEqual([
          'cersei-lannister',
          'ellaria-sand',
          'gregor-clegane',
          'tyrion-lannister',
          'tywin-lannister',
        ])
        expect(said('oberyn-martell', 'tywin-lannister', at)).toMatch(
          locale === 'en' ? /\bheld him to blame\b/u : /\blo riteneva\b/u,
        )
      },
    )

    it('drops Tywin from Ellaria’s and Gregor’s show pages before his death at 40', () => {
      expect(people('ellaria-sand', ep(40)), 'ellaria-sand').not.toContain(
        'tywin-lannister',
      )
      expect(people('gregor-clegane', ep(40)), 'gregor-clegane').not.toContain(
        'tywin-lannister',
      )

      expect(people('ellaria-sand', ep(37))).toContain('tywin-lannister')
    })

    it('tells Tywin’s death on Gregor’s book card at 221, and his plan before', () => {
      expect(said('gregor-clegane', 'tywin-lannister', ch(220))).toMatch(
        locale === 'en' ? /\bwants him kept alive\b/u : /\bvuole tenerlo\b/u,
      )
      expect(said('gregor-clegane', 'tywin-lannister', ch(221))).toMatch(
        locale === 'en' ? /\bmeant .+crossbow/u : /\bvoleva .+balestra/u,
      )
      expect(said('gregor-clegane', 'pycelle', ch(221))).not.toMatch(
        locale === 'en' ? /\bmust\b/u : /\bdeve\b/u,
      )
    })

    it('calls Joffrey the late king on Ellaria’s show page after the feast', () => {
      expect(said('ellaria-sand', 'joffrey-baratheon', ep(33))).toMatch(
        locale === 'en' ? /\bdied\b/u : / è morto /u,
      )
      expect(said('ellaria-sand', 'joffrey-baratheon', ep(37))).toBe(
        said('ellaria-sand', 'joffrey-baratheon', ep(33)),
      )
    })

    it('tells the poisoned spear where each medium does: show 40, Jaime IX (216)', () => {
      const poison = locale === 'en' ? /poison/u : /avvelenat/u

      expect(said('gregor-clegane', 'oberyn-martell', ep(39))).not.toMatch(
        poison,
      )
      expect(said('gregor-clegane', 'oberyn-martell', ep(40))).toMatch(poison)

      expect(said('gregor-clegane', 'oberyn-martell', ch(214))).not.toMatch(
        poison,
      )

      for (const chapter of [216, 221, 225]) {
        expect(said('gregor-clegane', 'oberyn-martell', ch(chapter))).toMatch(
          poison,
        )
      }
    })

    it('drops Chiswyck, long dead, from Gregor’s book page at 197', () => {
      expect(people('gregor-clegane', ch(196))).toContain('chiswyck')
      expect(people('gregor-clegane', ch(197))).not.toContain('chiswyck')
    })

    it.each([
      // owner, the medium and number of a one-medium snapshot, a person on it
      {
        owner: 'oberyn-martell',
        unit: 'episode',
        at: 31,
        person: 'gregor-clegane',
      },
      {
        owner: 'oberyn-martell',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'oberyn-martell',
        unit: 'episode',
        at: 35,
        person: 'myrcella-baratheon',
      },
      { owner: 'oberyn-martell', unit: 'episode', at: 36, person: 'varys' },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 32,
        person: 'cersei-lannister',
      },
      {
        owner: 'ellaria-sand',
        unit: 'chapter',
        at: 197,
        person: 'olenna-tyrell',
      },
      {
        owner: 'gregor-clegane',
        unit: 'episode',
        at: 31,
        person: 'oberyn-martell',
      },
      {
        owner: 'gregor-clegane',
        unit: 'episode',
        at: 37,
        person: 'cersei-lannister',
      },
      { owner: 'gregor-clegane', unit: 'episode', at: 40, person: 'qyburn' },
      {
        owner: 'gregor-clegane',
        unit: 'chapter',
        at: 197,
        person: 'oberyn-martell',
      },
      {
        owner: 'gregor-clegane',
        unit: 'chapter',
        at: 206,
        person: 'vargo-hoat',
      },
      { owner: 'gregor-clegane', unit: 'chapter', at: 216, person: 'pycelle' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person, in that medium only',
      ({ owner, unit, at, person }) => {
        const [mark, other] =
          unit === 'episode' ?
            [ep, ch(archive.series.chapterCeiling)]
          : [ch, ep(archive.series.episodeCeiling)]

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
        expect(said(owner, person, other)).not.toBe(
          said(owner, person, mark(at)),
        )
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'oberyn-martell',
        unit: 'episode',
        at: 33,
        person: 'tywin-lannister',
      },
      {
        owner: 'oberyn-martell',
        unit: 'episode',
        at: 37,
        person: 'tyrion-lannister',
      },
      {
        owner: 'oberyn-martell',
        unit: 'episode',
        at: 38,
        person: 'gregor-clegane',
      },
      {
        owner: 'oberyn-martell',
        unit: 'chapter',
        at: 210,
        person: 'tyrion-lannister',
      },
      {
        owner: 'oberyn-martell',
        unit: 'chapter',
        at: 214,
        person: 'gregor-clegane',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 33,
        person: 'tywin-lannister',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 38,
        person: 'oberyn-martell',
      },
      {
        owner: 'ellaria-sand',
        unit: 'chapter',
        at: 214,
        person: 'oberyn-martell',
      },
      {
        owner: 'gregor-clegane',
        unit: 'episode',
        at: 38,
        person: 'oberyn-martell',
      },
      {
        owner: 'gregor-clegane',
        unit: 'chapter',
        at: 214,
        person: 'oberyn-martell',
      },
      {
        owner: 'gregor-clegane',
        unit: 'chapter',
        at: 206,
        person: 'tywin-lannister',
      },
      {
        owner: 'gregor-clegane',
        unit: 'chapter',
        at: 221,
        person: 'tywin-lannister',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

describe.each(LOCALES)(
  'Game of Thrones stage-4 Eyrie revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const showCeiling = ep(archive.series.episodeCeiling)

    it('opens Oswell at chapter 212 and keeps him off show pages', () => {
      expect(projected('oswell-kettleblack', ch(211), locale)).toStrictEqual([])
      expect(
        people('oswell-kettleblack', ch(212)).toSorted(byId),
      ).toStrictEqual([
        'dontos-hollard',
        'osmund-kettleblack',
        'petyr-baelish',
        'sansa-stark',
      ])
      expect(
        projected('oswell-kettleblack', showCeiling, locale),
      ).toStrictEqual([])

      for (const owner of ['sansa-stark', 'petyr-baelish']) {
        expect(people(owner, ch(211)), owner).not.toContain(
          'oswell-kettleblack',
        )
        expect(people(owner, ch(212)), owner).toContain('oswell-kettleblack')

        for (let episode = 31; episode <= 40; episode += 1) {
          expect(people(owner, ep(episode)), owner).not.toContain(
            'oswell-kettleblack',
          )
        }
      }
    })

    // The show rewords Marillion's card on Joffrey at the king's death, "The
    // Lion and the Rose" (32), in thronesOlderStaleCrown1.test.ts (#2717).
    it('keeps the books’ Marillion of Sansa VI and VII off show pages', () => {
      expect(projected('marillion', ep(31), locale)).toStrictEqual(
        projected('marillion', ep(30), locale),
      )
      expect(projected('marillion', ep(40), locale)).toStrictEqual(
        projected('marillion', ep(32), locale),
      )
      expect(people('marillion', ch(212))).toContain('sansa-stark')
      expect(people('marillion', ch(224))).toContain('lysa-arryn')

      for (const owner of ['sansa-stark', 'petyr-baelish']) {
        expect(people(owner, ch(224)), owner).toContain('marillion')
        expect(people(owner, showCeiling), owner).not.toContain('marillion')
      }
    })

    // One entry in both media, or one card in both: the same words at both
    // bookmarks.
    it.each([
      {
        owner: 'sansa-stark',
        person: 'petyr-baelish',
        episode: 33,
        chapter: 205,
      },
      {
        owner: 'sansa-stark',
        person: 'dontos-hollard',
        episode: 33,
        chapter: 205,
      },
      {
        owner: 'sansa-stark',
        person: 'tyrion-lannister',
        episode: 33,
        chapter: 205,
      },
      {
        owner: 'petyr-baelish',
        person: 'sansa-stark',
        episode: 33,
        chapter: 205,
      },
      {
        owner: 'petyr-baelish',
        person: 'dontos-hollard',
        episode: 33,
        chapter: 205,
      },
      {
        owner: 'robin-arryn',
        person: 'sansa-stark',
        episode: 35,
        chapter: 212,
      },
      { owner: 'robin-arryn', person: 'lysa-arryn', episode: 35, chapter: 212 },
      {
        owner: 'lysa-arryn',
        person: 'petyr-baelish',
        episode: 37,
        chapter: 224,
      },
      { owner: 'lysa-arryn', person: 'sansa-stark', episode: 37, chapter: 224 },
      { owner: 'sansa-stark', person: 'lysa-arryn', episode: 37, chapter: 224 },
      {
        owner: 'sansa-stark',
        person: 'petyr-baelish',
        episode: 37,
        chapter: 224,
      },
      {
        owner: 'petyr-baelish',
        person: 'lysa-arryn',
        episode: 37,
        chapter: 224,
      },
      { owner: 'robin-arryn', person: 'lysa-arryn', episode: 37, chapter: 224 },
    ] as const)(
      'tells $owner’s card for $person the same way at $episode and $chapter',
      ({ owner, person, episode, chapter }) => {
        const card = said(owner, person, ep(episode))

        expect(card).toBeDefined()
        expect(said(owner, person, ch(chapter))).toBe(card)
      },
    )

    // The books name Lysa by the title she held then (#2719); the show keeps
    // its card.
    it('tells Mord’s card on Lysa in each medium’s words at 37 and 224', () => {
      const { show, books } = {
        // The show tells her death as past, in its own words (#2716).
        en: {
          show: 'Lysa Arryn, then lady of the Eyrie, whose sky cells he kept. She died at the Moon Door.',
          books:
            'Lysa Arryn, then lady of the Eyrie, whose sky cells he kept. She dies at the Moon Door.',
        },
        it: {
          show: 'Lysa Arryn, allora signora del Nido dell’Aquila, di cui Mord custodiva le celle del cielo. Lysa è morta alla Porta della Luna.',
          books:
            'Lysa Arryn, allora signora del Nido dell’Aquila, di cui Mord custodiva le celle del cielo. Lysa muore alla Porta della Luna.',
        },
      }[locale]

      expect(said('mord', 'lysa-arryn', ep(37))).toBe(show)
      expect(said('mord', 'lysa-arryn', showCeiling)).toBe(show)
      expect(said('mord', 'lysa-arryn', ch(224))).toBe(books)
    })

    it('splits the cousins’ quarrel and Petyr’s scapegoat by medium', () => {
      expect(said('sansa-stark', 'robin-arryn', ep(37))).toBeDefined()
      expect(said('sansa-stark', 'robin-arryn', ch(224))).toBeDefined()
      expect(said('sansa-stark', 'robin-arryn', ep(37))).not.toBe(
        said('sansa-stark', 'robin-arryn', ch(224)),
      )
      expect(said('robin-arryn', 'sansa-stark', ep(37))).not.toBe(
        said('robin-arryn', 'sansa-stark', ch(224)),
      )
      expect(people('petyr-baelish', ch(224))).toContain('marillion')
      expect(people('petyr-baelish', ep(37))).not.toContain('marillion')
    })

    it('holds Lysa’s page at her death, 37 and 224', () => {
      expect(projected('lysa-arryn', showCeiling, locale)).toStrictEqual(
        projected('lysa-arryn', ep(37), locale),
      )
      expect(projected('lysa-arryn', ch(225), locale)).toStrictEqual(
        projected('lysa-arryn', ch(224), locale),
      )
      expect(projected('lysa-arryn', ep(36), locale)).not.toStrictEqual(
        projected('lysa-arryn', ep(37), locale),
      )
    })

    it('ends Pycelle’s show card on Littlefinger’s match at episode 32', () => {
      const plan = { en: 'is to wed', it: 'sposerà' }[locale]

      expect(said('pycelle', 'petyr-baelish', ep(31))).toContain(plan)
      expect(said('pycelle', 'petyr-baelish', ep(32))).toBeDefined()
      expect(said('pycelle', 'petyr-baelish', ep(32))).not.toContain(plan)
      expect(said('pycelle', 'petyr-baelish', showCeiling)).toBeUndefined()
    })

    // Wherever an Eyrie page still names the dead after the death, its card
    // tells it: Joffrey at 32 / 204, Dontos at 33 / 205, Lysa at 37 / 224.
    const deathWords = {
      en: /\b(?:died|dies|dead|killed|kills)\b/iu,
      it: /\b(?:mort[ao]|muore|uccis[ao]|uccide)/iu,
    }

    it.each([
      // owner, the medium, a bookmark past the death, the person whose
      // card tells it: the dead, or Lysa's husband on her own page
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 34,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 211,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 33,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 37,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 223,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 33,
        person: 'dontos-hollard',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 34,
        person: 'dontos-hollard',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 205,
        person: 'dontos-hollard',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 34,
        person: 'dontos-hollard',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 211,
        person: 'dontos-hollard',
      },
      {
        owner: 'oswell-kettleblack',
        unit: 'chapter',
        at: 225,
        person: 'dontos-hollard',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 37, person: 'lysa-arryn' },
      { owner: 'sansa-stark', unit: 'episode', at: 40, person: 'lysa-arryn' },
      { owner: 'sansa-stark', unit: 'chapter', at: 225, person: 'lysa-arryn' },
      { owner: 'petyr-baelish', unit: 'episode', at: 37, person: 'lysa-arryn' },
      { owner: 'petyr-baelish', unit: 'episode', at: 40, person: 'lysa-arryn' },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 225,
        person: 'lysa-arryn',
      },
      { owner: 'lysa-arryn', unit: 'episode', at: 40, person: 'petyr-baelish' },
      {
        owner: 'lysa-arryn',
        unit: 'chapter',
        at: 225,
        person: 'petyr-baelish',
      },
      { owner: 'robin-arryn', unit: 'episode', at: 37, person: 'lysa-arryn' },
      { owner: 'robin-arryn', unit: 'episode', at: 40, person: 'lysa-arryn' },
      { owner: 'robin-arryn', unit: 'chapter', at: 225, person: 'lysa-arryn' },
      { owner: 'marillion', unit: 'chapter', at: 225, person: 'lysa-arryn' },
      { owner: 'yohn-royce', unit: 'episode', at: 40, person: 'lysa-arryn' },
      { owner: 'anya-waynwood', unit: 'episode', at: 40, person: 'lysa-arryn' },
      { owner: 'nestor-royce', unit: 'chapter', at: 225, person: 'lysa-arryn' },
      { owner: 'mord', unit: 'episode', at: 40, person: 'lysa-arryn' },
      { owner: 'mord', unit: 'chapter', at: 225, person: 'lysa-arryn' },
      { owner: 'lyn-corbray', unit: 'chapter', at: 225, person: 'lysa-arryn' },
      {
        owner: 'brynden-tully',
        unit: 'chapter',
        at: 225,
        person: 'lysa-arryn',
      },
    ] as const)(
      'tells the death on $owner’s $unit $at card for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at))).toMatch(deathWords[locale])
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 31,
        person: 'dontos-hollard',
      },
      { owner: 'sansa-stark', unit: 'chapter', at: 203, person: 'robb-stark' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 33,
        person: 'petyr-baelish',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 205,
        person: 'petyr-baelish',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 34,
        person: 'cersei-lannister',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 35, person: 'lysa-arryn' },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 212,
        person: 'oswell-kettleblack',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 38, person: 'yohn-royce' },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 33,
        person: 'dontos-hollard',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 205,
        person: 'dontos-hollard',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 35,
        person: 'robin-arryn',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 212,
        person: 'oswell-kettleblack',
      },
      { owner: 'petyr-baelish', unit: 'episode', at: 38, person: 'yohn-royce' },
      { owner: 'petyr-baelish', unit: 'chapter', at: 224, person: 'marillion' },
      { owner: 'lysa-arryn', unit: 'episode', at: 35, person: 'petyr-baelish' },
      {
        owner: 'lysa-arryn',
        unit: 'chapter',
        at: 212,
        person: 'petyr-baelish',
      },
      {
        owner: 'robin-arryn',
        unit: 'episode',
        at: 35,
        person: 'petyr-baelish',
      },
      {
        owner: 'robin-arryn',
        unit: 'chapter',
        at: 212,
        person: 'petyr-baelish',
      },
      { owner: 'marillion', unit: 'chapter', at: 212, person: 'sansa-stark' },
      { owner: 'marillion', unit: 'chapter', at: 224, person: 'lysa-arryn' },
      {
        owner: 'oswell-kettleblack',
        unit: 'chapter',
        at: 212,
        person: 'petyr-baelish',
      },
      { owner: 'yohn-royce', unit: 'episode', at: 38, person: 'petyr-baelish' },
      {
        owner: 'anya-waynwood',
        unit: 'episode',
        at: 38,
        person: 'petyr-baelish',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 31,
        person: 'tyrion-lannister',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 203,
        person: 'tyrion-lannister',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 33,
        person: 'dontos-hollard',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 205,
        person: 'tyrion-lannister',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 34,
        person: 'petyr-baelish',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 35,
        person: 'petyr-baelish',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 212,
        person: 'petyr-baelish',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 37, person: 'lysa-arryn' },
      { owner: 'sansa-stark', unit: 'chapter', at: 224, person: 'lysa-arryn' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 38,
        person: 'petyr-baelish',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 172,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 204,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 33,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 205,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 34,
        person: 'sansa-stark',
      },
      { owner: 'petyr-baelish', unit: 'episode', at: 35, person: 'lysa-arryn' },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 212,
        person: 'lysa-arryn',
      },
      { owner: 'petyr-baelish', unit: 'episode', at: 37, person: 'lysa-arryn' },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 224,
        person: 'lysa-arryn',
      },
      { owner: 'petyr-baelish', unit: 'episode', at: 38, person: 'lysa-arryn' },
      { owner: 'lysa-arryn', unit: 'episode', at: 35, person: 'robin-arryn' },
      { owner: 'lysa-arryn', unit: 'chapter', at: 212, person: 'robin-arryn' },
      { owner: 'lysa-arryn', unit: 'episode', at: 37, person: 'petyr-baelish' },
      {
        owner: 'lysa-arryn',
        unit: 'chapter',
        at: 224,
        person: 'petyr-baelish',
      },
      { owner: 'robin-arryn', unit: 'episode', at: 35, person: 'lysa-arryn' },
      { owner: 'robin-arryn', unit: 'chapter', at: 212, person: 'lysa-arryn' },
      { owner: 'robin-arryn', unit: 'episode', at: 37, person: 'lysa-arryn' },
      { owner: 'robin-arryn', unit: 'chapter', at: 224, person: 'lysa-arryn' },
      {
        owner: 'robin-arryn',
        unit: 'episode',
        at: 38,
        person: 'petyr-baelish',
      },
      { owner: 'nestor-royce', unit: 'chapter', at: 224, person: 'lysa-arryn' },
      { owner: 'mord', unit: 'episode', at: 37, person: 'lysa-arryn' },
      { owner: 'mord', unit: 'chapter', at: 224, person: 'lysa-arryn' },
      { owner: 'lyn-corbray', unit: 'chapter', at: 212, person: 'lysa-arryn' },
      { owner: 'lyn-corbray', unit: 'chapter', at: 224, person: 'lysa-arryn' },
      {
        owner: 'brynden-tully',
        unit: 'chapter',
        at: 224,
        person: 'lysa-arryn',
      },
      { owner: 'pycelle', unit: 'episode', at: 32, person: 'petyr-baelish' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// Arya and the Hound (#1766): their road through season 4 and chapters
// 197–225. Polliver dies at the inn in both media (31 / 218), the Tickler
// in the books (218), Lysa at 37 / 224. The media part the pair
// differently: Brienne in the show (40), the inn and the fever in the books
// (218).
describe.each(LOCALES)(
  'Game of Thrones stage-4 Arya and the Hound revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const deathWords = {
      en: /\b(?:died|dies|dead|killed|kills|kill)\b/u,
      it: /\b(?:mort[ao]|muore|uccis[ao]|uccide)/u,
    }

    // Every card on the group's pages for someone dead by then tells the
    // death, up to the stage's last episode and chapter.
    it.each([
      { owner: 'arya-stark', unit: 'episode', at: 31, person: 'polliver' },
      { owner: 'arya-stark', unit: 'episode', at: 37, person: 'polliver' },
      { owner: 'arya-stark', unit: 'chapter', at: 218, person: 'polliver' },
      { owner: 'arya-stark', unit: 'chapter', at: 225, person: 'polliver' },
      { owner: 'arya-stark', unit: 'chapter', at: 218, person: 'tickler' },
      { owner: 'arya-stark', unit: 'chapter', at: 225, person: 'tickler' },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 37,
        person: 'joffrey-baratheon',
      },
      { owner: 'arya-stark', unit: 'episode', at: 38, person: 'lysa-arryn' },
      { owner: 'sandor-clegane', unit: 'episode', at: 31, person: 'polliver' },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 38,
        person: 'lysa-arryn',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 40,
        person: 'lysa-arryn',
      },
      { owner: 'sandor-clegane', unit: 'chapter', at: 218, person: 'polliver' },
      { owner: 'sandor-clegane', unit: 'chapter', at: 225, person: 'tickler' },
      { owner: 'polliver', unit: 'chapter', at: 218, person: 'tickler' },
      { owner: 'tickler', unit: 'chapter', at: 225, person: 'polliver' },
      { owner: 'lommy', unit: 'episode', at: 31, person: 'polliver' },
      { owner: 'lommy', unit: 'episode', at: 40, person: 'polliver' },
    ] as const)(
      'tells $person’s death on $owner’s $unit $at card',
      ({ owner, unit, at, person }) => {
        const bookmark = unit === 'episode' ? ep(at) : ch(at)

        expect(said(owner, person, bookmark)).toMatch(deathWords[locale])
      },
    )

    it('ends the Hound’s ransom plan for Lysa where each medium ends it', () => {
      // The show: the plan holds until Lysa dies in "Mockingbird" (37); her
      // card comes back at the Bloody Gate (38), with her death.
      expect(people('sandor-clegane', ep(36))).toContain('lysa-arryn')
      expect(people('sandor-clegane', ep(37))).not.toContain('lysa-arryn')
      expect(people('arya-stark', ep(37))).not.toContain('lysa-arryn')

      for (const [owner, person] of [
        ['arya-stark', 'sandor-clegane'],
        ['sandor-clegane', 'arya-stark'],
      ] as const) {
        expect(said(owner, person, ep(36)), owner).toMatch(/Lysa/u)
        expect(said(owner, person, ep(37)), owner).not.toMatch(/Lysa/u)
      }

      // The books: the Eyrie gives way to Riverrun at 209, and both are off
      // the pages at the inn (218), before Lysa dies at 224.
      for (const owner of ['arya-stark', 'sandor-clegane']) {
        expect(people(owner, ch(217)), owner).toContain('brynden-tully')

        for (const chapter of [218, 224, 225]) {
          expect(people(owner, ch(chapter)), owner).not.toContain(
            'brynden-tully',
          )
          expect(people(owner, ch(chapter)), owner).not.toContain('lysa-arryn')
        }
      }
    })

    it('parts the pair with Brienne in the show and at the inn in the books', () => {
      const brienne = /Brienne/u
      const inn = locale === 'en' ? /crossroads/u : /incrocio/u

      for (const [owner, person] of [
        ['arya-stark', 'sandor-clegane'],
        ['sandor-clegane', 'arya-stark'],
      ] as const) {
        expect(said(owner, person, ep(39)), owner).not.toMatch(brienne)
        expect(said(owner, person, ep(40)), owner).toMatch(brienne)
        expect(said(owner, person, ep(40)), owner).not.toMatch(inn)
        expect(said(owner, person, ch(217)), owner).not.toMatch(inn)
        expect(said(owner, person, ch(218)), owner).toMatch(inn)
        expect(said(owner, person, ch(225)), owner).not.toMatch(brienne)
      }

      expect(people('arya-stark', ch(225))).not.toContain('brienne-of-tarth')
      expect(people('sandor-clegane', ch(225))).not.toContain(
        'brienne-of-tarth',
      )
      expect(people('arya-stark', ep(40))).not.toContain('tickler')
      expect(people('sandor-clegane', ep(40))).not.toContain('tickler')
    })

    it('tells the coin and the ship to Braavos in one card at 40 and 218', () => {
      const card = said('arya-stark', 'jaqen-hghar', ep(40))

      expect(card).toMatch(/Braavos/u)
      expect(said('arya-stark', 'jaqen-hghar', ch(218))).toBe(card)
      expect(said('arya-stark', 'jaqen-hghar', ep(39))).not.toBe(card)
      expect(said('arya-stark', 'jaqen-hghar', ch(217))).not.toBe(card)
    })

    it('keeps the books’ Tickler and the show’s Lommy cards in their medium', () => {
      expect(said('tickler', 'sandor-clegane', ep(40))).toBeUndefined()
      expect(said('lommy', 'polliver', ch(225))).toBeUndefined()
      expect(said('polliver', 'lommy', ch(225))).toBeUndefined()
      expect(said('polliver', 'sandor-clegane', ep(30))).toBeUndefined()
    })

    it('drops Chiswyck, dead at Arya VII (104), from Polliver’s and the Tickler’s book pages', () => {
      for (const owner of ['polliver', 'tickler']) {
        expect(people(owner, ch(103)), owner).toContain('chiswyck')
        expect(people(owner, ch(104)), owner).not.toContain('chiswyck')
        expect(people(owner, ch(225)), owner).not.toContain('chiswyck')
      }
    })

    it.each([
      // owner, the medium and number of a one-medium snapshot, a person on it
      { owner: 'arya-stark', unit: 'episode', at: 31, person: 'polliver' },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 37,
        person: 'joffrey-baratheon',
      },
      { owner: 'arya-stark', unit: 'episode', at: 38, person: 'lysa-arryn' },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 40,
        person: 'brienne-of-tarth',
      },
      { owner: 'arya-stark', unit: 'chapter', at: 209, person: 'lysa-arryn' },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 209,
        person: 'brynden-tully',
      },
      { owner: 'arya-stark', unit: 'chapter', at: 218, person: 'tickler' },
      { owner: 'arya-stark', unit: 'chapter', at: 218, person: 'polliver' },
      { owner: 'sandor-clegane', unit: 'episode', at: 31, person: 'polliver' },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 37,
        person: 'gregor-clegane',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 38,
        person: 'lysa-arryn',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 40,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 40,
        person: 'podrick-payne',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 209,
        person: 'brynden-tully',
      },
      { owner: 'sandor-clegane', unit: 'chapter', at: 218, person: 'tickler' },
      { owner: 'polliver', unit: 'episode', at: 31, person: 'lommy' },
      { owner: 'polliver', unit: 'chapter', at: 218, person: 'sandor-clegane' },
      { owner: 'tickler', unit: 'chapter', at: 218, person: 'sandor-clegane' },
      { owner: 'lommy', unit: 'episode', at: 31, person: 'polliver' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person, in that medium only',
      ({ owner, unit, at, person }) => {
        const [mark, other] =
          unit === 'episode' ?
            [ep, ch(archive.series.chapterCeiling)]
          : [ch, ep(archive.series.episodeCeiling)]

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
        expect(said(owner, person, other)).not.toBe(
          said(owner, person, mark(at)),
        )
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 31,
        person: 'sandor-clegane',
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 37,
        person: 'sandor-clegane',
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 38,
        person: 'sandor-clegane',
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 40,
        person: 'sandor-clegane',
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 209,
        person: 'sandor-clegane',
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 218,
        person: 'sandor-clegane',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 31,
        person: 'arya-stark',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 37,
        person: 'arya-stark',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 38,
        person: 'arya-stark',
      },
      {
        owner: 'sandor-clegane',
        unit: 'episode',
        at: 40,
        person: 'arya-stark',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 209,
        person: 'arya-stark',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 218,
        person: 'arya-stark',
      },
      {
        owner: 'sandor-clegane',
        unit: 'chapter',
        at: 218,
        person: 'gregor-clegane',
      },
      { owner: 'polliver', unit: 'episode', at: 31, person: 'arya-stark' },
      { owner: 'polliver', unit: 'chapter', at: 218, person: 'arya-stark' },
      { owner: 'tickler', unit: 'chapter', at: 218, person: 'arya-stark' },
      { owner: 'rorge', unit: 'chapter', at: 206, person: 'vargo-hoat' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// Brienne, Pod and Jaime's road (#1767): Jaime's return, Brienne's errand
// and Podrick's road with her, Qyburn, Steelshanks and Hot Pie. Each pin is
// checked one number before and at it.
describe.each(LOCALES)(
  'Game of Thrones stage-4 Brienne, Pod and Jaime’s road revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const oathkeeper = { en: 'Oathkeeper', it: 'Giuramento' }[locale]

    // Jaime frees Tyrion at 40 / 221 in both media: these cards read the
    // same at both bookmarks.
    it.each([{ person: 'tywin-lannister' }, { person: 'varys' }] as const)(
      'tells Jaime’s card for $person the same way at 40 and 221',
      ({ person }) => {
        const card = said('jaime-lannister', person, ep(40))

        expect(card).toBeDefined()
        expect(said('jaime-lannister', person, ch(221))).toBe(card)
        expect(said('jaime-lannister', person, ep(39))).not.toBe(card)
        expect(said('jaime-lannister', person, ch(220))).not.toBe(card)
      },
    )

    it('sends Podrick with Brienne in the show alone', () => {
      expect(people('brienne-of-tarth', ep(33))).not.toContain('podrick-payne')
      expect(people('brienne-of-tarth', ep(34))).toContain('podrick-payne')
      expect(people('podrick-payne', ep(34))).toContain('brienne-of-tarth')

      for (let chapter = 197; chapter <= 225; chapter += 1) {
        expect(people('brienne-of-tarth', ch(chapter))).not.toContain(
          'podrick-payne',
        )
        expect(people('podrick-payne', ch(chapter))).not.toContain(
          'brienne-of-tarth',
        )
      }
    })

    it('keeps Hot Pie’s inn with Brienne on show pages', () => {
      expect(people('hot-pie', ep(37))).toContain('brienne-of-tarth')
      expect(people('brienne-of-tarth', ep(37))).toContain('hot-pie')
      expect(people('hot-pie', ch(225))).not.toContain('brienne-of-tarth')
      expect(people('brienne-of-tarth', ch(225))).not.toContain('hot-pie')
    })

    it('names Oathkeeper at the gift in each medium', () => {
      const brienneOn = (bookmark: Bookmark): string | undefined =>
        said('brienne-of-tarth', 'jaime-lannister', bookmark)

      expect(brienneOn(ep(33))).not.toContain(oathkeeper)
      expect(brienneOn(ep(34))).toContain(oathkeeper)
      expect(brienneOn(ch(215))).not.toContain(oathkeeper)
      expect(brienneOn(ch(216))).toContain(oathkeeper)
      expect(said('jaime-lannister', 'brienne-of-tarth', ep(34))).toContain(
        oathkeeper,
      )
      expect(said('jaime-lannister', 'brienne-of-tarth', ch(216))).toContain(
        oathkeeper,
      )
    })

    it('ends the stage-3 journey cards at the first stage-4 pin', () => {
      // Jaime's captors and escort leave his pages once he is home.
      expect(people('jaime-lannister', ep(30))).toContain('roose-bolton')
      expect(people('jaime-lannister', ep(31))).not.toContain('roose-bolton')
      expect(people('jaime-lannister', ch(205))).toContain('steelshanks-walton')
      expect(people('jaime-lannister', ch(206))).not.toContain(
        'steelshanks-walton',
      )
      // Brienne's captor at Harrenhal leaves her show page.
      expect(people('brienne-of-tarth', ep(30))).toContain('roose-bolton')
      expect(people('brienne-of-tarth', ep(31))).not.toContain('roose-bolton')
      // Qyburn's card on Brienne, left at Harrenhal, ends in the show.
      expect(people('qyburn', ep(30))).toContain('brienne-of-tarth')
      expect(people('qyburn', ep(31))).not.toContain('brienne-of-tarth')
    })

    it('drops Brienne’s Castle Black plan once Hot Pie sends her to the Eyrie', () => {
      expect(people('brienne-of-tarth', ep(36))).toContain('jon-snow')
      expect(people('brienne-of-tarth', ep(37))).not.toContain('jon-snow')
    })

    // Wherever one of these pages still names the dead after the death,
    // its card tells it: Joffrey at 32 / 204, Oberyn at 38 / 214 and Tywin
    // at 40 / 221.
    const deathWords = {
      en: /\b(?:died|dies|dead|killed|kills)\b/iu,
      it: /\b(?:mort[ao]|muore|uccis[ao]|uccide)/iu,
    }

    it.each([
      // owner, the medium, a bookmark past the death, the dead
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 206,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 38,
        person: 'oberyn-martell',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 40,
        person: 'tywin-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 225,
        person: 'tywin-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 33,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 220,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 34,
        person: 'joffrey-baratheon',
      },
    ] as const)(
      'tells the death on $owner’s $unit $at card for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at))).toMatch(deathWords[locale])
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 31,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 32,
        person: 'tyrion-lannister',
      },
      { owner: 'jaime-lannister', unit: 'episode', at: 32, person: 'bronn' },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 34,
        person: 'podrick-payne',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 38,
        person: 'oberyn-martell',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 38,
        person: 'gregor-clegane',
      },
      { owner: 'jaime-lannister', unit: 'episode', at: 40, person: 'varys' },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 206,
        person: 'cersei-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 211,
        person: 'boros-blount',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 211,
        person: 'osmund-kettleblack',
      },
      { owner: 'jaime-lannister', unit: 'chapter', at: 221, person: 'varys' },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 31,
        person: 'margaery-tyrell',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 32,
        person: 'cersei-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 34,
        person: 'sansa-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 35,
        person: 'jon-snow',
      },
      { owner: 'brienne-of-tarth', unit: 'episode', at: 37, person: 'hot-pie' },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 37,
        person: 'arya-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 40,
        person: 'sandor-clegane',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 206,
        person: 'loras-tyrell',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 216,
        person: 'sansa-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 216,
        person: 'arya-stark',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 31,
        person: 'tyrion-lannister',
      },
      { owner: 'podrick-payne', unit: 'episode', at: 31, person: 'bronn' },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 34,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 34,
        person: 'jaime-lannister',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 35,
        person: 'mandon-moore',
      },
      { owner: 'podrick-payne', unit: 'episode', at: 37, person: 'hot-pie' },
      { owner: 'podrick-payne', unit: 'episode', at: 37, person: 'arya-stark' },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 40,
        person: 'sandor-clegane',
      },
      { owner: 'qyburn', unit: 'episode', at: 31, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'episode', at: 40, person: 'gregor-clegane' },
      { owner: 'qyburn', unit: 'episode', at: 40, person: 'pycelle' },
      { owner: 'hot-pie', unit: 'episode', at: 37, person: 'brienne-of-tarth' },
      { owner: 'hot-pie', unit: 'episode', at: 37, person: 'podrick-payne' },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 35,
        person: 'tommen-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 206,
        person: 'tywin-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 211,
        person: 'loras-tyrell',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 216,
        person: 'cersei-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 34,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 36,
        person: 'tywin-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 214,
        person: 'tyrion-lannister',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 31,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 32,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 33,
        person: 'cersei-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 37,
        person: 'tyrion-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 38,
        person: 'tyrion-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 40,
        person: 'cersei-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 206,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 221,
        person: 'tyrion-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 221,
        person: 'cersei-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 31,
        person: 'jaime-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 34,
        person: 'jaime-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 35,
        person: 'podrick-payne',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 40,
        person: 'arya-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 206,
        person: 'jaime-lannister',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'chapter',
        at: 216,
        person: 'loras-tyrell',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 33,
        person: 'tyrion-lannister',
      },
      { owner: 'podrick-payne', unit: 'episode', at: 34, person: 'bronn' },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 35,
        person: 'brienne-of-tarth',
      },
      { owner: 'podrick-payne', unit: 'episode', at: 40, person: 'arya-stark' },
      {
        owner: 'podrick-payne',
        unit: 'chapter',
        at: 214,
        person: 'tyrion-lannister',
      },
      {
        owner: 'podrick-payne',
        unit: 'chapter',
        at: 221,
        person: 'tyrion-lannister',
      },
      { owner: 'qyburn', unit: 'episode', at: 31, person: 'jaime-lannister' },
      { owner: 'qyburn', unit: 'episode', at: 40, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'chapter', at: 206, person: 'jaime-lannister' },
      { owner: 'qyburn', unit: 'chapter', at: 206, person: 'roose-bolton' },
      { owner: 'qyburn', unit: 'chapter', at: 206, person: 'brienne-of-tarth' },
      { owner: 'hot-pie', unit: 'episode', at: 37, person: 'arya-stark' },
      {
        owner: 'steelshanks-walton',
        unit: 'chapter',
        at: 206,
        person: 'jaime-lannister',
      },
      {
        owner: 'steelshanks-walton',
        unit: 'chapter',
        at: 216,
        person: 'roose-bolton',
      },
      {
        owner: 'jaime-lannister',
        unit: 'chapter',
        at: 216,
        person: 'tyrion-lannister',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// The Dreadfort (#1769): Theon as Reek, Ramsay, Roose's return, Myranda,
// and Yara's raid and Balon in the show. The books tell the Dreadfort in A
// Dance with Dragons, past the stage, so only Roose's and Ramsay's book
// pages move, at Jaime VII (206) and IX (216). Each pin is checked one
// number before and at it.
describe.each(LOCALES)(
  'Game of Thrones stage-4 Dreadfort revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const card = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): RelationshipView | undefined =>
      wordsOf([owner, person], bookmark, locale)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => card(owner, person, bookmark)?.summary
    const dreadfort = [
      'theon-greyjoy',
      'ramsay-snow',
      'roose-bolton',
      'myranda',
      'asha-greyjoy',
      'balon-greyjoy',
    ]
    const chapters = Array.from({ length: 29 }, (_, index) => 197 + index)
    const episodes = Array.from({ length: 10 }, (_, index) => 31 + index)
    // Every card an owner's show pages give before an episode.
    const showCards = (owner: string, below: number): RelationshipView[] =>
      episodes
        .filter((episode) => episode < below)
        .flatMap((episode) => projected(owner, ep(episode), locale))

    it('keeps the show’s Dreadfort off book pages', () => {
      for (const chapter of chapters) {
        for (const owner of ['theon-greyjoy', 'ramsay-snow']) {
          expect(people(owner, ch(chapter)), owner).not.toContain('myranda')
          expect(people(owner, ch(chapter)), owner).not.toContain(
            'asha-greyjoy',
          )
        }

        expect(people('roose-bolton', ch(chapter))).not.toContain(
          'theon-greyjoy',
        )
        expect(people('roose-bolton', ch(chapter))).not.toContain('bran-stark')
      }
    })

    // Tansy, Walda, Locke, Ralf Kenning and Adrack Humble wait for a lawful
    // naming (#1788); the show's cards name none of them.
    it('names none of the pending Dreadfort cast on a show card', () => {
      const pending = /Tansy|Walda|Locke|Kenning|Adrack/u

      for (const owner of dreadfort) {
        const views = showCards(owner, 41)

        for (const view of views) {
          expect(`${view.type} ${view.summary}`, owner).not.toMatch(pending)
        }
      }
    })

    // Moat Cailin opens at its first visit, episode 38 (#1741): before it,
    // the cards speak of the ironborn's stronghold.
    it('names Moat Cailin on the show’s cards from episode 38', () => {
      for (const owner of dreadfort) {
        const views = showCards(owner, 38)

        for (const view of views) {
          expect(view.summary, owner).not.toContain('Moat Cailin')
        }
      }

      expect(said('theon-greyjoy', 'ramsay-snow', ep(38))).toContain(
        'Moat Cailin',
      )
    })

    it('makes Ramsay Roose’s son at 38 and 216', () => {
      const bastard = { en: 'Bastard son', it: 'Figlio bastardo' }[locale]
      const son = { en: 'Son', it: 'Figlio' }[locale]

      expect(card('roose-bolton', 'ramsay-snow', ep(37))?.type).toBe(bastard)
      expect(card('roose-bolton', 'ramsay-snow', ep(38))?.type).toBe(son)
      expect(people('roose-bolton', ch(215))).not.toContain('ramsay-snow')
      expect(card('roose-bolton', 'ramsay-snow', ch(216))?.type).toBe(son)
    })

    // Yara set out to free Theon at 30; the raid fails at 36.
    it('ends the rescue plan when the raid fails', () => {
      const fifty = { en: 'fifty', it: 'cinquanta' }[locale]

      expect(said('asha-greyjoy', 'theon-greyjoy', ep(35))).toContain(fifty)
      expect(said('asha-greyjoy', 'theon-greyjoy', ep(36))).not.toContain(fifty)
      expect(said('balon-greyjoy', 'asha-greyjoy', ep(35))).toContain(fifty)
      expect(said('balon-greyjoy', 'asha-greyjoy', ep(36))).not.toContain(fifty)
    })

    // Jaime is home in King's Landing at 31 / 206: Roose freed him.
    it('frees Roose’s prisoner once Jaime is home', () => {
      const frees = { en: 'Prisoner he frees', it: 'Prigioniero che libera' }[
        locale
      ]
      const freed = {
        en: 'Prisoner he freed',
        it: 'Prigioniero che ha liberato',
      }[locale]

      expect(card('roose-bolton', 'jaime-lannister', ep(30))?.type).toBe(frees)
      expect(card('roose-bolton', 'jaime-lannister', ep(31))?.type).toBe(freed)
      expect(card('roose-bolton', 'jaime-lannister', ch(205))?.type).toBe(frees)
      expect(card('roose-bolton', 'jaime-lannister', ch(206))?.type).toBe(freed)
    })

    it('tells Robb’s death on Theon’s card when Ramsay tells him', () => {
      const killed = { en: /\bkilled\b/u, it: /uccis[ao]/u }[locale]

      expect(said('theon-greyjoy', 'robb-stark', ep(32))).toMatch(killed)
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 32,
        person: 'roose-bolton',
      },
      { owner: 'theon-greyjoy', unit: 'episode', at: 32, person: 'robb-stark' },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 36,
        person: 'asha-greyjoy',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 32, person: 'myranda' },
      { owner: 'ramsay-snow', unit: 'episode', at: 36, person: 'asha-greyjoy' },
      {
        owner: 'ramsay-snow',
        unit: 'chapter',
        at: 216,
        person: 'tommen-baratheon',
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 32,
        person: 'theon-greyjoy',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 32, person: 'bran-stark' },
      {
        owner: 'roose-bolton',
        unit: 'chapter',
        at: 216,
        person: 'ramsay-snow',
      },
      {
        owner: 'roose-bolton',
        unit: 'chapter',
        at: 216,
        person: 'tommen-baratheon',
      },
      { owner: 'myranda', unit: 'episode', at: 32, person: 'ramsay-snow' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 32,
        person: 'ramsay-snow',
      },
      { owner: 'theon-greyjoy', unit: 'episode', at: 32, person: 'bran-stark' },
      { owner: 'theon-greyjoy', unit: 'episode', at: 32, person: 'myranda' },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 36,
        person: 'ramsay-snow',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 38,
        person: 'ramsay-snow',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 38,
        person: 'roose-bolton',
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 32,
        person: 'theon-greyjoy',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 32, person: 'roose-bolton' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 36,
        person: 'theon-greyjoy',
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 38,
        person: 'theon-greyjoy',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 38, person: 'roose-bolton' },
      {
        owner: 'ramsay-snow',
        unit: 'chapter',
        at: 216,
        person: 'roose-bolton',
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 31,
        person: 'jaime-lannister',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 32, person: 'ramsay-snow' },
      { owner: 'roose-bolton', unit: 'episode', at: 38, person: 'ramsay-snow' },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 38,
        person: 'theon-greyjoy',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 38, person: 'bran-stark' },
      {
        owner: 'roose-bolton',
        unit: 'chapter',
        at: 206,
        person: 'jaime-lannister',
      },
      {
        owner: 'roose-bolton',
        unit: 'chapter',
        at: 206,
        person: 'steelshanks-walton',
      },
      {
        owner: 'roose-bolton',
        unit: 'chapter',
        at: 216,
        person: 'steelshanks-walton',
      },
      { owner: 'myranda', unit: 'episode', at: 32, person: 'theon-greyjoy' },
      { owner: 'myranda', unit: 'episode', at: 36, person: 'ramsay-snow' },
      {
        owner: 'asha-greyjoy',
        unit: 'episode',
        at: 36,
        person: 'theon-greyjoy',
      },
      { owner: 'asha-greyjoy', unit: 'episode', at: 36, person: 'ramsay-snow' },
      {
        owner: 'balon-greyjoy',
        unit: 'episode',
        at: 36,
        person: 'asha-greyjoy',
      },
      {
        owner: 'balon-greyjoy',
        unit: 'episode',
        at: 36,
        person: 'ramsay-snow',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// The Wall and beyond (#1768): season 4 and chapters 197–225 at the Wall,
// beyond it and in Stannis's host. The battle differs by medium: the show
// kills Ygritte, Pyp and Grenn at Castle Black (39) and Karl and Rast at
// Craster's Keep (35); the books kill Ygritte, Styr and Rast in the Thenns'
// attack (199), Donal Noye and Mag in the tunnel (208) and Dalla in
// childbirth (219), and choose Jon Lord Commander (223), which the show tells
// only in season 5.
describe.each(LOCALES)(
  'Game of Thrones stage-4 Wall and beyond revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const deathWords = {
      en: /\b(?:died|dies|die|dead|death|killed|kills|kill|killing)\b/u,
      it: /(?:mort[aoie]|muor[ei]|muoion|uccis[aoie]|uccid|cadavere|corpo)/iu,
    }

    // Every card on the group's pages for someone dead by then tells the
    // death.
    it.each([
      { owner: 'jon-snow', unit: 'episode', at: 35, person: 'karl-tanner' },
      { owner: 'jon-snow', unit: 'episode', at: 35, person: 'rast' },
      { owner: 'jon-snow', unit: 'episode', at: 39, person: 'ygritte' },
      { owner: 'jon-snow', unit: 'episode', at: 39, person: 'pypar' },
      { owner: 'jon-snow', unit: 'episode', at: 39, person: 'grenn' },
      { owner: 'jon-snow', unit: 'episode', at: 40, person: 'ygritte' },
      { owner: 'jon-snow', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'jon-snow', unit: 'chapter', at: 199, person: 'styr' },
      { owner: 'jon-snow', unit: 'chapter', at: 208, person: 'donal-noye' },
      { owner: 'jon-snow', unit: 'chapter', at: 208, person: 'mag-the-mighty' },
      { owner: 'samwell-tarly', unit: 'episode', at: 39, person: 'pypar' },
      { owner: 'samwell-tarly', unit: 'episode', at: 40, person: 'grenn' },
      { owner: 'gilly', unit: 'episode', at: 39, person: 'ygritte' },
      { owner: 'gilly', unit: 'chapter', at: 219, person: 'dalla' },
      { owner: 'ygritte', unit: 'chapter', at: 199, person: 'styr' },
      { owner: 'tormund', unit: 'episode', at: 39, person: 'ygritte' },
      { owner: 'tormund', unit: 'episode', at: 40, person: 'ygritte' },
      { owner: 'tormund', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'tormund', unit: 'chapter', at: 225, person: 'ygritte' },
      { owner: 'mance-rayder', unit: 'episode', at: 39, person: 'ygritte' },
      {
        owner: 'mance-rayder',
        unit: 'episode',
        at: 40,
        person: 'mag-the-mighty',
      },
      { owner: 'mance-rayder', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'mance-rayder', unit: 'chapter', at: 199, person: 'styr' },
      { owner: 'mance-rayder', unit: 'chapter', at: 225, person: 'dalla' },
      { owner: 'styr', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'val', unit: 'chapter', at: 219, person: 'dalla' },
      { owner: 'lord-of-bones', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'lord-of-bones', unit: 'chapter', at: 225, person: 'ygritte' },
      { owner: 'janos-slynt', unit: 'episode', at: 39, person: 'grenn' },
      { owner: 'pypar', unit: 'episode', at: 39, person: 'grenn' },
      { owner: 'eddison-tollett', unit: 'episode', at: 39, person: 'grenn' },
      { owner: 'eddison-tollett', unit: 'episode', at: 40, person: 'pypar' },
      { owner: 'donal-noye', unit: 'chapter', at: 199, person: 'styr' },
      {
        owner: 'donal-noye',
        unit: 'chapter',
        at: 208,
        person: 'mag-the-mighty',
      },
      { owner: 'rast', unit: 'episode', at: 35, person: 'karl-tanner' },
      { owner: 'rast', unit: 'chapter', at: 199, person: 'styr' },
      { owner: 'ghost-direwolf', unit: 'episode', at: 35, person: 'rast' },
      { owner: 'ghost-direwolf', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'ghost-direwolf', unit: 'chapter', at: 223, person: 'ygritte' },
      { owner: 'bran-stark', unit: 'episode', at: 35, person: 'karl-tanner' },
      { owner: 'bran-stark', unit: 'episode', at: 40, person: 'jojen-reed' },
      { owner: 'hodor', unit: 'episode', at: 35, person: 'karl-tanner' },
      { owner: 'hodor', unit: 'episode', at: 40, person: 'jojen-reed' },
      { owner: 'meera-reed', unit: 'episode', at: 35, person: 'karl-tanner' },
      { owner: 'meera-reed', unit: 'episode', at: 40, person: 'jojen-reed' },
      { owner: 'jojen-reed', unit: 'episode', at: 35, person: 'karl-tanner' },
      { owner: 'karl-tanner', unit: 'episode', at: 35, person: 'rast' },
      {
        owner: 'three-eyed-crow',
        unit: 'episode',
        at: 40,
        person: 'jojen-reed',
      },
      { owner: 'mag-the-mighty', unit: 'episode', at: 40, person: 'grenn' },
      {
        owner: 'mag-the-mighty',
        unit: 'chapter',
        at: 208,
        person: 'donal-noye',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'chapter',
        at: 207,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'davos-seaworth',
        unit: 'chapter',
        at: 207,
        person: 'joffrey-baratheon',
      },
    ] as const)(
      'tells $person’s death on $owner’s $unit $at card',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, unit === 'episode' ? ep(at) : ch(at))

        expect(card).toBeDefined()
        expect(card).toMatch(deathWords[locale])
      },
    )

    it('ends the attack on the Wall where each medium ends it', () => {
      // The show: Tormund's band strikes Castle Black at 39, the night
      // Mance's host attacks from the north; Stannis breaks the host at 40.
      expect(people('mance-rayder', ep(39))).not.toContain('stannis-baratheon')
      expect(people('mance-rayder', ep(40))).toContain('stannis-baratheon')

      // The books: Stannis's knights take Mance during the parley (217).
      expect(people('mance-rayder', ch(216))).not.toContain('stannis-baratheon')
      expect(people('mance-rayder', ch(217))).toContain('stannis-baratheon')
    })

    it('ends Jon’s errand to Mance once Stannis takes him', () => {
      const kill = locale === 'en' ? /to kill Mance/u : /uccidere Mance/u
      const back = locale === 'en' ? /came back/u : /è tornato/u

      expect(said('samwell-tarly', 'jon-snow', ep(39))).toMatch(kill)
      expect(said('samwell-tarly', 'jon-snow', ep(40))).toMatch(back)
      expect(said('jon-snow', 'janos-slynt', ch(217))).toMatch(
        locale === 'en' ?
          /kill the wildling king/u
        : /uccidere il re dei bruti/u,
      )
      expect(said('jon-snow', 'janos-slynt', ch(220))).not.toMatch(
        locale === 'en' ?
          /kill the wildling king/u
        : /uccidere il re dei bruti/u,
      )
    })

    // Review round 1 (#1813): the contest is open at 222 and told in the
    // past at Jon XII (223), where Jon is chosen.
    it.each([
      {
        owner: 'cotter-pyke',
        person: 'janos-slynt',
        open: { en: 'has been gaining votes', it: 'sta guadagnando voti' },
        past: {
          en: 'is chosen over Janos',
          it: 'viene scelto al posto di Janos',
        },
      },
      {
        owner: 'cotter-pyke',
        person: 'stannis-baratheon',
        open: { en: 'is taking so long', it: 'impiegano tanto' },
        past: { en: 'has now chosen Jon', it: 'la scelta è caduta su Jon' },
      },
      {
        owner: 'samwell-tarly',
        person: 'cotter-pyke',
        open: {
          en: 'talks him into backing Jon',
          it: 'lo convince a sostenere',
        },
        past: {
          en: 'who is chosen Lord Commander',
          it: 'che viene scelto come Lord Comandante',
        },
      },
      {
        owner: 'samwell-tarly',
        person: 'aemon',
        open: {
          en: 'could help bring the choosing to an end',
          it: 'potrebbe aiutare a chiudere la scelta',
        },
        past: {
          en: 'It ends with Jon chosen Lord Commander',
          it: 'La scelta si chiude con Jon scelto',
        },
      },
      {
        owner: 'aemon',
        person: 'samwell-tarly',
        open: {
          en: 'could help end the choosing',
          it: 'potrebbe aiutare a chiudere la scelta',
        },
        past: {
          en: 'and Jon is chosen Lord Commander',
          it: 'che viene scelto come Lord Comandante',
        },
      },
      {
        owner: 'aemon',
        person: 'stannis-baratheon',
        open: {
          en: 'once the Watch chooses its Lord Commander',
          it: 'avranno scelto il Lord Comandante',
        },
        past: {
          en: 'The Watch has now chosen Jon',
          it: 'Ora i Guardiani della notte hanno scelto Jon',
        },
      },
      {
        owner: 'janos-slynt',
        person: 'bowen-marsh',
        open: { en: 'and backs Janos', it: 'e sostiene Janos' },
        past: { en: 'Janos lost to Jon', it: 'Janos ha perso contro Jon' },
      },
      {
        owner: 'bowen-marsh',
        person: 'janos-slynt',
        open: {
          en: 'The candidate Bowen backs',
          it: 'Il candidato che Bowen sostiene',
        },
        past: { en: 'Janos loses to Jon', it: 'Janos perde contro Jon' },
      },
    ] as const)(
      'tells the choosing in the past on $owner’s card for $person from 223',
      ({ owner, person, open, past }) => {
        const before = said(owner, person, ch(222))
        const after = said(owner, person, ch(223))

        expect(before).toContain(open[locale])
        expect(before).not.toContain(past[locale])
        expect(after).toContain(past[locale])
        expect(after).not.toContain(open[locale])
        expect(said(owner, person, ch(225))).toBe(after)
      },
    )

    it.each([
      // Jon leaves the ice cell as Janos's envoy in Jon X (217).
      { owner: 'aemon', person: 'jon-snow' },
      { owner: 'aemon', person: 'janos-slynt' },
      { owner: 'alliser-thorne', person: 'jon-snow' },
      { owner: 'lord-of-bones', person: 'jon-snow' },
      { owner: 'janos-slynt', person: 'aemon' },
    ] as const)(
      'moves Jon out of the cell on $owner’s card for $person at 217',
      ({ owner, person }) => {
        const mance =
          locale === 'en' ?
            /treat with Mance|from hanging Jon/u
          : /trattare con Mance|impiccare Jon/u

        expect(said(owner, person, ch(216))).toBeDefined()
        expect(said(owner, person, ch(216))).not.toMatch(mance)
        expect(said(owner, person, ch(217))).toMatch(mance)
      },
    )

    it('puts Davos on Stannis’s show page at 33', () => {
      expect(people('stannis-baratheon', ep(33))).toContain('davos-seaworth')
    })

    it('ends Stannis’s offer to Jon at the choosing, in the books alone', () => {
      const chosen =
        locale === 'en' ?
          /chosen Lord Commander/u
        : /scelto come Lord Comandante/u

      expect(said('stannis-baratheon', 'jon-snow', ch(222))).not.toMatch(chosen)
      expect(said('stannis-baratheon', 'jon-snow', ch(223))).toMatch(chosen)
      expect(said('samwell-tarly', 'jon-snow', ch(223))).toMatch(chosen)

      for (const owner of ['stannis-baratheon', 'samwell-tarly', 'jon-snow']) {
        const cards = projected(owner, ep(40), locale)
        for (const card of cards) {
          expect(card.summary, owner).not.toMatch(chosen)
        }
      }
    })

    it('brings Bran to the cave in the show and to the Black Gate in the books', () => {
      expect(people('bran-stark', ep(39))).not.toContain('three-eyed-crow')
      expect(people('bran-stark', ep(40))).toContain('three-eyed-crow')
      expect(people('bran-stark', ch(199))).not.toContain('coldhands')
      expect(people('bran-stark', ch(200))).toContain('coldhands')

      expect(people('bran-stark', ch(200))).not.toContain('three-eyed-crow')
      expect(people('bran-stark', ch(225))).not.toContain('three-eyed-crow')

      expect(projected('three-eyed-crow', ep(39), locale)).toStrictEqual([])
      expect(people('three-eyed-crow', ep(40))).toContain('bran-stark')
    })

    it('keeps each medium’s own people in its medium', () => {
      for (const owner of ['bran-stark', 'samwell-tarly', 'gilly']) {
        expect(people(owner, ch(200)), owner).toContain('coldhands')
        expect(people(owner, ep(40)), owner).not.toContain('coldhands')
      }

      expect(people('jon-snow', ep(35))).toContain('karl-tanner')
      expect(people('jon-snow', ch(225))).not.toContain('karl-tanner')
      expect(people('jon-snow', ch(199))).toContain('styr')
      expect(people('jon-snow', ep(39))).not.toContain('styr')
      expect(people('jon-snow', ep(40))).not.toContain('cotter-pyke')
      expect(people('samwell-tarly', ch(222))).toContain('cotter-pyke')
      expect(people('samwell-tarly', ep(39))).toContain('pypar')
      expect(people('samwell-tarly', ch(225))).not.toContain('pypar')
      expect(projected('karl-tanner', ch(225), locale)).toStrictEqual([])
      expect(projected('coldhands', ep(40), locale)).toStrictEqual([])
    })

    it('opens Mag the Mighty’s cards at his gate in each medium', () => {
      expect(projected('mag-the-mighty', ch(158), locale)).toStrictEqual([])
      expect(people('mag-the-mighty', ch(159))).toContain('tormund')
      expect(projected('mag-the-mighty', ep(39), locale)).toStrictEqual([])
      expect(people('mag-the-mighty', ep(40))).toContain('grenn')
    })

    it.each([
      { unit: 'episode', at: 31 },
      { unit: 'episode', at: 40 },
      { unit: 'chapter', at: 204 },
      { unit: 'chapter', at: 222 },
    ] as const)(
      'no longer calls Tyrion the Hand on Janos’s $unit $at card',
      ({ unit, at }) => {
        const card = wordsOf(
          ['janos-slynt', 'tyrion-lannister'],
          unit === 'episode' ? ep(at) : ch(at),
          locale,
        )

        expect(card).toBeDefined()
        expect(callsHand(card, locale)).toBe(false)
      },
    )

    it.each([
      // owner, the medium and number of a one-medium snapshot, a person on it
      { owner: 'jon-snow', unit: 'episode', at: 31, person: 'janos-slynt' },
      { owner: 'jon-snow', unit: 'episode', at: 34, person: 'grenn' },
      { owner: 'jon-snow', unit: 'episode', at: 35, person: 'karl-tanner' },
      { owner: 'jon-snow', unit: 'episode', at: 39, person: 'pypar' },
      { owner: 'jon-snow', unit: 'episode', at: 40, person: 'melisandre' },
      { owner: 'jon-snow', unit: 'chapter', at: 199, person: 'donal-noye' },
      { owner: 'jon-snow', unit: 'chapter', at: 208, person: 'mag-the-mighty' },
      { owner: 'jon-snow', unit: 'chapter', at: 213, person: 'lord-of-bones' },
      { owner: 'jon-snow', unit: 'chapter', at: 217, person: 'val' },
      { owner: 'jon-snow', unit: 'chapter', at: 220, person: 'melisandre' },
      { owner: 'jon-snow', unit: 'chapter', at: 223, person: 'othell-yarwyck' },
      { owner: 'samwell-tarly', unit: 'episode', at: 39, person: 'pypar' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 200, person: 'coldhands' },
      {
        owner: 'samwell-tarly',
        unit: 'chapter',
        at: 222,
        person: 'cotter-pyke',
      },
      { owner: 'gilly', unit: 'episode', at: 38, person: 'ygritte' },
      { owner: 'gilly', unit: 'episode', at: 39, person: 'janos-slynt' },
      { owner: 'gilly', unit: 'chapter', at: 200, person: 'coldhands' },
      { owner: 'gilly', unit: 'chapter', at: 219, person: 'dalla' },
      { owner: 'ygritte', unit: 'episode', at: 38, person: 'gilly' },
      { owner: 'ygritte', unit: 'episode', at: 39, person: 'pypar' },
      { owner: 'tormund', unit: 'episode', at: 39, person: 'alliser-thorne' },
      { owner: 'tormund', unit: 'episode', at: 40, person: 'aemon' },
      {
        owner: 'tormund',
        unit: 'chapter',
        at: 217,
        person: 'stannis-baratheon',
      },
      {
        owner: 'mance-rayder',
        unit: 'episode',
        at: 40,
        person: 'stannis-baratheon',
      },
      { owner: 'mance-rayder', unit: 'chapter', at: 217, person: 'val' },
      { owner: 'mance-rayder', unit: 'chapter', at: 219, person: 'gilly' },
      { owner: 'styr', unit: 'chapter', at: 199, person: 'donal-noye' },
      { owner: 'val', unit: 'chapter', at: 217, person: 'jon-snow' },
      { owner: 'val', unit: 'chapter', at: 219, person: 'gilly' },
      { owner: 'dalla', unit: 'chapter', at: 217, person: 'jon-snow' },
      { owner: 'dalla', unit: 'chapter', at: 219, person: 'gilly' },
      {
        owner: 'lord-of-bones',
        unit: 'chapter',
        at: 213,
        person: 'janos-slynt',
      },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 31,
        person: 'janos-slynt',
      },
      { owner: 'alliser-thorne', unit: 'episode', at: 39, person: 'tormund' },
      {
        owner: 'alliser-thorne',
        unit: 'chapter',
        at: 213,
        person: 'janos-slynt',
      },
      {
        owner: 'alliser-thorne',
        unit: 'chapter',
        at: 223,
        person: 'othell-yarwyck',
      },
      { owner: 'janos-slynt', unit: 'episode', at: 31, person: 'jon-snow' },
      { owner: 'janos-slynt', unit: 'episode', at: 39, person: 'gilly' },
      { owner: 'janos-slynt', unit: 'chapter', at: 213, person: 'jon-snow' },
      { owner: 'janos-slynt', unit: 'chapter', at: 219, person: 'bowen-marsh' },
      {
        owner: 'janos-slynt',
        unit: 'chapter',
        at: 222,
        person: 'stannis-baratheon',
      },
      // His show gate, "Mockingbird" (#2514).
      {
        owner: 'othell-yarwyck',
        unit: 'episode',
        at: 37,
        person: 'alliser-thorne',
      },
      { owner: 'othell-yarwyck', unit: 'chapter', at: 223, person: 'jon-snow' },
      { owner: 'bowen-marsh', unit: 'chapter', at: 219, person: 'janos-slynt' },
      {
        owner: 'bowen-marsh',
        unit: 'chapter',
        at: 223,
        person: 'othell-yarwyck',
      },
      { owner: 'grenn', unit: 'episode', at: 39, person: 'janos-slynt' },
      { owner: 'pypar', unit: 'episode', at: 39, person: 'ygritte' },
      { owner: 'eddison-tollett', unit: 'episode', at: 39, person: 'pypar' },
      { owner: 'donal-noye', unit: 'chapter', at: 199, person: 'styr' },
      {
        owner: 'donal-noye',
        unit: 'chapter',
        at: 208,
        person: 'mag-the-mighty',
      },
      { owner: 'aemon', unit: 'episode', at: 31, person: 'alliser-thorne' },
      { owner: 'aemon', unit: 'episode', at: 40, person: 'tormund' },
      { owner: 'aemon', unit: 'chapter', at: 213, person: 'janos-slynt' },
      { owner: 'aemon', unit: 'chapter', at: 222, person: 'melisandre' },
      { owner: 'rast', unit: 'episode', at: 34, person: 'karl-tanner' },
      { owner: 'rast', unit: 'episode', at: 35, person: 'jon-snow' },
      { owner: 'rast', unit: 'chapter', at: 199, person: 'styr' },
      { owner: 'ghost-direwolf', unit: 'episode', at: 35, person: 'rast' },
      { owner: 'bran-stark', unit: 'episode', at: 34, person: 'karl-tanner' },
      { owner: 'bran-stark', unit: 'episode', at: 35, person: 'jon-snow' },
      {
        owner: 'bran-stark',
        unit: 'episode',
        at: 40,
        person: 'three-eyed-crow',
      },
      { owner: 'bran-stark', unit: 'chapter', at: 200, person: 'coldhands' },
      { owner: 'hodor', unit: 'episode', at: 35, person: 'karl-tanner' },
      { owner: 'hodor', unit: 'episode', at: 40, person: 'three-eyed-crow' },
      { owner: 'hodor', unit: 'chapter', at: 200, person: 'samwell-tarly' },
      { owner: 'meera-reed', unit: 'episode', at: 35, person: 'karl-tanner' },
      {
        owner: 'meera-reed',
        unit: 'episode',
        at: 40,
        person: 'three-eyed-crow',
      },
      {
        owner: 'meera-reed',
        unit: 'chapter',
        at: 200,
        person: 'samwell-tarly',
      },
      { owner: 'jojen-reed', unit: 'episode', at: 35, person: 'karl-tanner' },
      {
        owner: 'jojen-reed',
        unit: 'episode',
        at: 40,
        person: 'three-eyed-crow',
      },
      { owner: 'jojen-reed', unit: 'chapter', at: 200, person: 'coldhands' },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 40,
        person: 'mance-rayder',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'chapter',
        at: 207,
        person: 'joffrey-baratheon',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'chapter',
        at: 217,
        person: 'mance-rayder',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'chapter',
        at: 220,
        person: 'jon-snow',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'chapter',
        at: 222,
        person: 'janos-slynt',
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 36,
        person: 'salladhor-saan',
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 40,
        person: 'mance-rayder',
      },
      {
        owner: 'davos-seaworth',
        unit: 'chapter',
        at: 207,
        person: 'joffrey-baratheon',
      },
      { owner: 'melisandre', unit: 'episode', at: 40, person: 'jon-snow' },
      { owner: 'melisandre', unit: 'chapter', at: 220, person: 'jon-snow' },
      { owner: 'melisandre', unit: 'chapter', at: 222, person: 'aemon' },
      { owner: 'karl-tanner', unit: 'episode', at: 34, person: 'rast' },
      { owner: 'karl-tanner', unit: 'episode', at: 35, person: 'jon-snow' },
      { owner: 'coldhands', unit: 'chapter', at: 200, person: 'samwell-tarly' },
      {
        owner: 'cotter-pyke',
        unit: 'chapter',
        at: 222,
        person: 'samwell-tarly',
      },
      {
        owner: 'three-eyed-crow',
        unit: 'episode',
        at: 40,
        person: 'bran-stark',
      },
      { owner: 'mag-the-mighty', unit: 'chapter', at: 159, person: 'tormund' },
      {
        owner: 'mag-the-mighty',
        unit: 'chapter',
        at: 208,
        person: 'donal-noye',
      },
      { owner: 'mag-the-mighty', unit: 'episode', at: 40, person: 'grenn' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person, in that medium only',
      ({ owner, unit, at, person }) => {
        const [mark, other] =
          unit === 'episode' ?
            [ep, ch(archive.series.chapterCeiling)]
          : [ch, ep(archive.series.episodeCeiling)]

        expect(people(owner, mark(at - 1))).not.toContain(person)
        expect(people(owner, mark(at))).toContain(person)
        expect(said(owner, person, other)).not.toBe(
          said(owner, person, mark(at)),
        )
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      { owner: 'samwell-tarly', unit: 'episode', at: 33, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'episode', at: 38, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'episode', at: 40, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 219, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 223, person: 'jon-snow' },
      { owner: 'gilly', unit: 'episode', at: 33, person: 'samwell-tarly' },
      { owner: 'ygritte', unit: 'episode', at: 31, person: 'tormund' },
      { owner: 'ygritte', unit: 'chapter', at: 199, person: 'jon-snow' },
      { owner: 'tormund', unit: 'episode', at: 31, person: 'ygritte' },
      { owner: 'tormund', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'mance-rayder', unit: 'episode', at: 39, person: 'ygritte' },
      { owner: 'mance-rayder', unit: 'chapter', at: 199, person: 'styr' },
      { owner: 'lord-of-bones', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'alliser-thorne', unit: 'episode', at: 34, person: 'jon-snow' },
      { owner: 'janos-slynt', unit: 'episode', at: 34, person: 'jon-snow' },
      {
        owner: 'janos-slynt',
        unit: 'chapter',
        at: 204,
        person: 'tyrion-lannister',
      },
      { owner: 'janos-slynt', unit: 'chapter', at: 217, person: 'jon-snow' },
      { owner: 'janos-slynt', unit: 'chapter', at: 223, person: 'jon-snow' },
      { owner: 'grenn', unit: 'episode', at: 33, person: 'jon-snow' },
      { owner: 'eddison-tollett', unit: 'episode', at: 33, person: 'grenn' },
      { owner: 'aemon', unit: 'chapter', at: 208, person: 'jon-snow' },
      { owner: 'ghost-direwolf', unit: 'chapter', at: 199, person: 'ygritte' },
      { owner: 'ghost-direwolf', unit: 'chapter', at: 223, person: 'jon-snow' },
      {
        owner: 'stannis-baratheon',
        unit: 'chapter',
        at: 223,
        person: 'jon-snow',
      },
      {
        owner: 'melisandre',
        unit: 'chapter',
        at: 207,
        person: 'stannis-baratheon',
      },
      { owner: 'cotter-pyke', unit: 'chapter', at: 223, person: 'jon-snow' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const mark = unit === 'episode' ? ep : ch

        expect(said(owner, person, mark(at - 1))).toBeDefined()
        expect(said(owner, person, mark(at))).toBeDefined()
        expect(said(owner, person, mark(at))).not.toBe(
          said(owner, person, mark(at - 1)),
        )
      },
    )
  },
)

// Essos and Meereen (#1770): Daenerys's road to Meereen, its fall and her
// choice to rule, Jorah's banishment, Arstan's true name in the books, and
// Meereen's champion. Each pin is checked one number before and at it.

/** The bookmark at a number of one unit. */
function markIn(unit: Source, at: number): Bookmark {
  return unit === 'episode' ? ep(at) : ch(at)
}

describe.each(LOCALES)(
  'Game of Thrones stage-4 Essos and Meereen revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary

    it('opens Oznak in the books alone, at his gate', () => {
      expect(projected('oznak-zo-pahl', ch(200), locale)).toStrictEqual([])
      expect(people('oznak-zo-pahl', ch(201))).toStrictEqual([
        'daenerys-targaryen',
        'strong-belwas',
      ])
      expect(
        projected('oznak-zo-pahl', ep(archive.series.episodeCeiling), locale),
      ).toStrictEqual([])
    })

    it('opens Drogon’s show page at the episode that names him', () => {
      expect(projected('drogon', ep(39), locale)).toStrictEqual([])
      expect(people('drogon', ep(40))).toStrictEqual(['daenerys-targaryen'])
      expect(people('daenerys-targaryen', ep(39))).not.toContain('drogon')
      expect(people('daenerys-targaryen', ep(40))).toContain('drogon')
    })

    // The books' Arstan names himself Barristan in Daenerys V (201): from
    // there the cards of the people around him name Barristan instead.
    it.each([
      'daenerys-targaryen',
      'jorah-mormont',
      'strong-belwas',
      'illyrio-mopatis',
    ])('ends Arstan’s disguise on %s’s books page at 201', (owner) => {
      expect(people(owner, ch(200))).toContain('arstan-whitebeard')
      expect(people(owner, ch(200))).not.toContain('barristan-selmy')
      expect(people(owner, ch(201))).not.toContain('arstan-whitebeard')
      expect(people(owner, ch(201))).toContain('barristan-selmy')
    })

    it('gives Barristan’s books page his time in Essos from 201', () => {
      expect(people('barristan-selmy', ch(200))).toContain('joffrey-baratheon')
      expect(people('barristan-selmy', ch(201))).not.toContain(
        'joffrey-baratheon',
      )
      expect(people('barristan-selmy', ch(201))).toContain('daenerys-targaryen')
      expect(people('arstan-whitebeard', ch(201))).toContain('mero')
    })

    // The books' Mero dies at 201 and Oznak at his gate there; every card
    // that names either from 201 tells the death.
    const deathWords = {
      en: /\b(?:died|dies|dead|killed|kills)\b/iu,
      it: /(?:mort[oaie]|muore|uccis[oaie]|uccide)/iu,
    }

    it.each([
      { owner: 'mero', person: 'daenerys-targaryen' },
      { owner: 'mero', person: 'barristan-selmy' },
      { owner: 'daenerys-targaryen', person: 'mero' },
      { owner: 'barristan-selmy', person: 'mero' },
      { owner: 'arstan-whitebeard', person: 'mero' },
      { owner: 'missandei', person: 'mero' },
      { owner: 'oznak-zo-pahl', person: 'strong-belwas' },
      { owner: 'strong-belwas', person: 'oznak-zo-pahl' },
    ])(
      'tells the death on $owner’s chapter 201 card for $person',
      ({ owner, person }) => {
        expect(said(owner, person, ch(201))).toMatch(deathWords[locale])
      },
    )

    // Daenerys banishes Jorah at 38 in the show and exiles him at 215 in
    // the books: from there no card on him keeps him at her side.
    const banishWords = {
      en: /\b(?:banish(?:es|ed)?|exiles?|exiled)\b/iu,
      it: /(?:bandisce|bandito|esilia)/iu,
    }

    it.each([
      { owner: 'daenerys-targaryen', person: 'jorah-mormont', unit: 'episode' },
      { owner: 'jorah-mormont', person: 'daenerys-targaryen', unit: 'episode' },
      { owner: 'barristan-selmy', person: 'jorah-mormont', unit: 'episode' },
      { owner: 'daario-naharis', person: 'jorah-mormont', unit: 'episode' },
      { owner: 'grey-worm', person: 'jorah-mormont', unit: 'episode' },
      { owner: 'daenerys-targaryen', person: 'jorah-mormont', unit: 'chapter' },
      { owner: 'jorah-mormont', person: 'daenerys-targaryen', unit: 'chapter' },
      { owner: 'barristan-selmy', person: 'jorah-mormont', unit: 'chapter' },
      { owner: 'arstan-whitebeard', person: 'jorah-mormont', unit: 'chapter' },
      { owner: 'daario-naharis', person: 'jorah-mormont', unit: 'chapter' },
    ] as const)(
      'banishes Jorah on $owner’s $unit card for $person at the pin',
      ({ owner, person, unit }) => {
        const pin = unit === 'episode' ? 38 : 215
        const last = unit === 'episode' ? 40 : 225

        expect(said(owner, person, markIn(unit, pin - 1)) ?? '').not.toMatch(
          banishWords[locale],
        )
        expect(said(owner, person, markIn(unit, pin))).toMatch(
          banishWords[locale],
        )
        expect(said(owner, person, markIn(unit, last))).toMatch(
          banishWords[locale],
        )
      },
    )

    it('keeps Grey Worm’s books card on Jorah off the queen’s side from 201', () => {
      const queen = { en: /queen’s knight/iu, it: /cavaliere della regina/iu }

      expect(said('grey-worm', 'jorah-mormont', ch(200))).toMatch(queen[locale])

      for (const chapter of [201, 215, 225]) {
        expect(said('grey-worm', 'jorah-mormont', ch(chapter))).not.toMatch(
          queen[locale],
        )
      }
    })

    // The march ends when Meereen falls ("Oathkeeper", 34): the knights'
    // place at its head leaves their show pages before then.
    it('ends the march on the knights’ show pages before the city falls', () => {
      const head = { en: /head of the march/iu, it: /in testa alla colonna/iu }

      expect(said('jorah-mormont', 'barristan-selmy', ep(31))).toMatch(
        head[locale],
      )
      expect(said('barristan-selmy', 'jorah-mormont', ep(31))).toMatch(
        head[locale],
      )

      for (let episode = 33; episode <= 40; episode += 1) {
        for (const owner of ['jorah-mormont', 'barristan-selmy']) {
          const cards = projected(owner, ep(episode), locale)

          for (const card of cards) {
            expect(card.summary).not.toMatch(head[locale])
          }
        }
      }
    })

    // She chooses to rule Meereen at 35 / 215, and gives up sailing west.
    it('tells her choice to stay and rule at 35 and 215', () => {
      const rule = { en: /stay and rule/iu, it: /a governare Meereen/iu }

      expect(said('daenerys-targaryen', 'jorah-mormont', ep(34))).not.toMatch(
        rule[locale],
      )
      expect(said('daenerys-targaryen', 'jorah-mormont', ep(35))).toMatch(
        rule[locale],
      )
      expect(said('barristan-selmy', 'daenerys-targaryen', ep(35))).toMatch(
        /Meereen/u,
      )
      expect(said('daario-naharis', 'daenerys-targaryen', ch(214))).not.toBe(
        said('daario-naharis', 'daenerys-targaryen', ch(215)),
      )
    })

    it('keeps the hundred and sixty-three crucified masters on show cards', () => {
      const count = {
        en: /hundred and sixty-three/iu,
        it: /centosessantatré/iu,
      }
      const group = [
        'daenerys-targaryen',
        'jorah-mormont',
        'barristan-selmy',
        'arstan-whitebeard',
        'daario-naharis',
        'missandei',
        'grey-worm',
      ]

      expect(said('daenerys-targaryen', 'barristan-selmy', ep(34))).toMatch(
        count[locale],
      )

      for (const owner of group) {
        const cards = projected(owner, ch(225), locale)

        for (const card of cards) {
          expect(card.summary).not.toMatch(count[locale])
        }
      }
    })

    it('keeps Missandei and Grey Worm’s lessons on show pages', () => {
      expect(people('missandei', ep(34))).toContain('grey-worm')
      expect(people('grey-worm', ep(34))).toContain('missandei')
      expect(people('missandei', ch(225))).not.toContain('grey-worm')
      expect(people('grey-worm', ch(225))).not.toContain('missandei')
    })

    it.each([
      // owner, the medium, the number of a snapshot, a person it adds
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 31,
        person: 'jorah-mormont',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 40,
        person: 'drogon',
      },
      { owner: 'daenerys-targaryen', unit: 'chapter', at: 201, person: 'mero' },
      {
        owner: 'daenerys-targaryen',
        unit: 'chapter',
        at: 201,
        person: 'strong-belwas',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'chapter',
        at: 201,
        person: 'barristan-selmy',
      },
      {
        owner: 'jorah-mormont',
        unit: 'chapter',
        at: 201,
        person: 'barristan-selmy',
      },
      {
        owner: 'barristan-selmy',
        unit: 'chapter',
        at: 201,
        person: 'jorah-mormont',
      },
      {
        owner: 'barristan-selmy',
        unit: 'chapter',
        at: 201,
        person: 'strong-belwas',
      },
      { owner: 'arstan-whitebeard', unit: 'chapter', at: 201, person: 'mero' },
      {
        owner: 'daario-naharis',
        unit: 'episode',
        at: 37,
        person: 'jorah-mormont',
      },
      {
        owner: 'daario-naharis',
        unit: 'chapter',
        at: 201,
        person: 'grey-worm',
      },
      {
        owner: 'missandei',
        unit: 'chapter',
        at: 201,
        person: 'barristan-selmy',
      },
      { owner: 'missandei', unit: 'chapter', at: 201, person: 'mero' },
      { owner: 'grey-worm', unit: 'episode', at: 38, person: 'jorah-mormont' },
      {
        owner: 'grey-worm',
        unit: 'chapter',
        at: 201,
        person: 'daario-naharis',
      },
      { owner: 'mero', unit: 'chapter', at: 201, person: 'barristan-selmy' },
      {
        owner: 'strong-belwas',
        unit: 'chapter',
        at: 201,
        person: 'oznak-zo-pahl',
      },
      {
        owner: 'strong-belwas',
        unit: 'chapter',
        at: 201,
        person: 'barristan-selmy',
      },
      {
        owner: 'illyrio-mopatis',
        unit: 'chapter',
        at: 201,
        person: 'barristan-selmy',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        expect(people(owner, markIn(unit, at - 1))).not.toContain(person)
        expect(people(owner, markIn(unit, at))).toContain(person)
      },
    )

    it.each([
      // owner, the medium, the number of a snapshot, a person it rewords
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 31,
        person: 'barristan-selmy',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 33,
        person: 'daario-naharis',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 34,
        person: 'grey-worm',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 35,
        person: 'jorah-mormont',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 37,
        person: 'daario-naharis',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'episode',
        at: 38,
        person: 'jorah-mormont',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'chapter',
        at: 201,
        person: 'jorah-mormont',
      },
      {
        owner: 'daenerys-targaryen',
        unit: 'chapter',
        at: 215,
        person: 'jorah-mormont',
      },
      {
        owner: 'jorah-mormont',
        unit: 'episode',
        at: 33,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'jorah-mormont',
        unit: 'episode',
        at: 35,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'jorah-mormont',
        unit: 'episode',
        at: 37,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'jorah-mormont',
        unit: 'chapter',
        at: 215,
        person: 'daario-naharis',
      },
      {
        owner: 'barristan-selmy',
        unit: 'episode',
        at: 34,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'barristan-selmy',
        unit: 'episode',
        at: 40,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'barristan-selmy',
        unit: 'chapter',
        at: 215,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'arstan-whitebeard',
        unit: 'chapter',
        at: 201,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'arstan-whitebeard',
        unit: 'chapter',
        at: 215,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'daario-naharis',
        unit: 'episode',
        at: 35,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'daario-naharis',
        unit: 'episode',
        at: 38,
        person: 'jorah-mormont',
      },
      {
        owner: 'daario-naharis',
        unit: 'chapter',
        at: 201,
        person: 'daenerys-targaryen',
      },
      { owner: 'missandei', unit: 'episode', at: 34, person: 'grey-worm' },
      {
        owner: 'missandei',
        unit: 'episode',
        at: 40,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'missandei',
        unit: 'chapter',
        at: 201,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'grey-worm',
        unit: 'episode',
        at: 34,
        person: 'daenerys-targaryen',
      },
      { owner: 'grey-worm', unit: 'chapter', at: 201, person: 'jorah-mormont' },
      { owner: 'mero', unit: 'chapter', at: 201, person: 'daenerys-targaryen' },
      {
        owner: 'strong-belwas',
        unit: 'chapter',
        at: 201,
        person: 'daenerys-targaryen',
      },
      {
        owner: 'illyrio-mopatis',
        unit: 'chapter',
        at: 201,
        person: 'strong-belwas',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        expect(said(owner, person, markIn(unit, at - 1))).toBeDefined()
        expect(said(owner, person, markIn(unit, at))).toBeDefined()
        expect(said(owner, person, markIn(unit, at))).not.toBe(
          said(owner, person, markIn(unit, at - 1)),
        )
      },
    )
  },
)

// Stale cards outside the stage-4 groups (#1825). Each row pins the snapshot
// that ends a plan, a post or a life a card kept current: the words are not
// on the card one number before the pin, and are on it at the pin and
// through `through`, the last number the snapshot holds to.
const FOLLOW_UP_WORDS = {
  ransom: { en: /\bran from\b/u, it: /è scappata/u },
  coin: { en: /Braavosi captain/u, it: /capitano braavosiano/u },
  banish: { en: /\bbanished\b/u, it: /\bbandito\b/u },
  sword: {
    en: /sworn his sword to Daenerys/u,
    it: /giurato la sua spada a Daenerys/u,
  },
  meereen: { en: /\bto Meereen\b/u, it: /fino a Meereen/u },
  feast: { en: /died at his own wedding feast/u, it: /morto al banchetto/u },
  wed: { en: /married Lysa Arryn/u, it: /ha sposato Lysa Arryn/u },
  restored: { en: /restored to the office/u, it: /ha reintegrato/u },
  rast: { en: /killed by Ghost/u, it: /ucciso da Spettro/u },
  castleBlack: { en: /Castle Black/u, it: /Castello Nero/u },
} satisfies Record<string, Record<Locale, RegExp>>

const FOLLOW_UPS: {
  at: number
  owner: string
  person: string
  through: number
  unit: Source
  words: keyof typeof FOLLOW_UP_WORDS
}[] = [
  // The outlaws' plan to ransom Arya ends when she runs (27 / 187).
  {
    owner: 'gendry',
    person: 'arya-stark',
    unit: 'chapter',
    at: 187,
    through: 225,
    words: 'ransom',
  },
  {
    owner: 'harwin',
    person: 'arya-stark',
    unit: 'chapter',
    at: 187,
    through: 225,
    words: 'ransom',
  },
  {
    owner: 'thoros-of-myr',
    person: 'arya-stark',
    unit: 'episode',
    at: 27,
    through: 40,
    words: 'ransom',
  },
  // Arya uses Jaqen's coin (40 / 218).
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'episode',
    at: 40,
    through: 40,
    words: 'coin',
  },
  {
    owner: 'jaqen-hghar',
    person: 'arya-stark',
    unit: 'chapter',
    at: 218,
    through: 225,
    words: 'coin',
  },
  // Daenerys banishes Jorah (38 / 215).
  {
    owner: 'xaro-xhoan-daxos',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 38,
    through: 40,
    words: 'banish',
  },
  {
    owner: 'xaro-xhoan-daxos',
    person: 'jorah-mormont',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'banish',
  },
  {
    owner: 'quaithe',
    person: 'jorah-mormont',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'banish',
  },
  {
    owner: 'kovarro',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 38,
    through: 40,
    words: 'banish',
  },
  {
    owner: 'drogo',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 38,
    through: 40,
    words: 'banish',
  },
  {
    owner: 'drogo',
    person: 'jorah-mormont',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'banish',
  },
  {
    owner: 'qotho',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 38,
    through: 40,
    words: 'banish',
  },
  {
    owner: 'qotho',
    person: 'jorah-mormont',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'banish',
  },
  {
    owner: 'mirri-maz-duur',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 38,
    through: 40,
    words: 'banish',
  },
  {
    owner: 'mirri-maz-duur',
    person: 'jorah-mormont',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'banish',
  },
  {
    owner: 'viserys-targaryen',
    person: 'jorah-mormont',
    unit: 'episode',
    at: 38,
    through: 40,
    words: 'banish',
  },
  {
    owner: 'viserys-targaryen',
    person: 'jorah-mormont',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'banish',
  },
  // Barristan swears his sword to Daenerys (201).
  {
    owner: 'boros-blount',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 201,
    through: 225,
    words: 'sword',
  },
  {
    owner: 'mandon-moore',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 201,
    through: 225,
    words: 'sword',
  },
  {
    owner: 'arys-oakheart',
    person: 'barristan-selmy',
    unit: 'chapter',
    at: 201,
    through: 225,
    words: 'sword',
  },
  // Daenerys stays in Meereen to rule (215).
  {
    owner: 'jhogo',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'meereen',
  },
  {
    owner: 'rakharo',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'meereen',
  },
  {
    owner: 'aggo',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'meereen',
  },
  {
    owner: 'irri',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'meereen',
  },
  {
    owner: 'jhiqui',
    person: 'daenerys-targaryen',
    unit: 'chapter',
    at: 215,
    through: 225,
    words: 'meereen',
  },
  // Joffrey dies at his wedding feast (32 / 204).
  {
    owner: 'robert-baratheon',
    person: 'joffrey-baratheon',
    unit: 'episode',
    at: 32,
    through: 40,
    words: 'feast',
  },
  {
    owner: 'robert-baratheon',
    person: 'joffrey-baratheon',
    unit: 'chapter',
    at: 204,
    through: 225,
    words: 'feast',
  },
  // Petyr weds Lysa (35); Pycelle's 40 snapshot names neither.
  {
    owner: 'pycelle',
    person: 'petyr-baelish',
    unit: 'episode',
    at: 35,
    through: 39,
    words: 'wed',
  },
  // Pycelle sits on the council again (163), until Varys's 221 snapshot.
  {
    owner: 'varys',
    person: 'pycelle',
    unit: 'chapter',
    at: 163,
    through: 220,
    words: 'restored',
  },
  // Ghost kills Rast (35).
  {
    owner: 'craster',
    person: 'rast',
    unit: 'episode',
    at: 35,
    through: 40,
    words: 'rast',
  },
  // Selyse and Shireen at the Castle Black pyre (40).
  {
    owner: 'selyse-baratheon',
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 40,
    through: 40,
    words: 'castleBlack',
  },
  {
    owner: 'shireen-baratheon',
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 40,
    through: 40,
    words: 'castleBlack',
  },
]

/**
 * The owners whose book cards called Tyrion the Hand after Tyrion XV (141),
 * where he wakes to his father in the post, with the chapter of the
 * snapshot that names him the former Hand and the last chapter with a card
 * on him (Janos's 223 snapshot on the Wall leaves Tyrion out).
 */
const FORMER_HAND: { at: number; owner: string; through: number }[] = [
  { owner: 'lancel-lannister', at: 141, through: 225 },
  { owner: 'jacelyn-bywater', at: 141, through: 225 },
  { owner: 'alayaya', at: 141, through: 225 },
  { owner: 'osmund-kettleblack', at: 141, through: 225 },
  { owner: 'lollys-stokeworth', at: 141, through: 225 },
  { owner: 'janos-slynt', at: 141, through: 203 },
]

/**
 * Othell's show cards (#2514, review round 1), held in the past tense for
 * as long as they stay: the tunnel card from the attack on Castle Black
 * (39) to the eve of the choosing, and Alliser's rival card past it.
 */
const OTHELL_HELD: HeldRow[] = [
  {
    owner: 'othell-yarwyck',
    person: 'jon-snow',
    unit: 'episode',
    at: 39,
    through: 41,
    type: { en: 'Steward', it: 'Attendente' },
    words: {
      en: 'proposed sealing the tunnel',
      it: 'ha proposto di sigillare il tunnel',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 39,
    through: 41,
    type: {
      en: 'Acting Lord Commander',
      it: 'Lord Comandante facente funzione',
    },
    words: {
      en: 'who asked Othell’s view on sealing the tunnel',
      it: 'che ha chiesto a Othell il suo parere',
    },
  },
  {
    owner: 'othell-yarwyck',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 43,
    through: 49,
    type: { en: 'Rival at the choosing', it: 'Rivale alla scelta' },
    words: {
      en: 'He was level with Jon when Othell counted the votes',
      it: 'Era alla pari con Jon quando Othell ha contato i voti',
    },
  },
]

/**
 * Words a snapshot ends: on the card one count before `at`, and on none of
 * the owner's cards on that person from `at` to the end of the show.
 */
const ENDED: (HeldRow & { gone: Record<Locale, string[]> })[] = [
  // Tyrion weds Sansa, "Second Sons" (28): no card keeps the match to come
  // current (#1795 review, #2725).
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    unit: 'episode',
    at: 28,
    gone: { en: ['is to marry Sansa'], it: ['dovrà sposare Sansa'] },
  },
  // Olenna consents to Loras and Cersei, "The Climb" (26, #2725).
  {
    owner: 'olenna-tyrell',
    person: 'sansa-stark',
    unit: 'episode',
    at: 26,
    gone: { en: ['mean to wed her'], it: ['vogliono darla in moglie'] },
  },
  {
    owner: 'shae',
    person: 'sansa-stark',
    unit: 'episode',
    at: 32,
    gone: { en: ['she serves'], it: ['che serve'] },
  },
  // Tormund’s band strikes Castle Black (39).
  {
    owner: 'tormund',
    person: 'mance-rayder',
    unit: 'episode',
    at: 39,
    gone: { en: ['climb the Wall'], it: ['scalare la Barriera'] },
  },
  {
    owner: 'mance-rayder',
    person: 'tormund',
    unit: 'episode',
    at: 39,
    gone: { en: ['climb the Wall'], it: ['scalare la Barriera'] },
  },
  // Davos is out of Stannis’s cell.
  {
    owner: 'stannis-baratheon',
    person: 'shireen-baratheon',
    unit: 'episode',
    at: 33,
    gone: { en: ['dungeon'], it: ['in cella'] },
  },
  {
    owner: 'shireen-baratheon',
    person: 'stannis-baratheon',
    unit: 'episode',
    at: 40,
    gone: { en: ['dungeon'], it: ['cella'] },
  },
]

describe.each(LOCALES)(
  'Game of Thrones stage-4 follow-up revelations in %s',
  (locale) => {
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary

    it.each(FOLLOW_UPS)(
      'tells it on $owner’s $unit card for $person from $at',
      ({ owner, person, unit, at, through, words }) => {
        const pattern = FOLLOW_UP_WORDS[words][locale]

        expect(said(owner, person, markIn(unit, at - 1)) ?? '').not.toMatch(
          pattern,
        )
        expect(said(owner, person, markIn(unit, at))).toMatch(pattern)
        expect(said(owner, person, markIn(unit, through))).toMatch(pattern)
      },
    )

    it.each(FORMER_HAND)(
      'names Tyrion the former Hand on $owner’s books card from $at',
      ({ owner, at, through }) => {
        const card = (chapter: number): RelationshipView | undefined =>
          wordsOf([owner, 'tyrion-lannister'], ch(chapter), locale)

        expect(callsHand(card(at - 1), locale)).toBe(true)

        for (const chapter of [at, 197, 203, through]) {
          expect(card(chapter), `${owner} ${String(chapter)}`).toBeDefined()
          expect(callsHand(card(chapter), locale)).toBe(false)
        }
      },
    )

    it.each(ENDED)(
      'keeps the old words on $owner’s card on $person until $unit $at',
      ({ owner, person, unit, at, gone }) => {
        const old = said(owner, person, markIn(unit, at - 1))
        const words = gone[locale]

        for (const each of words) {
          expect(old).toContain(each)
        }
        expect(said(owner, person, markIn(unit, at))).toBeDefined()
      },
    )

    checkHeld(ENDED, locale)
    checkHeld(OTHELL_HELD, locale)
  },
)

// King's Landing (#1858), stage 5: the High Sparrow and the court around
// Cersei through season 5 (episodes 41–50) and A Feast for Crows (chapters
// 226–271). Every row is pinned by hand, each checked one number before
// and at its pin.
describe.each(LOCALES)(
  'Game of Thrones stage-5 King’s Landing revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const heldWords = {
      en: /\b(?:held|holds|cell|prisoner|taken|scourge\w*|seized)\b/u,
      it: /(?:prigionier|cella|arrestat|imprigionat|rinchius|frust)/u,
    }
    const walkWords = { en: /\bwalk/u, it: /(?:[Cc]ammin|attraversare nuda)/u }
    const deathWords = {
      en: /\b(?:died|dies|dead|death|killed|kills)\b/u,
      it: /(?:mort[aoie]|muor[ei]|uccis[aoie]|uccid|corpo)/u,
    }

    it.each([
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 43,
        person: 'cersei-lannister',
      },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 44,
        person: 'tommen-baratheon',
      },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 44,
        person: 'lancel-lannister',
      },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 44,
        person: 'loras-tyrell',
      },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 46,
        person: 'margaery-tyrell',
      },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 47,
        person: 'olenna-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 43,
        person: 'high-sparrow',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 44,
        person: 'high-sparrow',
      },
      {
        owner: 'lancel-lannister',
        unit: 'episode',
        at: 44,
        person: 'high-sparrow',
      },
      {
        owner: 'lancel-lannister',
        unit: 'episode',
        at: 44,
        person: 'loras-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 44,
        person: 'lancel-lannister',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 46,
        person: 'high-sparrow',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 46,
        person: 'high-sparrow',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 47,
        person: 'high-sparrow',
      },
      { owner: 'mace-tyrell', unit: 'episode', at: 44, person: 'meryn-trant' },
      {
        owner: 'high-sparrow',
        unit: 'chapter',
        at: 262,
        person: 'cersei-lannister',
      },
      {
        owner: 'high-sparrow',
        unit: 'chapter',
        at: 262,
        person: 'tommen-baratheon',
      },
      {
        owner: 'high-sparrow',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'high-sparrow',
        unit: 'chapter',
        at: 269,
        person: 'osney-kettleblack',
      },
      { owner: 'high-sparrow', unit: 'chapter', at: 269, person: 'blue-bard' },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 243,
        person: 'margaery-tyrell',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 243,
        person: 'jon-snow',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 243,
        person: 'osmund-kettleblack',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 265,
        person: 'high-sparrow',
      },
      {
        owner: 'aurane-waters',
        unit: 'chapter',
        at: 242,
        person: 'cersei-lannister',
      },
      {
        owner: 'aurane-waters',
        unit: 'chapter',
        at: 242,
        person: 'jaime-lannister',
      },
      { owner: 'aurane-waters', unit: 'chapter', at: 243, person: 'pycelle' },
      {
        owner: 'aurane-waters',
        unit: 'chapter',
        at: 243,
        person: 'harys-swyft',
      },
      {
        owner: 'aurane-waters',
        unit: 'chapter',
        at: 243,
        person: 'orton-merryweather',
      },
      {
        owner: 'aurane-waters',
        unit: 'chapter',
        at: 262,
        person: 'loras-tyrell',
      },
      {
        owner: 'aurane-waters',
        unit: 'chapter',
        at: 269,
        person: 'mace-tyrell',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 243,
        person: 'taena-merryweather',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 243,
        person: 'harys-swyft',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 243,
        person: 'aurane-waters',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 265,
        person: 'blue-bard',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 243,
        person: 'kevan-lannister',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 243,
        person: 'orton-merryweather',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 243,
        person: 'aurane-waters',
      },
      { owner: 'harys-swyft', unit: 'chapter', at: 269, person: 'pycelle' },
      {
        owner: 'gyles-rosby',
        unit: 'chapter',
        at: 233,
        person: 'cersei-lannister',
      },
      { owner: 'gyles-rosby', unit: 'chapter', at: 233, person: 'mace-tyrell' },
      { owner: 'gyles-rosby', unit: 'chapter', at: 262, person: 'pycelle' },
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 250,
        person: 'cersei-lannister',
      },
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 250,
        person: 'balman-byrch',
      },
      { owner: 'falyse-stokeworth', unit: 'chapter', at: 250, person: 'bronn' },
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 250,
        person: 'lollys-stokeworth',
      },
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 258,
        person: 'qyburn',
      },
      {
        owner: 'balman-byrch',
        unit: 'chapter',
        at: 250,
        person: 'cersei-lannister',
      },
      {
        owner: 'balman-byrch',
        unit: 'chapter',
        at: 250,
        person: 'falyse-stokeworth',
      },
      { owner: 'balman-byrch', unit: 'chapter', at: 250, person: 'bronn' },
      {
        owner: 'blue-bard',
        unit: 'chapter',
        at: 265,
        person: 'cersei-lannister',
      },
      {
        owner: 'blue-bard',
        unit: 'chapter',
        at: 265,
        person: 'margaery-tyrell',
      },
      { owner: 'blue-bard', unit: 'chapter', at: 265, person: 'qyburn' },
      {
        owner: 'blue-bard',
        unit: 'chapter',
        at: 265,
        person: 'taena-merryweather',
      },
      { owner: 'blue-bard', unit: 'chapter', at: 269, person: 'high-sparrow' },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 233,
        person: 'gyles-rosby',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 243,
        person: 'osney-kettleblack',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 243,
        person: 'harys-swyft',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 265,
        person: 'orton-merryweather',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 265,
        person: 'blue-bard',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 269,
        person: 'high-sparrow',
      },
      { owner: 'pycelle', unit: 'chapter', at: 265, person: 'gyles-rosby' },
      { owner: 'pycelle', unit: 'chapter', at: 269, person: 'harys-swyft' },
      {
        owner: 'qyburn',
        unit: 'chapter',
        at: 258,
        person: 'falyse-stokeworth',
      },
      { owner: 'qyburn', unit: 'chapter', at: 265, person: 'blue-bard' },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 243,
        person: 'osney-kettleblack',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 243,
        person: 'orton-merryweather',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 265,
        person: 'blue-bard',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 253,
        person: 'osney-kettleblack',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'high-sparrow',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'osney-kettleblack',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        expect(people(owner, markIn(unit, at - 1))).not.toContain(person)
        expect(people(owner, markIn(unit, at))).toContain(person)
      },
    )

    it.each([
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 41,
        person: 'jaime-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 41,
        person: 'lancel-lannister',
      },
      { owner: 'cersei-lannister', unit: 'episode', at: 42, person: 'qyburn' },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 42,
        person: 'kevan-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 42,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 43,
        person: 'margaery-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 43,
        person: 'tommen-baratheon',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 44,
        person: 'loras-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 44,
        person: 'mace-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 46,
        person: 'olenna-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 47,
        person: 'lancel-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 47,
        person: 'margaery-tyrell',
      },
      { owner: 'cersei-lannister', unit: 'episode', at: 48, person: 'qyburn' },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 48,
        person: 'kevan-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 50,
        person: 'high-sparrow',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 50,
        person: 'lancel-lannister',
      },
      { owner: 'cersei-lannister', unit: 'episode', at: 50, person: 'qyburn' },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 43,
        person: 'margaery-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 43,
        person: 'cersei-lannister',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 44,
        person: 'loras-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 41,
        person: 'margaery-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 41,
        person: 'cersei-lannister',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'episode',
        at: 41,
        person: 'cersei-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 42,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 48,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      { owner: 'pycelle', unit: 'episode', at: 42, person: 'qyburn' },
      { owner: 'pycelle', unit: 'episode', at: 42, person: 'cersei-lannister' },
      { owner: 'pycelle', unit: 'episode', at: 48, person: 'kevan-lannister' },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 43,
        person: 'tommen-baratheon',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 44,
        person: 'loras-tyrell',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 46,
        person: 'loras-tyrell',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 42,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 46,
        person: 'margaery-tyrell',
      },
      { owner: 'mace-tyrell', unit: 'episode', at: 46, person: 'loras-tyrell' },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      { owner: 'mace-tyrell', unit: 'episode', at: 50, person: 'meryn-trant' },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 44,
        person: 'loras-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 46,
        person: 'loras-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 46,
        person: 'margaery-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 46,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      { owner: 'qyburn', unit: 'episode', at: 42, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'episode', at: 47, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'episode', at: 48, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'episode', at: 50, person: 'cersei-lannister' },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 229,
        person: 'tywin-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 229,
        person: 'jaime-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 229,
        person: 'tyrion-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 233,
        person: 'kevan-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 233,
        person: 'lancel-lannister',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 238,
        person: 'margaery-tyrell',
      },
      { owner: 'cersei-lannister', unit: 'chapter', at: 243, person: 'qyburn' },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 265,
        person: 'pycelle',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 265,
        person: 'margaery-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 269,
        person: 'osney-kettleblack',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 269,
        person: 'jaime-lannister',
      },
      { owner: 'cersei-lannister', unit: 'chapter', at: 269, person: 'qyburn' },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 238,
        person: 'margaery-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 250,
        person: 'cersei-lannister',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 250,
        person: 'loras-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 262,
        person: 'cersei-lannister',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 258,
        person: 'cersei-lannister',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 258,
        person: 'margaery-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'chapter',
        at: 233,
        person: 'cersei-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'chapter',
        at: 233,
        person: 'kevan-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'chapter',
        at: 256,
        person: 'cersei-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'chapter',
        at: 256,
        person: 'kevan-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 233,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 233,
        person: 'lancel-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 242,
        person: 'jaime-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      { owner: 'pycelle', unit: 'chapter', at: 243, person: 'qyburn' },
      {
        owner: 'pycelle',
        unit: 'chapter',
        at: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'pycelle',
        unit: 'chapter',
        at: 265,
        person: 'cersei-lannister',
      },
      { owner: 'pycelle', unit: 'chapter', at: 265, person: 'margaery-tyrell' },
      { owner: 'pycelle', unit: 'chapter', at: 269, person: 'margaery-tyrell' },
      {
        owner: 'pycelle',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 238,
        person: 'tommen-baratheon',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 238,
        person: 'cersei-lannister',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 258,
        person: 'loras-tyrell',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 262,
        person: 'loras-tyrell',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 262,
        person: 'cersei-lannister',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 233,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 233,
        person: 'margaery-tyrell',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 238,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'loras-tyrell',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 238,
        person: 'cersei-lannister',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 253,
        person: 'cersei-lannister',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 253,
        person: 'jaime-lannister',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'osney-kettleblack',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 233,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 233,
        person: 'margaery-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 238,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 238,
        person: 'margaery-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      { owner: 'qyburn', unit: 'chapter', at: 229, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'chapter', at: 233, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'chapter', at: 233, person: 'gregor-clegane' },
      { owner: 'qyburn', unit: 'chapter', at: 243, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'chapter', at: 243, person: 'pycelle' },
      { owner: 'qyburn', unit: 'chapter', at: 243, person: 'gregor-clegane' },
      { owner: 'qyburn', unit: 'chapter', at: 258, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'chapter', at: 269, person: 'cersei-lannister' },
      { owner: 'qyburn', unit: 'chapter', at: 269, person: 'blue-bard' },
      { owner: 'qyburn', unit: 'chapter', at: 269, person: 'pycelle' },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 233,
        person: 'cersei-lannister',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 238,
        person: 'cersei-lannister',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 265,
        person: 'cersei-lannister',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 265,
        person: 'orton-merryweather',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 265,
        person: 'margaery-tyrell',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 269,
        person: 'orton-merryweather',
      },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 258,
        person: 'cersei-lannister',
      },
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 258,
        person: 'balman-byrch',
      },
      { owner: 'falyse-stokeworth', unit: 'chapter', at: 258, person: 'bronn' },
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 265,
        person: 'cersei-lannister',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 265,
        person: 'margaery-tyrell',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'osney-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'osmund-kettleblack',
      },
      {
        owner: 'aurane-waters',
        unit: 'chapter',
        at: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'aurane-waters',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 265,
        person: 'cersei-lannister',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 265,
        person: 'taena-merryweather',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 265,
        person: 'harys-swyft',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'orton-merryweather',
        unit: 'chapter',
        at: 269,
        person: 'taena-merryweather',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 265,
        person: 'cersei-lannister',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 265,
        person: 'orton-merryweather',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 269,
        person: 'kevan-lannister',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 269,
        person: 'orton-merryweather',
      },
      {
        owner: 'harys-swyft',
        unit: 'chapter',
        at: 269,
        person: 'aurane-waters',
      },
      { owner: 'gyles-rosby', unit: 'chapter', at: 265, person: 'pycelle' },
      {
        owner: 'gyles-rosby',
        unit: 'chapter',
        at: 265,
        person: 'cersei-lannister',
      },
      { owner: 'balman-byrch', unit: 'chapter', at: 258, person: 'bronn' },
      {
        owner: 'balman-byrch',
        unit: 'chapter',
        at: 258,
        person: 'falyse-stokeworth',
      },
      {
        owner: 'balman-byrch',
        unit: 'chapter',
        at: 258,
        person: 'cersei-lannister',
      },
      {
        owner: 'blue-bard',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'blue-bard',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      { owner: 'blue-bard', unit: 'chapter', at: 269, person: 'qyburn' },
      {
        owner: 'high-sparrow',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toBeDefined()
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    // An arrest by the Faith, told on a card reworded at its pin.
    it.each([
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      { owner: 'qyburn', unit: 'episode', at: 47, person: 'cersei-lannister' },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 46,
        person: 'margaery-tyrell',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 46,
        person: 'margaery-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 46,
        person: 'margaery-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 46,
        person: 'margaery-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'osney-kettleblack',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'osmund-kettleblack',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'pycelle',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      { owner: 'pycelle', unit: 'chapter', at: 269, person: 'margaery-tyrell' },
      { owner: 'qyburn', unit: 'chapter', at: 269, person: 'cersei-lannister' },
      {
        owner: 'taena-merryweather',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 269,
        person: 'cersei-lannister',
      },
      {
        owner: 'high-sparrow',
        unit: 'chapter',
        at: 269,
        person: 'margaery-tyrell',
      },
      {
        owner: 'high-sparrow',
        unit: 'chapter',
        at: 269,
        person: 'osney-kettleblack',
      },
    ] as const)(
      'holds $person on $owner’s $unit card from $at',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toMatch(heldWords[locale])
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    // The show's walk of atonement lets Cersei out of her cell at 50.
    it.each([
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      { owner: 'qyburn', unit: 'episode', at: 50, person: 'cersei-lannister' },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      { owner: 'pycelle', unit: 'episode', at: 50, person: 'cersei-lannister' },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
    ] as const)(
      'walks Cersei back on $owner’s $unit card at $at',
      ({ owner, unit, at, person }) => {
        expect(said(owner, person, markIn(unit, at - 1)) ?? '').not.toMatch(
          walkWords[locale],
        )
        expect(said(owner, person, markIn(unit, at))).toMatch(walkWords[locale])
      },
    )

    it.each([
      {
        owner: 'falyse-stokeworth',
        unit: 'chapter',
        at: 258,
        person: 'balman-byrch',
      },
      { owner: 'pycelle', unit: 'chapter', at: 265, person: 'gyles-rosby' },
      { owner: 'qyburn', unit: 'chapter', at: 243, person: 'gregor-clegane' },
      { owner: 'mace-tyrell', unit: 'episode', at: 50, person: 'meryn-trant' },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 229,
        person: 'tywin-lannister',
      },
    ] as const)(
      'tells $person’s death on $owner’s $unit card at $at',
      ({ owner, unit, at, person }) => {
        expect(said(owner, person, markIn(unit, at))).toMatch(
          deathWords[locale],
        )
      },
    )

    it('drops the dead Mountain from Pycelle’s books page at 243', () => {
      expect(people('pycelle', ch(242))).toContain('gregor-clegane')
      expect(people('pycelle', ch(243))).not.toContain('gregor-clegane')
    })

    it('keeps the cards Gyles and Balman died with', () => {
      expect(projected('gyles-rosby', ch(271), locale)).toStrictEqual(
        projected('gyles-rosby', ch(265), locale),
      )
      expect(projected('balman-byrch', ch(271), locale)).toStrictEqual(
        projected('balman-byrch', ch(258), locale),
      )
    })

    // #2506 review: Qyburn is off the small council from 269 (his role
    // step), so Cersei's book cards on him no longer call him its master.
    it('types Cersei’s book cards on Qyburn off the council from 269', () => {
      const type = (at: number): string | undefined =>
        wordsOf(['cersei-lannister', 'qyburn'], ch(at), locale)?.type
      const off = {
        en: 'Off the small council',
        it: 'Fuori dal concilio ristretto',
      }[locale]

      expect(type(268)).not.toBe(off)
      expect(type(269)).toBe(off)
      expect(type(337)).toBe(off)
    })

    // #2506: Paxter Redwyne's cards, the books' alone.
    it('opens Paxter Redwyne’s cards at their chapters', () => {
      const summary = (person: string, at: number): string | undefined =>
        wordsOf(['paxter-redwyne', person], ch(at), locale)?.summary
      const admiral = { en: 'king’s admiral', it: 'ammiraglio del re' }[locale]
      const hand = { en: 'now Hand', it: 'ora Primo Cavaliere' }[locale]
      const killed = { en: 'Varys killed him', it: 'Varys lo ha ucciso' }[
        locale
      ]

      for (const person of ['cersei-lannister', 'jaime-lannister']) {
        expect(people('paxter-redwyne', ch(241))).not.toContain(person)
        expect(people('paxter-redwyne', ch(242))).toContain(person)
        expect(people('paxter-redwyne', ch(325))).toContain(person)
        expect(people('paxter-redwyne', ch(326))).not.toContain(person)
      }
      // Both 242 cards are held to 326, so they tell the scene as past.
      const refused = {
        en: 'who refused to have any of the Tyrells’ bannermen',
        it: 'che non ha voluto nel suo concilio ristretto',
      }[locale]
      const urged = {
        en: 'who urged her to make him master of ships',
        it: 'che le ha consigliato di nominarlo maestro delle navi',
      }[locale]
      for (const at of [242, 300]) {
        expect(summary('cersei-lannister', at)).toContain(refused)
        expect(summary('jaime-lannister', at)).toContain(urged)
      }
      expect(summary('kevan-lannister', 325) ?? '').not.toContain(admiral)
      expect(summary('kevan-lannister', 326)).toContain(admiral)
      expect(summary('mace-tyrell', 325) ?? '').not.toContain(hand)
      expect(summary('mace-tyrell', 326)).toContain(hand)
      expect(summary('kevan-lannister', 343)).not.toContain(killed)
      expect(summary('kevan-lannister', 344)).toContain(killed)
    })

    it.each([
      'aurane-waters',
      'balman-byrch',
      'blue-bard',
      'falyse-stokeworth',
      'gyles-rosby',
      'harys-swyft',
      'orton-merryweather',
      'osmund-kettleblack',
      'osney-kettleblack',
      'paxter-redwyne',
      'taena-merryweather',
    ])('keeps %s off show pages', (owner) => {
      expect(
        projected(owner, ep(archive.series.episodeCeiling), locale),
      ).toStrictEqual([])
    })

    it('opens the High Sparrow at 43 in the show and 262 in the books', () => {
      expect(projected('high-sparrow', ep(42), locale)).toStrictEqual([])
      expect(projected('high-sparrow', ch(261), locale)).toStrictEqual([])
      expect(people('high-sparrow', ch(271))).not.toContain('loras-tyrell')
      expect(people('high-sparrow', ch(271))).not.toContain('lancel-lannister')
    })

    it.each([
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 271,
        person: 'petyr-baelish',
      },
      {
        owner: 'cersei-lannister',
        unit: 'chapter',
        at: 271,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'lancel-lannister',
        unit: 'chapter',
        at: 271,
        person: 'petyr-baelish',
      },
      { owner: 'mace-tyrell', unit: 'chapter', at: 271, person: 'meryn-trant' },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 271,
        person: 'lancel-lannister',
      },
      {
        owner: 'loras-tyrell',
        unit: 'chapter',
        at: 271,
        person: 'high-sparrow',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 271,
        person: 'high-sparrow',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'chapter',
        at: 271,
        person: 'high-sparrow',
      },
      { owner: 'kevan-lannister', unit: 'chapter', at: 271, person: 'pycelle' },
    ] as const)(
      'keeps $owner’s show card for $person out of the books at $at',
      ({ owner, unit, at, person }) => {
        expect(people(owner, markIn(unit, at))).not.toContain(person)
      },
    )

    it.each([
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 41,
        person: 'gyles-rosby',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 41,
        person: 'taena-merryweather',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 50,
        person: 'taena-merryweather',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 50,
        person: 'osney-kettleblack',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 47,
        person: 'kevan-lannister',
      },
      { owner: 'pycelle', unit: 'episode', at: 50, person: 'margaery-tyrell' },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 50,
        person: 'lancel-lannister',
      },
    ] as const)(
      'keeps $owner’s books card for $person out of the show at $at',
      ({ owner, unit, at, person }) => {
        expect(people(owner, markIn(unit, at))).not.toContain(person)
      },
    )

    // A one-medium card read at its snapshot's own ordering number in the
    // other medium, inside the window before that medium's next snapshot:
    // a reader there sees no card for the person, or other words.
    // Snapshots whose ordering number is shared with an entry the other
    // medium tells are held by relationshipSelections' strictly ascending
    // dates, and show snapshots ordered past chapter 271 by the stage's
    // late-entry check.
    it.each([
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 43,
        other: 250,
        person: 'margaery-tyrell',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'tommen-baratheon',
      },
      {
        owner: 'cersei-lannister',
        unit: 'episode',
        at: 46,
        other: 258,
        person: 'olenna-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'margaery-tyrell',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'cersei-lannister',
      },
      {
        owner: 'tommen-baratheon',
        unit: 'episode',
        at: 46,
        other: 258,
        person: 'margaery-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 41,
        other: 233,
        person: 'margaery-tyrell',
      },
      {
        owner: 'loras-tyrell',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'lancel-lannister',
      },
      {
        owner: 'lancel-lannister',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'loras-tyrell',
      },
      {
        owner: 'lancel-lannister',
        unit: 'episode',
        at: 46,
        other: 258,
        person: 'petyr-baelish',
      },
      {
        owner: 'kevan-lannister',
        unit: 'episode',
        at: 42,
        other: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'kevan-lannister',
        unit: 'chapter',
        at: 233,
        other: 41,
        person: 'cersei-lannister',
      },
      {
        owner: 'pycelle',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'cersei-lannister',
      },
      {
        owner: 'pycelle',
        unit: 'chapter',
        at: 265,
        other: 46,
        person: 'cersei-lannister',
      },
      {
        owner: 'pycelle',
        unit: 'chapter',
        at: 269,
        other: 47,
        person: 'cersei-lannister',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 43,
        other: 250,
        person: 'tommen-baratheon',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 43,
        other: 250,
        person: 'cersei-lannister',
      },
      {
        owner: 'margaery-tyrell',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'loras-tyrell',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 42,
        other: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'episode',
        at: 46,
        other: 258,
        person: 'margaery-tyrell',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 233,
        other: 41,
        person: 'cersei-lannister',
      },
      {
        owner: 'mace-tyrell',
        unit: 'chapter',
        at: 238,
        other: 43,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 43,
        other: 250,
        person: 'tommen-baratheon',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 44,
        other: 254,
        person: 'loras-tyrell',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'episode',
        at: 46,
        other: 258,
        person: 'cersei-lannister',
      },
      {
        owner: 'olenna-tyrell',
        unit: 'chapter',
        at: 233,
        other: 41,
        person: 'cersei-lannister',
      },
      {
        owner: 'qyburn',
        unit: 'chapter',
        at: 258,
        other: 44,
        person: 'cersei-lannister',
      },
      {
        owner: 'qyburn',
        unit: 'chapter',
        at: 265,
        other: 46,
        person: 'pycelle',
      },
      {
        owner: 'high-sparrow',
        unit: 'episode',
        at: 46,
        other: 265,
        person: 'loras-tyrell',
      },
    ] as const)(
      'keeps $owner’s $unit $at card for $person out of the other medium at $other',
      ({ owner, unit, at, other, person }) => {
        const otherMark = unit === 'episode' ? ch(other) : ep(other)
        const card = wordsOf([owner, person], markIn(unit, at), locale)

        expect(card).toBeDefined()
        expect(wordsOf([owner, person], otherMark, locale)?.summary).not.toBe(
          card?.summary,
        )
      },
    )

    // The High Sparrow's books snapshot at Cersei VIII (262) shares episode
    // 44 with the show's: the show reader keeps the show's words.
    it.each(['cersei-lannister', 'tommen-baratheon'])(
      'keeps the High Sparrow’s books card for %s off the show at 44',
      (person) => {
        const books = wordsOf(['high-sparrow', person], ch(262), locale)

        expect(
          wordsOf(['high-sparrow', person], ep(44), locale)?.summary,
        ).not.toBe(books?.summary)
        expect(
          wordsOf(['high-sparrow', person], ep(46), locale)?.summary,
        ).not.toBe(books?.summary)
      },
    )

    it('leaves the walk of atonement to A Dance with Dragons', () => {
      for (const owner of ['cersei-lannister', 'high-sparrow']) {
        const person =
          owner === 'high-sparrow' ? 'cersei-lannister' : 'high-sparrow'

        expect(said(owner, person, ch(271))).not.toMatch(walkWords[locale])
      }
    })
  },
)

// Dorne (#1859): the fifth stage's Dorne group, whose show story and book
// story part ways. Each row is pinned by hand from the episode and chapter
// that tell it.
describe.each(LOCALES)(
  'Game of Thrones stage-5 Dorne revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const heldWords = {
      en: /\b(?:takes?|taken|held|cells?|prisoner|locked|locks)\b/u,
      it: /(?:arrest|prigionier|rinchiu[sd]|cella|cattur)/u,
    }
    const freedWords = {
      en: /\b(?:freed|released|from the cells|forgiven|spared?|go home)\b/u,
      it: /(?:liberat|dalle celle|perdonat|risparmia|torni a casa)/u,
    }
    const deathWords = {
      en: /\b(?:died|dies|dead|death|killed|kills)\b/u,
      it: /(?:mort[aoie]|muor[ei]|uccis[aoie]|uccid)/u,
    }

    it.each([
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 44,
        person: 'ellaria-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 44,
        person: 'oberyn-martell',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 44,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 46,
        person: 'trystane-martell',
      },
      { owner: 'doran-martell', unit: 'episode', at: 46, person: 'areo-hotah' },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
      },
      { owner: 'doran-martell', unit: 'episode', at: 49, person: 'obara-sand' },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'obara-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'nymeria-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'tyene-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'areo-hotah',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'arianne-martell',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 247,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 266,
        person: 'gerold-dayne',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 266,
        person: 'balon-swann',
      },
      { owner: 'areo-hotah', unit: 'episode', at: 46, person: 'doran-martell' },
      {
        owner: 'areo-hotah',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
      },
      { owner: 'areo-hotah', unit: 'episode', at: 46, person: 'bronn' },
      { owner: 'areo-hotah', unit: 'episode', at: 46, person: 'ellaria-sand' },
      { owner: 'areo-hotah', unit: 'episode', at: 46, person: 'obara-sand' },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
      },
      { owner: 'areo-hotah', unit: 'chapter', at: 228, person: 'obara-sand' },
      { owner: 'areo-hotah', unit: 'chapter', at: 228, person: 'tyene-sand' },
      { owner: 'areo-hotah', unit: 'chapter', at: 228, person: 'nymeria-sand' },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 228,
        person: 'arys-oakheart',
      },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 247,
        person: 'arianne-martell',
      },
      { owner: 'areo-hotah', unit: 'chapter', at: 247, person: 'gerold-dayne' },
      {
        owner: 'trystane-martell',
        unit: 'episode',
        at: 46,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'trystane-martell',
        unit: 'episode',
        at: 46,
        person: 'doran-martell',
      },
      { owner: 'trystane-martell', unit: 'episode', at: 46, person: 'bronn' },
      {
        owner: 'trystane-martell',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
      },
      { owner: 'obara-sand', unit: 'episode', at: 44, person: 'ellaria-sand' },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 44,
        person: 'oberyn-martell',
      },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 44,
        person: 'jaime-lannister',
      },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 44,
        person: 'myrcella-baratheon',
      },
      { owner: 'obara-sand', unit: 'episode', at: 44, person: 'doran-martell' },
      { owner: 'obara-sand', unit: 'episode', at: 46, person: 'areo-hotah' },
      { owner: 'obara-sand', unit: 'episode', at: 46, person: 'bronn' },
      { owner: 'obara-sand', unit: 'episode', at: 49, person: 'doran-martell' },
      {
        owner: 'obara-sand',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
      },
      { owner: 'obara-sand', unit: 'chapter', at: 228, person: 'areo-hotah' },
      {
        owner: 'obara-sand',
        unit: 'chapter',
        at: 228,
        person: 'oberyn-martell',
      },
      { owner: 'obara-sand', unit: 'chapter', at: 228, person: 'nymeria-sand' },
      { owner: 'obara-sand', unit: 'chapter', at: 228, person: 'tyene-sand' },
      {
        owner: 'nymeria-sand',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
      },
      {
        owner: 'nymeria-sand',
        unit: 'chapter',
        at: 228,
        person: 'oberyn-martell',
      },
      { owner: 'nymeria-sand', unit: 'chapter', at: 228, person: 'obara-sand' },
      { owner: 'nymeria-sand', unit: 'chapter', at: 228, person: 'tyene-sand' },
      {
        owner: 'nymeria-sand',
        unit: 'chapter',
        at: 228,
        person: 'cersei-lannister',
      },
      {
        owner: 'tyene-sand',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
      },
      { owner: 'tyene-sand', unit: 'chapter', at: 228, person: 'areo-hotah' },
      {
        owner: 'tyene-sand',
        unit: 'chapter',
        at: 228,
        person: 'oberyn-martell',
      },
      {
        owner: 'tyene-sand',
        unit: 'chapter',
        at: 228,
        person: 'myrcella-baratheon',
      },
      { owner: 'tyene-sand', unit: 'chapter', at: 228, person: 'nymeria-sand' },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 228,
        person: 'tyene-sand',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 239,
        person: 'arys-oakheart',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 239,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 239,
        person: 'areo-hotah',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 247,
        person: 'gerold-dayne',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 266,
        person: 'balon-swann',
      },
      {
        owner: 'gerold-dayne',
        unit: 'chapter',
        at: 247,
        person: 'arianne-martell',
      },
      {
        owner: 'gerold-dayne',
        unit: 'chapter',
        at: 247,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'gerold-dayne',
        unit: 'chapter',
        at: 247,
        person: 'arys-oakheart',
      },
      { owner: 'gerold-dayne', unit: 'chapter', at: 247, person: 'areo-hotah' },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 46,
        person: 'trystane-martell',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 46,
        person: 'obara-sand',
      },
      { owner: 'myrcella-baratheon', unit: 'episode', at: 46, person: 'bronn' },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 50,
        person: 'ellaria-sand',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 247,
        person: 'arianne-martell',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 247,
        person: 'arys-oakheart',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 247,
        person: 'gerold-dayne',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 266,
        person: 'doran-martell',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 239,
        person: 'arianne-martell',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 239,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 239,
        person: 'doran-martell',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 239,
        person: 'areo-hotah',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 247,
        person: 'gerold-dayne',
      },
      {
        owner: 'balon-swann',
        unit: 'chapter',
        at: 243,
        person: 'cersei-lannister',
      },
      {
        owner: 'balon-swann',
        unit: 'chapter',
        at: 243,
        person: 'doran-martell',
      },
      {
        owner: 'balon-swann',
        unit: 'chapter',
        at: 266,
        person: 'arys-oakheart',
      },
      {
        owner: 'balon-swann',
        unit: 'chapter',
        at: 266,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 42,
        person: 'myrcella-baratheon',
      },
      { owner: 'ellaria-sand', unit: 'episode', at: 44, person: 'obara-sand' },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 44,
        person: 'doran-martell',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 44,
        person: 'jaime-lannister',
      },
      { owner: 'ellaria-sand', unit: 'episode', at: 46, person: 'areo-hotah' },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 49,
        person: 'oberyn-martell',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 42,
        person: 'myrcella-baratheon',
      },
      { owner: 'jaime-lannister', unit: 'episode', at: 42, person: 'bronn' },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 46,
        person: 'trystane-martell',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 46,
        person: 'obara-sand',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 46,
        person: 'areo-hotah',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 49,
        person: 'ellaria-sand',
      },
      { owner: 'bronn', unit: 'episode', at: 42, person: 'myrcella-baratheon' },
      { owner: 'bronn', unit: 'episode', at: 46, person: 'trystane-martell' },
      { owner: 'bronn', unit: 'episode', at: 46, person: 'obara-sand' },
      { owner: 'bronn', unit: 'episode', at: 46, person: 'areo-hotah' },
      { owner: 'bronn', unit: 'chapter', at: 258, person: 'balman-byrch' },
      { owner: 'bronn', unit: 'chapter', at: 258, person: 'falyse-stokeworth' },
      {
        owner: 'lollys-stokeworth',
        unit: 'chapter',
        at: 258,
        person: 'falyse-stokeworth',
      },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        expect(people(owner, markIn(unit, at - 1))).not.toContain(person)
        expect(people(owner, markIn(unit, at))).toContain(person)
      },
    )

    it.each([
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 46,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 46,
        person: 'ellaria-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 49,
        person: 'jaime-lannister',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 49,
        person: 'trystane-martell',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 49,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 49,
        person: 'ellaria-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 50,
        person: 'ellaria-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 247,
        person: 'arianne-martell',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 247,
        person: 'areo-hotah',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 266,
        person: 'arianne-martell',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 266,
        person: 'myrcella-baratheon',
      },
      { owner: 'areo-hotah', unit: 'episode', at: 49, person: 'doran-martell' },
      {
        owner: 'areo-hotah',
        unit: 'episode',
        at: 49,
        person: 'jaime-lannister',
      },
      { owner: 'areo-hotah', unit: 'episode', at: 49, person: 'bronn' },
      { owner: 'areo-hotah', unit: 'episode', at: 49, person: 'ellaria-sand' },
      { owner: 'areo-hotah', unit: 'episode', at: 49, person: 'obara-sand' },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 247,
        person: 'doran-martell',
      },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 247,
        person: 'arys-oakheart',
      },
      {
        owner: 'trystane-martell',
        unit: 'episode',
        at: 49,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'trystane-martell',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
      },
      { owner: 'trystane-martell', unit: 'episode', at: 49, person: 'bronn' },
      {
        owner: 'trystane-martell',
        unit: 'episode',
        at: 49,
        person: 'jaime-lannister',
      },
      {
        owner: 'trystane-martell',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
      },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 46,
        person: 'myrcella-baratheon',
      },
      { owner: 'obara-sand', unit: 'episode', at: 46, person: 'ellaria-sand' },
      { owner: 'obara-sand', unit: 'episode', at: 47, person: 'bronn' },
      { owner: 'obara-sand', unit: 'episode', at: 49, person: 'ellaria-sand' },
      { owner: 'obara-sand', unit: 'episode', at: 49, person: 'areo-hotah' },
      { owner: 'obara-sand', unit: 'episode', at: 49, person: 'bronn' },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 239,
        person: 'doran-martell',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 239,
        person: 'tyene-sand',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 247,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 247,
        person: 'arys-oakheart',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 247,
        person: 'areo-hotah',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 247,
        person: 'doran-martell',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 266,
        person: 'doran-martell',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 266,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 266,
        person: 'gerold-dayne',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 266,
        person: 'arys-oakheart',
      },
      {
        owner: 'gerold-dayne',
        unit: 'chapter',
        at: 266,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'gerold-dayne',
        unit: 'chapter',
        at: 266,
        person: 'arianne-martell',
      },
      { owner: 'gerold-dayne', unit: 'chapter', at: 266, person: 'areo-hotah' },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 47,
        person: 'jaime-lannister',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 49,
        person: 'trystane-martell',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 49,
        person: 'jaime-lannister',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 50,
        person: 'jaime-lannister',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 50,
        person: 'trystane-martell',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 50,
        person: 'doran-martell',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 266,
        person: 'gerold-dayne',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 266,
        person: 'arianne-martell',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 247,
        person: 'arianne-martell',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 247,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 247,
        person: 'areo-hotah',
      },
      {
        owner: 'balon-swann',
        unit: 'chapter',
        at: 243,
        person: 'gregor-clegane',
      },
      {
        owner: 'balon-swann',
        unit: 'chapter',
        at: 266,
        person: 'doran-martell',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 44,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 46,
        person: 'myrcella-baratheon',
      },
      { owner: 'ellaria-sand', unit: 'episode', at: 46, person: 'obara-sand' },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 49,
        person: 'jaime-lannister',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 49,
        person: 'myrcella-baratheon',
      },
      { owner: 'ellaria-sand', unit: 'episode', at: 49, person: 'obara-sand' },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 41,
        person: 'cersei-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 42,
        person: 'cersei-lannister',
      },
      { owner: 'jaime-lannister', unit: 'episode', at: 44, person: 'bronn' },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 44,
        person: 'tyrion-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 46,
        person: 'myrcella-baratheon',
      },
      { owner: 'jaime-lannister', unit: 'episode', at: 46, person: 'bronn' },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 47,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 49,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 49,
        person: 'trystane-martell',
      },
      { owner: 'jaime-lannister', unit: 'episode', at: 49, person: 'bronn' },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 50,
        person: 'ellaria-sand',
      },
      { owner: 'bronn', unit: 'episode', at: 42, person: 'jaime-lannister' },
      { owner: 'bronn', unit: 'episode', at: 42, person: 'cersei-lannister' },
      { owner: 'bronn', unit: 'episode', at: 42, person: 'tyrion-lannister' },
      { owner: 'bronn', unit: 'episode', at: 46, person: 'jaime-lannister' },
      { owner: 'bronn', unit: 'episode', at: 46, person: 'myrcella-baratheon' },
      { owner: 'bronn', unit: 'episode', at: 47, person: 'obara-sand' },
      { owner: 'bronn', unit: 'episode', at: 49, person: 'areo-hotah' },
      { owner: 'bronn', unit: 'episode', at: 49, person: 'trystane-martell' },
      { owner: 'bronn', unit: 'episode', at: 49, person: 'jaime-lannister' },
      { owner: 'bronn', unit: 'chapter', at: 242, person: 'lollys-stokeworth' },
      { owner: 'bronn', unit: 'chapter', at: 242, person: 'cersei-lannister' },
      { owner: 'bronn', unit: 'chapter', at: 242, person: 'tyrion-lannister' },
      { owner: 'bronn', unit: 'chapter', at: 258, person: 'cersei-lannister' },
      { owner: 'bronn', unit: 'chapter', at: 262, person: 'lollys-stokeworth' },
      { owner: 'bronn', unit: 'chapter', at: 262, person: 'cersei-lannister' },
      { owner: 'lollys-stokeworth', unit: 'chapter', at: 242, person: 'bronn' },
      {
        owner: 'lollys-stokeworth',
        unit: 'chapter',
        at: 242,
        person: 'tyrion-lannister',
      },
      { owner: 'lollys-stokeworth', unit: 'chapter', at: 262, person: 'bronn' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toBeDefined()
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    // An arrest or a cell, told on a card that changes at its pin: the
    // show's Water Gardens (46), the books' Spear Tower (228) and the
    // Greenblood (247).
    it.each([
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
      },
      { owner: 'areo-hotah', unit: 'episode', at: 46, person: 'bronn' },
      { owner: 'areo-hotah', unit: 'episode', at: 46, person: 'ellaria-sand' },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 46,
        person: 'areo-hotah',
      },
      { owner: 'bronn', unit: 'episode', at: 46, person: 'areo-hotah' },
      { owner: 'bronn', unit: 'episode', at: 46, person: 'jaime-lannister' },
      { owner: 'ellaria-sand', unit: 'episode', at: 46, person: 'areo-hotah' },
      { owner: 'obara-sand', unit: 'episode', at: 46, person: 'areo-hotah' },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'obara-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'nymeria-sand',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'tyene-sand',
      },
      { owner: 'areo-hotah', unit: 'chapter', at: 228, person: 'obara-sand' },
      { owner: 'areo-hotah', unit: 'chapter', at: 228, person: 'nymeria-sand' },
      {
        owner: 'nymeria-sand',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
      },
      {
        owner: 'tyene-sand',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
      },
      {
        owner: 'obara-sand',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
      },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 247,
        person: 'arianne-martell',
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 247,
        person: 'arianne-martell',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 247,
        person: 'areo-hotah',
      },
    ] as const)(
      'holds $person on $owner’s $unit card from $at',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toMatch(heldWords[locale])
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    // The show frees Bronn, Ellaria and the Sand Snakes at 49; the books
    // free the Sand Snakes only in A Dance with Dragons (310).
    it.each([
      { owner: 'areo-hotah', unit: 'episode', at: 49, person: 'bronn' },
      { owner: 'jaime-lannister', unit: 'episode', at: 49, person: 'bronn' },
      { owner: 'bronn', unit: 'episode', at: 49, person: 'jaime-lannister' },
      { owner: 'trystane-martell', unit: 'episode', at: 49, person: 'bronn' },
      { owner: 'obara-sand', unit: 'episode', at: 49, person: 'doran-martell' },
      { owner: 'doran-martell', unit: 'episode', at: 49, person: 'obara-sand' },
      { owner: 'obara-sand', unit: 'episode', at: 49, person: 'bronn' },
    ] as const)(
      'frees $person on $owner’s $unit card at $at',
      ({ owner, unit, at, person }) => {
        expect(said(owner, person, markIn(unit, at - 1)) ?? '').not.toMatch(
          freedWords[locale],
        )
        expect(said(owner, person, markIn(unit, at))).toMatch(
          freedWords[locale],
        )
      },
    )

    it.each([
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'trystane-martell',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 50,
        person: 'jaime-lannister',
      },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 247,
        person: 'arys-oakheart',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 247,
        person: 'arys-oakheart',
      },
      {
        owner: 'gerold-dayne',
        unit: 'chapter',
        at: 247,
        person: 'arys-oakheart',
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 247,
        person: 'arys-oakheart',
      },
      {
        owner: 'arys-oakheart',
        unit: 'chapter',
        at: 247,
        person: 'areo-hotah',
      },
      {
        owner: 'balon-swann',
        unit: 'chapter',
        at: 266,
        person: 'arys-oakheart',
      },
      {
        owner: 'arianne-martell',
        unit: 'chapter',
        at: 266,
        person: 'arys-oakheart',
      },
    ] as const)(
      'tells a death on $owner’s $unit card for $person at $at',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toMatch(deathWords[locale])
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    // Trystane's card is retyped at his death, "The Red Woman" (51), on
    // Myrcella's last page (#2718, thronesOlderStaleSouth.test.ts).
    it('keeps the cards Myrcella dies with in the show and Arys in the books', () => {
      expect(
        projected(
          'myrcella-baratheon',
          ep(archive.series.episodeCeiling),
          locale,
        ),
      ).toStrictEqual(projected('myrcella-baratheon', ep(51), locale))
      expect(people('myrcella-baratheon', ep(51))).toStrictEqual(
        people('myrcella-baratheon', ep(50)),
      )
      expect(
        projected('arys-oakheart', ch(archive.series.chapterCeiling), locale),
      ).toStrictEqual(projected('arys-oakheart', ch(247), locale))
    })

    it.each([
      'arianne-martell',
      'arys-oakheart',
      'balon-swann',
      'gerold-dayne',
      'lollys-stokeworth',
      'nymeria-sand',
      // Tyene Sand's show cards open in season 7 (#2599):
      // `thronesTyeneShow.test.ts` pins them.
    ])('keeps %s off show pages', (owner) => {
      expect(
        projected(owner, ep(archive.series.episodeCeiling), locale),
      ).toStrictEqual([])
    })

    it('keeps the show’s Trystane off book pages', () => {
      expect(
        projected(
          'trystane-martell',
          ch(archive.series.chapterCeiling),
          locale,
        ),
      ).toStrictEqual([])
    })

    // A one-medium card read at its snapshot's own ordering number in the
    // other medium, inside the window before that medium's next snapshot:
    // a reader there sees no card for the person, or other words.
    it.each([
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 44,
        person: 'ellaria-sand',
        other: 239,
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 46,
        person: 'myrcella-baratheon',
        other: 247,
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 49,
        person: 'myrcella-baratheon',
        other: 310,
      },
      {
        owner: 'doran-martell',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
        other: 344,
      },
      {
        owner: 'areo-hotah',
        unit: 'episode',
        at: 46,
        person: 'doran-martell',
        other: 247,
      },
      {
        owner: 'areo-hotah',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
        other: 310,
      },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 44,
        person: 'doran-martell',
        other: 239,
      },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 46,
        person: 'areo-hotah',
        other: 247,
      },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 47,
        person: 'bronn',
        other: 266,
      },
      {
        owner: 'obara-sand',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
        other: 310,
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
        other: 247,
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 47,
        person: 'jaime-lannister',
        other: 266,
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
        other: 310,
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'episode',
        at: 50,
        person: 'jaime-lannister',
        other: 344,
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 42,
        person: 'myrcella-baratheon',
        other: 228,
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 44,
        person: 'doran-martell',
        other: 239,
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 46,
        person: 'areo-hotah',
        other: 247,
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
        other: 310,
      },
      {
        owner: 'ellaria-sand',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
        other: 344,
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 41,
        person: 'cersei-lannister',
        other: 229,
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 42,
        person: 'myrcella-baratheon',
        other: 242,
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 44,
        person: 'bronn',
        other: 239,
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 46,
        person: 'myrcella-baratheon',
        other: 247,
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 47,
        person: 'myrcella-baratheon',
        other: 266,
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 49,
        person: 'doran-martell',
        other: 310,
      },
      {
        owner: 'jaime-lannister',
        unit: 'episode',
        at: 50,
        person: 'myrcella-baratheon',
        other: 344,
      },
      {
        owner: 'bronn',
        unit: 'episode',
        at: 42,
        person: 'jaime-lannister',
        other: 242,
      },
      {
        owner: 'bronn',
        unit: 'episode',
        at: 46,
        person: 'jaime-lannister',
        other: 247,
      },
      {
        owner: 'bronn',
        unit: 'episode',
        at: 47,
        person: 'obara-sand',
        other: 266,
      },
      {
        owner: 'bronn',
        unit: 'episode',
        at: 49,
        person: 'jaime-lannister',
        other: 310,
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 228,
        person: 'obara-sand',
        other: 44,
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 247,
        person: 'myrcella-baratheon',
        other: 46,
      },
      {
        owner: 'doran-martell',
        unit: 'chapter',
        at: 266,
        person: 'myrcella-baratheon',
        other: 49,
      },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
        other: 46,
      },
      {
        owner: 'areo-hotah',
        unit: 'chapter',
        at: 247,
        person: 'doran-martell',
        other: 46,
      },
      {
        owner: 'obara-sand',
        unit: 'chapter',
        at: 228,
        person: 'doran-martell',
        other: 44,
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 247,
        person: 'arianne-martell',
        other: 46,
      },
      {
        owner: 'myrcella-baratheon',
        unit: 'chapter',
        at: 266,
        person: 'doran-martell',
        other: 49,
      },
      {
        owner: 'bronn',
        unit: 'chapter',
        at: 242,
        person: 'cersei-lannister',
        other: 42,
      },
      {
        owner: 'bronn',
        unit: 'chapter',
        at: 258,
        person: 'cersei-lannister',
        other: 44,
      },
      {
        owner: 'bronn',
        unit: 'chapter',
        at: 262,
        person: 'cersei-lannister',
        other: 44,
      },
    ] as const)(
      'keeps $owner’s $unit $at card for $person out of the other medium at $other',
      ({ owner, unit, at, other, person }) => {
        const otherMark = unit === 'episode' ? ch(other) : ep(other)
        const card = wordsOf([owner, person], markIn(unit, at), locale)

        expect(card).toBeDefined()
        expect(wordsOf([owner, person], otherMark, locale)?.summary).not.toBe(
          card?.summary,
        )
      },
    )

    it('leaves the Sand Snakes in the Spear Tower for a book reader at 271', () => {
      for (const owner of ['obara-sand', 'nymeria-sand', 'tyene-sand']) {
        const card = said(owner, 'doran-martell', ch(271))

        expect(card, owner).toMatch(heldWords[locale])
        expect(card, owner).not.toMatch(freedWords[locale])
      }
    })

    it('keeps Myrcella in Dorne and alive for a book reader at 271', () => {
      const home = { en: /\b(?:home|sails?)\b/u, it: /(?:a casa\b|salpa)/u }

      for (const owner of [
        'doran-martell',
        'arianne-martell',
        'gerold-dayne',
      ]) {
        const card = said(owner, 'myrcella-baratheon', ch(271))

        expect(card, owner).toBeDefined()
        expect(card, owner).not.toMatch(home[locale])
        expect(card, owner).not.toMatch(deathWords[locale])
      }
    })

    it('tells the poisoned kiss only in the show', () => {
      const poison = { en: /\bpoison/u, it: /avvelenat/u }

      expect(said('doran-martell', 'myrcella-baratheon', ep(50))).toMatch(
        poison[locale],
      )
      expect(said('ellaria-sand', 'myrcella-baratheon', ep(50))).toMatch(
        poison[locale],
      )
      expect(people('ellaria-sand', ch(271))).not.toContain(
        'myrcella-baratheon',
      )
    })

    it('calls Cersei the king’s mother in the show and queen regent in the books', () => {
      const regent = locale === 'it' ? 'Regina reggente' : 'Queen regent'
      const mother = locale === 'it' ? 'Madre del re' : 'King’s mother'
      const type = (bookmark: Bookmark): string | undefined =>
        wordsOf(['bronn', 'cersei-lannister'], bookmark, locale)?.type

      expect(type(ep(42))).toBe(mother)
      expect(type(ch(242))).toBe(regent)
      expect(said('nymeria-sand', 'cersei-lannister', ch(228))).not.toMatch(
        locale === 'it' ? /reggente/u : /\bregent\b/u,
      )
    })

    it('marries Bronn to Lollys in the books at 242, not before', () => {
      const wife = locale === 'it' ? 'Moglie' : 'Wife'
      const type = (bookmark: Bookmark): string | undefined =>
        wordsOf(['bronn', 'lollys-stokeworth'], bookmark, locale)?.type

      expect(type(ch(241))).not.toBe(wife)
      expect(type(ch(242))).toBe(wife)
      expect(people('bronn', ep(archive.series.episodeCeiling))).not.toContain(
        'lollys-stokeworth',
      )
    })
  },
)

// Stage 5's Wall (#1861): Jon's command, Stannis's household and march,
// Hardhome and the mutiny in the show (41 to 50); Sam's voyage to Oldtown
// in the books (231 to 271). Jon's command, Hardhome, Shireen and the
// mutiny are A Dance with Dragons' in the books, so every entry here is
// one medium's.
describe.each(LOCALES)(
  'Game of Thrones stage-5 Wall revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const typeOf = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.type
    const deathWords = {
      en: /\b(?:died|dies|dead|death|kills|burned|burns|beheads?|beheaded|hanged|hangs)\b/u,
      it: /(?:mort[aoie]|muor[ei]|uccid|brucia|decapit|impicca)/u,
    }
    const stabWords = { en: /\bstab/u, it: /pugnal/u }
    const deadWords = {
      en: /\b(?:died|dies|dead|death|killed|kills)\b/u,
      it: /(?:mort[aoie]|muor[ei]|uccis[aoie]|uccid)/u,
    }
    const danceWords = {
      en: /\b(?:Hardhome|stabs?|stabbed|mutiny|Shireen)\b/u,
      it: /(?:Aspra Dimora|pugnal|ammutin|Shireen)/u,
    }

    it.each([
      { owner: 'olly', unit: 'episode', at: 43, person: 'jon-snow' },
      { owner: 'olly', unit: 'episode', at: 43, person: 'janos-slynt' },
      { owner: 'olly', unit: 'episode', at: 48, person: 'samwell-tarly' },
      { owner: 'olly', unit: 'episode', at: 48, person: 'tormund' },
      { owner: 'olly', unit: 'episode', at: 50, person: 'alliser-thorne' },
      { owner: 'denys-mallister', unit: 'episode', at: 42, person: 'jon-snow' },
      {
        owner: 'denys-mallister',
        unit: 'episode',
        at: 42,
        person: 'alliser-thorne',
      },
      { owner: 'denys-mallister', unit: 'episode', at: 42, person: 'aemon' },
      { owner: 'xhondo', unit: 'chapter', at: 252, person: 'samwell-tarly' },
      { owner: 'xhondo', unit: 'chapter', at: 261, person: 'aemon' },
      { owner: 'xhondo', unit: 'chapter', at: 261, person: 'gilly' },
      { owner: 'pate', unit: 'chapter', at: 271, person: 'alleras' },
      { owner: 'marwyn', unit: 'chapter', at: 271, person: 'samwell-tarly' },
      { owner: 'marwyn', unit: 'chapter', at: 271, person: 'alleras' },
      { owner: 'marwyn', unit: 'chapter', at: 271, person: 'aemon' },
      {
        owner: 'marwyn',
        unit: 'chapter',
        at: 271,
        person: 'daenerys-targaryen',
      },
      { owner: 'alleras', unit: 'chapter', at: 271, person: 'samwell-tarly' },
      { owner: 'alleras', unit: 'chapter', at: 271, person: 'marwyn' },
      { owner: 'alleras', unit: 'chapter', at: 271, person: 'pate' },
      { owner: 'jon-snow', unit: 'episode', at: 42, person: 'samwell-tarly' },
      { owner: 'jon-snow', unit: 'episode', at: 42, person: 'aemon' },
      { owner: 'jon-snow', unit: 'episode', at: 42, person: 'alliser-thorne' },
      { owner: 'jon-snow', unit: 'episode', at: 43, person: 'janos-slynt' },
      { owner: 'jon-snow', unit: 'episode', at: 43, person: 'olly' },
      { owner: 'jon-snow', unit: 'episode', at: 43, person: 'davos-seaworth' },
      { owner: 'jon-snow', unit: 'episode', at: 44, person: 'melisandre' },
      { owner: 'jon-snow', unit: 'episode', at: 44, person: 'samwell-tarly' },
      { owner: 'jon-snow', unit: 'episode', at: 45, person: 'aemon' },
      { owner: 'jon-snow', unit: 'episode', at: 45, person: 'tormund' },
      { owner: 'jon-snow', unit: 'episode', at: 45, person: 'eddison-tollett' },
      { owner: 'jon-snow', unit: 'episode', at: 47, person: 'alliser-thorne' },
      { owner: 'jon-snow', unit: 'episode', at: 50, person: 'olly' },
      { owner: 'jon-snow', unit: 'episode', at: 50, person: 'davos-seaworth' },
      { owner: 'jon-snow', unit: 'episode', at: 50, person: 'melisandre' },
      { owner: 'jon-snow', unit: 'chapter', at: 231, person: 'aemon' },
      { owner: 'jon-snow', unit: 'chapter', at: 231, person: 'gilly' },
      { owner: 'jon-snow', unit: 'chapter', at: 231, person: 'melisandre' },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 42,
        person: 'shireen-baratheon',
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 45,
        person: 'stannis-baratheon',
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 47,
        person: 'alliser-thorne',
      },
      { owner: 'samwell-tarly', unit: 'episode', at: 48, person: 'olly' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 231, person: 'dareon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 252, person: 'xhondo' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 271, person: 'alleras' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 271, person: 'marwyn' },
      { owner: 'aemon', unit: 'episode', at: 45, person: 'daenerys-targaryen' },
      { owner: 'aemon', unit: 'episode', at: 47, person: 'gilly' },
      { owner: 'aemon', unit: 'chapter', at: 231, person: 'gilly' },
      {
        owner: 'aemon',
        unit: 'chapter',
        at: 261,
        person: 'daenerys-targaryen',
      },
      { owner: 'aemon', unit: 'chapter', at: 261, person: 'xhondo' },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 47,
        person: 'samwell-tarly',
      },
      { owner: 'alliser-thorne', unit: 'episode', at: 50, person: 'olly' },
      { owner: 'janos-slynt', unit: 'episode', at: 43, person: 'olly' },
      {
        owner: 'janos-slynt',
        unit: 'episode',
        at: 43,
        person: 'stannis-baratheon',
      },
      { owner: 'dareon', unit: 'chapter', at: 241, person: 'samwell-tarly' },
      { owner: 'dareon', unit: 'chapter', at: 241, person: 'gilly' },
      { owner: 'dareon', unit: 'chapter', at: 241, person: 'aemon' },
      { owner: 'dareon', unit: 'chapter', at: 260, person: 'arya-stark' },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 44,
        person: 'selyse-baratheon',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 45,
        person: 'samwell-tarly',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 49,
        person: 'jon-snow',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 50,
        person: 'brienne-of-tarth',
      },
      { owner: 'selyse-baratheon', unit: 'episode', at: 42, person: 'gilly' },
      { owner: 'shireen-baratheon', unit: 'episode', at: 42, person: 'gilly' },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 49,
        person: 'melisandre',
      },
      { owner: 'melisandre', unit: 'episode', at: 41, person: 'mance-rayder' },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 44,
        person: 'selyse-baratheon',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
      },
      { owner: 'melisandre', unit: 'chapter', at: 231, person: 'mance-rayder' },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
      },
      { owner: 'gilly', unit: 'episode', at: 42, person: 'shireen-baratheon' },
      { owner: 'gilly', unit: 'episode', at: 42, person: 'selyse-baratheon' },
      { owner: 'gilly', unit: 'chapter', at: 231, person: 'jon-snow' },
      { owner: 'gilly', unit: 'chapter', at: 231, person: 'aemon' },
      { owner: 'gilly', unit: 'chapter', at: 241, person: 'dareon' },
      { owner: 'mance-rayder', unit: 'episode', at: 41, person: 'melisandre' },
      { owner: 'mance-rayder', unit: 'chapter', at: 231, person: 'melisandre' },
      { owner: 'othell-yarwyck', unit: 'episode', at: 50, person: 'olly' },
      { owner: 'eddison-tollett', unit: 'episode', at: 48, person: 'tormund' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        expect(people(owner, markIn(unit, at - 1))).not.toContain(person)
        expect(people(owner, markIn(unit, at))).toContain(person)
      },
    )

    it.each([
      { owner: 'olly', unit: 'episode', at: 48, person: 'jon-snow' },
      { owner: 'olly', unit: 'episode', at: 50, person: 'jon-snow' },
      { owner: 'denys-mallister', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'denys-mallister', unit: 'episode', at: 50, person: 'jon-snow' },
      { owner: 'xhondo', unit: 'chapter', at: 261, person: 'samwell-tarly' },
      { owner: 'jon-snow', unit: 'episode', at: 41, person: 'mance-rayder' },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 41,
        person: 'stannis-baratheon',
      },
      { owner: 'jon-snow', unit: 'episode', at: 41, person: 'melisandre' },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 42,
        person: 'stannis-baratheon',
      },
      { owner: 'jon-snow', unit: 'episode', at: 43, person: 'alliser-thorne' },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 43,
        person: 'stannis-baratheon',
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 45,
        person: 'stannis-baratheon',
      },
      { owner: 'jon-snow', unit: 'episode', at: 47, person: 'samwell-tarly' },
      { owner: 'jon-snow', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'jon-snow', unit: 'episode', at: 47, person: 'tormund' },
      { owner: 'jon-snow', unit: 'episode', at: 48, person: 'tormund' },
      { owner: 'jon-snow', unit: 'episode', at: 48, person: 'eddison-tollett' },
      { owner: 'jon-snow', unit: 'episode', at: 49, person: 'alliser-thorne' },
      { owner: 'jon-snow', unit: 'episode', at: 49, person: 'samwell-tarly' },
      { owner: 'jon-snow', unit: 'episode', at: 50, person: 'alliser-thorne' },
      { owner: 'jon-snow', unit: 'episode', at: 50, person: 'samwell-tarly' },
      { owner: 'jon-snow', unit: 'chapter', at: 231, person: 'samwell-tarly' },
      {
        owner: 'jon-snow',
        unit: 'chapter',
        at: 231,
        person: 'stannis-baratheon',
      },
      { owner: 'jon-snow', unit: 'chapter', at: 241, person: 'gilly' },
      { owner: 'jon-snow', unit: 'chapter', at: 261, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'episode', at: 42, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'episode', at: 44, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'episode', at: 45, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'episode', at: 45, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'episode', at: 47, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'episode', at: 47, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'episode', at: 49, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'episode', at: 50, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'episode', at: 50, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 231, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 231, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 231, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 241, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 241, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 241, person: 'dareon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 241, person: 'jon-snow' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 252, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 252, person: 'dareon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 260, person: 'dareon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 261, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 261, person: 'gilly' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 261, person: 'xhondo' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 271, person: 'gilly' },
      { owner: 'aemon', unit: 'episode', at: 42, person: 'jon-snow' },
      { owner: 'aemon', unit: 'episode', at: 42, person: 'alliser-thorne' },
      { owner: 'aemon', unit: 'episode', at: 42, person: 'samwell-tarly' },
      { owner: 'aemon', unit: 'episode', at: 45, person: 'jon-snow' },
      { owner: 'aemon', unit: 'episode', at: 47, person: 'samwell-tarly' },
      { owner: 'aemon', unit: 'chapter', at: 231, person: 'jon-snow' },
      { owner: 'aemon', unit: 'chapter', at: 231, person: 'samwell-tarly' },
      { owner: 'aemon', unit: 'chapter', at: 241, person: 'gilly' },
      { owner: 'aemon', unit: 'chapter', at: 252, person: 'samwell-tarly' },
      { owner: 'alliser-thorne', unit: 'episode', at: 42, person: 'jon-snow' },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 42,
        person: 'janos-slynt',
      },
      { owner: 'alliser-thorne', unit: 'episode', at: 42, person: 'aemon' },
      { owner: 'alliser-thorne', unit: 'episode', at: 43, person: 'jon-snow' },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 43,
        person: 'janos-slynt',
      },
      { owner: 'alliser-thorne', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'alliser-thorne', unit: 'episode', at: 49, person: 'jon-snow' },
      { owner: 'alliser-thorne', unit: 'episode', at: 49, person: 'tormund' },
      { owner: 'alliser-thorne', unit: 'episode', at: 50, person: 'jon-snow' },
      {
        owner: 'janos-slynt',
        unit: 'episode',
        at: 42,
        person: 'alliser-thorne',
      },
      { owner: 'janos-slynt', unit: 'episode', at: 42, person: 'jon-snow' },
      { owner: 'janos-slynt', unit: 'episode', at: 43, person: 'jon-snow' },
      {
        owner: 'janos-slynt',
        unit: 'episode',
        at: 43,
        person: 'alliser-thorne',
      },
      { owner: 'dareon', unit: 'chapter', at: 252, person: 'samwell-tarly' },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 41,
        person: 'mance-rayder',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 41,
        person: 'jon-snow',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 41,
        person: 'melisandre',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 42,
        person: 'jon-snow',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 43,
        person: 'jon-snow',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 44,
        person: 'shireen-baratheon',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 44,
        person: 'melisandre',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 45,
        person: 'davos-seaworth',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 47,
        person: 'davos-seaworth',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 47,
        person: 'melisandre',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 49,
        person: 'selyse-baratheon',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 49,
        person: 'melisandre',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 49,
        person: 'davos-seaworth',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 50,
        person: 'selyse-baratheon',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 50,
        person: 'melisandre',
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 42,
        person: 'shireen-baratheon',
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 44,
        person: 'stannis-baratheon',
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 44,
        person: 'melisandre',
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 49,
        person: 'stannis-baratheon',
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 49,
        person: 'melisandre',
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 42,
        person: 'selyse-baratheon',
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 44,
        person: 'stannis-baratheon',
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 49,
        person: 'stannis-baratheon',
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 49,
        person: 'selyse-baratheon',
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 49,
        person: 'davos-seaworth',
      },
      { owner: 'melisandre', unit: 'episode', at: 41, person: 'jon-snow' },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 44,
        person: 'stannis-baratheon',
      },
      { owner: 'melisandre', unit: 'episode', at: 44, person: 'jon-snow' },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 47,
        person: 'stannis-baratheon',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 49,
        person: 'stannis-baratheon',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 50,
        person: 'davos-seaworth',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 50,
        person: 'selyse-baratheon',
      },
      { owner: 'melisandre', unit: 'episode', at: 50, person: 'jon-snow' },
      { owner: 'melisandre', unit: 'chapter', at: 231, person: 'jon-snow' },
      { owner: 'melisandre', unit: 'chapter', at: 231, person: 'aemon' },
      { owner: 'melisandre', unit: 'chapter', at: 261, person: 'aemon' },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 41,
        person: 'mance-rayder',
      },
      { owner: 'davos-seaworth', unit: 'episode', at: 43, person: 'jon-snow' },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 45,
        person: 'stannis-baratheon',
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 47,
        person: 'stannis-baratheon',
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 49,
        person: 'stannis-baratheon',
      },
      { owner: 'davos-seaworth', unit: 'episode', at: 50, person: 'jon-snow' },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 50,
        person: 'melisandre',
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
      },
      { owner: 'gilly', unit: 'episode', at: 47, person: 'samwell-tarly' },
      { owner: 'gilly', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'gilly', unit: 'episode', at: 50, person: 'samwell-tarly' },
      { owner: 'gilly', unit: 'chapter', at: 231, person: 'samwell-tarly' },
      { owner: 'gilly', unit: 'chapter', at: 241, person: 'jon-snow' },
      { owner: 'gilly', unit: 'chapter', at: 241, person: 'mance-rayder' },
      { owner: 'gilly', unit: 'chapter', at: 252, person: 'dareon' },
      { owner: 'gilly', unit: 'chapter', at: 252, person: 'aemon' },
      { owner: 'gilly', unit: 'chapter', at: 260, person: 'dareon' },
      { owner: 'gilly', unit: 'chapter', at: 261, person: 'samwell-tarly' },
      { owner: 'gilly', unit: 'chapter', at: 261, person: 'aemon' },
      { owner: 'gilly', unit: 'chapter', at: 271, person: 'samwell-tarly' },
      { owner: 'tormund', unit: 'episode', at: 41, person: 'mance-rayder' },
      { owner: 'tormund', unit: 'episode', at: 45, person: 'jon-snow' },
      { owner: 'tormund', unit: 'episode', at: 48, person: 'jon-snow' },
      { owner: 'tormund', unit: 'episode', at: 49, person: 'alliser-thorne' },
      { owner: 'tormund', unit: 'episode', at: 50, person: 'jon-snow' },
      { owner: 'mance-rayder', unit: 'episode', at: 41, person: 'jon-snow' },
      {
        owner: 'mance-rayder',
        unit: 'episode',
        at: 41,
        person: 'stannis-baratheon',
      },
      { owner: 'mance-rayder', unit: 'chapter', at: 241, person: 'gilly' },
      { owner: 'othell-yarwyck', unit: 'episode', at: 50, person: 'jon-snow' },
      {
        owner: 'othell-yarwyck',
        unit: 'episode',
        at: 50,
        person: 'alliser-thorne',
      },
      { owner: 'eddison-tollett', unit: 'episode', at: 45, person: 'jon-snow' },
      { owner: 'eddison-tollett', unit: 'episode', at: 48, person: 'jon-snow' },
      { owner: 'eddison-tollett', unit: 'episode', at: 50, person: 'jon-snow' },
      {
        owner: 'ghost-direwolf',
        unit: 'episode',
        at: 47,
        person: 'samwell-tarly',
      },
      { owner: 'ghost-direwolf', unit: 'episode', at: 50, person: 'jon-snow' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toBeDefined()
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    // Mance burns (41), Janos is beheaded (43), Aemon dies (47 in the show,
    // 261 in the books), Shireen burns (49), Selyse hangs (50) and Dareon is
    // found in a canal (260): each told on a card that changes at its pin.
    it.each([
      { owner: 'jon-snow', unit: 'episode', at: 41, person: 'mance-rayder' },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 41,
        person: 'mance-rayder',
      },
      { owner: 'melisandre', unit: 'episode', at: 41, person: 'mance-rayder' },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 41,
        person: 'mance-rayder',
      },
      { owner: 'tormund', unit: 'episode', at: 41, person: 'mance-rayder' },
      { owner: 'jon-snow', unit: 'episode', at: 43, person: 'janos-slynt' },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 43,
        person: 'janos-slynt',
      },
      { owner: 'olly', unit: 'episode', at: 43, person: 'janos-slynt' },
      { owner: 'jon-snow', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'gilly', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'alliser-thorne', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'denys-mallister', unit: 'episode', at: 47, person: 'aemon' },
      { owner: 'jon-snow', unit: 'chapter', at: 261, person: 'aemon' },
      { owner: 'samwell-tarly', unit: 'chapter', at: 261, person: 'aemon' },
      { owner: 'gilly', unit: 'chapter', at: 261, person: 'aemon' },
      { owner: 'melisandre', unit: 'chapter', at: 261, person: 'aemon' },
      { owner: 'xhondo', unit: 'chapter', at: 261, person: 'aemon' },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 50,
        person: 'selyse-baratheon',
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 50,
        person: 'selyse-baratheon',
      },
      { owner: 'samwell-tarly', unit: 'chapter', at: 260, person: 'dareon' },
      { owner: 'gilly', unit: 'chapter', at: 260, person: 'dareon' },
    ] as const)(
      'tells a death on $owner’s $unit card for $person at $at',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toMatch(deathWords[locale])
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    // "Mother's Mercy" (50) leaves Jon stabbed in the snow and cuts away as
    // Brienne swings at Stannis: no card tells either dead.
    it.each([
      'alliser-thorne',
      'olly',
      'samwell-tarly',
      'davos-seaworth',
      'tormund',
      'othell-yarwyck',
      'eddison-tollett',
      'ghost-direwolf',
      'melisandre',
      'denys-mallister',
    ])('tells Jon stabbed on %s’s card at 50, and no more', (owner) => {
      const card = said(owner, 'jon-snow', ep(50))

      expect(card).toMatch(stabWords[locale])
      expect(card).not.toMatch(deadWords[locale])
      expect(said(owner, 'jon-snow', ep(49)) ?? '').not.toMatch(
        stabWords[locale],
      )
    })

    it('tells no reader at 50 that Stannis is dead', () => {
      for (const owner of [
        'brienne-of-tarth',
        'davos-seaworth',
        'melisandre',
      ]) {
        expect(said(owner, 'stannis-baratheon', ep(50)) ?? '').not.toMatch(
          deadWords[locale],
        )
      }

      expect(said('stannis-baratheon', 'brienne-of-tarth', ep(50))).toMatch(
        locale === 'it' ? /cala la spada/u : /swings her sword/u,
      )
    })

    it('keeps the cards the Wall’s dead die with', () => {
      // Janos's and Aemon's last show pages are the ones that name Jon as
      // the Lord Commander he was until "Oathbreaker" (53, #2716).
      const keeps = [
        ['mance-rayder', 'episode', 41],
        // Stannis's card is retyped at his death (#2718).
        ['janos-slynt', 'episode', 53],
        ['aemon', 'episode', 53],
        ['aemon', 'chapter', 261],
        ['shireen-baratheon', 'episode', 49],
        ['selyse-baratheon', 'episode', 49],
        ['stannis-baratheon', 'episode', 50],
        ['dareon', 'chapter', 260],
        ['pate', 'chapter', 271],
      ] as const
      for (const [owner, unit, at] of keeps) {
        const ceiling =
          unit === 'episode' ?
            archive.series.episodeCeiling
          : archive.series.chapterCeiling

        expect(projected(owner, markIn(unit, ceiling), locale)).toStrictEqual(
          projected(owner, markIn(unit, at), locale),
        )
      }
    })

    it.each(['xhondo', 'pate', 'marwyn', 'alleras'])(
      'keeps %s off show pages',
      (owner) => {
        expect(
          projected(owner, ep(archive.series.episodeCeiling), locale),
        ).toStrictEqual([])
      },
    )

    it.each(['olly', 'denys-mallister'])('keeps %s off book pages', (owner) => {
      expect(
        projected(owner, ch(archive.series.chapterCeiling), locale),
      ).toStrictEqual([])
    })

    // A one-medium card read at its snapshot's own ordering number in the
    // other medium: a reader there sees no card for the person, or other
    // words.
    it.each([
      {
        owner: 'olly',
        unit: 'episode',
        at: 43,
        person: 'jon-snow',
        other: 279,
      },
      {
        owner: 'olly',
        unit: 'episode',
        at: 43,
        person: 'janos-slynt',
        other: 279,
      },
      {
        owner: 'olly',
        unit: 'episode',
        at: 48,
        person: 'samwell-tarly',
        other: 341,
      },
      { owner: 'olly', unit: 'episode', at: 48, person: 'tormund', other: 341 },
      {
        owner: 'olly',
        unit: 'episode',
        at: 48,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'olly',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'olly',
        unit: 'episode',
        at: 50,
        person: 'alliser-thorne',
        other: 341,
      },
      {
        owner: 'denys-mallister',
        unit: 'episode',
        at: 42,
        person: 'jon-snow',
        other: 222,
      },
      {
        owner: 'denys-mallister',
        unit: 'episode',
        at: 42,
        person: 'alliser-thorne',
        other: 222,
      },
      {
        owner: 'denys-mallister',
        unit: 'episode',
        at: 42,
        person: 'aemon',
        other: 222,
      },
      {
        owner: 'denys-mallister',
        unit: 'episode',
        at: 47,
        person: 'aemon',
        other: 261,
      },
      {
        owner: 'denys-mallister',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'xhondo',
        unit: 'chapter',
        at: 252,
        person: 'samwell-tarly',
        other: 43,
      },
      {
        owner: 'xhondo',
        unit: 'chapter',
        at: 261,
        person: 'samwell-tarly',
        other: 47,
      },
      { owner: 'xhondo', unit: 'chapter', at: 261, person: 'aemon', other: 47 },
      { owner: 'xhondo', unit: 'chapter', at: 261, person: 'gilly', other: 47 },
      { owner: 'pate', unit: 'chapter', at: 271, person: 'alleras', other: 50 },
      {
        owner: 'marwyn',
        unit: 'chapter',
        at: 271,
        person: 'samwell-tarly',
        other: 50,
      },
      {
        owner: 'marwyn',
        unit: 'chapter',
        at: 271,
        person: 'alleras',
        other: 50,
      },
      { owner: 'marwyn', unit: 'chapter', at: 271, person: 'aemon', other: 50 },
      {
        owner: 'marwyn',
        unit: 'chapter',
        at: 271,
        person: 'daenerys-targaryen',
        other: 50,
      },
      {
        owner: 'alleras',
        unit: 'chapter',
        at: 271,
        person: 'samwell-tarly',
        other: 50,
      },
      {
        owner: 'alleras',
        unit: 'chapter',
        at: 271,
        person: 'marwyn',
        other: 50,
      },
      { owner: 'alleras', unit: 'chapter', at: 271, person: 'pate', other: 50 },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 41,
        person: 'mance-rayder',
        other: 282,
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 42,
        person: 'stannis-baratheon',
        other: 223,
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 43,
        person: 'janos-slynt',
        other: 279,
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 44,
        person: 'melisandre',
        other: 231,
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 45,
        person: 'aemon',
        other: 325,
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 47,
        person: 'samwell-tarly',
        other: 261,
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 48,
        person: 'tormund',
        other: 341,
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 49,
        person: 'alliser-thorne',
        other: 321,
      },
      {
        owner: 'jon-snow',
        unit: 'episode',
        at: 50,
        person: 'alliser-thorne',
        other: 341,
      },
      {
        owner: 'jon-snow',
        unit: 'chapter',
        at: 231,
        person: 'samwell-tarly',
        other: 42,
      },
      {
        owner: 'jon-snow',
        unit: 'chapter',
        at: 241,
        person: 'gilly',
        other: 43,
      },
      {
        owner: 'jon-snow',
        unit: 'chapter',
        at: 261,
        person: 'aemon',
        other: 47,
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 42,
        person: 'jon-snow',
        other: 223,
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 44,
        person: 'jon-snow',
        other: 231,
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 45,
        person: 'aemon',
        other: 325,
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 47,
        person: 'aemon',
        other: 261,
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 48,
        person: 'olly',
        other: 341,
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 49,
        person: 'jon-snow',
        other: 321,
      },
      {
        owner: 'samwell-tarly',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'samwell-tarly',
        unit: 'chapter',
        at: 231,
        person: 'jon-snow',
        other: 42,
      },
      {
        owner: 'samwell-tarly',
        unit: 'chapter',
        at: 241,
        person: 'gilly',
        other: 43,
      },
      {
        owner: 'samwell-tarly',
        unit: 'chapter',
        at: 252,
        person: 'aemon',
        other: 43,
      },
      {
        owner: 'samwell-tarly',
        unit: 'chapter',
        at: 260,
        person: 'dareon',
        other: 48,
      },
      {
        owner: 'samwell-tarly',
        unit: 'chapter',
        at: 261,
        person: 'aemon',
        other: 47,
      },
      {
        owner: 'samwell-tarly',
        unit: 'chapter',
        at: 271,
        person: 'alleras',
        other: 50,
      },
      {
        owner: 'aemon',
        unit: 'episode',
        at: 42,
        person: 'jon-snow',
        other: 223,
      },
      {
        owner: 'aemon',
        unit: 'episode',
        at: 45,
        person: 'daenerys-targaryen',
        other: 325,
      },
      {
        owner: 'aemon',
        unit: 'episode',
        at: 47,
        person: 'samwell-tarly',
        other: 261,
      },
      {
        owner: 'aemon',
        unit: 'chapter',
        at: 231,
        person: 'jon-snow',
        other: 42,
      },
      { owner: 'aemon', unit: 'chapter', at: 241, person: 'gilly', other: 43 },
      {
        owner: 'aemon',
        unit: 'chapter',
        at: 252,
        person: 'samwell-tarly',
        other: 43,
      },
      {
        owner: 'aemon',
        unit: 'chapter',
        at: 261,
        person: 'daenerys-targaryen',
        other: 47,
      },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 42,
        person: 'jon-snow',
        other: 223,
      },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 43,
        person: 'jon-snow',
        other: 279,
      },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 47,
        person: 'samwell-tarly',
        other: 261,
      },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 49,
        person: 'jon-snow',
        other: 321,
      },
      {
        owner: 'alliser-thorne',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'janos-slynt',
        unit: 'episode',
        at: 42,
        person: 'alliser-thorne',
        other: 223,
      },
      {
        owner: 'janos-slynt',
        unit: 'episode',
        at: 43,
        person: 'jon-snow',
        other: 279,
      },
      {
        owner: 'dareon',
        unit: 'chapter',
        at: 241,
        person: 'samwell-tarly',
        other: 43,
      },
      {
        owner: 'dareon',
        unit: 'chapter',
        at: 252,
        person: 'samwell-tarly',
        other: 43,
      },
      {
        owner: 'dareon',
        unit: 'chapter',
        at: 260,
        person: 'arya-stark',
        other: 48,
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 41,
        person: 'mance-rayder',
        other: 282,
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 42,
        person: 'jon-snow',
        other: 223,
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 43,
        person: 'jon-snow',
        other: 279,
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 44,
        person: 'selyse-baratheon',
        other: 231,
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 45,
        person: 'davos-seaworth',
        other: 325,
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 47,
        person: 'davos-seaworth',
        other: 261,
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
        other: 321,
      },
      {
        owner: 'stannis-baratheon',
        unit: 'episode',
        at: 50,
        person: 'brienne-of-tarth',
        other: 341,
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 42,
        person: 'shireen-baratheon',
        other: 223,
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 44,
        person: 'stannis-baratheon',
        other: 231,
      },
      {
        owner: 'selyse-baratheon',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
        other: 321,
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 42,
        person: 'selyse-baratheon',
        other: 223,
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 44,
        person: 'stannis-baratheon',
        other: 231,
      },
      {
        owner: 'shireen-baratheon',
        unit: 'episode',
        at: 49,
        person: 'stannis-baratheon',
        other: 321,
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 41,
        person: 'jon-snow',
        other: 282,
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 44,
        person: 'stannis-baratheon',
        other: 231,
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 47,
        person: 'stannis-baratheon',
        other: 261,
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
        other: 321,
      },
      {
        owner: 'melisandre',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
        other: 341,
      },
      {
        owner: 'melisandre',
        unit: 'chapter',
        at: 231,
        person: 'jon-snow',
        other: 42,
      },
      {
        owner: 'melisandre',
        unit: 'chapter',
        at: 261,
        person: 'aemon',
        other: 47,
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 41,
        person: 'mance-rayder',
        other: 282,
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 43,
        person: 'jon-snow',
        other: 279,
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 45,
        person: 'stannis-baratheon',
        other: 325,
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 47,
        person: 'stannis-baratheon',
        other: 261,
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 49,
        person: 'shireen-baratheon',
        other: 321,
      },
      {
        owner: 'davos-seaworth',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'gilly',
        unit: 'episode',
        at: 42,
        person: 'shireen-baratheon',
        other: 223,
      },
      {
        owner: 'gilly',
        unit: 'episode',
        at: 47,
        person: 'samwell-tarly',
        other: 261,
      },
      {
        owner: 'gilly',
        unit: 'episode',
        at: 50,
        person: 'samwell-tarly',
        other: 341,
      },
      {
        owner: 'gilly',
        unit: 'chapter',
        at: 231,
        person: 'jon-snow',
        other: 42,
      },
      {
        owner: 'gilly',
        unit: 'chapter',
        at: 241,
        person: 'jon-snow',
        other: 43,
      },
      { owner: 'gilly', unit: 'chapter', at: 252, person: 'dareon', other: 43 },
      { owner: 'gilly', unit: 'chapter', at: 260, person: 'dareon', other: 48 },
      {
        owner: 'gilly',
        unit: 'chapter',
        at: 261,
        person: 'samwell-tarly',
        other: 47,
      },
      {
        owner: 'gilly',
        unit: 'chapter',
        at: 271,
        person: 'samwell-tarly',
        other: 50,
      },
      {
        owner: 'tormund',
        unit: 'episode',
        at: 41,
        person: 'mance-rayder',
        other: 282,
      },
      {
        owner: 'tormund',
        unit: 'episode',
        at: 45,
        person: 'jon-snow',
        other: 325,
      },
      {
        owner: 'tormund',
        unit: 'episode',
        at: 48,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'tormund',
        unit: 'episode',
        at: 49,
        person: 'alliser-thorne',
        other: 321,
      },
      {
        owner: 'tormund',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'mance-rayder',
        unit: 'episode',
        at: 41,
        person: 'jon-snow',
        other: 282,
      },
      {
        owner: 'mance-rayder',
        unit: 'chapter',
        at: 231,
        person: 'melisandre',
        other: 42,
      },
      {
        owner: 'mance-rayder',
        unit: 'chapter',
        at: 241,
        person: 'gilly',
        other: 43,
      },
      {
        owner: 'othell-yarwyck',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'eddison-tollett',
        unit: 'episode',
        at: 45,
        person: 'jon-snow',
        other: 325,
      },
      {
        owner: 'eddison-tollett',
        unit: 'episode',
        at: 48,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'eddison-tollett',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
      {
        owner: 'ghost-direwolf',
        unit: 'episode',
        at: 47,
        person: 'samwell-tarly',
        other: 261,
      },
      {
        owner: 'ghost-direwolf',
        unit: 'episode',
        at: 50,
        person: 'jon-snow',
        other: 341,
      },
    ] as const)(
      'keeps $owner’s $unit $at card for $person out of the other medium at $other',
      ({ owner, unit, at, other, person }) => {
        const otherMark = unit === 'episode' ? ch(other) : ep(other)
        const card = wordsOf([owner, person], markIn(unit, at), locale)

        expect(card).toBeDefined()
        expect(wordsOf([owner, person], otherMark, locale)?.summary).not.toBe(
          card?.summary,
        )
      },
    )

    it('tells a book reader at 271 nothing A Dance with Dragons tells', () => {
      const bookOwners = [
        'jon-snow',
        'samwell-tarly',
        'aemon',
        'gilly',
        'melisandre',
        'mance-rayder',
        'stannis-baratheon',
        'alliser-thorne',
        'tormund',
        'davos-seaworth',
      ]

      for (const owner of bookOwners) {
        const cards = projected(owner, ch(271), locale)

        for (const { summary } of cards) {
          expect(summary).not.toMatch(danceWords[locale])
        }
      }

      expect(people('jon-snow', ch(271))).not.toContain('olly')
    })

    it('makes Jon Lord Commander at the choosing, not before', () => {
      const commander = locale === 'it' ? 'Lord Comandante' : 'Lord Commander'

      expect(typeOf('aemon', 'jon-snow', ep(41))).not.toBe(commander)
      expect(typeOf('aemon', 'jon-snow', ep(42))).toBe(commander)
      expect(typeOf('alliser-thorne', 'jon-snow', ep(42))).toBe(
        locale === 'it' ? 'Rivale' : 'Rival',
      )
      expect(typeOf('alliser-thorne', 'jon-snow', ep(43))).toBe(commander)
      expect(typeOf('samwell-tarly', 'jon-snow', ch(231))).toBe(commander)
    })

    it('names Alliser First Ranger at 43 and a mutineer at 50', () => {
      expect(typeOf('jon-snow', 'alliser-thorne', ep(42))).toBe(
        locale === 'it' ? 'Rivale' : 'Rival',
      )
      expect(typeOf('jon-snow', 'alliser-thorne', ep(43))).toBe(
        locale === 'it' ? 'Primo Ranger' : 'First Ranger',
      )
      expect(typeOf('jon-snow', 'alliser-thorne', ep(50))).toBe(
        locale === 'it' ? 'Ammutinato' : 'Mutineer',
      )
    })

    it('calls Davos the Hand of the King in the show', () => {
      const hand =
        locale === 'it' ? 'Primo Cavaliere del re' : 'Hand of the King'

      expect(typeOf('jon-snow', 'davos-seaworth', ep(43))).toBe(hand)
      expect(typeOf('stannis-baratheon', 'davos-seaworth', ep(45))).toBe(hand)
    })

    it('makes Sam and Gilly lovers at 47 in the show and 261 in the books', () => {
      const lover = locale === 'it' ? 'Amante' : 'Lover'

      expect(typeOf('gilly', 'samwell-tarly', ep(46))).not.toBe(lover)
      expect(typeOf('gilly', 'samwell-tarly', ep(47))).toBe(lover)
      expect(typeOf('samwell-tarly', 'gilly', ch(260))).not.toBe(lover)
      expect(typeOf('samwell-tarly', 'gilly', ch(261))).toBe(lover)
    })

    it('gives the Citadel’s names at 271', () => {
      expect(typeOf('samwell-tarly', 'alleras', ch(271))).toBe(
        locale === 'it' ? 'Accolito' : 'Acolyte',
      )
      expect(typeOf('samwell-tarly', 'marwyn', ch(271))).toBe(
        locale === 'it' ? 'Arcimaestro' : 'Archmaester',
      )
      expect(typeOf('aemon', 'daenerys-targaryen', ep(45))).toBe(
        locale === 'it' ? 'Pronipote' : 'Great-niece',
      )
    })
  },
)

// Braavos (#1860), stage 5: Arya at the House of Black and White through
// season 5 (episodes 41–50) and A Feast for Crows (chapters 226–271). The
// two media tell different stories, so almost every snapshot is one
// medium's. Every row is pinned by hand, each checked one number before
// and at its pin.
describe.each(LOCALES)(
  'Game of Thrones stage-5 Braavos revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const labelOf = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.type
    const blindWords = { en: /\b(?:blind|sight)\b/u, it: /(?:cieca|vista)/u }

    it.each([
      { owner: 'arya-stark', unit: 'episode', at: 49, person: 'meryn-trant' },
      { owner: 'arya-stark', unit: 'episode', at: 49, person: 'brusco' },
      { owner: 'arya-stark', unit: 'episode', at: 50, person: 'syrio-forel' },
      { owner: 'meryn-trant', unit: 'episode', at: 44, person: 'mace-tyrell' },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 44,
        person: 'cersei-lannister',
      },
      { owner: 'brusco', unit: 'episode', at: 49, person: 'arya-stark' },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 232,
        person: 'ternesio-terys',
      },
      { owner: 'arya-stark', unit: 'chapter', at: 232, person: 'syrio-forel' },
      { owner: 'arya-stark', unit: 'chapter', at: 248, person: 'waif' },
      { owner: 'arya-stark', unit: 'chapter', at: 260, person: 'dareon' },
      { owner: 'arya-stark', unit: 'chapter', at: 260, person: 'brusco' },
      {
        owner: 'ternesio-terys',
        unit: 'chapter',
        at: 232,
        person: 'arya-stark',
      },
      { owner: 'waif', unit: 'chapter', at: 248, person: 'arya-stark' },
      { owner: 'brusco', unit: 'chapter', at: 260, person: 'arya-stark' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        expect(people(owner, markIn(unit, at - 1))).not.toContain(person)
        expect(people(owner, markIn(unit, at))).toContain(person)
      },
    )

    it.each([
      { owner: 'arya-stark', unit: 'episode', at: 42, person: 'jaqen-hghar' },
      { owner: 'arya-stark', unit: 'episode', at: 43, person: 'jaqen-hghar' },
      { owner: 'arya-stark', unit: 'episode', at: 46, person: 'jaqen-hghar' },
      { owner: 'arya-stark', unit: 'episode', at: 48, person: 'jaqen-hghar' },
      { owner: 'arya-stark', unit: 'episode', at: 49, person: 'jaqen-hghar' },
      { owner: 'arya-stark', unit: 'episode', at: 50, person: 'jaqen-hghar' },
      { owner: 'arya-stark', unit: 'episode', at: 50, person: 'meryn-trant' },
      { owner: 'jaqen-hghar', unit: 'episode', at: 42, person: 'arya-stark' },
      { owner: 'jaqen-hghar', unit: 'episode', at: 43, person: 'arya-stark' },
      { owner: 'jaqen-hghar', unit: 'episode', at: 46, person: 'arya-stark' },
      { owner: 'jaqen-hghar', unit: 'episode', at: 48, person: 'arya-stark' },
      { owner: 'jaqen-hghar', unit: 'episode', at: 49, person: 'arya-stark' },
      { owner: 'jaqen-hghar', unit: 'episode', at: 50, person: 'arya-stark' },
      { owner: 'meryn-trant', unit: 'episode', at: 50, person: 'arya-stark' },
      { owner: 'meryn-trant', unit: 'episode', at: 50, person: 'syrio-forel' },
      { owner: 'meryn-trant', unit: 'episode', at: 50, person: 'mace-tyrell' },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 50,
        person: 'cersei-lannister',
      },
      { owner: 'arya-stark', unit: 'chapter', at: 232, person: 'jaqen-hghar' },
      { owner: 'arya-stark', unit: 'chapter', at: 248, person: 'jaqen-hghar' },
      { owner: 'arya-stark', unit: 'chapter', at: 260, person: 'waif' },
      { owner: 'waif', unit: 'chapter', at: 260, person: 'arya-stark' },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toBeDefined()
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    it('tells Cersei’s errand for Meryn in the past once he dies at 50', () => {
      const sent = { en: /\bsent\b/u, it: /aveva mandato/u }[locale]

      expect(said('meryn-trant', 'cersei-lannister', ep(44))).not.toMatch(sent)
      expect(said('meryn-trant', 'cersei-lannister', ep(50))).toMatch(sent)
    })

    // The exact label each new card carries, in both locales.
    it.each([
      {
        owner: 'arya-stark',
        person: 'jaqen-hghar',
        mark: ep(42),
        en: 'Man who takes her in',
        it: 'Uomo che la accoglie',
      },
      {
        owner: 'arya-stark',
        person: 'jaqen-hghar',
        mark: ep(50),
        en: 'Teacher in the temple',
        it: 'Maestro del tempio',
      },
      {
        owner: 'arya-stark',
        person: 'meryn-trant',
        mark: ep(49),
        en: 'Name on her list',
        it: 'Nome nella lista',
      },
      {
        owner: 'arya-stark',
        person: 'meryn-trant',
        mark: ep(50),
        en: 'Man she kills',
        it: 'Uomo che uccide',
      },
      {
        owner: 'arya-stark',
        person: 'brusco',
        mark: ep(49),
        en: 'Doorman',
        it: 'Buttafuori',
      },
      {
        owner: 'jaqen-hghar',
        person: 'arya-stark',
        mark: ep(42),
        en: 'Girl he takes in',
        it: 'Ragazza che accoglie',
      },
      {
        owner: 'jaqen-hghar',
        person: 'arya-stark',
        mark: ep(50),
        en: 'Pupil',
        it: 'Allieva',
      },
      {
        owner: 'meryn-trant',
        person: 'mace-tyrell',
        mark: ep(44),
        en: 'Lord he guards',
        it: 'Lord che scorta',
      },
      {
        owner: 'meryn-trant',
        person: 'mace-tyrell',
        mark: ep(50),
        en: 'Lord he guarded',
        it: 'Lord che scortava',
      },
      {
        owner: 'meryn-trant',
        person: 'cersei-lannister',
        mark: ep(50),
        en: 'Queen mother',
        it: 'Regina madre',
      },
      {
        owner: 'meryn-trant',
        person: 'arya-stark',
        mark: ep(50),
        en: 'Girl who kills him',
        it: 'Ragazza che lo uccide',
      },
      {
        owner: 'brusco',
        person: 'arya-stark',
        mark: ep(49),
        en: 'Shellfish seller',
        it: 'Venditrice di molluschi',
      },
      {
        owner: 'arya-stark',
        person: 'ternesio-terys',
        mark: ch(232),
        en: 'Captain',
        it: 'Capitano',
      },
      {
        owner: 'arya-stark',
        person: 'jaqen-hghar',
        mark: ch(271),
        en: 'Helper',
        it: 'Alleato',
      },
      {
        owner: 'arya-stark',
        person: 'waif',
        mark: ch(248),
        en: 'Teacher',
        it: 'Maestra',
      },
      {
        owner: 'arya-stark',
        person: 'dareon',
        mark: ch(260),
        en: 'Deserter she kills',
        it: 'Disertore che uccide',
      },
      {
        owner: 'arya-stark',
        person: 'brusco',
        mark: ch(260),
        en: 'Employer',
        it: 'Datore di lavoro',
      },
      {
        owner: 'ternesio-terys',
        person: 'arya-stark',
        mark: ch(232),
        en: 'Passenger',
        it: 'Passeggera',
      },
      {
        owner: 'waif',
        person: 'arya-stark',
        mark: ch(260),
        en: 'Pupil',
        it: 'Allieva',
      },
      {
        owner: 'brusco',
        person: 'arya-stark',
        mark: ch(260),
        en: 'Girl he takes in',
        it: 'Ragazza che accoglie',
      },
    ])('labels $owner’s card for $person as $en', (row) => {
      expect(labelOf(row.owner, row.person, row.mark)).toBe(row[locale])
    })

    it('opens the waif, Ternesio and Brusco at their gates alone', () => {
      expect(projected('waif', ch(247), locale)).toStrictEqual([])
      expect(projected('ternesio-terys', ch(231), locale)).toStrictEqual([])
      expect(projected('brusco', ch(259), locale)).toStrictEqual([])
      expect(projected('brusco', ep(48), locale)).toStrictEqual([])

      expect(
        projected('waif', ep(archive.series.episodeCeiling), locale),
      ).toStrictEqual([])
      expect(
        projected('ternesio-terys', ep(archive.series.episodeCeiling), locale),
      ).toStrictEqual([])
    })

    it('blinds Arya at 50 in the show and 260 in the books, and keeps her blind at 271', () => {
      expect(said('arya-stark', 'jaqen-hghar', ep(49))).not.toMatch(
        blindWords[locale],
      )
      expect(said('arya-stark', 'jaqen-hghar', ep(50))).toMatch(
        blindWords[locale],
      )
      expect(said('jaqen-hghar', 'arya-stark', ep(50))).toMatch(
        blindWords[locale],
      )

      for (const [owner, person] of [
        ['arya-stark', 'waif'],
        ['waif', 'arya-stark'],
      ] as const) {
        expect(said(owner, person, ch(259)) ?? '').not.toMatch(
          blindWords[locale],
        )

        expect(said(owner, person, ch(260))).toMatch(blindWords[locale])
        expect(said(owner, person, ch(271))).toMatch(blindWords[locale])
      }
    })

    // Meryn's cards on Cersei and Mace name the titles they then held from
    // "The Winds of Winter" (60) (#2718, thronesOlderStaleSouth.test.ts), and
    // season 8 retypes his card on Cersei at her death, "The Bells" (72), in
    // thronesSeason8OlderCards.test.ts (#2692).
    it('keeps the cards Meryn died with in the show', () => {
      expect(projected('meryn-trant', ep(59), locale)).toStrictEqual(
        projected('meryn-trant', ep(50), locale),
      )
      expect(projected('meryn-trant', ep(71), locale)).toStrictEqual(
        projected('meryn-trant', ep(60), locale),
      )
      expect(people('meryn-trant', ep(60))).toStrictEqual(
        people('meryn-trant', ep(50)),
      )
    })

    // The books' Meryn stays at court, and the books' Arya kills Dareon
    // instead: neither medium tells the other's death.
    it('keeps Meryn’s Braavos to the show and Dareon’s death to the books', () => {
      expect(projected('meryn-trant', ch(271), locale)).toStrictEqual(
        projected('meryn-trant', ch(225), locale),
      )
      expect(people('arya-stark', ch(271))).not.toContain('meryn-trant')
      expect(people('arya-stark', ep(50))).not.toContain('dareon')
      expect(people('arya-stark', ch(271))).toContain('dareon')
    })

    // The books' priest at the temple is not Jaqen: his book page keeps
    // its last stage-4 selection until the Riverlands group (#1865) turns
    // his cards on Rorge and Biter past at their deaths (263, 268).
    it('leaves Jaqen’s book page as stage 4 left it until Rorge dies', () => {
      expect(projected('jaqen-hghar', ch(262), locale)).toStrictEqual(
        projected('jaqen-hghar', ch(225), locale),
      )
    })

    // Arya's names: Lanna in the show from 48, Cat in the books at 260.
    it('names Lanna on show cards from 48 and Cat on book cards from 260', () => {
      expect(said('arya-stark', 'jaqen-hghar', ep(46))).not.toMatch(/Lanna/u)
      expect(said('arya-stark', 'jaqen-hghar', ep(48))).toMatch(/Lanna/u)
      expect(said('brusco', 'arya-stark', ch(260))).toMatch(/\bCat\b/u)

      const before = [
        ...projected('arya-stark', ch(259), locale),
        ...projected('waif', ch(259), locale),
      ]

      for (const { summary } of before) {
        expect(summary).not.toMatch(/\bCat\b/u)
      }
    })

    // A one-medium card read at its snapshot's own ordering number in the
    // other medium, inside the window before that medium's next snapshot:
    // a reader there sees no card for the person, or other words.
    it.each([
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 42,
        person: 'jaqen-hghar',
        other: 232,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 43,
        person: 'jaqen-hghar',
        other: 248,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 46,
        person: 'jaqen-hghar',
        other: 260,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 48,
        person: 'jaqen-hghar',
        other: 260,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 49,
        person: 'meryn-trant',
        other: 336,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 49,
        person: 'brusco',
        other: 336,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 49,
        person: 'jaqen-hghar',
        other: 336,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 50,
        person: 'meryn-trant',
        other: 260,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 50,
        person: 'jaqen-hghar',
        other: 260,
      },
      {
        owner: 'arya-stark',
        unit: 'episode',
        at: 50,
        person: 'syrio-forel',
        other: 260,
      },
      {
        owner: 'jaqen-hghar',
        unit: 'episode',
        at: 42,
        person: 'arya-stark',
        other: 232,
      },
      {
        owner: 'jaqen-hghar',
        unit: 'episode',
        at: 43,
        person: 'arya-stark',
        other: 248,
      },
      {
        owner: 'jaqen-hghar',
        unit: 'episode',
        at: 46,
        person: 'arya-stark',
        other: 260,
      },
      {
        owner: 'jaqen-hghar',
        unit: 'episode',
        at: 48,
        person: 'arya-stark',
        other: 260,
      },
      {
        owner: 'jaqen-hghar',
        unit: 'episode',
        at: 49,
        person: 'arya-stark',
        other: 336,
      },
      {
        owner: 'jaqen-hghar',
        unit: 'episode',
        at: 50,
        person: 'arya-stark',
        other: 260,
      },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 44,
        person: 'mace-tyrell',
        other: 344,
      },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 44,
        person: 'cersei-lannister',
        other: 344,
      },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 50,
        person: 'arya-stark',
        other: 344,
      },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 50,
        person: 'syrio-forel',
        other: 344,
      },
      {
        owner: 'meryn-trant',
        unit: 'episode',
        at: 50,
        person: 'mace-tyrell',
        other: 344,
      },
      {
        owner: 'brusco',
        unit: 'episode',
        at: 49,
        person: 'arya-stark',
        other: 336,
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 232,
        person: 'ternesio-terys',
        other: 42,
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 232,
        person: 'jaqen-hghar',
        other: 42,
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 232,
        person: 'syrio-forel',
        other: 42,
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 248,
        person: 'waif',
        other: 43,
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 248,
        person: 'jaqen-hghar',
        other: 43,
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 260,
        person: 'dareon',
        other: 50,
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 260,
        person: 'brusco',
        other: 50,
      },
      {
        owner: 'arya-stark',
        unit: 'chapter',
        at: 260,
        person: 'waif',
        other: 50,
      },
      {
        owner: 'brusco',
        unit: 'chapter',
        at: 260,
        person: 'arya-stark',
        other: 49,
      },
    ] as const)(
      'keeps $owner’s $unit $at card for $person out of the other medium at $other',
      ({ owner, unit, at, other, person }) => {
        const otherMark = unit === 'episode' ? ch(other) : ep(other)
        const card = wordsOf([owner, person], markIn(unit, at), locale)

        expect(card).toBeDefined()
        expect(wordsOf([owner, person], otherMark, locale)?.summary).not.toBe(
          card?.summary,
        )
      },
    )
  },
)

// Stage 5, Tyrion and Varys's road (#1864): every snapshot is the show's
// (episodes 41-50), ordered at a chapter of A Dance with Dragons past the
// stage. A Feast for Crows has no Tyrion, Varys or Jorah scene, so a book
// reader keeps the three pages as stage 4 left them.
describe.each(LOCALES)(
  'Game of Thrones stage-5 road revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const typeOf = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.type
    const deathWords = {
      en: /\b(?:died|dies|dead|killed)\b/u,
      it: /(?:mort[aoie]|muor[ei]|uccis[aoie])/u,
    }
    const roadWords = {
      en: /\b(?:Volantis|Long Bridge|Valyria|stone men|greyscale|slavers?|crate)\b/u,
      it: /(?:Volantis|Ponte Lungo|Valyria|uomini di pietra|morbo grigio|schiavist|cassa)/u,
    }
    const roadOwners = ['tyrion-lannister', 'varys', 'jorah-mormont']

    it.each([
      { owner: 'tyrion-lannister', at: 41, person: 'daenerys-targaryen' },
      { owner: 'tyrion-lannister', at: 43, person: 'jorah-mormont' },
      { owner: 'tyrion-lannister', at: 49, person: 'missandei' },
      { owner: 'tyrion-lannister', at: 49, person: 'daario-naharis' },
      { owner: 'tyrion-lannister', at: 50, person: 'grey-worm' },
      { owner: 'jorah-mormont', at: 43, person: 'tyrion-lannister' },
      { owner: 'jorah-mormont', at: 46, person: 'jeor-mormont' },
      { owner: 'jorah-mormont', at: 50, person: 'grey-worm' },
      { owner: 'varys', at: 41, person: 'illyrio-mopatis' },
      { owner: 'varys', at: 41, person: 'daenerys-targaryen' },
    ] as const)(
      'opens $owner’s episode $at snapshot with $person',
      ({ owner, at, person }) => {
        expect(people(owner, ep(at - 1))).not.toContain(person)
        expect(people(owner, ep(at))).toContain(person)
      },
    )

    it.each([
      { owner: 'tyrion-lannister', at: 41, person: 'varys' },
      { owner: 'tyrion-lannister', at: 42, person: 'varys' },
      { owner: 'tyrion-lannister', at: 42, person: 'cersei-lannister' },
      { owner: 'tyrion-lannister', at: 43, person: 'varys' },
      { owner: 'tyrion-lannister', at: 44, person: 'jorah-mormont' },
      { owner: 'tyrion-lannister', at: 45, person: 'jorah-mormont' },
      { owner: 'tyrion-lannister', at: 46, person: 'jorah-mormont' },
      { owner: 'tyrion-lannister', at: 46, person: 'daenerys-targaryen' },
      { owner: 'tyrion-lannister', at: 47, person: 'jorah-mormont' },
      { owner: 'tyrion-lannister', at: 47, person: 'daenerys-targaryen' },
      { owner: 'tyrion-lannister', at: 48, person: 'daenerys-targaryen' },
      { owner: 'tyrion-lannister', at: 48, person: 'jorah-mormont' },
      { owner: 'tyrion-lannister', at: 48, person: 'varys' },
      { owner: 'tyrion-lannister', at: 49, person: 'daenerys-targaryen' },
      { owner: 'tyrion-lannister', at: 49, person: 'jorah-mormont' },
      { owner: 'tyrion-lannister', at: 50, person: 'varys' },
      { owner: 'tyrion-lannister', at: 50, person: 'daenerys-targaryen' },
      { owner: 'tyrion-lannister', at: 50, person: 'jorah-mormont' },
      { owner: 'tyrion-lannister', at: 50, person: 'daario-naharis' },
      { owner: 'jorah-mormont', at: 44, person: 'tyrion-lannister' },
      { owner: 'jorah-mormont', at: 44, person: 'daenerys-targaryen' },
      { owner: 'jorah-mormont', at: 44, person: 'barristan-selmy' },
      { owner: 'jorah-mormont', at: 45, person: 'tyrion-lannister' },
      { owner: 'jorah-mormont', at: 46, person: 'tyrion-lannister' },
      { owner: 'jorah-mormont', at: 46, person: 'daenerys-targaryen' },
      { owner: 'jorah-mormont', at: 47, person: 'daenerys-targaryen' },
      { owner: 'jorah-mormont', at: 47, person: 'tyrion-lannister' },
      { owner: 'jorah-mormont', at: 48, person: 'daenerys-targaryen' },
      { owner: 'jorah-mormont', at: 48, person: 'tyrion-lannister' },
      { owner: 'jorah-mormont', at: 49, person: 'daenerys-targaryen' },
      { owner: 'jorah-mormont', at: 49, person: 'daario-naharis' },
      { owner: 'jorah-mormont', at: 50, person: 'daario-naharis' },
      { owner: 'jorah-mormont', at: 50, person: 'daenerys-targaryen' },
      { owner: 'jorah-mormont', at: 50, person: 'tyrion-lannister' },
      { owner: 'varys', at: 41, person: 'tyrion-lannister' },
      { owner: 'varys', at: 42, person: 'tyrion-lannister' },
      { owner: 'varys', at: 43, person: 'tyrion-lannister' },
      { owner: 'varys', at: 50, person: 'tyrion-lannister' },
      { owner: 'varys', at: 50, person: 'daenerys-targaryen' },
    ] as const)(
      'rewords $owner’s card in its episode $at snapshot for $person',
      ({ owner, at, person }) => {
        const card = said(owner, person, ep(at))

        expect(card).toBeDefined()
        expect(said(owner, person, ep(at - 1))).toBeDefined()
        expect(card).not.toBe(said(owner, person, ep(at - 1)))
      },
    )

    // A show card read at its snapshot's ordering chapter: a book reader
    // there sees no card for the person, or other words.
    it.each([
      { owner: 'tyrion-lannister', at: 41, person: 'varys', other: 273 },
      {
        owner: 'tyrion-lannister',
        at: 41,
        person: 'daenerys-targaryen',
        other: 273,
      },
      { owner: 'tyrion-lannister', at: 42, person: 'varys', other: 277 },
      {
        owner: 'tyrion-lannister',
        at: 42,
        person: 'cersei-lannister',
        other: 277,
      },
      {
        owner: 'tyrion-lannister',
        at: 43,
        person: 'jorah-mormont',
        other: 294,
      },
      { owner: 'tyrion-lannister', at: 43, person: 'varys', other: 294 },
      {
        owner: 'tyrion-lannister',
        at: 44,
        person: 'jorah-mormont',
        other: 299,
      },
      {
        owner: 'tyrion-lannister',
        at: 45,
        person: 'jorah-mormont',
        other: 305,
      },
      {
        owner: 'tyrion-lannister',
        at: 46,
        person: 'jorah-mormont',
        other: 312,
      },
      {
        owner: 'tyrion-lannister',
        at: 46,
        person: 'daenerys-targaryen',
        other: 312,
      },
      {
        owner: 'tyrion-lannister',
        at: 47,
        person: 'daenerys-targaryen',
        other: 319,
      },
      {
        owner: 'tyrion-lannister',
        at: 47,
        person: 'jorah-mormont',
        other: 319,
      },
      {
        owner: 'tyrion-lannister',
        at: 48,
        person: 'daenerys-targaryen',
        other: 338,
      },
      {
        owner: 'tyrion-lannister',
        at: 48,
        person: 'jorah-mormont',
        other: 338,
      },
      { owner: 'tyrion-lannister', at: 48, person: 'varys', other: 338 },
      {
        owner: 'tyrion-lannister',
        at: 49,
        person: 'daenerys-targaryen',
        other: 329,
      },
      {
        owner: 'tyrion-lannister',
        at: 49,
        person: 'jorah-mormont',
        other: 329,
      },
      { owner: 'tyrion-lannister', at: 49, person: 'missandei', other: 329 },
      {
        owner: 'tyrion-lannister',
        at: 49,
        person: 'daario-naharis',
        other: 329,
      },
      { owner: 'tyrion-lannister', at: 50, person: 'varys', other: 327 },
      {
        owner: 'tyrion-lannister',
        at: 50,
        person: 'daenerys-targaryen',
        other: 327,
      },
      {
        owner: 'tyrion-lannister',
        at: 50,
        person: 'jorah-mormont',
        other: 327,
      },
      {
        owner: 'tyrion-lannister',
        at: 50,
        person: 'daario-naharis',
        other: 327,
      },
      { owner: 'tyrion-lannister', at: 50, person: 'grey-worm', other: 327 },
      {
        owner: 'jorah-mormont',
        at: 43,
        person: 'tyrion-lannister',
        other: 294,
      },
      {
        owner: 'jorah-mormont',
        at: 44,
        person: 'tyrion-lannister',
        other: 299,
      },
      {
        owner: 'jorah-mormont',
        at: 44,
        person: 'daenerys-targaryen',
        other: 299,
      },
      { owner: 'jorah-mormont', at: 44, person: 'barristan-selmy', other: 299 },
      {
        owner: 'jorah-mormont',
        at: 45,
        person: 'tyrion-lannister',
        other: 305,
      },
      {
        owner: 'jorah-mormont',
        at: 46,
        person: 'tyrion-lannister',
        other: 312,
      },
      { owner: 'jorah-mormont', at: 46, person: 'jeor-mormont', other: 312 },
      {
        owner: 'jorah-mormont',
        at: 46,
        person: 'daenerys-targaryen',
        other: 312,
      },
      {
        owner: 'jorah-mormont',
        at: 47,
        person: 'daenerys-targaryen',
        other: 319,
      },
      {
        owner: 'jorah-mormont',
        at: 47,
        person: 'tyrion-lannister',
        other: 319,
      },
      {
        owner: 'jorah-mormont',
        at: 48,
        person: 'daenerys-targaryen',
        other: 338,
      },
      {
        owner: 'jorah-mormont',
        at: 48,
        person: 'tyrion-lannister',
        other: 338,
      },
      {
        owner: 'jorah-mormont',
        at: 49,
        person: 'daenerys-targaryen',
        other: 329,
      },
      { owner: 'jorah-mormont', at: 49, person: 'daario-naharis', other: 329 },
      { owner: 'jorah-mormont', at: 50, person: 'daario-naharis', other: 327 },
      {
        owner: 'jorah-mormont',
        at: 50,
        person: 'daenerys-targaryen',
        other: 327,
      },
      {
        owner: 'jorah-mormont',
        at: 50,
        person: 'tyrion-lannister',
        other: 327,
      },
      { owner: 'jorah-mormont', at: 50, person: 'grey-worm', other: 327 },
      { owner: 'varys', at: 41, person: 'tyrion-lannister', other: 273 },
      { owner: 'varys', at: 41, person: 'illyrio-mopatis', other: 273 },
      { owner: 'varys', at: 41, person: 'daenerys-targaryen', other: 273 },
      { owner: 'varys', at: 42, person: 'tyrion-lannister', other: 277 },
      { owner: 'varys', at: 43, person: 'tyrion-lannister', other: 299 },
      { owner: 'varys', at: 50, person: 'tyrion-lannister', other: 327 },
      { owner: 'varys', at: 50, person: 'daenerys-targaryen', other: 327 },
    ] as const)(
      'keeps $owner’s episode $at card for $person from a book reader at $other',
      ({ owner, at, person, other }) => {
        const card = said(owner, person, ep(at))

        expect(card).toBeDefined()
        expect(said(owner, person, ch(other))).not.toBe(card)
      },
    )

    it.each([
      {
        owner: 'tyrion-lannister',
        at: 41,
        person: 'varys',
        en: 'Ally',
        it: 'Alleato',
      },
      {
        owner: 'tyrion-lannister',
        at: 41,
        person: 'daenerys-targaryen',
        en: 'Targaryen queen',
        it: 'Regina Targaryen',
      },
      {
        owner: 'tyrion-lannister',
        at: 43,
        person: 'jorah-mormont',
        en: 'Captor',
        it: 'Rapitore',
      },
      {
        owner: 'tyrion-lannister',
        at: 46,
        person: 'jorah-mormont',
        en: 'Captor',
        it: 'Rapitore',
      },
      {
        owner: 'tyrion-lannister',
        at: 47,
        person: 'jorah-mormont',
        en: 'Fellow slave',
        it: 'Compagno di schiavitù',
      },
      {
        owner: 'tyrion-lannister',
        at: 47,
        person: 'daenerys-targaryen',
        en: 'Queen',
        it: 'Regina',
      },
      {
        owner: 'tyrion-lannister',
        at: 48,
        person: 'daenerys-targaryen',
        en: 'Queen he advises',
        it: 'Regina di cui è consigliere',
      },
      {
        owner: 'tyrion-lannister',
        at: 48,
        person: 'jorah-mormont',
        en: 'Banished knight',
        it: 'Cavaliere bandito',
      },
      {
        owner: 'tyrion-lannister',
        at: 49,
        person: 'missandei',
        en: 'Interpreter',
        it: 'Interprete',
      },
      {
        owner: 'tyrion-lannister',
        at: 50,
        person: 'daario-naharis',
        en: 'Sellsword captain',
        it: 'Capitano mercenario',
      },
      {
        owner: 'tyrion-lannister',
        at: 50,
        person: 'grey-worm',
        en: 'Unsullied commander',
        it: 'Comandante degli Immacolati',
      },
      {
        owner: 'jorah-mormont',
        at: 43,
        person: 'tyrion-lannister',
        en: 'Captive',
        it: 'Prigioniero',
      },
      {
        owner: 'jorah-mormont',
        at: 44,
        person: 'barristan-selmy',
        en: 'Accuser',
        it: 'Accusatore',
      },
      {
        owner: 'jorah-mormont',
        at: 46,
        person: 'jeor-mormont',
        en: 'Father',
        it: 'Padre',
      },
      {
        owner: 'jorah-mormont',
        at: 47,
        person: 'tyrion-lannister',
        en: 'Fellow slave',
        it: 'Compagno di schiavitù',
      },
      {
        owner: 'jorah-mormont',
        at: 48,
        person: 'tyrion-lannister',
        en: 'Queen’s adviser',
        it: 'Consigliere della regina',
      },
      {
        owner: 'jorah-mormont',
        at: 50,
        person: 'daenerys-targaryen',
        en: 'Queen who banished him',
        it: 'Regina che lo ha bandito',
      },
      {
        owner: 'jorah-mormont',
        at: 50,
        person: 'daario-naharis',
        en: 'Companion',
        it: 'Compagno di viaggio',
      },
      {
        owner: 'jorah-mormont',
        at: 50,
        person: 'grey-worm',
        en: 'Pupil',
        it: 'Allievo',
      },
      {
        owner: 'varys',
        at: 41,
        person: 'tyrion-lannister',
        en: 'Fugitive',
        it: 'Fuggiasco',
      },
      {
        owner: 'varys',
        at: 41,
        person: 'illyrio-mopatis',
        en: 'Fellow conspirator',
        it: 'Complice',
      },
      {
        owner: 'varys',
        at: 41,
        person: 'daenerys-targaryen',
        en: 'Targaryen queen',
        it: 'Regina Targaryen',
      },
      {
        owner: 'varys',
        at: 50,
        person: 'tyrion-lannister',
        en: 'Queen’s adviser',
        it: 'Consigliere della regina',
      },
    ] as const)(
      'labels $owner’s card for $person at $at',
      ({ owner, at, person, en, it: italian }) => {
        expect(typeOf(owner, person, ep(at))).toBe(
          locale === 'it' ? italian : en,
        )
      },
    )

    // Barristan dies in "Sons of the Harpy" (44): Jorah's card on him tells
    // it from then on, in the past tense, and never before.
    it('tells Barristan’s death on Jorah’s card from 44, in the past', () => {
      expect(said('jorah-mormont', 'barristan-selmy', ep(43))).not.toMatch(
        deathWords[locale],
      )

      for (const at of [44, 45, 46, 47, 48, 49]) {
        const card = said('jorah-mormont', 'barristan-selmy', ep(at))

        expect(card).toMatch(deathWords[locale])
        expect(card).toMatch(
          locale === 'it' ? /Barristan è morto/u : /Barristan died/u,
        )
      }
    })

    it('ends Jorah’s card on Daenerys past the banishment of 38 from 44', () => {
      const banished = said('jorah-mormont', 'daenerys-targaryen', ep(38))

      expect(said('jorah-mormont', 'daenerys-targaryen', ep(43))).toBe(banished)

      for (const at of [44, 46, 47, 48, 49, 50]) {
        expect(said('jorah-mormont', 'daenerys-targaryen', ep(at))).not.toBe(
          banished,
        )
      }
    })

    it('tells Jeor’s death on Jorah’s page at 46, not before', () => {
      expect(people('jorah-mormont', ep(45))).not.toContain('jeor-mormont')
      expect(said('jorah-mormont', 'jeor-mormont', ep(46))).toMatch(
        deathWords[locale],
      )
    })

    it('hides Jorah’s greyscale until 45', () => {
      const greyscale = locale === 'it' ? /morbo grigio/u : /greyscale/u

      expect(said('jorah-mormont', 'tyrion-lannister', ep(44))).not.toMatch(
        greyscale,
      )
      expect(said('jorah-mormont', 'tyrion-lannister', ep(45))).toMatch(
        greyscale,
      )
      expect(said('jorah-mormont', 'daenerys-targaryen', ep(48))).toMatch(
        greyscale,
      )
    })

    it('takes Tyrion captive at 43, sells him at 47 and makes him an adviser at 48', () => {
      expect(
        typeOf('tyrion-lannister', 'jorah-mormont', ep(42)),
      ).toBeUndefined()
      expect(typeOf('jorah-mormont', 'tyrion-lannister', ep(46))).toBe(
        locale === 'it' ? 'Prigioniero' : 'Captive',
      )
      expect(typeOf('tyrion-lannister', 'daenerys-targaryen', ep(47))).toBe(
        locale === 'it' ? 'Regina' : 'Queen',
      )
      expect(typeOf('varys', 'tyrion-lannister', ep(49))).toBe(
        locale === 'it' ? 'Fuggiasco' : 'Fugitive',
      )
    })

    it('brings Varys to Meereen at 50, not before', () => {
      const meereen = /Meereen/u

      expect(said('tyrion-lannister', 'varys', ep(49))).not.toMatch(meereen)
      expect(said('tyrion-lannister', 'varys', ep(50))).toMatch(meereen)
      expect(said('varys', 'tyrion-lannister', ep(49))).toMatch(/Volantis/u)
      expect(said('varys', 'tyrion-lannister', ep(50))).toMatch(meereen)
    })

    it('sends Jorah out with Daario at 50, not before', () => {
      const leaves = locale === 'it' ? /\bpart(?:e|ono)\b/u : /\brides? out\b/u

      for (const [owner, person] of [
        ['tyrion-lannister', 'jorah-mormont'],
        ['tyrion-lannister', 'daario-naharis'],
        ['jorah-mormont', 'daario-naharis'],
        ['jorah-mormont', 'daenerys-targaryen'],
      ] as const) {
        expect(said(owner, person, ep(50))).toMatch(leaves)
        expect(said(owner, person, ep(49)) ?? '').not.toMatch(leaves)
      }
    })

    // Hizdahr dies at 49: no road card names him, so none keeps him alive.
    it('names Hizdahr on no road card', () => {
      for (const owner of roadOwners) {
        for (const at of [47, 48, 49, 50]) {
          const cards = projected(owner, ep(at), locale)

          for (const { summary } of cards) {
            expect(summary).not.toMatch(/Hizdahr/u)
          }
        }
      }
    })

    it('flies Daenerys off on Drogon at 49 on Tyrion’s and Jorah’s pages', () => {
      for (const owner of ['tyrion-lannister', 'jorah-mormont']) {
        expect(said(owner, 'daenerys-targaryen', ep(48))).not.toMatch(/Drogon/u)
        expect(said(owner, 'daenerys-targaryen', ep(49))).toMatch(/Drogon/u)
        expect(said(owner, 'daenerys-targaryen', ep(50))).toMatch(/Drogon/u)
      }
    })

    // A Feast for Crows tells no scene of the three, and their book pins of
    // the road are A Dance with Dragons' (272 on): a book reader keeps stage
    // 4's pages through the stage, and until the first chapter that names the
    // owner on the road in stage 6 (#1969): Tyrion's prologue (272) and
    // Tyrion VII (299) for Jorah.
    it.each(roadOwners)('keeps %s’s book page as stage 4 left it', (owner) => {
      const stage4 = projected(owner, ch(225), locale)
      const opens: Record<string, number> = {
        'tyrion-lannister': 272,
        'jorah-mormont': 299,
      }
      const roadOpens = opens[owner] ?? Infinity
      const counts = [
        226,
        229,
        243,
        271,
        272,
        273,
        277,
        294,
        299,
        305,
        312,
        319,
        327,
        329,
        338,
        // Varys's book page moves at the epilogue, the last chapter (#1963).
        owner === 'varys' ?
          archive.series.chapterCeiling - 1
        : archive.series.chapterCeiling,
      ].filter((count) => count < roadOpens)

      for (const at of counts) {
        expect(projected(owner, ch(at), locale)).toStrictEqual(stage4)
      }
      const cards = projected(owner, ch(271), locale)

      for (const { summary } of cards) {
        expect(summary).not.toMatch(roadWords[locale])
      }
    })

    it('moves Varys’s book page at the epilogue, the last chapter', () => {
      const ceiling = archive.series.chapterCeiling

      expect(projected('varys', ch(ceiling), locale)).not.toStrictEqual(
        projected('varys', ch(ceiling - 1), locale),
      )
    })

    it('keeps the books’ Barristan alive on Jorah’s page at 271', () => {
      expect(
        said('jorah-mormont', 'barristan-selmy', ch(271)) ?? '',
      ).not.toMatch(deathWords[locale])
    })

    // Illyrio has no stage-5 scene: Varys names him in Pentos at 41, and
    // A Feast for Crows does not show him. His show page only rewords its
    // card on Varys, gone from the Red Keep at "The House of Black and White"
    // (42) (#2718, thronesOlderStaleSouth.test.ts).
    it('gives Illyrio no stage-5 scene', () => {
      expect(projected('illyrio-mopatis', ep(41), locale)).toStrictEqual(
        projected('illyrio-mopatis', ep(40), locale),
      )
      expect(projected('illyrio-mopatis', ep(50), locale)).toStrictEqual(
        projected('illyrio-mopatis', ep(42), locale),
      )
      expect(people('illyrio-mopatis', ep(42))).toStrictEqual(
        people('illyrio-mopatis', ep(41)),
      )
      expect(projected('illyrio-mopatis', ch(271), locale)).toStrictEqual(
        projected('illyrio-mopatis', ch(225), locale),
      )
    })
  },
)

// Stage 5, Meereen (#1863): every snapshot is the show's (episodes 41-50),
// ordered at a chapter of A Dance with Dragons past the stage, so a book
// reader at 271 or past it sees the group as stage 4 left it.
describe.each(LOCALES)(
  'Game of Thrones stage-5 Meereen revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const typeOf = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.type
    const deathWords = {
      en: /\b(?:died|dies|dead|killed|kill)\b/u,
      it: /(?:mort[aoie]|muor[ei]|uccis[aoie]|uccid)/u,
    }
    const meereenWords = {
      en: /\b(?:Hizdahr|Harpy|great pit|lesser pits?|Tyrion)\b/u,
      it: /(?:Hizdahr|Arpia|grande fossa|fosse minori|Tyrion)/u,
    }

    it('tells Hizdahr’s scenes in the past once he dies at 49', () => {
      const offers = { en: /offers his condolences/u, it: /porge le sue/u }[
        locale
      ]
      const offered = { en: /offered his condolences/u, it: /aveva porto/u }[
        locale
      ]
      const sets = { en: /sets one of the men/u, it: /dà fuoco/u }[locale]
      const set = { en: /set one of the men/u, it: /aveva dato fuoco/u }[locale]

      expect(said('hizdahr-zo-loraq', 'barristan-selmy', ep(48))).toMatch(
        offers,
      )
      expect(said('hizdahr-zo-loraq', 'barristan-selmy', ep(49))).toMatch(
        offered,
      )
      expect(said('hizdahr-zo-loraq', 'rhaegal', ep(48))).toMatch(sets)
      expect(said('hizdahr-zo-loraq', 'rhaegal', ep(49))).toMatch(set)
      expect(said('hizdahr-zo-loraq', 'rhaegal', ep(49))).not.toMatch(sets)
    })

    const meereenOwners = [
      'daenerys-targaryen',
      'barristan-selmy',
      'daario-naharis',
      'grey-worm',
      'missandei',
      'drogon',
      'rhaegal',
      'viserion',
    ]

    it.each([
      { owner: 'hizdahr-zo-loraq', at: 44, person: 'daenerys-targaryen' },
      { owner: 'hizdahr-zo-loraq', at: 45, person: 'barristan-selmy' },
      { owner: 'hizdahr-zo-loraq', at: 45, person: 'rhaegal' },
      { owner: 'hizdahr-zo-loraq', at: 49, person: 'daario-naharis' },
      { owner: 'daenerys-targaryen', at: 41, person: 'daario-naharis' },
      { owner: 'daenerys-targaryen', at: 41, person: 'rhaegal' },
      { owner: 'daenerys-targaryen', at: 41, person: 'viserion' },
      { owner: 'daenerys-targaryen', at: 42, person: 'barristan-selmy' },
      { owner: 'daenerys-targaryen', at: 42, person: 'missandei' },
      { owner: 'daenerys-targaryen', at: 44, person: 'hizdahr-zo-loraq' },
      { owner: 'daenerys-targaryen', at: 45, person: 'rhaegal' },
      { owner: 'daenerys-targaryen', at: 47, person: 'jorah-mormont' },
      { owner: 'daenerys-targaryen', at: 47, person: 'tyrion-lannister' },
      { owner: 'daenerys-targaryen', at: 49, person: 'drogon' },
      { owner: 'barristan-selmy', at: 44, person: 'grey-worm' },
      { owner: 'daario-naharis', at: 44, person: 'hizdahr-zo-loraq' },
      { owner: 'daario-naharis', at: 45, person: 'barristan-selmy' },
      { owner: 'daario-naharis', at: 50, person: 'tyrion-lannister' },
      { owner: 'grey-worm', at: 44, person: 'barristan-selmy' },
      { owner: 'grey-worm', at: 50, person: 'tyrion-lannister' },
      { owner: 'missandei', at: 49, person: 'tyrion-lannister' },
      { owner: 'drogon', at: 42, person: 'rhaegal' },
      { owner: 'drogon', at: 42, person: 'viserion' },
      { owner: 'rhaegal', at: 41, person: 'daenerys-targaryen' },
      { owner: 'rhaegal', at: 41, person: 'viserion' },
      { owner: 'rhaegal', at: 41, person: 'drogon' },
      { owner: 'rhaegal', at: 45, person: 'hizdahr-zo-loraq' },
      { owner: 'viserion', at: 41, person: 'daenerys-targaryen' },
      { owner: 'viserion', at: 41, person: 'rhaegal' },
      { owner: 'viserion', at: 41, person: 'drogon' },
      { owner: 'viserion', at: 45, person: 'hizdahr-zo-loraq' },
    ] as const)(
      'opens $owner’s episode $at snapshot with $person',
      ({ owner, at, person }) => {
        expect(people(owner, ep(at - 1))).not.toContain(person)
        expect(people(owner, ep(at))).toContain(person)
      },
    )

    it.each([
      { owner: 'hizdahr-zo-loraq', at: 45, person: 'daenerys-targaryen' },
      { owner: 'hizdahr-zo-loraq', at: 47, person: 'daenerys-targaryen' },
      { owner: 'hizdahr-zo-loraq', at: 49, person: 'daenerys-targaryen' },
      { owner: 'daenerys-targaryen', at: 41, person: 'grey-worm' },
      { owner: 'daenerys-targaryen', at: 42, person: 'drogon' },
      { owner: 'daenerys-targaryen', at: 42, person: 'daario-naharis' },
      { owner: 'daenerys-targaryen', at: 44, person: 'barristan-selmy' },
      { owner: 'daenerys-targaryen', at: 44, person: 'grey-worm' },
      { owner: 'daenerys-targaryen', at: 44, person: 'daario-naharis' },
      { owner: 'daenerys-targaryen', at: 45, person: 'hizdahr-zo-loraq' },
      { owner: 'daenerys-targaryen', at: 45, person: 'barristan-selmy' },
      { owner: 'daenerys-targaryen', at: 45, person: 'missandei' },
      { owner: 'daenerys-targaryen', at: 45, person: 'daario-naharis' },
      { owner: 'daenerys-targaryen', at: 47, person: 'hizdahr-zo-loraq' },
      { owner: 'daenerys-targaryen', at: 47, person: 'daario-naharis' },
      { owner: 'daenerys-targaryen', at: 48, person: 'tyrion-lannister' },
      { owner: 'daenerys-targaryen', at: 48, person: 'jorah-mormont' },
      { owner: 'daenerys-targaryen', at: 49, person: 'hizdahr-zo-loraq' },
      { owner: 'daenerys-targaryen', at: 49, person: 'jorah-mormont' },
      { owner: 'daenerys-targaryen', at: 49, person: 'daario-naharis' },
      { owner: 'daenerys-targaryen', at: 49, person: 'missandei' },
      { owner: 'daenerys-targaryen', at: 50, person: 'drogon' },
      { owner: 'barristan-selmy', at: 42, person: 'daenerys-targaryen' },
      { owner: 'barristan-selmy', at: 44, person: 'daenerys-targaryen' },
      { owner: 'barristan-selmy', at: 44, person: 'daario-naharis' },
      { owner: 'daario-naharis', at: 41, person: 'daenerys-targaryen' },
      { owner: 'daario-naharis', at: 42, person: 'grey-worm' },
      { owner: 'daario-naharis', at: 44, person: 'daenerys-targaryen' },
      { owner: 'daario-naharis', at: 45, person: 'daenerys-targaryen' },
      { owner: 'daario-naharis', at: 45, person: 'hizdahr-zo-loraq' },
      { owner: 'daario-naharis', at: 47, person: 'daenerys-targaryen' },
      { owner: 'daario-naharis', at: 47, person: 'hizdahr-zo-loraq' },
      { owner: 'daario-naharis', at: 49, person: 'daenerys-targaryen' },
      { owner: 'daario-naharis', at: 49, person: 'hizdahr-zo-loraq' },
      { owner: 'daario-naharis', at: 49, person: 'jorah-mormont' },
      { owner: 'daario-naharis', at: 50, person: 'daenerys-targaryen' },
      { owner: 'daario-naharis', at: 50, person: 'jorah-mormont' },
      { owner: 'daario-naharis', at: 50, person: 'grey-worm' },
      { owner: 'grey-worm', at: 41, person: 'daenerys-targaryen' },
      { owner: 'grey-worm', at: 42, person: 'daario-naharis' },
      { owner: 'grey-worm', at: 45, person: 'missandei' },
      { owner: 'grey-worm', at: 45, person: 'barristan-selmy' },
      { owner: 'grey-worm', at: 50, person: 'daario-naharis' },
      { owner: 'grey-worm', at: 50, person: 'daenerys-targaryen' },
      { owner: 'grey-worm', at: 50, person: 'jorah-mormont' },
      { owner: 'missandei', at: 45, person: 'grey-worm' },
      { owner: 'missandei', at: 45, person: 'daenerys-targaryen' },
      { owner: 'missandei', at: 49, person: 'daenerys-targaryen' },
      { owner: 'missandei', at: 50, person: 'daario-naharis' },
      { owner: 'missandei', at: 50, person: 'tyrion-lannister' },
      { owner: 'drogon', at: 42, person: 'daenerys-targaryen' },
      { owner: 'drogon', at: 49, person: 'daenerys-targaryen' },
      { owner: 'drogon', at: 50, person: 'daenerys-targaryen' },
      { owner: 'rhaegal', at: 45, person: 'daenerys-targaryen' },
      { owner: 'viserion', at: 45, person: 'daenerys-targaryen' },
    ] as const)(
      'rewords $owner’s card in its episode $at snapshot for $person',
      ({ owner, at, person }) => {
        const card = said(owner, person, ep(at))

        expect(card).toBeDefined()
        expect(card).not.toBe(said(owner, person, ep(at - 1)))
      },
    )

    // A show card read at its snapshot's ordering chapter: a book reader
    // there sees no card for the person, or other words.
    it.each([
      {
        owner: 'hizdahr-zo-loraq',
        at: 44,
        person: 'daenerys-targaryen',
        other: 283,
      },
      {
        owner: 'hizdahr-zo-loraq',
        at: 45,
        person: 'daenerys-targaryen',
        other: 295,
      },
      {
        owner: 'hizdahr-zo-loraq',
        at: 45,
        person: 'barristan-selmy',
        other: 295,
      },
      { owner: 'hizdahr-zo-loraq', at: 45, person: 'rhaegal', other: 295 },
      {
        owner: 'hizdahr-zo-loraq',
        at: 47,
        person: 'daenerys-targaryen',
        other: 315,
      },
      {
        owner: 'hizdahr-zo-loraq',
        at: 49,
        person: 'daenerys-targaryen',
        other: 324,
      },
      {
        owner: 'hizdahr-zo-loraq',
        at: 49,
        person: 'daario-naharis',
        other: 324,
      },
      {
        owner: 'daenerys-targaryen',
        at: 41,
        person: 'daario-naharis',
        other: 274,
      },
      { owner: 'daenerys-targaryen', at: 41, person: 'grey-worm', other: 274 },
      { owner: 'daenerys-targaryen', at: 41, person: 'rhaegal', other: 274 },
      { owner: 'daenerys-targaryen', at: 41, person: 'viserion', other: 274 },
      {
        owner: 'daenerys-targaryen',
        at: 42,
        person: 'barristan-selmy',
        other: 274,
      },
      { owner: 'daenerys-targaryen', at: 42, person: 'drogon', other: 274 },
      {
        owner: 'daenerys-targaryen',
        at: 42,
        person: 'daario-naharis',
        other: 274,
      },
      { owner: 'daenerys-targaryen', at: 42, person: 'missandei', other: 274 },
      {
        owner: 'daenerys-targaryen',
        at: 44,
        person: 'barristan-selmy',
        other: 283,
      },
      {
        owner: 'daenerys-targaryen',
        at: 44,
        person: 'hizdahr-zo-loraq',
        other: 283,
      },
      { owner: 'daenerys-targaryen', at: 44, person: 'grey-worm', other: 283 },
      {
        owner: 'daenerys-targaryen',
        at: 44,
        person: 'daario-naharis',
        other: 283,
      },
      {
        owner: 'daenerys-targaryen',
        at: 45,
        person: 'hizdahr-zo-loraq',
        other: 295,
      },
      {
        owner: 'daenerys-targaryen',
        at: 45,
        person: 'barristan-selmy',
        other: 295,
      },
      { owner: 'daenerys-targaryen', at: 45, person: 'missandei', other: 295 },
      { owner: 'daenerys-targaryen', at: 45, person: 'rhaegal', other: 295 },
      {
        owner: 'daenerys-targaryen',
        at: 45,
        person: 'daario-naharis',
        other: 295,
      },
      {
        owner: 'daenerys-targaryen',
        at: 47,
        person: 'jorah-mormont',
        other: 315,
      },
      {
        owner: 'daenerys-targaryen',
        at: 47,
        person: 'tyrion-lannister',
        other: 315,
      },
      {
        owner: 'daenerys-targaryen',
        at: 47,
        person: 'hizdahr-zo-loraq',
        other: 315,
      },
      {
        owner: 'daenerys-targaryen',
        at: 47,
        person: 'daario-naharis',
        other: 315,
      },
      {
        owner: 'daenerys-targaryen',
        at: 48,
        person: 'tyrion-lannister',
        other: 338,
      },
      {
        owner: 'daenerys-targaryen',
        at: 48,
        person: 'jorah-mormont',
        other: 338,
      },
      { owner: 'daenerys-targaryen', at: 49, person: 'drogon', other: 324 },
      {
        owner: 'daenerys-targaryen',
        at: 49,
        person: 'hizdahr-zo-loraq',
        other: 324,
      },
      {
        owner: 'daenerys-targaryen',
        at: 49,
        person: 'jorah-mormont',
        other: 324,
      },
      {
        owner: 'daenerys-targaryen',
        at: 49,
        person: 'daario-naharis',
        other: 324,
      },
      { owner: 'daenerys-targaryen', at: 49, person: 'missandei', other: 324 },
      { owner: 'daenerys-targaryen', at: 50, person: 'drogon', other: 343 },
      {
        owner: 'barristan-selmy',
        at: 42,
        person: 'daenerys-targaryen',
        other: 274,
      },
      {
        owner: 'barristan-selmy',
        at: 44,
        person: 'daenerys-targaryen',
        other: 283,
      },
      { owner: 'barristan-selmy', at: 44, person: 'grey-worm', other: 283 },
      {
        owner: 'barristan-selmy',
        at: 44,
        person: 'daario-naharis',
        other: 283,
      },
      {
        owner: 'daario-naharis',
        at: 41,
        person: 'daenerys-targaryen',
        other: 274,
      },
      { owner: 'daario-naharis', at: 42, person: 'grey-worm', other: 274 },
      {
        owner: 'daario-naharis',
        at: 44,
        person: 'daenerys-targaryen',
        other: 283,
      },
      {
        owner: 'daario-naharis',
        at: 44,
        person: 'hizdahr-zo-loraq',
        other: 283,
      },
      {
        owner: 'daario-naharis',
        at: 45,
        person: 'daenerys-targaryen',
        other: 295,
      },
      {
        owner: 'daario-naharis',
        at: 45,
        person: 'barristan-selmy',
        other: 295,
      },
      {
        owner: 'daario-naharis',
        at: 45,
        person: 'hizdahr-zo-loraq',
        other: 295,
      },
      {
        owner: 'daario-naharis',
        at: 47,
        person: 'daenerys-targaryen',
        other: 315,
      },
      {
        owner: 'daario-naharis',
        at: 47,
        person: 'hizdahr-zo-loraq',
        other: 315,
      },
      {
        owner: 'daario-naharis',
        at: 49,
        person: 'daenerys-targaryen',
        other: 324,
      },
      {
        owner: 'daario-naharis',
        at: 49,
        person: 'hizdahr-zo-loraq',
        other: 324,
      },
      { owner: 'daario-naharis', at: 49, person: 'jorah-mormont', other: 324 },
      {
        owner: 'daario-naharis',
        at: 50,
        person: 'daenerys-targaryen',
        other: 327,
      },
      { owner: 'daario-naharis', at: 50, person: 'jorah-mormont', other: 327 },
      {
        owner: 'daario-naharis',
        at: 50,
        person: 'tyrion-lannister',
        other: 327,
      },
      { owner: 'daario-naharis', at: 50, person: 'grey-worm', other: 327 },
      { owner: 'grey-worm', at: 41, person: 'daenerys-targaryen', other: 274 },
      { owner: 'grey-worm', at: 42, person: 'daario-naharis', other: 274 },
      { owner: 'grey-worm', at: 44, person: 'barristan-selmy', other: 283 },
      { owner: 'grey-worm', at: 45, person: 'missandei', other: 295 },
      { owner: 'grey-worm', at: 45, person: 'barristan-selmy', other: 295 },
      { owner: 'grey-worm', at: 50, person: 'daario-naharis', other: 327 },
      { owner: 'grey-worm', at: 50, person: 'tyrion-lannister', other: 327 },
      { owner: 'grey-worm', at: 50, person: 'daenerys-targaryen', other: 327 },
      { owner: 'grey-worm', at: 50, person: 'jorah-mormont', other: 327 },
      { owner: 'missandei', at: 45, person: 'grey-worm', other: 295 },
      { owner: 'missandei', at: 45, person: 'daenerys-targaryen', other: 295 },
      { owner: 'missandei', at: 49, person: 'daenerys-targaryen', other: 324 },
      { owner: 'missandei', at: 49, person: 'tyrion-lannister', other: 324 },
      { owner: 'missandei', at: 50, person: 'daario-naharis', other: 327 },
      { owner: 'missandei', at: 50, person: 'tyrion-lannister', other: 327 },
      { owner: 'drogon', at: 42, person: 'daenerys-targaryen', other: 274 },
      { owner: 'drogon', at: 42, person: 'rhaegal', other: 274 },
      { owner: 'drogon', at: 42, person: 'viserion', other: 274 },
      { owner: 'drogon', at: 49, person: 'daenerys-targaryen', other: 324 },
      { owner: 'drogon', at: 50, person: 'daenerys-targaryen', other: 343 },
      { owner: 'rhaegal', at: 41, person: 'daenerys-targaryen', other: 274 },
      { owner: 'rhaegal', at: 41, person: 'viserion', other: 274 },
      { owner: 'rhaegal', at: 41, person: 'drogon', other: 274 },
      { owner: 'rhaegal', at: 45, person: 'daenerys-targaryen', other: 295 },
      { owner: 'rhaegal', at: 45, person: 'hizdahr-zo-loraq', other: 295 },
      { owner: 'viserion', at: 41, person: 'daenerys-targaryen', other: 274 },
      { owner: 'viserion', at: 41, person: 'rhaegal', other: 274 },
      { owner: 'viserion', at: 41, person: 'drogon', other: 274 },
      { owner: 'viserion', at: 45, person: 'daenerys-targaryen', other: 295 },
      { owner: 'viserion', at: 45, person: 'hizdahr-zo-loraq', other: 295 },
    ] as const)(
      'keeps $owner’s episode $at card for $person from a book reader at $other',
      ({ owner, at, person, other }) => {
        const card = said(owner, person, ep(at))

        expect(card).toBeDefined()
        expect(said(owner, person, ch(other))).not.toBe(card)
      },
    )

    // Barristan dies in "Sons of the Harpy" (44) and Hizdahr in "The Dance
    // of Dragons" (49): each told on a card that changes at its episode.
    it.each([
      { owner: 'daenerys-targaryen', at: 44, person: 'barristan-selmy' },
      { owner: 'grey-worm', at: 44, person: 'barristan-selmy' },
      { owner: 'daario-naharis', at: 45, person: 'barristan-selmy' },
      { owner: 'hizdahr-zo-loraq', at: 45, person: 'barristan-selmy' },
      { owner: 'daenerys-targaryen', at: 49, person: 'hizdahr-zo-loraq' },
      { owner: 'daario-naharis', at: 49, person: 'hizdahr-zo-loraq' },
    ] as const)(
      'tells a death on $owner’s card for $person at $at',
      ({ owner, at, person }) => {
        const card = said(owner, person, ep(at))

        expect(card).toMatch(deathWords[locale])
        expect(card).not.toBe(said(owner, person, ep(at - 1)))
      },
    )

    it('tells Barristan’s death on his own card for Daenerys at 44, in the past', () => {
      const card = said('barristan-selmy', 'daenerys-targaryen', ep(44))

      expect(card).toMatch(
        locale === 'it' ?
          /^La regina che serviva\./u
        : /^The queen he served\./u,
      )
      expect(card).toMatch(deathWords[locale])
      expect(said('barristan-selmy', 'daenerys-targaryen', ep(43))).toMatch(
        locale === 'it' ? /^La regina che serve\./u : /^The queen he serves\./u,
      )
    })

    it('tells Hizdahr’s death on his own card for Daenerys at 49, in the past', () => {
      const card = said('hizdahr-zo-loraq', 'daenerys-targaryen', ep(49))

      expect(card).toMatch(
        locale === 'it' ?
          /^La regina che doveva sposare\./u
        : /^The queen he was to marry\./u,
      )
      expect(card).toMatch(deathWords[locale])
      expect(said('hizdahr-zo-loraq', 'daenerys-targaryen', ep(48))).toMatch(
        locale === 'it' ?
          /^La regina che sposerà\./u
        : /^The queen he is to marry\./u,
      )
    })

    it('drops the wedding plan from Daenerys’s card on Hizdahr at 49', () => {
      expect(said('daenerys-targaryen', 'hizdahr-zo-loraq', ep(48))).toMatch(
        locale === 'it' ? /che Daenerys sposerà\./u : /she is to marry\./u,
      )
      expect(said('daenerys-targaryen', 'hizdahr-zo-loraq', ep(49))).toMatch(
        locale === 'it' ?
          /che Daenerys doveva sposare\./u
        : /she was to marry\./u,
      )
      expect(said('daario-naharis', 'hizdahr-zo-loraq', ep(49))).toMatch(
        locale === 'it' ? /doveva sposare/u : /was to marry/u,
      )
    })

    // Season 8 retypes Barristan's card on Daenerys at her death, "The Iron
    // Throne" (73), in thronesSeason8OlderCards.test.ts (#2692).
    it('keeps the cards Barristan and Hizdahr die with', () => {
      const end = ep(archive.series.episodeCeiling)

      expect(projected('barristan-selmy', ep(72), locale)).toStrictEqual(
        projected('barristan-selmy', ep(44), locale),
      )
      expect(projected('hizdahr-zo-loraq', end, locale)).toStrictEqual(
        projected('hizdahr-zo-loraq', ep(49), locale),
      )
    })

    it('leaves Grey Worm wounded, not dead, from 44', () => {
      const wounded = locale === 'it' ? /ferit[oa]/u : /\bwounded\b/u

      expect(said('daenerys-targaryen', 'grey-worm', ep(44))).toMatch(wounded)
      expect(said('missandei', 'grey-worm', ep(45))).toMatch(wounded)

      for (const [owner, at] of [
        ['daenerys-targaryen', 44],
        ['missandei', 45],
        ['daario-naharis', 50],
      ] as const) {
        expect(said(owner, 'grey-worm', ep(at)) ?? '').not.toMatch(
          deathWords[locale],
        )
      }

      expect(people('daario-naharis', ep(50))).toContain('grey-worm')
    })

    it('flies Daenerys off on Drogon at 49, not before', () => {
      const flies =
        locale === 'it' ? /vola(?:re)? via/u : /\bfl(?:y|ies) (?:off|away)\b/u

      for (const owner of ['missandei', 'daario-naharis']) {
        expect(said(owner, 'daenerys-targaryen', ep(49))).toMatch(flies)
        expect(said(owner, 'daenerys-targaryen', ep(48)) ?? '').not.toMatch(
          flies,
        )
      }

      expect(said('drogon', 'daenerys-targaryen', ep(49))).toMatch(
        locale === 'it' ? /vola via con lei/u : /flies off with her/u,
      )
      expect(said('drogon', 'daenerys-targaryen', ep(48))).not.toMatch(
        locale === 'it' ? /vola via con lei/u : /flies off with her/u,
      )
      expect(said('drogon', 'daenerys-targaryen', ep(50))).toMatch(
        locale === 'it' ? /Mare Dothraki/u : /Dothraki Sea/u,
      )
    })

    it('sends Daario and Jorah after the queen at 50, not before', () => {
      const leaves = locale === 'it' ? /\bpart(?:e|ono)\b/u : /\brides? out\b/u

      for (const [owner, person] of [
        ['daario-naharis', 'daenerys-targaryen'],
        ['daario-naharis', 'jorah-mormont'],
        ['grey-worm', 'daario-naharis'],
        ['grey-worm', 'jorah-mormont'],
        ['missandei', 'daario-naharis'],
      ] as const) {
        expect(said(owner, person, ep(50))).toMatch(leaves)
        expect(said(owner, person, ep(49)) ?? '').not.toMatch(leaves)
      }
    })

    it('brings Tyrion to Daenerys at 47 and makes him her adviser at 48', () => {
      expect(people('daenerys-targaryen', ep(46))).not.toContain(
        'tyrion-lannister',
      )
      expect(typeOf('daenerys-targaryen', 'tyrion-lannister', ep(47))).toBe(
        locale === 'it' ? 'Dono di Jorah' : 'Jorah’s gift',
      )
      expect(typeOf('daenerys-targaryen', 'tyrion-lannister', ep(48))).toBe(
        locale === 'it' ? 'Consigliere' : 'Adviser',
      )
    })

    it.each([
      {
        owner: 'daenerys-targaryen',
        at: 44,
        person: 'hizdahr-zo-loraq',
        en: 'Petitioner',
        it: 'Supplice',
      },
      {
        owner: 'daenerys-targaryen',
        at: 45,
        person: 'hizdahr-zo-loraq',
        en: 'Betrothed',
        it: 'Promesso sposo',
      },
      {
        owner: 'hizdahr-zo-loraq',
        at: 44,
        person: 'daenerys-targaryen',
        en: 'Queen',
        it: 'Regina',
      },
      {
        owner: 'hizdahr-zo-loraq',
        at: 45,
        person: 'daenerys-targaryen',
        en: 'Betrothed',
        it: 'Promessa sposa',
      },
      {
        owner: 'hizdahr-zo-loraq',
        at: 45,
        person: 'barristan-selmy',
        en: 'Queen’s knight',
        it: 'Cavaliere della regina',
      },
      {
        owner: 'hizdahr-zo-loraq',
        at: 49,
        person: 'daario-naharis',
        en: 'Rival',
        it: 'Rivale',
      },
      {
        owner: 'daenerys-targaryen',
        at: 41,
        person: 'rhaegal',
        en: 'Dragon',
        it: 'Drago',
      },
      {
        owner: 'barristan-selmy',
        at: 44,
        person: 'grey-worm',
        en: 'Comrade in arms',
        it: 'Compagno d’armi',
      },
      {
        owner: 'barristan-selmy',
        at: 44,
        person: 'daario-naharis',
        en: 'Sellsword',
        it: 'Mercenario',
      },
      {
        owner: 'daario-naharis',
        at: 42,
        person: 'grey-worm',
        en: 'Comrade in arms',
        it: 'Compagno d’armi',
      },
      {
        owner: 'daario-naharis',
        at: 44,
        person: 'hizdahr-zo-loraq',
        en: 'Petitioner',
        it: 'Supplice',
      },
      {
        owner: 'daario-naharis',
        at: 45,
        person: 'hizdahr-zo-loraq',
        en: 'Queen’s betrothed',
        it: 'Promesso sposo della regina',
      },
      {
        owner: 'daario-naharis',
        at: 47,
        person: 'hizdahr-zo-loraq',
        en: 'Rival',
        it: 'Rivale',
      },
      {
        owner: 'daario-naharis',
        at: 45,
        person: 'barristan-selmy',
        en: 'Queen’s knight',
        it: 'Cavaliere della regina',
      },
      {
        owner: 'daario-naharis',
        at: 50,
        person: 'jorah-mormont',
        en: 'Companion',
        it: 'Compagno di viaggio',
      },
      {
        owner: 'daario-naharis',
        at: 50,
        person: 'tyrion-lannister',
        en: 'Queen’s adviser',
        it: 'Consigliere della regina',
      },
      {
        owner: 'grey-worm',
        at: 44,
        person: 'barristan-selmy',
        en: 'Rescuer',
        it: 'Salvatore',
      },
      {
        owner: 'grey-worm',
        at: 45,
        person: 'missandei',
        en: 'Beloved',
        it: 'Amata',
      },
      {
        owner: 'grey-worm',
        at: 50,
        person: 'tyrion-lannister',
        en: 'Ally',
        it: 'Alleato',
      },
      {
        owner: 'grey-worm',
        at: 50,
        person: 'jorah-mormont',
        en: 'Teacher',
        it: 'Maestro',
      },
      {
        owner: 'missandei',
        at: 45,
        person: 'grey-worm',
        en: 'Beloved',
        it: 'Amato',
      },
      {
        owner: 'missandei',
        at: 49,
        person: 'tyrion-lannister',
        en: 'Rescuer',
        it: 'Salvatore',
      },
      {
        owner: 'missandei',
        at: 50,
        person: 'tyrion-lannister',
        en: 'Ally',
        it: 'Alleato',
      },
      {
        owner: 'missandei',
        at: 50,
        person: 'daario-naharis',
        en: 'Sellsword captain',
        it: 'Capitano mercenario',
      },
      {
        owner: 'drogon',
        at: 42,
        person: 'rhaegal',
        en: 'Brood brother',
        it: 'Fratello di covata',
      },
      {
        owner: 'rhaegal',
        at: 45,
        person: 'hizdahr-zo-loraq',
        en: 'Captive',
        it: 'Prigioniero',
      },
    ] as const)(
      'labels $owner’s card for $person at $at',
      ({ owner, at, person, en, it: italian }) => {
        expect(typeOf(owner, person, ep(at))).toBe(
          locale === 'it' ? italian : en,
        )
      },
    )

    // Stage 6 (#1968) opens his book page at Daenerys I (274), his gate.
    it('keeps Hizdahr off book pages to his book gate', () => {
      for (const at of [271, 272, 273]) {
        expect(projected('hizdahr-zo-loraq', ch(at), locale)).toStrictEqual([])
      }
    })

    it('opens Hizdahr’s show cards at 44, not before', () => {
      expect(projected('hizdahr-zo-loraq', ep(43), locale)).toStrictEqual([])
      expect(people('hizdahr-zo-loraq', ep(44))).toStrictEqual([
        'daenerys-targaryen',
      ])
    })

    // A Feast for Crows tells nothing of Meereen: a book reader keeps stage
    // 4's pages through the stage, to stage 6's first Dance pins (#1968,
    // Daenerys I at 274).
    it.each(meereenOwners)(
      'keeps %s’s book page as stage 4 left it',
      (owner) => {
        const stage4 = projected(owner, ch(225), locale)

        for (const at of [271, 272, 273]) {
          expect(projected(owner, ch(at), locale)).toStrictEqual(stage4)
        }
        const cards = projected(owner, ch(271), locale)

        for (const { summary } of cards) {
          expect(summary).not.toMatch(meereenWords[locale])
        }
      },
    )

    it('keeps the books’ Barristan alive at 271', () => {
      for (const owner of [
        'daenerys-targaryen',
        'daario-naharis',
        'missandei',
      ]) {
        expect(said(owner, 'barristan-selmy', ch(271)) ?? '').not.toMatch(
          deathWords[locale],
        )
      }
    })
  },
)

// Winterfell (#1862): the fifth stage's Winterfell group. The show takes
// Sansa from the Vale to Winterfell and Ramsay; the books keep her in the
// Vale as Alayne and tell the Boltons at Winterfell only past the stage, so
// every entry belongs to one medium. Each row is pinned by hand from the
// episode and chapter that tell it.
describe.each(LOCALES)(
  'Game of Thrones stage-5 Winterfell revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const deathWords = {
      en: /\b(?:died|dies|dead|death|killed|kills)\b/u,
      it: /(?:mort[aoie]|muor[ei]|uccis[aoie]|uccid)/u,
    }

    it('stops telling Petyr travelling with Sansa once he leaves at 44', () => {
      const travels = { en: /travels with Sansa/u, it: /viaggia con Sansa/u }[
        locale
      ]

      for (const owner of ['brienne-of-tarth', 'podrick-payne']) {
        expect(said(owner, 'petyr-baelish', ep(43))).toMatch(travels)
        expect(said(owner, 'petyr-baelish', ep(45))).not.toMatch(travels)
      }

      expect(said('brienne-of-tarth', 'petyr-baelish', ep(50))).not.toMatch(
        travels,
      )
      expect(said('roose-bolton', 'petyr-baelish', ep(43))).toMatch(
        { en: /who brings Sansa/u, it: /che porta Sansa/u }[locale],
      )
      expect(said('roose-bolton', 'petyr-baelish', ep(45))).toMatch(
        { en: /who brought Sansa/u, it: /che ha portato Sansa/u }[locale],
      )
      expect(said('petyr-baelish', 'roose-bolton', ep(43))).toMatch(
        { en: /who doubts/u, it: /che dubita/u }[locale],
      )
      expect(said('petyr-baelish', 'roose-bolton', ep(45))).toMatch(
        { en: /who doubted/u, it: /che ha dubitato/u }[locale],
      )
      expect(said('petyr-baelish', 'roose-bolton', ep(46))).toMatch(
        { en: /who doubted/u, it: /che ha dubitato/u }[locale],
      )
    })

    it.each([
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 42,
        person: 'brienne-of-tarth',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 43, person: 'ramsay-snow' },
      { owner: 'sansa-stark', unit: 'episode', at: 43, person: 'roose-bolton' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 44,
        person: 'stannis-baratheon',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 45,
        person: 'theon-greyjoy',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 45, person: 'myranda' },
      { owner: 'sansa-stark', unit: 'episode', at: 45, person: 'walda-frey' },
      { owner: 'sansa-stark', unit: 'episode', at: 48, person: 'bran-stark' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 236,
        person: 'nestor-royce',
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 236,
        person: 'lothor-brune',
      },
      { owner: 'sansa-stark', unit: 'chapter', at: 249, person: 'yohn-royce' },
      { owner: 'sansa-stark', unit: 'chapter', at: 249, person: 'lyn-corbray' },
      { owner: 'sansa-stark', unit: 'chapter', at: 267, person: 'mya-stone' },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 267,
        person: 'lothor-brune',
      },
      { owner: 'sansa-stark', unit: 'chapter', at: 267, person: 'jon-snow' },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 42,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 43,
        person: 'ramsay-snow',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 43,
        person: 'roose-bolton',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 44,
        person: 'cersei-lannister',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 44,
        person: 'stannis-baratheon',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 46,
        person: 'lancel-lannister',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 47,
        person: 'olenna-tyrell',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 236,
        person: 'nestor-royce',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 236,
        person: 'lothor-brune',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 236,
        person: 'oswell-kettleblack',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 249,
        person: 'yohn-royce',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 249,
        person: 'lyn-corbray',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 249,
        person: 'anya-waynwood',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 267,
        person: 'robin-arryn',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 267,
        person: 'cersei-lannister',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 43,
        person: 'sansa-stark',
      },
      { owner: 'theon-greyjoy', unit: 'episode', at: 45, person: 'myranda' },
      { owner: 'roose-bolton', unit: 'episode', at: 43, person: 'sansa-stark' },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 43,
        person: 'petyr-baelish',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 45, person: 'walda-frey' },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 45,
        person: 'stannis-baratheon',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 42,
        person: 'sansa-stark',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 42,
        person: 'petyr-baelish',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
      },
      { owner: 'robin-arryn', unit: 'episode', at: 41, person: 'yohn-royce' },
      {
        owner: 'robin-arryn',
        unit: 'chapter',
        at: 236,
        person: 'lothor-brune',
      },
      { owner: 'robin-arryn', unit: 'chapter', at: 236, person: 'marillion' },
      { owner: 'robin-arryn', unit: 'chapter', at: 249, person: 'yohn-royce' },
      { owner: 'robin-arryn', unit: 'chapter', at: 267, person: 'mya-stone' },
      { owner: 'yohn-royce', unit: 'episode', at: 41, person: 'robin-arryn' },
      {
        owner: 'yohn-royce',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
      },
      { owner: 'yohn-royce', unit: 'chapter', at: 249, person: 'robin-arryn' },
      { owner: 'yohn-royce', unit: 'chapter', at: 249, person: 'lyn-corbray' },
      {
        owner: 'yohn-royce',
        unit: 'chapter',
        at: 249,
        person: 'anya-waynwood',
      },
      { owner: 'yohn-royce', unit: 'chapter', at: 249, person: 'sansa-stark' },
      {
        owner: 'nestor-royce',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
      },
      {
        owner: 'nestor-royce',
        unit: 'chapter',
        at: 236,
        person: 'sansa-stark',
      },
      { owner: 'nestor-royce', unit: 'chapter', at: 236, person: 'marillion' },
      { owner: 'nestor-royce', unit: 'chapter', at: 236, person: 'yohn-royce' },
      { owner: 'marillion', unit: 'chapter', at: 236, person: 'nestor-royce' },
      { owner: 'mya-stone', unit: 'chapter', at: 267, person: 'sansa-stark' },
      { owner: 'mya-stone', unit: 'chapter', at: 267, person: 'robin-arryn' },
      {
        owner: 'lyn-corbray',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
      },
      { owner: 'lyn-corbray', unit: 'chapter', at: 249, person: 'yohn-royce' },
      {
        owner: 'anya-waynwood',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
      },
      {
        owner: 'anya-waynwood',
        unit: 'chapter',
        at: 249,
        person: 'yohn-royce',
      },
      {
        owner: 'anya-waynwood',
        unit: 'chapter',
        at: 249,
        person: 'lyn-corbray',
      },
      {
        owner: 'anya-waynwood',
        unit: 'chapter',
        at: 267,
        person: 'sansa-stark',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 43, person: 'sansa-stark' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 43,
        person: 'petyr-baelish',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 45, person: 'walda-frey' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 49,
        person: 'stannis-baratheon',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 42,
        person: 'petyr-baelish',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 43,
        person: 'stannis-baratheon',
      },
      { owner: 'myranda', unit: 'episode', at: 43, person: 'sansa-stark' },
      {
        owner: 'oswell-kettleblack',
        unit: 'chapter',
        at: 236,
        person: 'lothor-brune',
      },
      { owner: 'walda-frey', unit: 'episode', at: 45, person: 'roose-bolton' },
      { owner: 'walda-frey', unit: 'episode', at: 45, person: 'ramsay-snow' },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 236,
        person: 'sansa-stark',
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 236,
        person: 'oswell-kettleblack',
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 236,
        person: 'robin-arryn',
      },
      { owner: 'lothor-brune', unit: 'chapter', at: 236, person: 'marillion' },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 249,
        person: 'lyn-corbray',
      },
      { owner: 'lothor-brune', unit: 'chapter', at: 267, person: 'mya-stone' },
    ] as const)(
      'opens $owner’s $unit $at snapshot with $person',
      ({ owner, unit, at, person }) => {
        expect(people(owner, markIn(unit, at - 1))).not.toContain(person)
        expect(people(owner, markIn(unit, at))).toContain(person)
      },
    )

    it.each([
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
      },
      { owner: 'sansa-stark', unit: 'chapter', at: 236, person: 'marillion' },
      { owner: 'sansa-stark', unit: 'chapter', at: 236, person: 'robin-arryn' },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
      },
      { owner: 'sansa-stark', unit: 'chapter', at: 249, person: 'robin-arryn' },
      { owner: 'sansa-stark', unit: 'chapter', at: 249, person: 'marillion' },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 267,
        person: 'petyr-baelish',
      },
      { owner: 'sansa-stark', unit: 'chapter', at: 267, person: 'robin-arryn' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 41,
        person: 'petyr-baelish',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 41, person: 'robin-arryn' },
      { owner: 'sansa-stark', unit: 'episode', at: 41, person: 'yohn-royce' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 42,
        person: 'petyr-baelish',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 43,
        person: 'petyr-baelish',
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 44,
        person: 'petyr-baelish',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 45, person: 'ramsay-snow' },
      { owner: 'sansa-stark', unit: 'episode', at: 45, person: 'roose-bolton' },
      { owner: 'sansa-stark', unit: 'episode', at: 46, person: 'ramsay-snow' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 46,
        person: 'theon-greyjoy',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 46, person: 'myranda' },
      { owner: 'sansa-stark', unit: 'episode', at: 46, person: 'roose-bolton' },
      { owner: 'sansa-stark', unit: 'episode', at: 47, person: 'ramsay-snow' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 47,
        person: 'theon-greyjoy',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 47, person: 'walda-frey' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 48,
        person: 'theon-greyjoy',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 50, person: 'myranda' },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 50,
        person: 'theon-greyjoy',
      },
      { owner: 'sansa-stark', unit: 'episode', at: 50, person: 'ramsay-snow' },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 236,
        person: 'sansa-stark',
      },
      { owner: 'petyr-baelish', unit: 'chapter', at: 236, person: 'marillion' },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 249,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 249,
        person: 'lothor-brune',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 267,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 267,
        person: 'anya-waynwood',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 41,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 41,
        person: 'robin-arryn',
      },
      { owner: 'petyr-baelish', unit: 'episode', at: 41, person: 'yohn-royce' },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 42,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 43,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 44,
        person: 'sansa-stark',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 46,
        person: 'cersei-lannister',
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 46,
        person: 'sansa-stark',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 43,
        person: 'ramsay-snow',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 43,
        person: 'roose-bolton',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 45,
        person: 'sansa-stark',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 45,
        person: 'ramsay-snow',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 46,
        person: 'sansa-stark',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 46,
        person: 'ramsay-snow',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 47,
        person: 'sansa-stark',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 47,
        person: 'ramsay-snow',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 48,
        person: 'sansa-stark',
      },
      { owner: 'theon-greyjoy', unit: 'episode', at: 50, person: 'myranda' },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 50,
        person: 'sansa-stark',
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 50,
        person: 'ramsay-snow',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 43, person: 'ramsay-snow' },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 43,
        person: 'theon-greyjoy',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 45, person: 'ramsay-snow' },
      { owner: 'roose-bolton', unit: 'episode', at: 45, person: 'sansa-stark' },
      { owner: 'roose-bolton', unit: 'episode', at: 46, person: 'sansa-stark' },
      { owner: 'roose-bolton', unit: 'episode', at: 48, person: 'ramsay-snow' },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 48,
        person: 'stannis-baratheon',
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
      },
      { owner: 'roose-bolton', unit: 'episode', at: 50, person: 'ramsay-snow' },
      { owner: 'roose-bolton', unit: 'episode', at: 50, person: 'sansa-stark' },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 41,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 42,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 43,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 45,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 45,
        person: 'sansa-stark',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 50,
        person: 'brienne-of-tarth',
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 50,
        person: 'sansa-stark',
      },
      { owner: 'robin-arryn', unit: 'chapter', at: 236, person: 'sansa-stark' },
      { owner: 'robin-arryn', unit: 'chapter', at: 249, person: 'marillion' },
      {
        owner: 'robin-arryn',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
      },
      { owner: 'robin-arryn', unit: 'chapter', at: 267, person: 'sansa-stark' },
      {
        owner: 'robin-arryn',
        unit: 'chapter',
        at: 267,
        person: 'lothor-brune',
      },
      {
        owner: 'robin-arryn',
        unit: 'episode',
        at: 41,
        person: 'petyr-baelish',
      },
      { owner: 'robin-arryn', unit: 'episode', at: 41, person: 'sansa-stark' },
      { owner: 'yohn-royce', unit: 'episode', at: 41, person: 'petyr-baelish' },
      { owner: 'marillion', unit: 'chapter', at: 236, person: 'petyr-baelish' },
      { owner: 'marillion', unit: 'chapter', at: 236, person: 'sansa-stark' },
      { owner: 'marillion', unit: 'chapter', at: 236, person: 'lysa-arryn' },
      {
        owner: 'anya-waynwood',
        unit: 'chapter',
        at: 267,
        person: 'petyr-baelish',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 43, person: 'roose-bolton' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 43,
        person: 'theon-greyjoy',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 43, person: 'myranda' },
      { owner: 'ramsay-snow', unit: 'episode', at: 45, person: 'myranda' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 45,
        person: 'theon-greyjoy',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 45, person: 'roose-bolton' },
      { owner: 'ramsay-snow', unit: 'episode', at: 45, person: 'sansa-stark' },
      { owner: 'ramsay-snow', unit: 'episode', at: 46, person: 'sansa-stark' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 46,
        person: 'theon-greyjoy',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 47, person: 'sansa-stark' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 47,
        person: 'theon-greyjoy',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 48, person: 'roose-bolton' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
      },
      { owner: 'ramsay-snow', unit: 'episode', at: 50, person: 'myranda' },
      { owner: 'ramsay-snow', unit: 'episode', at: 50, person: 'sansa-stark' },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 50,
        person: 'theon-greyjoy',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 41,
        person: 'podrick-payne',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 42,
        person: 'podrick-payne',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 42,
        person: 'sansa-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 43,
        person: 'sansa-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 43,
        person: 'podrick-payne',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 45,
        person: 'sansa-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 45,
        person: 'podrick-payne',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 50,
        person: 'sansa-stark',
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 50,
        person: 'podrick-payne',
      },
      { owner: 'myranda', unit: 'episode', at: 43, person: 'ramsay-snow' },
      { owner: 'myranda', unit: 'episode', at: 45, person: 'ramsay-snow' },
      { owner: 'myranda', unit: 'episode', at: 45, person: 'sansa-stark' },
      { owner: 'myranda', unit: 'episode', at: 45, person: 'theon-greyjoy' },
      { owner: 'myranda', unit: 'episode', at: 46, person: 'sansa-stark' },
      { owner: 'myranda', unit: 'episode', at: 50, person: 'sansa-stark' },
      { owner: 'myranda', unit: 'episode', at: 50, person: 'theon-greyjoy' },
      {
        owner: 'oswell-kettleblack',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
      },
      {
        owner: 'oswell-kettleblack',
        unit: 'chapter',
        at: 236,
        person: 'sansa-stark',
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 267,
        person: 'sansa-stark',
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 267,
        person: 'robin-arryn',
      },
    ] as const)(
      'rewords $owner’s card in its $unit $at snapshot for $person',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toBeDefined()
        expect(card).not.toBe(said(owner, person, markIn(unit, at - 1)))
      },
    )

    it.each([
      {
        owner: 'sansa-stark',
        person: 'ramsay-snow',
        unit: 'episode',
        at: 45,
        en: 'Betrothed',
        it: 'Promesso sposo',
      },
      {
        owner: 'sansa-stark',
        person: 'ramsay-snow',
        unit: 'episode',
        at: 46,
        en: 'Husband',
        it: 'Marito',
      },
      {
        owner: 'sansa-stark',
        person: 'roose-bolton',
        unit: 'episode',
        at: 46,
        en: 'Father-in-law',
        it: 'Suocero',
      },
      {
        owner: 'sansa-stark',
        person: 'theon-greyjoy',
        unit: 'episode',
        at: 50,
        en: 'Rescuer',
        it: 'Salvatore',
      },
      {
        owner: 'sansa-stark',
        person: 'myranda',
        unit: 'episode',
        at: 45,
        en: 'Ramsay’s lover',
        it: 'Amante di Ramsay',
      },
      {
        owner: 'sansa-stark',
        person: 'brienne-of-tarth',
        unit: 'episode',
        at: 42,
        en: 'Sworn sword she turns away',
        it: 'Spada giurata che respinge',
      },
      {
        owner: 'sansa-stark',
        person: 'lothor-brune',
        unit: 'chapter',
        at: 236,
        en: 'Petyr’s knight',
        it: 'Cavaliere di Petyr',
      },
      {
        owner: 'sansa-stark',
        person: 'nestor-royce',
        unit: 'chapter',
        at: 236,
        en: 'High Steward',
        it: 'Alto attendente',
      },
      {
        owner: 'sansa-stark',
        person: 'yohn-royce',
        unit: 'chapter',
        at: 249,
        en: 'Lord Declarant',
        it: 'Lord dichiarante',
      },
      {
        owner: 'petyr-baelish',
        person: 'cersei-lannister',
        unit: 'episode',
        at: 44,
        en: 'King’s mother',
        it: 'Madre del re',
      },
      {
        owner: 'petyr-baelish',
        person: 'cersei-lannister',
        unit: 'chapter',
        at: 267,
        en: 'Queen regent',
        it: 'Regina reggente',
      },
      {
        owner: 'petyr-baelish',
        person: 'lancel-lannister',
        unit: 'episode',
        at: 46,
        en: 'Sparrow',
        it: 'Passero',
      },
      {
        owner: 'roose-bolton',
        person: 'sansa-stark',
        unit: 'episode',
        at: 45,
        en: 'Son’s betrothed',
        it: 'Promessa sposa del figlio',
      },
      {
        owner: 'roose-bolton',
        person: 'sansa-stark',
        unit: 'episode',
        at: 46,
        en: 'Daughter-in-law',
        it: 'Nuora',
      },
      {
        owner: 'ramsay-snow',
        person: 'sansa-stark',
        unit: 'episode',
        at: 46,
        en: 'Wife',
        it: 'Moglie',
      },
      {
        owner: 'ramsay-snow',
        person: 'walda-frey',
        unit: 'episode',
        at: 45,
        en: 'Father’s wife',
        it: 'Moglie del padre',
      },
      {
        owner: 'brienne-of-tarth',
        person: 'stannis-baratheon',
        unit: 'episode',
        at: 43,
        en: 'Renly’s killer',
        it: 'Assassino di Renly',
      },
      {
        owner: 'robin-arryn',
        person: 'yohn-royce',
        unit: 'episode',
        at: 41,
        en: 'Guardian',
        it: 'Tutore',
      },
      {
        owner: 'yohn-royce',
        person: 'robin-arryn',
        unit: 'episode',
        at: 41,
        en: 'Ward',
        it: 'Pupillo',
      },
      {
        owner: 'yohn-royce',
        person: 'petyr-baelish',
        unit: 'chapter',
        at: 249,
        en: 'Lord Protector',
        it: 'Lord Protettore',
      },
      {
        owner: 'walda-frey',
        person: 'roose-bolton',
        unit: 'episode',
        at: 45,
        en: 'Husband',
        it: 'Marito',
      },
      {
        owner: 'walda-frey',
        person: 'ramsay-snow',
        unit: 'episode',
        at: 45,
        en: 'Stepson',
        it: 'Figliastro',
      },
      {
        owner: 'lothor-brune',
        person: 'oswell-kettleblack',
        unit: 'chapter',
        at: 236,
        en: 'Man he watches',
        it: 'Uomo che sorveglia',
      },
      {
        owner: 'myranda',
        person: 'sansa-stark',
        unit: 'episode',
        at: 43,
        en: 'Rival',
        it: 'Rivale',
      },
    ] as const)(
      'labels $person on $owner’s $unit $at card',
      ({ owner, person, unit, at, en, it: italian }) => {
        expect(wordsOf([owner, person], markIn(unit, at), locale)?.type).toBe(
          locale === 'it' ? italian : en,
        )
      },
    )

    // Myranda's death at the walls (50) and the singer's in the books (249).
    it.each([
      { owner: 'sansa-stark', unit: 'episode', at: 50, person: 'myranda' },
      { owner: 'theon-greyjoy', unit: 'episode', at: 50, person: 'myranda' },
      { owner: 'ramsay-snow', unit: 'episode', at: 50, person: 'myranda' },
      { owner: 'sansa-stark', unit: 'chapter', at: 249, person: 'marillion' },
      { owner: 'robin-arryn', unit: 'chapter', at: 249, person: 'marillion' },
    ] as const)(
      'tells a death on $owner’s $unit card for $person at $at',
      ({ owner, unit, at, person }) => {
        const card = said(owner, person, markIn(unit, at))

        expect(card).toMatch(deathWords[locale])
        expect(said(owner, person, markIn(unit, at - 1)) ?? '').not.toMatch(
          deathWords[locale],
        )
      },
    )

    it('keeps the cards Myranda dies with in the show and Marillion in the books', () => {
      expect(
        projected('myranda', ep(archive.series.episodeCeiling), locale),
      ).toStrictEqual(projected('myranda', ep(50), locale))
      expect(
        projected('marillion', ch(archive.series.chapterCeiling), locale),
      ).toStrictEqual(projected('marillion', ch(236), locale))
    })

    it.each([
      'lothor-brune',
      'lyn-corbray',
      'mya-stone',
      'nestor-royce',
      'oswell-kettleblack',
    ])('keeps %s off show pages', (owner) => {
      expect(
        projected(owner, ep(archive.series.episodeCeiling), locale),
      ).toStrictEqual([])
    })

    it('keeps myranda off book pages', () => {
      expect(
        projected('myranda', ch(archive.series.chapterCeiling), locale),
      ).toStrictEqual([])
    })

    // Walda's book cards open in Reek III (304), with the North's stage 6
    // (#1965).
    it('opens no book page for walda-frey before Reek III (304)', () => {
      expect(projected('walda-frey', ch(303), locale)).toStrictEqual([])
    })

    // A one-medium card read at its snapshot's own ordering number in the
    // other medium: a reader there sees no card for the person, or other
    // words.
    it.each([
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 41,
        person: 'petyr-baelish',
        other: 273,
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 42,
        person: 'petyr-baelish',
        other: 275,
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 43,
        person: 'petyr-baelish',
        other: 292,
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 44,
        person: 'petyr-baelish',
        other: 313,
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 45,
        person: 'ramsay-snow',
        other: 304,
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 46,
        person: 'ramsay-snow',
        other: 309,
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 47,
        person: 'ramsay-snow',
        other: 318,
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 48,
        person: 'theon-greyjoy',
        other: 330,
      },
      {
        owner: 'sansa-stark',
        unit: 'episode',
        at: 50,
        person: 'myranda',
        other: 323,
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'sansa-stark',
        unit: 'chapter',
        at: 267,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 41,
        person: 'sansa-stark',
        other: 273,
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 42,
        person: 'sansa-stark',
        other: 275,
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 43,
        person: 'sansa-stark',
        other: 292,
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 44,
        person: 'sansa-stark',
        other: 313,
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 46,
        person: 'cersei-lannister',
        other: 309,
      },
      {
        owner: 'petyr-baelish',
        unit: 'episode',
        at: 47,
        person: 'olenna-tyrell',
        other: 318,
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 236,
        person: 'sansa-stark',
        other: 49,
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 249,
        person: 'sansa-stark',
        other: 49,
      },
      {
        owner: 'petyr-baelish',
        unit: 'chapter',
        at: 267,
        person: 'sansa-stark',
        other: 49,
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 43,
        person: 'sansa-stark',
        other: 292,
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 45,
        person: 'sansa-stark',
        other: 304,
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 46,
        person: 'sansa-stark',
        other: 309,
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 47,
        person: 'sansa-stark',
        other: 318,
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 48,
        person: 'sansa-stark',
        other: 330,
      },
      {
        owner: 'theon-greyjoy',
        unit: 'episode',
        at: 50,
        person: 'myranda',
        other: 323,
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 43,
        person: 'ramsay-snow',
        other: 292,
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 45,
        person: 'walda-frey',
        other: 304,
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 46,
        person: 'sansa-stark',
        other: 309,
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 48,
        person: 'ramsay-snow',
        other: 330,
      },
      {
        owner: 'roose-bolton',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
        other: 323,
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 41,
        person: 'brienne-of-tarth',
        other: 273,
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 42,
        person: 'brienne-of-tarth',
        other: 275,
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 43,
        person: 'brienne-of-tarth',
        other: 292,
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 45,
        person: 'brienne-of-tarth',
        other: 304,
      },
      {
        owner: 'podrick-payne',
        unit: 'episode',
        at: 50,
        person: 'brienne-of-tarth',
        other: 323,
      },
      {
        owner: 'robin-arryn',
        unit: 'episode',
        at: 41,
        person: 'yohn-royce',
        other: 273,
      },
      {
        owner: 'robin-arryn',
        unit: 'chapter',
        at: 236,
        person: 'sansa-stark',
        other: 49,
      },
      {
        owner: 'robin-arryn',
        unit: 'chapter',
        at: 249,
        person: 'marillion',
        other: 49,
      },
      {
        owner: 'robin-arryn',
        unit: 'chapter',
        at: 267,
        person: 'sansa-stark',
        other: 49,
      },
      {
        owner: 'yohn-royce',
        unit: 'episode',
        at: 41,
        person: 'robin-arryn',
        other: 273,
      },
      {
        owner: 'yohn-royce',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'nestor-royce',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'marillion',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'mya-stone',
        unit: 'chapter',
        at: 267,
        person: 'sansa-stark',
        other: 49,
      },
      {
        owner: 'lyn-corbray',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'anya-waynwood',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'anya-waynwood',
        unit: 'chapter',
        at: 267,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 43,
        person: 'roose-bolton',
        other: 292,
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 45,
        person: 'myranda',
        other: 304,
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 46,
        person: 'sansa-stark',
        other: 309,
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 47,
        person: 'sansa-stark',
        other: 318,
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 48,
        person: 'roose-bolton',
        other: 330,
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 49,
        person: 'stannis-baratheon',
        other: 334,
      },
      {
        owner: 'ramsay-snow',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
        other: 323,
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 41,
        person: 'podrick-payne',
        other: 273,
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 42,
        person: 'sansa-stark',
        other: 275,
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 43,
        person: 'sansa-stark',
        other: 292,
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 45,
        person: 'sansa-stark',
        other: 304,
      },
      {
        owner: 'brienne-of-tarth',
        unit: 'episode',
        at: 50,
        person: 'stannis-baratheon',
        other: 323,
      },
      {
        owner: 'myranda',
        unit: 'episode',
        at: 43,
        person: 'ramsay-snow',
        other: 292,
      },
      {
        owner: 'myranda',
        unit: 'episode',
        at: 45,
        person: 'ramsay-snow',
        other: 304,
      },
      {
        owner: 'myranda',
        unit: 'episode',
        at: 46,
        person: 'sansa-stark',
        other: 309,
      },
      {
        owner: 'myranda',
        unit: 'episode',
        at: 50,
        person: 'sansa-stark',
        other: 323,
      },
      {
        owner: 'oswell-kettleblack',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'walda-frey',
        unit: 'episode',
        at: 45,
        person: 'roose-bolton',
        other: 304,
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 236,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 249,
        person: 'petyr-baelish',
        other: 49,
      },
      {
        owner: 'lothor-brune',
        unit: 'chapter',
        at: 267,
        person: 'sansa-stark',
        other: 49,
      },
    ] as const)(
      'keeps $owner’s $unit $at card for $person out of the other medium at $other',
      ({ owner, unit, at, other, person }) => {
        const otherMark = unit === 'episode' ? ch(other) : ep(other)
        const card = wordsOf([owner, person], markIn(unit, at), locale)

        expect(card).toBeDefined()
        expect(wordsOf([owner, person], otherMark, locale)?.summary).not.toBe(
          card?.summary,
        )
      },
    )

    it('weds Sansa to Ramsay in the show at 46, and never in the books', () => {
      const wife = locale === 'it' ? 'Moglie' : 'Wife'
      const husband = locale === 'it' ? 'Marito' : 'Husband'

      expect(
        wordsOf(['ramsay-snow', 'sansa-stark'], ep(45), locale)?.type,
      ).not.toBe(wife)
      expect(
        wordsOf(['ramsay-snow', 'sansa-stark'], ep(46), locale)?.type,
      ).toBe(wife)
      expect(
        wordsOf(['sansa-stark', 'ramsay-snow'], ep(46), locale)?.type,
      ).toBe(husband)
      expect(
        people('sansa-stark', ch(archive.series.chapterCeiling)),
      ).not.toContain('ramsay-snow')
      expect(
        people('ramsay-snow', ch(archive.series.chapterCeiling)),
      ).not.toContain('sansa-stark')
    })

    it('tells no book reader at 271 of Reek, Ramsay or the Boltons at Winterfell', () => {
      for (const owner of [
        'sansa-stark',
        'petyr-baelish',
        'robin-arryn',
        'yohn-royce',
        'anya-waynwood',
        'lyn-corbray',
        'nestor-royce',
        'marillion',
        'mya-stone',
        'oswell-kettleblack',
        'lothor-brune',
      ]) {
        const cards = projected(owner, ch(271), locale)

        for (const { person, summary } of cards) {
          expect(summary, `${owner} on ${person.id}`).not.toMatch(
            /\b(?:Reek|Ramsay|Bolton|Boltons)\b/u,
          )
        }
      }

      expect(people('sansa-stark', ch(271))).not.toContain('theon-greyjoy')
      expect(people('sansa-stark', ch(271))).not.toContain('roose-bolton')
    })

    it('leaves Stannis alive on the Winterfell cards at 50', () => {
      for (const owner of [
        'sansa-stark',
        'roose-bolton',
        'ramsay-snow',
        'brienne-of-tarth',
        'podrick-payne',
      ]) {
        const card = said(owner, 'stannis-baratheon', ep(50))

        expect(card, owner).toBeDefined()
        expect(card, owner).not.toMatch(deathWords[locale])
      }
    })

    it('tells Theon’s leap with Sansa only at 50', () => {
      const leap = { en: /\bleap/u, it: /salta/u }

      for (const [owner, person] of [
        ['sansa-stark', 'theon-greyjoy'],
        ['theon-greyjoy', 'sansa-stark'],
        ['ramsay-snow', 'sansa-stark'],
      ] as const) {
        expect(said(owner, person, ep(49)) ?? '', owner).not.toMatch(
          leap[locale],
        )
        expect(said(owner, person, ep(50)), owner).toMatch(leap[locale])
      }
    })

    it('keeps the Winterfell plan in the past tense on Petyr’s page after he leaves', () => {
      expect(said('petyr-baelish', 'stannis-baratheon', ep(50))).toMatch(
        locale === 'it' ? /dava per vincitore/u : /\bexpected\b/u,
      )
    })
  },
)

// The Riverlands and the Iron Islands (#1865). Every stage-5 snapshot of the
// group is the books' (A Feast for Crows): the show tells the kingsmoot and
// Riverrun in season 6, and Brienne's search, Lady Stoneheart and the
// Saltpans not at all. Each pin below is hand-written from the chapter that
// tells it, and each book entry's ordering episode from the `riverlands`
// blocks' doc comments.
describe.each(LOCALES)(
  'Game of Thrones stage-5 Riverlands and Iron Islands revelations in %s',
  (locale) => {
    const people = (owner: string, bookmark: Bookmark): string[] =>
      projected(owner, bookmark, locale).map(({ person }) => person.id)
    const said = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.summary
    const typeOf = (
      owner: string,
      person: string,
      bookmark: Bookmark,
    ): string | undefined => wordsOf([owner, person], bookmark, locale)?.type
    const deathWords = {
      en: /\b(?:died|dies|dead|killed|kills|hanged)\b/u,
      it: /(?:mort[aoie]|uccis[aoie]|uccide|impiccat[aoie])/u,
    }

    it('tells Hoat’s fate and the soup carriers in the past once each dies', () => {
      const keeps = { en: /keeps Hoat alive/u, it: /tiene in vita Hoat/u }[
        locale
      ]
      const kept = { en: /kept Hoat alive/u, it: /tenne in vita Hoat/u }[locale]
      const carries = { en: /who carries/u, it: /che porta /u }[locale]
      const carried = { en: /who carried/u, it: /che portò/u }[locale]

      expect(said('rorge', 'vargo-hoat', ch(252))).toMatch(keeps)
      expect(said('rorge', 'vargo-hoat', ch(253))).toMatch(kept)
      expect(said('jaqen-hghar', 'rorge', ch(262))).toMatch(carries)
      expect(said('jaqen-hghar', 'rorge', ch(263))).toMatch(carried)
      expect(said('jaqen-hghar', 'biter', ch(267))).toMatch(carries)
      expect(said('jaqen-hghar', 'biter', ch(268))).toMatch(carried)
    })

    it('ends the noose on Daven’s and Edmure’s pages once Jaime frees Edmure at 264', () => {
      const ties = {
        en: /who ties a noose/u,
        it: /ogni mattina mette un cappio/u,
      }[locale]
      const tied = {
        en: /who tied a noose/u,
        it: /ogni mattina metteva un cappio/u,
      }[locale]
      const empty = { en: /is empty/u, it: /è vuota/u }[locale]

      expect(said('daven-lannister', 'ryman-frey', ch(263))).toMatch(ties)
      expect(said('daven-lannister', 'ryman-frey', ch(264))).toMatch(tied)
      expect(said('daven-lannister', 'edmure-tully', ch(264))).toMatch(
        {
          en: /until Jaime had the noose cut/u,
          it: /finché Jaime non ha fatto togliere/u,
        }[locale],
      )
      expect(said('edmure-tully', 'brynden-tully', ch(263))).toMatch(empty)
      expect(said('edmure-tully', 'brynden-tully', ch(264))).not.toMatch(empty)
    })

    it('tells Rorge’s blow to Jaime in the past once Rorge dies at 263', () => {
      const punches = { en: /Rorge punches/u, it: /gli tira un pugno/u }[locale]
      const punched = { en: /Rorge punched/u, it: /gli tirò un pugno/u }[locale]

      expect(said('rorge', 'jaime-lannister', ch(262))).toMatch(punches)
      expect(said('rorge', 'jaime-lannister', ch(263))).toMatch(punched)
      expect(said('rorge', 'jaime-lannister', ch(271))).toMatch(punched)
    })

    it.each([
      { owner: 'hyle-hunt', at: 240, person: 'brienne-of-tarth' },
      { owner: 'hyle-hunt', at: 246, person: 'podrick-payne' },
      { owner: 'hyle-hunt', at: 268, person: 'catelyn-stark' },
      { owner: 'nimble-dick', at: 240, person: 'brienne-of-tarth' },
      { owner: 'nimble-dick', at: 246, person: 'podrick-payne' },
      { owner: 'euron-greyjoy', at: 244, person: 'victarion-greyjoy' },
      { owner: 'euron-greyjoy', at: 244, person: 'aeron-greyjoy' },
      { owner: 'euron-greyjoy', at: 244, person: 'asha-greyjoy' },
      { owner: 'euron-greyjoy', at: 244, person: 'balon-greyjoy' },
      { owner: 'euron-greyjoy', at: 255, person: 'daenerys-targaryen' },
      { owner: 'genna-lannister', at: 259, person: 'jaime-lannister' },
      { owner: 'genna-lannister', at: 259, person: 'emmon-frey' },
      { owner: 'genna-lannister', at: 259, person: 'tywin-lannister' },
      { owner: 'genna-lannister', at: 259, person: 'cersei-lannister' },
      { owner: 'emmon-frey', at: 259, person: 'jaime-lannister' },
      { owner: 'emmon-frey', at: 259, person: 'genna-lannister' },
      { owner: 'emmon-frey', at: 259, person: 'petyr-baelish' },
      { owner: 'emmon-frey', at: 270, person: 'edmure-tully' },
      { owner: 'daven-lannister', at: 259, person: 'jaime-lannister' },
      { owner: 'daven-lannister', at: 259, person: 'ryman-frey' },
      { owner: 'daven-lannister', at: 259, person: 'emmon-frey' },
      { owner: 'daven-lannister', at: 259, person: 'brynden-tully' },
      { owner: 'daven-lannister', at: 259, person: 'edmure-tully' },
      { owner: 'brienne-of-tarth', at: 235, person: 'podrick-payne' },
      { owner: 'brienne-of-tarth', at: 240, person: 'hyle-hunt' },
      { owner: 'brienne-of-tarth', at: 240, person: 'nimble-dick' },
      { owner: 'brienne-of-tarth', at: 251, person: 'arya-stark' },
      { owner: 'brienne-of-tarth', at: 257, person: 'sandor-clegane' },
      { owner: 'brienne-of-tarth', at: 263, person: 'rorge' },
      { owner: 'brienne-of-tarth', at: 263, person: 'biter' },
      { owner: 'brienne-of-tarth', at: 263, person: 'gendry' },
      { owner: 'brienne-of-tarth', at: 263, person: 'podrick-payne' },
      { owner: 'brienne-of-tarth', at: 268, person: 'catelyn-stark' },
      { owner: 'brienne-of-tarth', at: 268, person: 'thoros-of-myr' },
      { owner: 'podrick-payne', at: 235, person: 'brienne-of-tarth' },
      { owner: 'podrick-payne', at: 246, person: 'nimble-dick' },
      { owner: 'podrick-payne', at: 246, person: 'hyle-hunt' },
      { owner: 'podrick-payne', at: 268, person: 'catelyn-stark' },
      { owner: 'jaime-lannister', at: 253, person: 'ilyn-payne' },
      { owner: 'jaime-lannister', at: 256, person: 'lancel-lannister' },
      { owner: 'jaime-lannister', at: 259, person: 'genna-lannister' },
      { owner: 'jaime-lannister', at: 259, person: 'daven-lannister' },
      { owner: 'jaime-lannister', at: 259, person: 'emmon-frey' },
      { owner: 'jaime-lannister', at: 259, person: 'brynden-tully' },
      { owner: 'jaime-lannister', at: 259, person: 'edmure-tully' },
      { owner: 'jaime-lannister', at: 264, person: 'ryman-frey' },
      { owner: 'jaime-lannister', at: 270, person: 'jeyne-westerling' },
      { owner: 'jaime-lannister', at: 270, person: 'tom-of-sevenstreams' },
      { owner: 'jaime-lannister', at: 270, person: 'cersei-lannister' },
      { owner: 'catelyn-stark', at: 268, person: 'brienne-of-tarth' },
      { owner: 'catelyn-stark', at: 268, person: 'jaime-lannister' },
      { owner: 'catelyn-stark', at: 268, person: 'thoros-of-myr' },
      { owner: 'catelyn-stark', at: 268, person: 'beric-dondarrion' },
      { owner: 'thoros-of-myr', at: 268, person: 'brienne-of-tarth' },
      { owner: 'thoros-of-myr', at: 268, person: 'catelyn-stark' },
      { owner: 'gendry', at: 263, person: 'brienne-of-tarth' },
      { owner: 'gendry', at: 263, person: 'rorge' },
      { owner: 'gendry', at: 263, person: 'biter' },
      { owner: 'gendry', at: 268, person: 'catelyn-stark' },
      { owner: 'lem', at: 268, person: 'brienne-of-tarth' },
      { owner: 'lem', at: 268, person: 'catelyn-stark' },
      { owner: 'lem', at: 268, person: 'thoros-of-myr' },
      { owner: 'tom-of-sevenstreams', at: 270, person: 'jaime-lannister' },
      { owner: 'rorge', at: 263, person: 'biter' },
      { owner: 'biter', at: 263, person: 'brienne-of-tarth' },
      { owner: 'brynden-tully', at: 264, person: 'jaime-lannister' },
      { owner: 'brynden-tully', at: 264, person: 'jeyne-westerling' },
      { owner: 'edmure-tully', at: 259, person: 'ryman-frey' },
      { owner: 'edmure-tully', at: 259, person: 'brynden-tully' },
      { owner: 'edmure-tully', at: 264, person: 'jaime-lannister' },
      { owner: 'edmure-tully', at: 270, person: 'emmon-frey' },
      { owner: 'jeyne-westerling', at: 264, person: 'brynden-tully' },
      { owner: 'jeyne-westerling', at: 270, person: 'jaime-lannister' },
      { owner: 'jeyne-westerling', at: 270, person: 'edmure-tully' },
      { owner: 'ryman-frey', at: 264, person: 'jaime-lannister' },
      { owner: 'ryman-frey', at: 259, person: 'edmure-tully' },
      { owner: 'ilyn-payne', at: 253, person: 'jaime-lannister' },
      { owner: 'ilyn-payne', at: 264, person: 'edmure-tully' },
      { owner: 'asha-greyjoy', at: 237, person: 'aeron-greyjoy' },
      { owner: 'asha-greyjoy', at: 237, person: 'balon-greyjoy' },
      { owner: 'asha-greyjoy', at: 244, person: 'victarion-greyjoy' },
      { owner: 'asha-greyjoy', at: 244, person: 'euron-greyjoy' },
      { owner: 'aeron-greyjoy', at: 227, person: 'victarion-greyjoy' },
      { owner: 'aeron-greyjoy', at: 227, person: 'asha-greyjoy' },
      { owner: 'aeron-greyjoy', at: 244, person: 'euron-greyjoy' },
      { owner: 'victarion-greyjoy', at: 244, person: 'euron-greyjoy' },
      { owner: 'victarion-greyjoy', at: 255, person: 'daenerys-targaryen' },
    ] as const)(
      'opens $owner’s chapter $at snapshot with $person',
      ({ owner, at, person }) => {
        expect(people(owner, ch(at - 1))).not.toContain(person)
        expect(people(owner, ch(at))).toContain(person)
      },
    )

    it.each([
      { owner: 'hyle-hunt', at: 246, person: 'brienne-of-tarth' },
      { owner: 'hyle-hunt', at: 251, person: 'brienne-of-tarth' },
      { owner: 'hyle-hunt', at: 263, person: 'brienne-of-tarth' },
      { owner: 'hyle-hunt', at: 268, person: 'brienne-of-tarth' },
      { owner: 'hyle-hunt', at: 268, person: 'podrick-payne' },
      { owner: 'nimble-dick', at: 246, person: 'brienne-of-tarth' },
      { owner: 'euron-greyjoy', at: 245, person: 'asha-greyjoy' },
      { owner: 'euron-greyjoy', at: 245, person: 'victarion-greyjoy' },
      { owner: 'euron-greyjoy', at: 245, person: 'aeron-greyjoy' },
      { owner: 'euron-greyjoy', at: 255, person: 'victarion-greyjoy' },
      { owner: 'euron-greyjoy', at: 255, person: 'asha-greyjoy' },
      { owner: 'euron-greyjoy', at: 255, person: 'aeron-greyjoy' },
      { owner: 'emmon-frey', at: 270, person: 'jaime-lannister' },
      { owner: 'daven-lannister', at: 270, person: 'jaime-lannister' },
      { owner: 'daven-lannister', at: 270, person: 'ryman-frey' },
      { owner: 'daven-lannister', at: 270, person: 'emmon-frey' },
      { owner: 'daven-lannister', at: 270, person: 'brynden-tully' },
      { owner: 'daven-lannister', at: 270, person: 'edmure-tully' },
      { owner: 'brienne-of-tarth', at: 235, person: 'sansa-stark' },
      { owner: 'brienne-of-tarth', at: 240, person: 'sansa-stark' },
      { owner: 'brienne-of-tarth', at: 240, person: 'podrick-payne' },
      { owner: 'brienne-of-tarth', at: 246, person: 'nimble-dick' },
      { owner: 'brienne-of-tarth', at: 246, person: 'hyle-hunt' },
      { owner: 'brienne-of-tarth', at: 246, person: 'podrick-payne' },
      { owner: 'brienne-of-tarth', at: 246, person: 'sansa-stark' },
      { owner: 'brienne-of-tarth', at: 251, person: 'hyle-hunt' },
      { owner: 'brienne-of-tarth', at: 257, person: 'arya-stark' },
      { owner: 'brienne-of-tarth', at: 268, person: 'hyle-hunt' },
      { owner: 'brienne-of-tarth', at: 268, person: 'podrick-payne' },
      { owner: 'brienne-of-tarth', at: 268, person: 'gendry' },
      { owner: 'podrick-payne', at: 240, person: 'brienne-of-tarth' },
      { owner: 'podrick-payne', at: 246, person: 'brienne-of-tarth' },
      { owner: 'podrick-payne', at: 251, person: 'hyle-hunt' },
      { owner: 'podrick-payne', at: 263, person: 'brienne-of-tarth' },
      { owner: 'podrick-payne', at: 268, person: 'brienne-of-tarth' },
      { owner: 'podrick-payne', at: 268, person: 'hyle-hunt' },
      { owner: 'jaime-lannister', at: 253, person: 'cersei-lannister' },
      { owner: 'jaime-lannister', at: 253, person: 'brienne-of-tarth' },
      { owner: 'jaime-lannister', at: 256, person: 'cersei-lannister' },
      { owner: 'jaime-lannister', at: 256, person: 'ilyn-payne' },
      { owner: 'jaime-lannister', at: 264, person: 'brynden-tully' },
      { owner: 'jaime-lannister', at: 264, person: 'edmure-tully' },
      { owner: 'jaime-lannister', at: 270, person: 'brynden-tully' },
      { owner: 'jaime-lannister', at: 270, person: 'edmure-tully' },
      { owner: 'thoros-of-myr', at: 268, person: 'beric-dondarrion' },
      { owner: 'gendry', at: 268, person: 'brienne-of-tarth' },
      { owner: 'gendry', at: 268, person: 'biter' },
      { owner: 'gendry', at: 268, person: 'beric-dondarrion' },
      { owner: 'harwin', at: 268, person: 'beric-dondarrion' },
      { owner: 'edric-dayne', at: 268, person: 'beric-dondarrion' },
      { owner: 'ghost-of-high-heart', at: 268, person: 'beric-dondarrion' },
      { owner: 'rorge', at: 263, person: 'brienne-of-tarth' },
      { owner: 'rorge', at: 253, person: 'vargo-hoat' },
      { owner: 'biter', at: 263, person: 'rorge' },
      { owner: 'biter', at: 268, person: 'rorge' },
      { owner: 'biter', at: 268, person: 'brienne-of-tarth' },
      { owner: 'beric-dondarrion', at: 268, person: 'thoros-of-myr' },
      { owner: 'beric-dondarrion', at: 268, person: 'edric-dayne' },
      { owner: 'beric-dondarrion', at: 268, person: 'ghost-of-high-heart' },
      { owner: 'beric-dondarrion', at: 268, person: 'arya-stark' },
      { owner: 'beric-dondarrion', at: 268, person: 'gendry' },
      { owner: 'vargo-hoat', at: 253, person: 'brienne-of-tarth' },
      { owner: 'vargo-hoat', at: 253, person: 'jaime-lannister' },
      { owner: 'ryman-frey', at: 264, person: 'edmure-tully' },
      { owner: 'ryman-frey', at: 270, person: 'jaime-lannister' },
      { owner: 'tom-of-sevenstreams', at: 270, person: 'lem' },
      { owner: 'tom-of-sevenstreams', at: 270, person: 'anguy' },
      { owner: 'raynald-westerling', at: 270, person: 'jeyne-westerling' },
      { owner: 'brynden-tully', at: 259, person: 'edmure-tully' },
      { owner: 'asha-greyjoy', at: 255, person: 'euron-greyjoy' },
      { owner: 'asha-greyjoy', at: 255, person: 'victarion-greyjoy' },
      { owner: 'asha-greyjoy', at: 255, person: 'aeron-greyjoy' },
      { owner: 'asha-greyjoy', at: 255, person: 'balon-greyjoy' },
      { owner: 'hyle-hunt', at: 251, person: 'podrick-payne' },
      { owner: 'brienne-of-tarth', at: 257, person: 'hyle-hunt' },
      { owner: 'podrick-payne', at: 263, person: 'hyle-hunt' },
      { owner: 'brynden-tully', at: 264, person: 'edmure-tully' },
      { owner: 'brynden-tully', at: 264, person: 'catelyn-stark' },
      { owner: 'brynden-tully', at: 270, person: 'edmure-tully' },
      { owner: 'brynden-tully', at: 270, person: 'jaime-lannister' },
      { owner: 'brynden-tully', at: 270, person: 'jeyne-westerling' },
      { owner: 'edmure-tully', at: 259, person: 'roslin-frey' },
      { owner: 'edmure-tully', at: 264, person: 'ryman-frey' },
      { owner: 'edmure-tully', at: 270, person: 'jaime-lannister' },
      { owner: 'edmure-tully', at: 270, person: 'brynden-tully' },
      { owner: 'jeyne-westerling', at: 270, person: 'brynden-tully' },
      { owner: 'ilyn-payne', at: 256, person: 'jaime-lannister' },
      { owner: 'asha-greyjoy', at: 244, person: 'aeron-greyjoy' },
      { owner: 'asha-greyjoy', at: 245, person: 'euron-greyjoy' },
      { owner: 'asha-greyjoy', at: 245, person: 'victarion-greyjoy' },
      { owner: 'asha-greyjoy', at: 245, person: 'aeron-greyjoy' },
      { owner: 'aeron-greyjoy', at: 227, person: 'balon-greyjoy' },
      { owner: 'aeron-greyjoy', at: 244, person: 'victarion-greyjoy' },
      { owner: 'aeron-greyjoy', at: 245, person: 'euron-greyjoy' },
      { owner: 'aeron-greyjoy', at: 245, person: 'victarion-greyjoy' },
      { owner: 'aeron-greyjoy', at: 245, person: 'asha-greyjoy' },
      { owner: 'victarion-greyjoy', at: 244, person: 'aeron-greyjoy' },
      { owner: 'victarion-greyjoy', at: 244, person: 'asha-greyjoy' },
      { owner: 'victarion-greyjoy', at: 245, person: 'euron-greyjoy' },
      { owner: 'victarion-greyjoy', at: 245, person: 'asha-greyjoy' },
      { owner: 'victarion-greyjoy', at: 245, person: 'aeron-greyjoy' },
      { owner: 'victarion-greyjoy', at: 255, person: 'euron-greyjoy' },
      { owner: 'victarion-greyjoy', at: 255, person: 'asha-greyjoy' },
      { owner: 'victarion-greyjoy', at: 255, person: 'aeron-greyjoy' },
    ] as const)(
      'rewords $owner’s card in its chapter $at snapshot for $person',
      ({ owner, at, person }) => {
        const card = said(owner, person, ch(at))

        expect(card).toBeDefined()
        expect(said(owner, person, ch(at - 1))).toBeDefined()
        expect(card).not.toBe(said(owner, person, ch(at - 1)))
      },
    )

    // A book card read at its snapshot's ordering episode, and at the last
    // episode of the stage: a show reader sees no card for the person, or
    // other words. Every entry of the group is the books'.
    it.each([
      { owner: 'hyle-hunt', at: 240, person: 'brienne-of-tarth', other: 57 },
      { owner: 'hyle-hunt', at: 268, person: 'catelyn-stark', other: 58 },
      { owner: 'nimble-dick', at: 246, person: 'brienne-of-tarth', other: 57 },
      {
        owner: 'euron-greyjoy',
        at: 244,
        person: 'victarion-greyjoy',
        other: 55,
      },
      { owner: 'euron-greyjoy', at: 245, person: 'asha-greyjoy', other: 55 },
      {
        owner: 'euron-greyjoy',
        at: 255,
        person: 'daenerys-targaryen',
        other: 55,
      },
      {
        owner: 'genna-lannister',
        at: 259,
        person: 'jaime-lannister',
        other: 57,
      },
      { owner: 'emmon-frey', at: 270, person: 'edmure-tully', other: 58 },
      { owner: 'daven-lannister', at: 270, person: 'ryman-frey', other: 58 },
      {
        owner: 'brienne-of-tarth',
        at: 235,
        person: 'podrick-payne',
        other: 57,
      },
      { owner: 'brienne-of-tarth', at: 235, person: 'sansa-stark', other: 50 },
      { owner: 'brienne-of-tarth', at: 240, person: 'sansa-stark', other: 57 },
      { owner: 'brienne-of-tarth', at: 257, person: 'arya-stark', other: 57 },
      { owner: 'brienne-of-tarth', at: 263, person: 'gendry', other: 58 },
      {
        owner: 'brienne-of-tarth',
        at: 268,
        person: 'catelyn-stark',
        other: 58,
      },
      {
        owner: 'podrick-payne',
        at: 235,
        person: 'brienne-of-tarth',
        other: 50,
      },
      {
        owner: 'podrick-payne',
        at: 268,
        person: 'brienne-of-tarth',
        other: 58,
      },
      {
        owner: 'jaime-lannister',
        at: 253,
        person: 'cersei-lannister',
        other: 56,
      },
      {
        owner: 'jaime-lannister',
        at: 253,
        person: 'brienne-of-tarth',
        other: 50,
      },
      {
        owner: 'jaime-lannister',
        at: 256,
        person: 'lancel-lannister',
        other: 56,
      },
      { owner: 'jaime-lannister', at: 259, person: 'edmure-tully', other: 57 },
      { owner: 'jaime-lannister', at: 264, person: 'brynden-tully', other: 58 },
      {
        owner: 'jaime-lannister',
        at: 270,
        person: 'cersei-lannister',
        other: 58,
      },
      {
        owner: 'catelyn-stark',
        at: 268,
        person: 'brienne-of-tarth',
        other: 58,
      },
      {
        owner: 'thoros-of-myr',
        at: 268,
        person: 'beric-dondarrion',
        other: 58,
      },
      { owner: 'gendry', at: 263, person: 'brienne-of-tarth', other: 58 },
      { owner: 'gendry', at: 268, person: 'beric-dondarrion', other: 58 },
      { owner: 'lem', at: 268, person: 'brienne-of-tarth', other: 58 },
      { owner: 'harwin', at: 268, person: 'beric-dondarrion', other: 58 },
      { owner: 'edric-dayne', at: 268, person: 'beric-dondarrion', other: 58 },
      {
        owner: 'ghost-of-high-heart',
        at: 268,
        person: 'beric-dondarrion',
        other: 58,
      },
      {
        owner: 'tom-of-sevenstreams',
        at: 270,
        person: 'jaime-lannister',
        other: 58,
      },
      { owner: 'rorge', at: 263, person: 'brienne-of-tarth', other: 58 },
      { owner: 'biter', at: 263, person: 'brienne-of-tarth', other: 58 },
      { owner: 'brynden-tully', at: 264, person: 'jaime-lannister', other: 58 },
      { owner: 'edmure-tully', at: 259, person: 'ryman-frey', other: 57 },
      { owner: 'edmure-tully', at: 270, person: 'jaime-lannister', other: 58 },
      {
        owner: 'jeyne-westerling',
        at: 270,
        person: 'jaime-lannister',
        other: 58,
      },
      { owner: 'ryman-frey', at: 264, person: 'jaime-lannister', other: 58 },
      { owner: 'ilyn-payne', at: 253, person: 'jaime-lannister', other: 56 },
      { owner: 'ilyn-payne', at: 264, person: 'edmure-tully', other: 58 },
      { owner: 'asha-greyjoy', at: 237, person: 'aeron-greyjoy', other: 55 },
      { owner: 'asha-greyjoy', at: 245, person: 'euron-greyjoy', other: 55 },
      { owner: 'aeron-greyjoy', at: 227, person: 'balon-greyjoy', other: 55 },
      { owner: 'aeron-greyjoy', at: 245, person: 'euron-greyjoy', other: 55 },
      {
        owner: 'victarion-greyjoy',
        at: 255,
        person: 'daenerys-targaryen',
        other: 55,
      },
    ] as const)(
      'keeps $owner’s chapter $at card for $person from a show reader at $other',
      ({ owner, at, person, other }) => {
        const card = said(owner, person, ch(at))

        expect(card).toBeDefined()
        expect(said(owner, person, ep(other))).not.toBe(card)
      },
    )

    it.each([
      {
        owner: 'hyle-hunt',
        at: 240,
        person: 'brienne-of-tarth',
        en: 'Woman he courted for a wager',
        it: 'Donna corteggiata per scommessa',
      },
      {
        owner: 'hyle-hunt',
        at: 268,
        person: 'catelyn-stark',
        en: 'Judge',
        it: 'Giudice',
      },
      {
        owner: 'hyle-hunt',
        at: 268,
        person: 'brienne-of-tarth',
        en: 'Woman taken with him',
        it: 'Donna presa con lui',
      },
      {
        owner: 'nimble-dick',
        at: 246,
        person: 'brienne-of-tarth',
        en: 'Woman he guided',
        it: 'Donna che ha guidato',
      },
      {
        owner: 'euron-greyjoy',
        at: 245,
        person: 'asha-greyjoy',
        en: 'Rival claimant',
        it: 'Pretendente rivale',
      },
      {
        owner: 'euron-greyjoy',
        at: 255,
        person: 'daenerys-targaryen',
        en: 'Bride he wants',
        it: 'Sposa che vuole',
      },
      {
        owner: 'genna-lannister',
        at: 259,
        person: 'tywin-lannister',
        en: 'Late brother',
        it: 'Fratello defunto',
      },
      {
        owner: 'emmon-frey',
        at: 259,
        person: 'petyr-baelish',
        en: 'Overlord',
        it: 'Signore supremo',
      },
      {
        owner: 'emmon-frey',
        at: 270,
        person: 'edmure-tully',
        en: 'Former lord of Riverrun',
        it: 'Ex lord di Delta delle Acque',
      },
      {
        owner: 'daven-lannister',
        at: 270,
        person: 'brynden-tully',
        en: 'Escaped knight',
        it: 'Cavaliere fuggito',
      },
      {
        owner: 'brienne-of-tarth',
        at: 240,
        person: 'hyle-hunt',
        en: 'Knight she despises',
        it: 'Cavaliere che disprezza',
      },
      {
        owner: 'brienne-of-tarth',
        at: 240,
        person: 'nimble-dick',
        en: 'Guide',
        it: 'Guida',
      },
      {
        owner: 'brienne-of-tarth',
        at: 257,
        person: 'sandor-clegane',
        en: 'Man she hunted',
        it: 'Uomo a cui dava la caccia',
      },
      {
        owner: 'brienne-of-tarth',
        at: 263,
        person: 'gendry',
        en: 'Smith',
        it: 'Fabbro',
      },
      {
        owner: 'brienne-of-tarth',
        at: 268,
        person: 'catelyn-stark',
        en: 'Judge',
        it: 'Giudice',
      },
      {
        owner: 'podrick-payne',
        at: 235,
        person: 'brienne-of-tarth',
        en: 'Lady he follows',
        it: 'Lady che segue',
      },
      {
        owner: 'podrick-payne',
        at: 246,
        person: 'hyle-hunt',
        en: 'Knight on their trail',
        it: 'Cavaliere sulle loro tracce',
      },
      {
        owner: 'jaime-lannister',
        at: 253,
        person: 'ilyn-payne',
        en: 'Sparring partner',
        it: 'Compagno di allenamento',
      },
      {
        owner: 'jaime-lannister',
        at: 259,
        person: 'emmon-frey',
        en: 'Uncle by marriage',
        it: 'Zio acquisito',
      },
      {
        owner: 'jaime-lannister',
        at: 270,
        person: 'jeyne-westerling',
        en: 'Robb’s widow',
        it: 'Vedova di Robb',
      },
      {
        owner: 'jaime-lannister',
        at: 270,
        person: 'tom-of-sevenstreams',
        en: 'Singer',
        it: 'Cantore',
      },
      {
        owner: 'catelyn-stark',
        at: 268,
        person: 'beric-dondarrion',
        en: 'Lord who raised her',
        it: 'Lord che l’ha riportata in vita',
      },
      {
        owner: 'thoros-of-myr',
        at: 268,
        person: 'catelyn-stark',
        en: 'Outlaws’ leader',
        it: 'Capo dei fuorilegge',
      },
      {
        owner: 'gendry',
        at: 263,
        person: 'brienne-of-tarth',
        en: 'Visitor',
        it: 'Visitatrice',
      },
      {
        owner: 'rorge',
        at: 263,
        person: 'brienne-of-tarth',
        en: 'Woman who killed him',
        it: 'Donna che lo ha ucciso',
      },
      {
        owner: 'brynden-tully',
        at: 264,
        person: 'jaime-lannister',
        en: 'Besieger',
        it: 'Assediante',
      },
      {
        owner: 'edmure-tully',
        at: 264,
        person: 'ryman-frey',
        en: 'Former captor',
        it: 'Ex carceriere',
      },
      {
        owner: 'jeyne-westerling',
        at: 270,
        person: 'edmure-tully',
        en: 'Fellow prisoner',
        it: 'Compagno di prigionia',
      },
      {
        owner: 'edric-dayne',
        at: 268,
        person: 'beric-dondarrion',
        en: 'Lord he squired for',
        it: 'Lord di cui era scudiero',
      },
      {
        owner: 'aeron-greyjoy',
        at: 244,
        person: 'euron-greyjoy',
        en: 'Godless brother',
        it: 'Fratello senza dio',
      },
      {
        owner: 'victarion-greyjoy',
        at: 255,
        person: 'daenerys-targaryen',
        en: 'Euron’s chosen bride',
        it: 'Sposa scelta da Euron',
      },
    ] as const)(
      'labels $owner’s card for $person at chapter $at',
      ({ owner, at, person, en, it: italian }) => {
        expect(typeOf(owner, person, ch(at))).toBe(
          locale === 'it' ? italian : en,
        )
      },
    )

    // Nimble Dick dies in Brienne IV (246): Brienne's card on him tells it
    // from then on, and never before; his own page keeps the cards he dies
    // with.
    it('tells Nimble Dick’s death on Brienne’s card from 246, not before', () => {
      expect(said('brienne-of-tarth', 'nimble-dick', ch(245))).not.toMatch(
        deathWords[locale],
      )
      expect(said('brienne-of-tarth', 'nimble-dick', ch(246))).toMatch(
        locale === 'it' ? /uccide Dick lo Svelto/u : /kills Nimble Dick/u,
      )
      expect(people('brienne-of-tarth', ch(251))).not.toContain('nimble-dick')
      expect(projected('nimble-dick', ch(271), locale)).toStrictEqual(
        projected('nimble-dick', ch(246), locale),
      )
    })

    // Brienne runs Rorge through in Brienne VII (263).
    it('kills Rorge at 263 on Brienne’s, Gendry’s and his own page', () => {
      const through =
        locale === 'it' ?
          /trafi(?:gge|sse) Rorge|uccide Rorge/u
        : /r[ua]ns? Rorge through|kills Rorge/u

      for (const [owner, person] of [
        ['brienne-of-tarth', 'rorge'],
        ['gendry', 'rorge'],
        ['rorge', 'brienne-of-tarth'],
        ['biter', 'rorge'],
      ] as const) {
        expect(said(owner, person, ch(262)) ?? '').not.toMatch(through)
        expect(said(owner, person, ch(263))).toMatch(through)
      }

      expect(people('brienne-of-tarth', ch(268))).not.toContain('rorge')
    })

    // Gendry kills Biter, told in Brienne VIII (268).
    it('tells Biter’s death on Gendry’s and Brienne’s pages at 268, in the past', () => {
      const killed = locale === 'it' ? /ha ucciso Mordente/u : /killed Biter/u

      expect(said('gendry', 'biter', ch(267))).not.toMatch(killed)
      expect(said('gendry', 'biter', ch(268))).toMatch(killed)
      expect(said('brienne-of-tarth', 'gendry', ch(267))).not.toMatch(killed)
      expect(said('brienne-of-tarth', 'gendry', ch(268))).toMatch(killed)
      expect(people('brienne-of-tarth', ch(268))).not.toContain('biter')
    })

    // Beric dies giving Catelyn the kiss of life, told in Brienne VIII
    // (268). From then on no card on him keeps him leading the outlaws.
    it.each([
      'catelyn-stark',
      'thoros-of-myr',
      'gendry',
      'harwin',
      'edric-dayne',
      'ghost-of-high-heart',
    ])('tells Beric’s death on %s’s card from 268, not before', (owner) => {
      const died = locale === 'it' ? /Beric è morto/u : /Beric (?:has )?died/u

      expect(said(owner, 'beric-dondarrion', ch(267)) ?? '').not.toMatch(died)

      for (const at of [268, 271]) {
        const card = said(owner, 'beric-dondarrion', ch(at))

        expect(card).toMatch(died)
        expect(card).not.toMatch(
          locale === 'it' ?
            /\bguida i fuorilegge\b/u
          : /\bleads the outlaws\b/u,
        )
      }
    })

    it('leaves Lady Stoneheart’s three captives at the noose, with no fate', () => {
      for (const [owner, person] of [
        ['hyle-hunt', 'brienne-of-tarth'],
        ['podrick-payne', 'brienne-of-tarth'],
        ['brienne-of-tarth', 'podrick-payne'],
        ['brienne-of-tarth', 'hyle-hunt'],
      ] as const) {
        expect(said(owner, person, ch(268))).not.toMatch(
          locale === 'it' ?
            /(?:mort[aoie]|impiccat[aoie])/u
          : /\b(?:died|dies|dead|hanged)\b/u,
        )
      }

      expect(said('brienne-of-tarth', 'catelyn-stark', ch(268))).toMatch(
        /Lady Stoneheart/u,
      )
      expect(said('brienne-of-tarth', 'catelyn-stark', ch(235))).not.toMatch(
        /Stoneheart/u,
      )
    })

    // Lady Stoneheart is first named in Brienne VIII (268); Daven's page
    // names her outlaws from Jaime VII (270).
    it.each([
      { owner: 'brienne-of-tarth', at: 268 },
      { owner: 'hyle-hunt', at: 268 },
      { owner: 'podrick-payne', at: 268 },
      { owner: 'gendry', at: 268 },
      { owner: 'lem', at: 268 },
      { owner: 'thoros-of-myr', at: 268 },
      { owner: 'catelyn-stark', at: 268 },
      { owner: 'daven-lannister', at: 270 },
    ])(
      'names Lady Stoneheart on $owner’s page from $at, not before',
      ({ owner, at }) => {
        const named = (bookmark: Bookmark): boolean =>
          projected(owner, bookmark, locale).some(({ summary }) =>
            summary.includes('Stoneheart'),
          )

        expect(named(ch(at - 1))).toBe(false)
        expect(named(ch(at))).toBe(true)
      },
    )

    // The dead keep their cards, in the past tense, from the chapter that
    // tells the death (#1914's Hizdahr at 49): Beric and Biter at 268, Vargo
    // Hoat at 253, Ryman at 270.
    it.each([
      {
        owner: 'beric-dondarrion',
        at: 268,
        person: 'thoros-of-myr',
        en: /\bwho brought him back\b/u,
        it: /\briportò/u,
      },
      {
        owner: 'beric-dondarrion',
        at: 268,
        person: 'edric-dayne',
        en: /\bagain among the outlaws\b/u,
        it: /\bpoi di nuovo\b/u,
      },
      {
        owner: 'beric-dondarrion',
        at: 268,
        person: 'gendry',
        en: /\bknighted\b/u,
        it: /\bnominò/u,
      },
      {
        owner: 'beric-dondarrion',
        at: 268,
        person: 'arya-stark',
        en: /\bwas taking\b/u,
        it: /\bstava portando\b/u,
      },
      {
        owner: 'biter',
        at: 268,
        person: 'brienne-of-tarth',
        en: /\bknocked her down\b/u,
        it: /\bgettò/u,
      },
      {
        owner: 'vargo-hoat',
        at: 253,
        person: 'jaime-lannister',
        en: /\bcame back\b/u,
        it: /\bchiese\b/u,
      },
      {
        owner: 'vargo-hoat',
        at: 253,
        person: 'brienne-of-tarth',
        en: /\bhad her thrown\b/u,
        it: /\bfece gettare\b/u,
      },
      {
        owner: 'ryman-frey',
        at: 270,
        person: 'jaime-lannister',
        en: /\bsent Ryman back\b/u,
        it: /\brimandò Ryman\b/u,
      },
    ] as const)(
      'turns $owner’s card for $person to the past at $at',
      ({ owner, at, person, en, it: italian }) => {
        const past = locale === 'it' ? italian : en

        expect(said(owner, person, ch(at - 1))).not.toMatch(past)
        expect(said(owner, person, ch(at))).toMatch(past)
        expect(said(owner, person, ch(271))).toMatch(past)
      },
    )

    it('drops the present from Beric’s own page at 268', () => {
      const present =
        locale === 'it' ?
          /\b(?:lo riporta|glielo fa ancora|lo nomina|sta portando)\b/u
        : /\b(?:revives|has brought|still does|knights|is taking)\b/u
      const summaries = (bookmark: Bookmark): string =>
        projected('beric-dondarrion', bookmark, locale)
          .map(({ summary }) => summary)
          .join(' ')

      expect(summaries(ch(267))).toMatch(present)
      expect(summaries(ch(268))).not.toMatch(present)
      expect(projected('beric-dondarrion', ep(50), locale)).toStrictEqual(
        projected('beric-dondarrion', ep(27), locale),
      )
    })

    // In Jaime VII (270) Tom is in Jaime's following: his rides with Lem and
    // Anguy turn to the past. Lem's page keeps its 157 card on Tom: Feast
    // never tells, by Lem's last chapter (268), that Tom has left.
    it('puts Tom’s rides with the outlaws in the past at 270', () => {
      const rides =
        locale === 'it' ? /\bcavalca con lui\b/u : /\brides with him\b/u
      const rode =
        locale === 'it' ? /\bcavalcava con Tom\b/u : /\brode with Tom\b/u

      for (const person of ['lem', 'anguy']) {
        expect(said('tom-of-sevenstreams', person, ch(269))).toMatch(rides)
        expect(said('tom-of-sevenstreams', person, ch(270))).toMatch(rode)
      }

      expect(said('lem', 'tom-of-sevenstreams', ch(271))).toBe(
        said('lem', 'tom-of-sevenstreams', ch(187)),
      )
    })

    // The Reaver (255) tells that Asha has fled the Iron Islands: her own
    // page turns the kingsmoot to the past there, at an episode (51) free
    // of her show entries (30, 36, then 52 on, #1970).
    it('turns Asha’s kingsmoot to the past on her page at 255', () => {
      const fled = locale === 'it' ? /è fuggita/u : /has fled/u

      expect(said('asha-greyjoy', 'euron-greyjoy', ch(254))).not.toMatch(fled)
      expect(said('asha-greyjoy', 'euron-greyjoy', ch(255))).toMatch(fled)
      expect(said('asha-greyjoy', 'aeron-greyjoy', ch(254))).toMatch(
        locale === 'it' ? /\bguida\b/u : /\bleads\b/u,
      )
      expect(said('asha-greyjoy', 'aeron-greyjoy', ch(255))).toMatch(
        locale === 'it' ? /\bha guidato\b/u : /\bled\b/u,
      )
      expect(said('asha-greyjoy', 'balon-greyjoy', ch(255))).toMatch(
        locale === 'it' ? /ha reclamato/u : /\bclaimed\b/u,
      )
      expect(projected('asha-greyjoy', ep(51), locale)).toStrictEqual(
        projected('asha-greyjoy', ep(36), locale),
      )
    })

    // Jaime V (259) tells Ryman's noose on Edmure's neck: it opens on
    // Ryman's and Brynden's pages there, as on Edmure's.
    it('opens the Frey noose on Ryman’s, Brynden’s and Edmure’s pages at 259', () => {
      const noose = locale === 'it' ? /mette un cappio/u : /ties a noose/u

      for (const [owner, person] of [
        ['ryman-frey', 'edmure-tully'],
        ['brynden-tully', 'edmure-tully'],
        ['edmure-tully', 'ryman-frey'],
      ] as const) {
        expect(said(owner, person, ch(258)) ?? '').not.toMatch(noose)
        expect(said(owner, person, ch(259))).toMatch(noose)
      }
    })

    it('labels the hanged Ryman on Daven’s page as late at 270', () => {
      expect(typeOf('daven-lannister', 'ryman-frey', ch(263))).toBe(
        locale === 'it' ? 'Alleato molesto' : 'Troublesome ally',
      )
      expect(typeOf('daven-lannister', 'ryman-frey', ch(269))).toBe(
        locale === 'it' ? 'Ex alleato' : 'Former ally',
      )
      expect(typeOf('daven-lannister', 'ryman-frey', ch(270))).toBe(
        locale === 'it' ? 'Alleato defunto' : 'Late ally',
      )
    })

    // Hyle rides with Brienne and Podrick from 251: no card from then on
    // keeps him trailing them, or the three bound for the Saltpans.
    it('keeps Hyle off the trail and the Saltpans road from 257', () => {
      const trailing =
        locale === 'it' ? /li segue a grande distanza/u : /a long way behind/u
      const saltpans = /Saltpans/u

      expect(said('hyle-hunt', 'podrick-payne', ch(246))).toMatch(trailing)
      expect(said('hyle-hunt', 'podrick-payne', ch(251))).not.toMatch(trailing)
      expect(said('brienne-of-tarth', 'hyle-hunt', ch(251))).toMatch(saltpans)
      expect(said('brienne-of-tarth', 'hyle-hunt', ch(257))).not.toMatch(
        saltpans,
      )
      expect(said('podrick-payne', 'hyle-hunt', ch(263))).not.toMatch(saltpans)
    })

    // Riverrun is yielded in Jaime VII (270): Brynden escapes, Edmure and
    // Jeyne are sent west, and Ryman is told hanged.
    it('ends the siege of Riverrun at 270 on every page that held it', () => {
      const escaped = locale === 'it' ? /fuggit|fuggire/u : /escape/u
      const west =
        locale === 'it' ? /a ovest|Castel Granito/u : /west|Casterly Rock/u

      for (const owner of ['jaime-lannister', 'daven-lannister']) {
        expect(said(owner, 'brynden-tully', ch(269))).not.toMatch(escaped)
        expect(said(owner, 'brynden-tully', ch(270))).toMatch(escaped)
      }
      for (const owner of [
        'jaime-lannister',
        'emmon-frey',
        'daven-lannister',
      ]) {
        expect(said(owner, 'edmure-tully', ch(270))).toMatch(west)
      }

      expect(said('brynden-tully', 'jeyne-westerling', ch(270))).toMatch(west)
      expect(said('jeyne-westerling', 'jaime-lannister', ch(270))).toMatch(west)
      expect(said('daven-lannister', 'ryman-frey', ch(269))).not.toMatch(
        deathWords[locale],
      )
      expect(said('daven-lannister', 'ryman-frey', ch(270))).toMatch(
        locale === 'it' ? /è stato impiccato/u : /has since been hanged/u,
      )
      expect(people('jaime-lannister', ch(270))).not.toContain('ryman-frey')
      expect(people('edmure-tully', ch(270))).not.toContain('ryman-frey')
    })

    // Ryman's threat is told in the present in Jaime V (259) and in the
    // past once Jaime has Edmure cut loose (264).
    it('turns the Frey noose to the past at 264', () => {
      expect(said('edmure-tully', 'ryman-frey', ch(259))).toMatch(
        locale === 'it' ? /mette un cappio/u : /ties a noose/u,
      )
      expect(said('ryman-frey', 'edmure-tully', ch(264))).toMatch(
        locale === 'it' ? /metteva un cappio/u : /tied a noose/u,
      )
      expect(said('jaime-lannister', 'ryman-frey', ch(264))).toMatch(
        locale === 'it' ? /metteva un cappio/u : /tied a noose/u,
      )
    })

    // Asha flees the Iron Islands after the kingsmoot, told in The Reaver
    // (255); Euron is named from The Iron Captain (244) on.
    it('sends Asha away at 255 and names Euron from 244', () => {
      const fled = locale === 'it' ? /fuggita/u : /has fled/u

      for (const owner of ['euron-greyjoy', 'victarion-greyjoy']) {
        expect(said(owner, 'asha-greyjoy', ch(254))).not.toMatch(fled)
        expect(said(owner, 'asha-greyjoy', ch(255))).toMatch(fled)
      }
      for (const owner of ['asha-greyjoy', 'aeron-greyjoy']) {
        expect(people(owner, ch(243))).not.toContain('euron-greyjoy')
        expect(people(owner, ch(244))).toContain('euron-greyjoy')
      }
    })

    // The edge of stage 5 holds every book snapshot of the group for a
    // reader past it, and a show reader in stage 5 sees none of them.
    it('keeps the group’s book-only owners off the show page in stage 5', () => {
      for (const owner of [
        'hyle-hunt',
        'nimble-dick',
        'genna-lannister',
        'emmon-frey',
        'daven-lannister',
      ]) {
        expect(projected(owner, ep(50), locale)).toStrictEqual([])
        expect(projected(owner, ep(58), locale)).toStrictEqual([])
      }

      // Euron's show page opens at his gate, "The Door" (55, #1970).
      expect(projected('euron-greyjoy', ep(54), locale)).toStrictEqual([])
    })
  },
)

// Sandor's card on Gregor (#1917). The books tell Gregor's death in Cersei IV
// (243), where his head is sent to Dorne; Sandor's card on him turns past
// there. The show kills Gregor in season 8, so its page is untouched.
describe('Game of Thrones stage-5 Sandor card on Gregor', () => {
  // A books-only snapshot: its episode only orders it, after Sandor's last
  // show snapshot (40), at the episode the King's Landing group gives 243.
  it('orders the 243 snapshot at episode 42, told in the books alone', () => {
    const told = owners
      .filter(({ id }) => id === 'sandor-clegane')
      .flatMap((owner) => archive.datedOf(owner, 'relationships'))
      .filter(({ chapter }) => chapter === 243)
      .map(({ episode, source }) => ({ episode, source }))

    expect(told).toStrictEqual([{ episode: 42, source: 'chapter' }])
  })
})

/** Sandor's cards on everyone but Gregor, as a reader at the bookmark sees them. */
function sandorBesidesGregor(
  bookmark: Bookmark,
  locale: Locale,
): RelationshipView[] {
  return projected('sandor-clegane', bookmark, locale).filter(
    ({ person }) => person.id !== 'gregor-clegane',
  )
}

describe.each(LOCALES)(
  'Game of Thrones stage-5 Sandor card on Gregor in %s',
  (locale) => {
    const said = (bookmark: Bookmark): string | undefined =>
      wordsOf(['sandor-clegane', 'gregor-clegane'], bookmark, locale)?.summary

    it('turns Sandor’s card on Gregor past at 243', () => {
      const present = {
        en: /who has taken Harrenhal and wants him back there/u,
        it: /che ha preso Harrenhal e lo rivuole lì/u,
      }[locale]
      const past = {
        en: /who had taken Harrenhal and wanted Sandor back there\. Sandor would not go\./u,
        it: /che aveva preso Harrenhal e rivoleva Sandor lì\. Sandor rifiutò\./u,
      }[locale]

      expect(said(ch(242))).toMatch(present)
      expect(said(ch(243))).toMatch(past)
      expect(said(ch(271))).toMatch(past)
    })

    it('keeps Sandor’s other book cards as 242 left them', () => {
      expect(sandorBesidesGregor(ch(243), locale)).toStrictEqual(
        sandorBesidesGregor(ch(242), locale),
      )
      expect(sandorBesidesGregor(ch(271), locale)).toStrictEqual(
        sandorBesidesGregor(ch(242), locale),
      )
    })

    it('leaves Sandor’s show page as stage 4 left it', () => {
      for (let at = 41; at <= 50; at += 1) {
        expect(projected('sandor-clegane', ep(at), locale)).toStrictEqual(
          projected('sandor-clegane', ep(40), locale),
        )
      }
    })
  },
)
