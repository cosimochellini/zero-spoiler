import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import {
  FACTION_UNITS,
  type FactionUnit,
  readerOf,
} from '~/test/factionMembers'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * Every affiliation and role step, from the first to the last, of the
 * characters whose line or group #2014 dates, corrects or renames: the scene
 * in each medium and the line it tells, in Italian and English. Who is in
 * which group is pinned in `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

/** Null in the medium that does not tell the step. */
type Stage = [
  episode: null | number,
  chapter: null | number,
  italian: string,
  english: string,
]
type Field = 'affiliation' | 'role'

const TIMELINES: [id: string, field: Field, stages: Stage[]][] = [
  [
    'trafalgar-law',
    'affiliation',
    [
      [392, 498, 'Pirati Heart, capitano', 'Heart Pirates, captain'],
      [
        584,
        659,
        'Flotta dei Sette; Pirati Heart, capitano',
        'Seven Warlords; Heart Pirates, captain',
      ],
      [
        643,
        713,
        'Ex membro della Flotta dei Sette; Pirati Heart',
        'Former Warlord; Heart Pirates',
      ],
    ],
  ],
  [
    'boa-hancock',
    'affiliation',
    [
      [
        410,
        516,
        'Flotta dei Sette; Pirate Kuja, capitana; Tribù Kuja',
        'Seven Warlords; Kuja Pirates, captain; Kuja tribe',
      ],
      [
        957,
        956,
        'Ex membro della Flotta dei Sette; Pirate Kuja; Tribù Kuja',
        'Former Warlord; Kuja Pirates; Kuja tribe',
      ],
    ],
  ],
  [
    'jinbe',
    'affiliation',
    [
      [430, 528, 'Flotta dei Sette', 'Seven Warlords of the Sea'],
      [466, 557, 'Ex membro della Flotta dei Sette', 'Former Warlord'],
      [980, 976, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'silvers-rayleigh',
    'affiliation',
    [
      [
        398,
        504,
        'Artigiano del rivestimento a Sabaody; un tempo secondo dei Pirati di Roger',
        'Coating craftsman of Sabaody; once first mate of the Roger Pirates',
      ],
      [
        400,
        506,
        'Artigiano del rivestimento a Sabaody; un tempo secondo dei Pirati di Roger',
        'Coating craftsman of Sabaody; once first mate of the Roger Pirates',
      ],
    ],
  ],
  [
    'crocus',
    'affiliation',
    [
      [
        62,
        105,
        'Guardiano del faro dei Promontori Gemelli',
        'Keeper of the Twin Cape lighthouse',
      ],
      [
        400,
        506,
        'Guardiano del faro dei Promontori Gemelli; un tempo medico di bordo dei Pirati di Roger',
        'Keeper of the Twin Cape lighthouse; once ship’s doctor of the Roger Pirates',
      ],
    ],
  ],
  [
    'scratchmen-apoo',
    'affiliation',
    [
      [392, 498, 'Pirati On-Air, capitano', 'On Air Pirates, captain'],
      [
        774,
        821,
        'Pirati delle Cento Bestie; Pirati On-Air, capitano',
        'Beasts Pirates; On Air Pirates, captain',
      ],
    ],
  ],
  [
    'basil-hawkins',
    'affiliation',
    [
      [392, 498, 'Pirati di Hawkins, capitano', 'Hawkins Pirates, captain'],
      [
        894,
        911,
        'Pirati delle Cento Bestie, headliner; Pirati di Hawkins, capitano',
        'Beasts Pirates, headliner; Hawkins Pirates, captain',
      ],
    ],
  ],
  [
    'x-drake',
    'affiliation',
    [
      [
        392,
        498,
        'Pirati di Drake, capitano, ex marine',
        'Drake Pirates, captain, former Marine',
      ],
      [
        401,
        508,
        'Pirati di Drake, capitano, ex contrammiraglio della Marina',
        'Drake Pirates, captain, former Marine rear admiral',
      ],
      [
        894,
        912,
        'Pirati delle Cento Bestie, headliner; Pirati di Drake, capitano',
        'Beasts Pirates, headliner; Drake Pirates, captain',
      ],
      [
        923,
        929,
        'Pirati delle Cento Bestie, Tobiroppo; Pirati di Drake, capitano',
        'Beasts Pirates, Tobiroppo; Drake Pirates, captain',
      ],
      [957, 956, 'Marina, capitano dello SWORD', 'Marines, SWORD captain'],
    ],
  ],
  [
    'capone-bege',
    'affiliation',
    [
      [392, 498, 'Pirati Firetank, capitano', 'Fire Tank Pirates, captain'],
      [
        756,
        807,
        'Pirati di Big Mom, membro; Pirati Firetank, capitano',
        'Big Mom Pirates, member; Fire Tank Pirates, captain',
      ],
      [
        826,
        857,
        'Pirati di Big Mom, combattente; Pirati Firetank, capitano',
        'Big Mom Pirates, combatant; Fire Tank Pirates, captain',
      ],
      [843, 872, 'Pirati Firetank, in fuga', 'Fire Tank Pirates, on the run'],
    ],
  ],
  [
    'jewelry-bonney',
    'affiliation',
    [
      [392, 498, 'Pirati di Bonney, capitana', 'Bonney Pirates, captain'],
      [
        1090,
        1061,
        'Pirati di Bonney, su Egghead',
        'Bonney Pirates, on Egghead',
      ],
    ],
  ],
  [
    'sentomaru',
    'affiliation',
    [
      [
        403,
        511,
        'Guardia del corpo del dottor Vegapunk',
        'Dr. Vegapunk’s bodyguard',
      ],
      [
        521,
        601,
        'Marina, guardia del corpo del dottor Vegapunk',
        'Marines, Dr. Vegapunk’s bodyguard',
      ],
      [
        1100,
        1069,
        'Al comando dei serafini a Egghead, dalla parte del dottor Vegapunk',
        'In command of the Seraphim at Egghead, on Dr. Vegapunk’s side',
      ],
    ],
  ],
  [
    'marguerite',
    'affiliation',
    [
      [409, 518, 'Tribù Kuja, guerriera', 'Kuja tribe, warrior'],
      [517, 598, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe'],
    ],
  ],
  [
    'sweet-pea',
    'affiliation',
    [
      [409, 515, 'Tribù Kuja, guerriera', 'Kuja tribe, warrior'],
      [518, 599, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe'],
    ],
  ],
  [
    'aphelandra',
    'affiliation',
    [
      [409, 515, 'Tribù Kuja, guerriera', 'Kuja tribe, warrior'],
      [518, 599, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe'],
    ],
  ],
  [
    'boa-sandersonia',
    'affiliation',
    [[412, 521, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe']],
  ],
  [
    'boa-marigold',
    'affiliation',
    [[412, 521, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe']],
  ],
  [
    'kikyo',
    'affiliation',
    [
      [410, 516, 'Tribù Kuja, guerriera', 'Kuja tribe, warrior'],
      [518, null, 'Pirate Kuja; Tribù Kuja', 'Kuja Pirates; Kuja tribe'],
    ],
  ],
  [
    'magellan',
    'affiliation',
    [
      [425, 530, 'Impel Down, direttore', 'Impel Down, chief warden'],
      [null, 665, 'Impel Down, vicedirettore', 'Impel Down, vice chief warden'],
    ],
  ],
  [
    'hannyabal',
    'affiliation',
    [
      [425, 530, 'Impel Down, vicedirettore', 'Impel Down, vice chief warden'],
      [null, 661, 'Impel Down, direttore', 'Impel Down, chief warden'],
    ],
  ],
  [
    'domino',
    'affiliation',
    [
      [
        422,
        526,
        'Impel Down, vicecapo dei secondini',
        'Impel Down, vice head jailer',
      ],
      [null, 661, 'Impel Down, capo dei secondini', 'Impel Down, head jailer'],
    ],
  ],
  [
    'vista',
    'affiliation',
    [
      [
        462,
        561,
        'Pirati di Barbabianca, comandante di divisione',
        'Whitebeard Pirates, division commander',
      ],
      [
        470,
        561,
        'Pirati di Barbabianca, comandante della quinta divisione',
        'Whitebeard Pirates, fifth division commander',
      ],
    ],
  ],
  [
    'blenheim',
    'affiliation',
    [
      [
        482,
        573,
        'Pirati di Barbabianca, comandante di divisione',
        'Whitebeard Pirates, division commander',
      ],
      [
        517,
        598,
        'Pirati di Barbabianca, superstite',
        'Whitebeard Pirates, remnant',
      ],
    ],
  ],
  [
    'squard',
    'affiliation',
    [
      [
        462,
        558,
        'Pirati di Squardo, capitano; alleato di Barbabianca',
        'Squard Pirates, captain; Whitebeard’s ally',
      ],
      [
        481,
        572,
        'Pirati dell’Aracnovortice, capitano; alleato di Barbabianca',
        'Maelstrom Spider Pirates, captain; Whitebeard’s ally',
      ],
    ],
  ],
  [
    'sabo',
    'affiliation',
    [
      [
        497,
        585,
        'Famiglia Dadan, fratello giurato di Rufy e Ace',
        'Dadan Family, sworn brother of Luffy and Ace',
      ],
      [
        500,
        585,
        'Fratello giurato di Rufy e Ace',
        'Sworn brother of Luffy and Ace',
      ],
      [663, 731, 'Armata Rivoluzionaria', 'Revolutionary Army'],
      [
        679,
        744,
        'Armata Rivoluzionaria, capo di stato maggiore',
        'Revolutionary Army, chief of staff',
      ],
    ],
  ],
  [
    'portgas-d-ace',
    'affiliation',
    [
      [
        95,
        159,
        'Pirati di Barbabianca, comandante della seconda divisione',
        'Whitebeard Pirates, second division commander',
      ],
      [
        460,
        551,
        'Pirati di Barbabianca, comandante della seconda divisione; un tempo capitano dei Pirati di Picche',
        'Whitebeard Pirates, second division commander; once captain of the Spade Pirates',
      ],
      [
        461,
        552,
        'Pirati di Barbabianca, comandante della seconda divisione; un tempo capitano dei Pirati di Picche',
        'Whitebeard Pirates, second division commander; once captain of the Spade Pirates',
      ],
    ],
  ],
  [
    'little-oars-jr',
    'affiliation',
    [
      [
        466,
        560,
        'Ciurma alleata di Barbabianca, capitano',
        'Crew allied to Whitebeard, captain',
      ],
    ],
  ],
  [
    'x-drake',
    'role',
    [
      [
        392,
        498,
        'Capitano dei Pirati di Drake',
        'Captain of the Drake Pirates',
      ],
      [957, 956, 'Capitano dello SWORD della Marina', 'Marine SWORD captain'],
    ],
  ],
  [
    'marguerite',
    'role',
    [
      [409, 518, 'Guerriera kuja', 'Kuja warrior'],
      [517, 598, 'Pirata kuja', 'Kuja pirate'],
    ],
  ],
  [
    'sweet-pea',
    'role',
    [
      [409, 515, 'Guerriera kuja', 'Kuja warrior'],
      [518, 599, 'Pirata kuja', 'Kuja pirate'],
    ],
  ],
  [
    'aphelandra',
    'role',
    [
      [409, 515, 'Guerriera kuja', 'Kuja warrior'],
      [518, 599, 'Pirata kuja', 'Kuja pirate'],
    ],
  ],
  [
    'kikyo',
    'role',
    [
      [410, 516, 'Guerriera kuja', 'Kuja warrior'],
      [518, null, 'Pirata kuja', 'Kuja pirate'],
    ],
  ],
  [
    'magellan',
    'role',
    [
      [425, 530, 'Direttore di Impel Down', 'Chief warden of Impel Down'],
      [
        null,
        665,
        'Vicedirettore di Impel Down',
        'Vice chief warden of Impel Down',
      ],
    ],
  ],
  [
    'hannyabal',
    'role',
    [
      [
        425,
        530,
        'Vicedirettore di Impel Down',
        'Vice chief warden of Impel Down',
      ],
      [null, 661, 'Direttore di Impel Down', 'Chief warden of Impel Down'],
    ],
  ],
  [
    'domino',
    'role',
    [
      [
        422,
        526,
        'Vicecapo dei secondini di Impel Down',
        'Vice head jailer of Impel Down',
      ],
      [
        null,
        661,
        'Capo dei secondini di Impel Down',
        'Head jailer of Impel Down',
      ],
    ],
  ],
  [
    'eustass-kid',
    'affiliation',
    [[392, 498, 'Pirati di Kidd, capitano', 'Kid Pirates, captain']],
  ],
  [
    'duval',
    'affiliation',
    [[391, 497, 'Bellavita Riders, capo', 'Rosy Life Riders, boss']],
  ],
  [
    'killer',
    'affiliation',
    [[392, 498, 'Pirati di Kidd, combattente', 'Kid Pirates, combatant']],
  ],
  [
    'bepo',
    'affiliation',
    [[392, 498, 'Pirati Heart, membro', 'Heart Pirates, member']],
  ],
  [
    'urouge',
    'affiliation',
    [
      [
        392,
        498,
        'Pirati Monaci Corrotti, capitano',
        'Fallen Monk Pirates, captain',
      ],
    ],
  ],
  [
    'saint-charloss',
    'affiliation',
    [
      [
        396,
        502,
        'Nobili Mondiali, Draghi Celesti',
        'World Nobles, Celestial Dragons',
      ],
    ],
  ],
  [
    'nyon',
    'affiliation',
    [
      [
        412,
        522,
        'Amazon Lily, ex imperatrice e anziana',
        'Amazon Lily, former empress and elder',
      ],
    ],
  ],
  [
    'curly-dadan',
    'affiliation',
    [
      [
        493,
        582,
        'Famiglia Dadan, briganti di montagna, capo',
        'Dadan Family, mountain bandits, boss',
      ],
    ],
  ],
  [
    'rosward',
    'affiliation',
    [
      [
        394,
        501,
        'Nobili Mondiali, Draghi Celesti',
        'World Nobles, Celestial Dragons',
      ],
    ],
  ],
  [
    'shalria',
    'affiliation',
    [
      [
        394,
        501,
        'Nobili Mondiali, Draghi Celesti',
        'World Nobles, Celestial Dragons',
      ],
    ],
  ],
  [
    'jean-bart',
    'affiliation',
    [[399, 505, 'Pirati Heart, membro', 'Heart Pirates, member']],
  ],
  [
    'bacura',
    'affiliation',
    [[412, 518, 'Pirate Kuja, boia', 'Kuja Pirates, executioner']],
  ],
  [
    'saldeath',
    'affiliation',
    [
      [
        431,
        530,
        'Impel Down, capo dei Blugori',
        'Impel Down, chief guard of the Blugori',
      ],
    ],
  ],
  [
    'sadi',
    'affiliation',
    [
      [
        432,
        531,
        'Impel Down, comandante dei guardiani demoniaci',
        'Impel Down, chief guard of the Jailer Beasts',
      ],
    ],
  ],
  [
    'minotaurus',
    'affiliation',
    [[433, 532, 'Impel Down, guardiano demoniaco', 'Impel Down, Jailer Beast']],
  ],
  [
    'salome',
    'affiliation',
    [
      [
        484,
        575,
        'Pirate Kuja, serpente dell’imperatrice',
        'Kuja Pirates, the empress’s snake',
      ],
    ],
  ],
  [
    'bluejam',
    'affiliation',
    [[495, 584, 'Pirati di Bluejam, capitano', 'Bluejam Pirates, captain']],
  ],
  [
    'porchemy',
    'affiliation',
    [[495, 584, 'Pirati di Bluejam, membro', 'Bluejam Pirates, member']],
  ],
  [
    'dogra',
    'affiliation',
    [
      [
        503,
        588,
        'Famiglia Dadan, briganti di montagna, membro',
        'Dadan Family, mountain bandits, member',
      ],
    ],
  ],
  [
    'kong',
    'affiliation',
    [
      [
        511,
        594,
        'Governo Mondiale, comandante in capo',
        'World Government, commander-in-chief',
      ],
    ],
  ],
  [
    'trafalgar-law',
    'role',
    [[392, 498, 'Capitano e chirurgo', 'Captain and surgeon']],
  ],
  [
    'eustass-kid',
    'role',
    [[392, 498, 'Capitano dei Pirati di Kidd', 'Captain of the Kid Pirates']],
  ],
  [
    'boa-hancock',
    'role',
    [[410, 516, 'Imperatrice di Amazon Lily', 'Empress of Amazon Lily']],
  ],
  [
    'duval',
    'role',
    [[391, 497, 'Capo dei Bellavita Riders', 'Boss of the Rosy Life Riders']],
  ],
  [
    'silvers-rayleigh',
    'role',
    [[398, 504, 'Artigiano del rivestimento', 'Coating craftsman']],
  ],
  [
    'killer',
    'role',
    [
      [
        392,
        498,
        'Combattente dei Pirati di Kidd',
        'Combatant of the Kid Pirates',
      ],
    ],
  ],
  [
    'bepo',
    'role',
    [[392, 498, 'Membro dei Pirati Heart', 'Member of the Heart Pirates']],
  ],
  [
    'scratchmen-apoo',
    'role',
    [[392, 498, 'Capitano dei Pirati On-Air', 'Captain of the On Air Pirates']],
  ],
  [
    'basil-hawkins',
    'role',
    [
      [
        392,
        498,
        'Capitano dei Pirati di Hawkins',
        'Captain of the Hawkins Pirates',
      ],
    ],
  ],
  [
    'urouge',
    'role',
    [
      [
        392,
        498,
        'Capitano dei Pirati Monaci Corrotti',
        'Captain of the Fallen Monk Pirates',
      ],
    ],
  ],
  [
    'capone-bege',
    'role',
    [
      [
        392,
        498,
        'Capitano dei Pirati Firetank',
        'Captain of the Fire Tank Pirates',
      ],
    ],
  ],
  [
    'jewelry-bonney',
    'role',
    [
      [
        392,
        498,
        'Capitana dei Pirati di Bonney',
        'Captain of the Bonney Pirates',
      ],
    ],
  ],
  ['saint-charloss', 'role', [[396, 502, 'Nobile Mondiale', 'World Noble']]],
  ['sentomaru', 'role', [[403, 511, 'Guardia del corpo', 'Bodyguard']]],
  [
    'boa-sandersonia',
    'role',
    [[412, 521, 'Sorella dell’imperatrice', 'Sister of the empress']],
  ],
  [
    'boa-marigold',
    'role',
    [[412, 521, 'Sorella dell’imperatrice', 'Sister of the empress']],
  ],
  [
    'nyon',
    'role',
    [[412, 522, 'Anziana di Amazon Lily', 'Elder of Amazon Lily']],
  ],
  [
    'squard',
    'role',
    [
      [
        462,
        558,
        'Capitano alleato di Barbabianca',
        'Captain allied to Whitebeard',
      ],
    ],
  ],
  [
    'little-oars-jr',
    'role',
    [
      [
        466,
        560,
        'Capitano alleato di Barbabianca',
        'Captain allied to Whitebeard',
      ],
    ],
  ],
  [
    'curly-dadan',
    'role',
    [
      [
        493,
        582,
        'Capo dei briganti di montagna',
        'Boss of the mountain bandits',
      ],
    ],
  ],
  [
    'sabo',
    'role',
    [
      [
        497,
        585,
        'Fratello giurato di Rufy e Ace',
        'Sworn brother of Luffy and Ace',
      ],
    ],
  ],
  ['rosward', 'role', [[394, 501, 'Nobile Mondiale', 'World Noble']]],
  ['shalria', 'role', [[394, 501, 'Nobile Mondiale', 'World Noble']]],
  [
    'jean-bart',
    'role',
    [
      [
        399,
        505,
        'Nuova recluta dei Pirati Heart',
        'New recruit of the Heart Pirates',
      ],
    ],
  ],
  [
    'bacura',
    'role',
    [[412, 518, 'Boia dell’arena kuja', 'Executioner of the Kuja arena']],
  ],
  [
    'saldeath',
    'role',
    [[431, 530, 'Capo dei Blugori', 'Chief guard of the Blugori']],
  ],
  [
    'sadi',
    'role',
    [
      [
        432,
        531,
        'Comandante dei guardiani demoniaci',
        'Chief guard of the Jailer Beasts',
      ],
    ],
  ],
  [
    'minotaurus',
    'role',
    [
      [
        433,
        532,
        'Guardiano demoniaco di Impel Down',
        'Jailer Beast of Impel Down',
      ],
    ],
  ],
  [
    'blenheim',
    'role',
    [
      [
        482,
        573,
        'Comandante dei Pirati di Barbabianca',
        'Whitebeard Pirates commander',
      ],
    ],
  ],
  [
    'salome',
    'role',
    [[484, 575, 'Serpente di Boa Hancock', 'Boa Hancock’s snake']],
  ],
  [
    'bluejam',
    'role',
    [
      [
        495,
        584,
        'Capitano dei Pirati di Bluejam',
        'Captain of the Bluejam Pirates',
      ],
    ],
  ],
  [
    'porchemy',
    'role',
    [[495, 584, 'Pirata della ciurma di Bluejam', 'Pirate of Bluejam’s crew']],
  ],
  [
    'dogra',
    'role',
    [[503, 588, 'Brigante della famiglia Dadan', 'Bandit of the Dadan Family']],
  ],
  [
    'kong',
    'role',
    [
      [
        511,
        594,
        'Comandante in capo del Governo Mondiale',
        'Commander-in-chief of the World Government',
      ],
    ],
  ],
  [
    'portgas-d-ace',
    'role',
    [[95, 159, 'Comandante di divisione', 'Division commander']],
  ],
  ['crocus', 'role', [[62, 105, 'Guardiano del faro', 'Lighthouse keeper']]],
  [
    'jinbe',
    'role',
    [
      [
        430,
        528,
        'Uomo-pesce della Flotta dei Sette',
        'Fish-man of the Seven Warlords',
      ],
      [
        466,
        557,
        'Uomo-pesce, ex membro della Flotta dei Sette',
        'Fish-man, former Warlord',
      ],
      [980, 976, 'Timoniere', 'Helmsman'],
    ],
  ],
  [
    'vista',
    'role',
    [
      [
        462,
        561,
        'Comandante dei Pirati di Barbabianca',
        'Whitebeard Pirates commander',
      ],
      [
        470,
        561,
        'Comandante della quinta divisione',
        'Fifth division commander',
      ],
    ],
  ],
  ['vito', 'affiliation', [[785, 830, 'Pirati Firetank', 'Fire Tank Pirates']]],
  [
    'gotti',
    'affiliation',
    [[783, 825, 'Pirati Firetank', 'Fire Tank Pirates']],
  ],
  [
    'charlotte-chiffon',
    'affiliation',
    [
      [
        795,
        834,
        'Pirati Firetank, moglie di Bege; figlia di Big Mom',
        'Fire Tank Pirates, Bege’s wife; Big Mom’s daughter',
      ],
    ],
  ],
  [
    'momonga',
    'affiliation',
    [[410, 523, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'momonga',
    'role',
    [[410, 523, 'Viceammiraglio della Marina', 'Marine vice admiral']],
  ],
  [
    'lacroix',
    'affiliation',
    [
      [
        464,
        555,
        'Marina, viceammiraglio, squadra dei giganti',
        'Marines, vice admiral, Giant Squad',
      ],
    ],
  ],
  [
    'lacroix',
    'role',
    [
      [
        464,
        555,
        'Viceammiraglio della squadra dei giganti',
        'Giant Squad vice admiral',
      ],
    ],
  ],
  [
    'atmos',
    'affiliation',
    [
      [
        465,
        556,
        'Pirati di Barbabianca, comandante della tredicesima divisione',
        'Whitebeard Pirates, thirteenth division commander',
      ],
    ],
  ],
  [
    'atmos',
    'role',
    [
      [
        465,
        556,
        'Comandante della tredicesima divisione',
        'Thirteenth division commander',
      ],
    ],
  ],
  [
    'vito',
    'role',
    [[785, 830, 'Pirata dei Firetank', 'Fire Tank Pirates crewman']],
  ],
  [
    'gotti',
    'role',
    [[783, 825, 'Sicario dei Pirati Firetank', 'Fire Tank Pirates hit man']],
  ],
  [
    'charlotte-chiffon',
    'role',
    [[795, 834, 'Moglie di Capone Bege', 'Capone Bege’s wife']],
  ],
]

/**
 * The Italian names #2014 corrects in the prose: whose texts, the phrase they
 * must hold and the one that must not come back.
 */
const CORRECTED = [
  ['duval', 'Capo dei Bellavita Riders', 'Vita Rosa'],
  ['scratchmen-apoo', 'Capitano dei Pirati On-Air', 'Pirati On Air'],
  ['urouge', 'Capitano dei Pirati Monaci Corrotti', 'Monaco Decaduto'],
  ['capone-bege', 'Capitano dei Pirati Firetank', 'Pirati Fire Tank'],
  ['capone-bege', 'nel nascondiglio dei Pirati Firetank', 'Pirati Fire Tank'],
  ['capone-bege', 'i Pirati Firetank scappano', 'Pirati Fire Tank'],
  ['gotti', 'Sicario dei Pirati Firetank', 'Pirati Fire Tank'],
  ['gotti', 'Un enorme pirata dei Firetank', 'dei Fire Tank'],
  ['gotti', 'Naviga con i Pirati Firetank', 'Pirati Fire Tank'],
  ['gotti', 'intima al pirata dei Firetank', 'dei Fire Tank'],
  ['gotti', 'gli altri Pirati Firetank', 'Pirati Fire Tank'],
  ['charlotte-chiffon', 'capo dei Firetank', 'dei Fire Tank'],
  ['charlotte-chiffon', 'Pirati Firetank, moglie di Bege', 'Pirati Fire Tank'],
  ['vito', 'Pirata dei Firetank', 'dei Fire Tank'],
  ['little-oars-jr', 'Capitano alleato di Barbabianca', 'Pirati Little'],
  ['little-oars-jr', 'Captain allied to Whitebeard', 'Little Pirates'],
  ['squard', '"it":"Aracnovortice"', 'Ragno di Mare'],
  ['squard', 'Squardo, l’Aracnovortice', 'Ragno di Mare'],
  ['squard', 'i Pirati dell’Aracnovortice, pronto', 'Ragno di Mare'],
] as const

interface ToldLine {
  gate: number
  text: LocalizedText
}

/** The last bookmark of each medium. */
const END = { episode: 1180, chapter: 1172 }

/** The stages one medium tells, the last of those that share a gate. */
function told(stages: Stage[], unit: FactionUnit): ToldLine[] {
  const lines = new Map<number, LocalizedText>()

  for (const [episode, chapter, italian, english] of stages) {
    const gate = unit === 'episode' ? episode : chapter

    if (gate !== null) {
      lines.set(gate, { it: italian, en: english })
    }
  }

  return [...lines].map(([gate, text]) => ({ gate, text }))
}

const CASES = TIMELINES.flatMap(([id, field, stages]) =>
  FACTION_UNITS.flatMap((unit) =>
    told(stages, unit).map(({ gate, text }, index, all) => ({
      before: all.at(index - 1)?.text,
      field,
      first: index === 0,
      gate,
      id,
      text,
      unit,
      until: (all.at(index + 1)?.gate ?? END[unit] + 1) - 1,
    })),
  ),
)

describe('the affiliations and roles of the Summit War saga’s characters', () => {
  it.each(CASES)(
    'tell the $field of $id from $unit $gate to $until, not before',
    ({ before, field, first, gate, id, text, unit, until }) => {
      const record = recordIn(archive, id)
      const at = (count: number): unknown => {
        const reader = readerOf(archive, unit, count)
        if (field === 'affiliation') {
          return archive.latestOf(reader, record, field)
        }

        // A single role carries no date: it opens with the record.
        return reader.sees(record) ? archive.roleOf(reader, record) : undefined
      }

      expect(at(gate - 1)).toStrictEqual(first ? undefined : before)
      expect(at(gate)).toStrictEqual(text)
      expect(at(until)).toStrictEqual(text)
    },
  )

  it.each(CORRECTED)('call %s’s group “%s”', (id, said, gone) => {
    const record = recordIn(archive, id)
    const texts = JSON.stringify([record.summary, archive.dossierOf(record)])

    expect(texts).toContain(said)
    expect(texts).not.toContain(gone)
  })
})
