import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import {
  CORRECT,
  correctionIn,
  type Hidden,
  hiddenCases,
  lineAt,
  lineCases,
  linesOf,
  type LineTimeline,
  pageText,
  textsOf,
} from '~/test/affiliationLines'
import {
  coveredOn,
  FACTION_UNITS,
  type FactionUnit,
  readerOf,
} from '~/test/factionMembers'
import { bookmarkAt, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * Every step of the affiliations and roles #2018 dates, corrects or renames,
 * from the first to the last: the scene in each medium and the line it tells,
 * in Italian and English. Bonney's and Sentomaru's are in
 * `./summitWarAffiliations.test`, Caesar's in `./dressrosaAffiliations.test`,
 * Garling's roles in `./onePieceRoles.test`; who is in which group is pinned in
 * `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

const TIMELINES: LineTimeline[] = [
  [
    'helmeppo',
    'affiliation',
    [
      [2, 4, 'Figlio del capitano Morgan', 'Captain Morgan’s son'],
      [68, 83, 'Marina, tuttofare', 'Marines, chore boy'],
      [314, 432, 'Marina, sergente', 'Marines, sergeant'],
      [
        879,
        903,
        'Marina, capitano di corvetta',
        'Marines, lieutenant commander',
      ],
      [
        null,
        1061,
        'Marina, capitano di corvetta, membro dello SWORD',
        'Marines, lieutenant commander, member of SWORD',
      ],
      [
        1114,
        null,
        'Marina, capitano di corvetta, membro dello SWORD',
        'Marines, lieutenant commander, member of SWORD',
      ],
    ],
  ],
  [
    'bartholomew-kuma',
    'affiliation',
    [
      [151, 233, 'Flotta dei Sette', 'Seven Warlords of the Sea'],
      [
        507,
        591,
        'Flotta dei Sette; Armata Rivoluzionaria',
        'Seven Warlords; Revolutionary Army',
      ],
      [
        888,
        908,
        'Flotta dei Sette; schiavo dei Nobili Mondiali; un tempo ufficiale dell’Armata Rivoluzionaria e re di Sorbet',
        'Seven Warlords; slave of the World Nobles; once a Revolutionary Army officer and king of Sorbet',
      ],
      [
        957,
        956,
        'Ex membro della Flotta dei Sette; schiavo dei Nobili Mondiali; un tempo ufficiale dell’Armata Rivoluzionaria e re di Sorbet',
        'Former Warlord; slave of the World Nobles; once a Revolutionary Army officer and king of Sorbet',
      ],
      [
        1081,
        1054,
        'Ex membro della Flotta dei Sette; schiavo dei Nobili Mondiali, liberato; un tempo ufficiale dell’Armata Rivoluzionaria e re di Sorbet',
        'Former Warlord; slave of the World Nobles, freed; once a Revolutionary Army officer and king of Sorbet',
      ],
      [
        1130,
        1096,
        'Ex membro della Flotta dei Sette; schiavo dei Nobili Mondiali, liberato; nato nel Regno di Sorbet, poi suo re; un tempo ufficiale dell’Armata Rivoluzionaria',
        'Former Warlord; slave of the World Nobles, freed; born in the Sorbet Kingdom, later its king; once a Revolutionary Army officer',
      ],
    ],
  ],
  [
    'vinsmoke-judge',
    'affiliation',
    [
      [
        793,
        837,
        'Regno di Germa, re; Germa 66, comandante',
        'Germa Kingdom, king; Germa 66, commander',
      ],
      [
        null,
        1078,
        'Regno di Germa, re; Germa 66, comandante; NEO MADS, fondatore',
        'Germa Kingdom, king; Germa 66, commander; NEO MADS, founder',
      ],
    ],
  ],
  [
    'vegapunk',
    'affiliation',
    [
      [
        1096,
        1066,
        'Special Science Group, capo; Governo Mondiale, scienziato capo',
        'Special Science Group, leader; World Government, chief scientist',
      ],
      [
        1100,
        1069,
        'Special Science Group, capo; un tempo scienziato capo del Governo Mondiale',
        'Special Science Group, leader; once the World Government’s chief scientist',
      ],
    ],
  ],
  [
    'vegapunk',
    'role',
    [
      [
        1096,
        1066,
        'Scienziato capo del Governo Mondiale',
        'World Government chief scientist',
      ],
      [
        1100,
        1069,
        'Un tempo scienziato capo del Governo Mondiale',
        'Once the World Government’s chief scientist',
      ],
    ],
  ],
  [
    'hibari',
    'affiliation',
    [
      [1090, null, 'Marina, capitano di fregata', 'Marines, commander'],
      [
        null,
        1061,
        'Marina, capitano di fregata, membro dello SWORD',
        'Marines, commander, member of SWORD',
      ],
      [
        1114,
        null,
        'Marina, capitano di fregata, membro dello SWORD',
        'Marines, commander, member of SWORD',
      ],
    ],
  ],
  [
    'prince-grus',
    'affiliation',
    [
      [1090, null, 'Marina, contrammiraglio', 'Marines, rear admiral'],
      [
        null,
        1061,
        'Marina, contrammiraglio, membro dello SWORD',
        'Marines, rear admiral, member of SWORD',
      ],
      [
        1114,
        null,
        'Marina, contrammiraglio, membro dello SWORD',
        'Marines, rear admiral, member of SWORD',
      ],
    ],
  ],
  [
    'kujaku',
    'role',
    [[1113, 1080, 'Contrammiraglio della Marina', 'Marine rear admiral']],
  ],
  [
    'kujaku',
    'affiliation',
    [
      [
        1113,
        1080,
        'Marina, contrammiraglio, membro dello SWORD',
        'Marines, rear admiral, member of SWORD',
      ],
    ],
  ],
  [
    'doll',
    'affiliation',
    [
      [
        1090,
        1061,
        'Marina, viceammiraglio, comandante della base G-14',
        'Marines, vice admiral, commander of Naval Branch G-14',
      ],
      [
        1142,
        1108,
        'Marina, viceammiraglio, comandante della base G-14; un tempo sotto Hagwor D. Sauro',
        'Marines, vice admiral, commander of Naval Branch G-14; once under Jaguar D. Saul',
      ],
    ],
  ],
  [
    'shaka',
    'affiliation',
    [
      [
        1092,
        1065,
        'Satellite di Vegapunk, Punk-01 Good',
        'Vegapunk satellite, Punk-01 Good',
      ],
      [
        1096,
        1066,
        'Special Science Group; satellite di Vegapunk, Punk-01 Good',
        'Special Science Group; Vegapunk satellite, Punk-01 Good',
      ],
      [
        1155,
        1125,
        'Satellite di Vegapunk, Punk-01 Good; un tempo nella Special Science Group',
        'Vegapunk satellite, Punk-01 Good; once of the Special Science Group',
      ],
    ],
  ],
  [
    'lilith',
    'affiliation',
    [
      [
        1092,
        1062,
        'Satellite di Vegapunk, Punk-02 Evil',
        'Vegapunk satellite, Punk-02 Evil',
      ],
      [
        1096,
        1066,
        'Special Science Group; satellite di Vegapunk, Punk-02 Evil',
        'Special Science Group; Vegapunk satellite, Punk-02 Evil',
      ],
      [
        1155,
        1124,
        'Satellite di Vegapunk, Punk-02 Evil; un tempo nella Special Science Group',
        'Vegapunk satellite, Punk-02 Evil; once of the Special Science Group',
      ],
    ],
  ],
  [
    's-snake',
    'affiliation',
    [
      [
        1099,
        1069,
        'Serafino, arma del Governo Mondiale; Special Science Group',
        'Seraphim, World Government weapon; Special Science Group',
      ],
    ],
  ],
  [
    's-hawk',
    'affiliation',
    [
      [
        1099,
        1069,
        'Serafino, arma del Governo Mondiale; Special Science Group',
        'Seraphim, World Government weapon; Special Science Group',
      ],
    ],
  ],
  [
    's-bear',
    'affiliation',
    [
      [
        1098,
        1068,
        'Serafino, arma del Governo Mondiale; Special Science Group',
        'Seraphim, World Government weapon; Special Science Group',
      ],
    ],
  ],
  [
    's-shark',
    'affiliation',
    [
      [
        1095,
        1065,
        'Serafino, arma del Governo Mondiale',
        'Seraphim, World Government weapon',
      ],
      [
        1096,
        1066,
        'Serafino, arma del Governo Mondiale; Special Science Group',
        'Seraphim, World Government weapon; Special Science Group',
      ],
    ],
  ],
  [
    'edison',
    'affiliation',
    [
      [
        1095,
        1065,
        'Satellite di Vegapunk, Punk-03 Thinker',
        'Vegapunk satellite, Punk-03 Thinker',
      ],
      [
        1096,
        1066,
        'Special Science Group; satellite di Vegapunk, Punk-03 Thinker',
        'Special Science Group; Vegapunk satellite, Punk-03 Thinker',
      ],
      [
        1155,
        1125,
        'Satellite di Vegapunk, Punk-03 Thinker; un tempo nella Special Science Group',
        'Vegapunk satellite, Punk-03 Thinker; once of the Special Science Group',
      ],
    ],
  ],
  [
    'pythagoras',
    'affiliation',
    [
      [
        1095,
        1065,
        'Satellite di Vegapunk, Punk-04 Wisdom',
        'Vegapunk satellite, Punk-04 Wisdom',
      ],
      [
        1096,
        1066,
        'Special Science Group; satellite di Vegapunk, Punk-04 Wisdom',
        'Special Science Group; Vegapunk satellite, Punk-04 Wisdom',
      ],
      [
        1155,
        1125,
        'Satellite di Vegapunk, Punk-04 Wisdom; un tempo nella Special Science Group',
        'Vegapunk satellite, Punk-04 Wisdom; once of the Special Science Group',
      ],
    ],
  ],
  [
    'atlas',
    'affiliation',
    [
      [
        1092,
        1062,
        'Satellite di Vegapunk, Punk-05 Violence',
        'Vegapunk satellite, Punk-05 Violence',
      ],
      [
        1096,
        1066,
        'Special Science Group; satellite di Vegapunk, Punk-05 Violence',
        'Special Science Group; Vegapunk satellite, Punk-05 Violence',
      ],
      [
        1155,
        1125,
        'Satellite di Vegapunk, Punk-05 Violence; un tempo nella Special Science Group',
        'Vegapunk satellite, Punk-05 Violence; once of the Special Science Group',
      ],
    ],
  ],
  [
    'york',
    'affiliation',
    [
      [
        1095,
        1065,
        'Satellite di Vegapunk, Punk-06 Greed',
        'Vegapunk satellite, Punk-06 Greed',
      ],
      [
        1096,
        1066,
        'Special Science Group; satellite di Vegapunk, Punk-06 Greed',
        'Special Science Group; Vegapunk satellite, Punk-06 Greed',
      ],
      [
        1111,
        1078,
        'Special Science Group; traditrice degli altri Vegapunk',
        'Special Science Group; traitor to the other Vegapunks',
      ],
      [
        1123,
        1089,
        'Governo Mondiale, in combutta con i Cinque Astri di Saggezza; Special Science Group; traditrice degli altri Vegapunk',
        'World Government, in league with the Five Elders; Special Science Group; traitor to the other Vegapunks',
      ],
    ],
  ],
  [
    'york',
    'role',
    [
      [
        1095,
        1065,
        'Satellite di Vegapunk, Punk-06',
        'Vegapunk satellite, Punk-06',
      ],
      [
        1111,
        1078,
        'Traditrice degli altri Vegapunk',
        'Traitor to the other Vegapunks',
      ],
    ],
  ],
  [
    'jaygarcia-saturn',
    'affiliation',
    [
      [
        1105,
        1073,
        'Cinque Astri di Saggezza; Nobili Mondiali',
        'Five Elders; World Nobles',
      ],
      [
        1120,
        1086,
        'Cinque Astri di Saggezza, Dio Guerriero della Scienza e della Difesa; Nobili Mondiali',
        'Five Elders, Warrior God of Science and Defence; World Nobles',
      ],
      [
        1155,
        1125,
        'Ex membro dei Cinque Astri di Saggezza; Nobili Mondiali',
        'Former member of the Five Elders; World Nobles',
      ],
    ],
  ],
  [
    'ginny',
    'affiliation',
    [
      [
        1129,
        1095,
        'Schiava dei Draghi Celesti',
        'Slave of the Celestial Dragons',
      ],
      [
        1130,
        1096,
        'Regno di Sorbet; un tempo schiava dei Draghi Celesti',
        'Sorbet Kingdom; formerly a slave of the Celestial Dragons',
      ],
      [
        1131,
        1097,
        'Armata Rivoluzionaria, capitano dell’Armata dell’Est',
        'Revolutionary Army, East Army captain',
      ],
    ],
  ],
  [
    'figarland-garling',
    'affiliation',
    [
      [
        1120,
        1086,
        'Cavalieri divini, comandante supremo; Nobili Mondiali',
        'Knights of God, Supreme Commander; World Nobles',
      ],
      [
        1155,
        1125,
        'Cinque Astri di Saggezza, Dio Guerriero della Scienza e della Difesa; Nobili Mondiali; un tempo comandante supremo dei Cavalieri divini',
        'Five Elders, Warrior God of Science and Defence; World Nobles; once Supreme Commander of the Knights of God',
      ],
    ],
  ],
  [
    'marcus-mars',
    'affiliation',
    [
      [
        1120,
        1086,
        'Cinque Astri di Saggezza, Dio Guerriero dell’Ambiente; Nobili Mondiali',
        'Five Elders, Warrior God of Environment; World Nobles',
      ],
    ],
  ],
  [
    'topman-warcury',
    'affiliation',
    [
      [
        1120,
        1086,
        'Cinque Astri di Saggezza, Dio Guerriero della Giustizia; Nobili Mondiali',
        'Five Elders, Warrior God of Justice; World Nobles',
      ],
    ],
  ],
  [
    'ethanbaron-v-nusjuro',
    'affiliation',
    [
      [
        1120,
        1086,
        'Cinque Astri di Saggezza, Dio Guerriero della Finanza; Nobili Mondiali',
        'Five Elders, Warrior God of Finance; World Nobles',
      ],
    ],
  ],
  [
    'shepherd-ju-peter',
    'affiliation',
    [
      [
        1120,
        1086,
        'Cinque Astri di Saggezza, Dio Guerriero dell’Agricoltura; Nobili Mondiali',
        'Five Elders, Warrior God of Agriculture; World Nobles',
      ],
    ],
  ],
  [
    'pomsky',
    'affiliation',
    [[1128, 1108, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'clapp',
    'affiliation',
    [
      [
        1129,
        1095,
        'Bucanieri; dal Regno di Sorbet, schiavo dei Draghi Celesti',
        'Buccaneers; from the Sorbet Kingdom, slave of the Celestial Dragons',
      ],
    ],
  ],
  [
    'bekori',
    'affiliation',
    [
      [1131, 1097, 'Regno di Sorbet, re', 'Sorbet Kingdom, king'],
      [
        1133,
        1099,
        'Re deposto del Regno di Sorbet, in esilio',
        'Deposed king of the Sorbet Kingdom, in exile',
      ],
    ],
  ],
  [
    'conney',
    'affiliation',
    [
      [
        1133,
        1099,
        'Regno di Sorbet, regina madre',
        'Sorbet Kingdom, queen dowager',
      ],
    ],
  ],
  [
    'conney',
    'role',
    [
      [
        1133,
        1099,
        'Regina madre del Regno di Sorbet',
        'Queen dowager of Sorbet',
      ],
    ],
  ],
  [
    'bulldog',
    'affiliation',
    [[1133, 1099, 'Regno di Sorbet, re', 'Sorbet Kingdom, king']],
  ],
  [
    'bulldog',
    'role',
    [[1133, 1099, 'Re del Regno di Sorbet', 'King of Sorbet']],
  ],
  [
    'alpha',
    'affiliation',
    [
      [1134, 1100, 'Infermiera di Bonney', 'Bonney’s nurse'],
      [
        1135,
        1101,
        'Cipher Pol 8, agente del Governo Mondiale',
        'Cipher Pol 8, World Government agent',
      ],
    ],
  ],
  [
    'red-king',
    'affiliation',
    [[1141, 1107, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'hound',
    'affiliation',
    [[1142, 1108, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'guillotine',
    'affiliation',
    [[1142, 1108, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'tosa',
    'affiliation',
    [[1142, 1108, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'urban',
    'affiliation',
    [[1142, 1108, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'manmayer-gunko',
    'affiliation',
    [[1166, 1137, 'Cavalieri divini', 'Knights of God']],
  ],
  [
    'figarland-shamrock',
    'affiliation',
    [[1167, 1137, 'Cavalieri divini, comandante', 'Knights of God, commander']],
  ],
  [
    'figarland-shamrock',
    'role',
    [
      [
        1167,
        1137,
        'Comandante dei Cavalieri divini',
        'Commander of the Knights of God',
      ],
    ],
  ],
  [
    'shepherd-sommers',
    'affiliation',
    [[1170, 1143, 'Cavalieri divini', 'Knights of God']],
  ],
  [
    'rimoshifu-killingham',
    'affiliation',
    [[1170, 1143, 'Cavalieri divini', 'Knights of God']],
  ],
]

/** What this saga's groups say, whole. */
const SUMMARIES = [
  [
    'sorbet-kingdom',
    'Un regno del Governo Mondiale, un tempo governato da Orso Bartholomew.',
    'A kingdom of the World Government, once ruled by Bartholomew Kuma.',
  ],
  [
    'ssg',
    'La divisione scientifica della Marina. Il Governo Mondiale conta sul suo lavoro per sostituire la Flotta dei Sette.',
    'The Marines’ science division. The World Government counts on its work to replace the Seven Warlords.',
  ],
  [
    'cp8',
    'Una sezione dei servizi segreti del Governo Mondiale. Una nave con i suoi agenti scompare a Egghead.',
    'A branch of the World Government’s intelligence service. A ship of its agents goes missing at Egghead.',
  ],
  [
    'neo-mads',
    'Un gruppo di scienziati fondato da Judge e Caesar, che hanno fatto di Vegapunk il nemico comune.',
    'A group of scientists founded by Judge and Caesar, who have made Vegapunk their common enemy.',
  ],
  [
    'bulldog',
    'Un vecchio con un colbacco a paraorecchie, re di Sorbet prima di Bekori, che aiuta re Kuma a governare il paese e torna sul trono quando lui deve fuggire.',
    'An old man in a fur hat with ear flaps, who reigned in Sorbet before Bekori, helps King Kuma run the country and takes the throne back when Kuma has to flee.',
  ],
  [
    'kujaku',
    'Contrammiraglio della Marina, membro dello SWORD e nipote di Tsuru, con un vestito rosa e un cappello a campana, che frusta gli edifici di Hachinosu finché non si spostano dove dice lei.',
    'A Marine rear admiral, member of SWORD and granddaughter of Tsuru, in a pink dress and a cloche hat, who whips the buildings of Hachinosu until they move where she tells them.',
  ],
] as const

/** Cards reworded, whole, at the pair of gates each opens at. */
const CARDS: {
  at: Record<FactionUnit, number>
  id: string
  on: string
  summary: LocalizedText
  type: LocalizedText
}[] = [
  {
    id: 'bulldog',
    on: 'bartholomew-kuma',
    at: { episode: 1133, chapter: 1099 },
    type: { en: 'King he helped rule', it: 'Re che ha aiutato a governare' },
    summary: {
      en: 'Bulldog, who reigned in Sorbet before Bekori, helped King Kuma run the country and took the throne back when Kuma became a fugitive.',
      it: 'Bulldog, che regnava a Sorbet prima di Bekori, ha aiutato re Kuma a governare il paese e si è ripreso il trono quando Kuma è diventato un ricercato.',
    },
  },
  {
    id: 'alpha',
    on: 'jewelry-bonney',
    at: { episode: 1134, chapter: 1100 },
    type: { en: 'Child she nurses', it: 'Bambina che assiste' },
    summary: {
      en: 'Alpha is the nurse at the church in Sorbet when Bonney comes home from the laboratory.',
      it: 'Alpha è l’infermiera alla chiesa di Sorbet quando Bonney torna dal laboratorio.',
    },
  },
  {
    id: 'alpha',
    on: 'jewelry-bonney',
    at: { episode: 1135, chapter: 1101 },
    type: {
      en: 'Prisoner who defeats her',
      it: 'Prigioniera che la sconfigge',
    },
    summary: {
      en: 'Alpha has posed as Bonney’s nurse to hold her for the Government. She pursues her when she escapes, but Bonney knocks her down.',
      it: 'Alpha si è finta infermiera di Bonney per trattenerla per conto del Governo. La insegue durante la fuga, ma Bonney la abbatte.',
    },
  },
]

/** Texts corrected: what they say now, and what they no longer say. */
const CORRECTED = [
  ['alpha', 'per badare a Bonney dopo la cura', 'sorvegliare Bonney'],
  ['alpha', 'to look after Bonney after her treatment', 'watch over'],
  ['alpha', 'per badare a lei finché non sarà guarita', 'per sorvegliarla'],
  ['alpha', 'to look after her for the rest', 'watch over'],
  ['alpha', 'Alpha, a prendersi cura di lei', 'a sorvegliarla'],
  ['alpha', 'stays there to look after her', 'watch over'],
  [
    'conney',
    'lascia Bonney a Bulldog e a Conney e va a difendere',
    'ex regnanti',
  ],
  ['conney', 'Bonney with Bulldog and Conney and goes', 'former royals'],
  ['bartholomew-kuma', 'He puts himself between them', 'pulls Bonney away'],
  ['bartholomew-kuma', 'Si mette in mezzo e lascia', 'Strappa via Bonney'],
  ['conney', 'La regina madre del Regno di Sorbet, una vecchina', 'ex regina'],
  ['conney', 'The queen dowager of the Sorbet Kingdom', 'ormer queen'],
  ['conney', 'e la regina madre di Sorbet', 'ex regina'],
  ['conney', 'and the queen dowager of Sorbet', 'ormer queen'],
  ['bulldog', 'torna sul trono quando lui deve fuggire', 'Ex re'],
  ['bulldog', 'takes the throne back when Kuma has to flee', 'Former king'],
  ['bulldog', 'si è ripreso il trono', 'ex re di'],
  ['bulldog', 'took the throne back when Kuma', 'the new king, run'],
  ['kujaku', 'Contrammiraglio della Marina', 'contrammiraglio dello'],
  ['kujaku', 'A Marine rear admiral', 'SWORD rear admiral'],
  ['bulldog', 'Kuma se ne va, e Bulldog torna re', 'aiutante di re'],
  ['bulldog', 'and Bulldog is king again', 'aide to King'],
  ['shaka', 'satellite di Vegapunk, Punk-01', 'Distrutto'],
  ['pythagoras', 'Vegapunk satellite, Punk-04', 'Destroyed'],
  [
    'figarland-garling',
    'comandante supremo dei Cavalieri divini, capelli',
    'Cavalieri di Dio',
  ],
  [
    'figarland-garling',
    'San Figarland Garling, comandante supremo dei Cavalieri divini',
    'Cavalieri di Dio',
  ],
  ['figarland-shamrock', 'Cavalieri divini', 'Cavalieri di Dio'],
] as const

/** Ties, one step below the scene that tells them, on the owner's own lines. */
const HIDDEN: Hidden[] = [
  ['vegapunk', 1100, 1069, /Once|Un tempo/iu],
  ['york', 1111, 1078, /traitor|traditrice/iu],
  ['york', 1123, 1089, /World Government|Governo Mondiale|Elders|Astri/iu],
  ['alpha', 1135, 1101, /Cipher Pol|World Government|Governo Mondiale/iu],
  ['jewelry-bonney', 1132, 1098, /Sorbet/iu],
  ['bartholomew-kuma', 1130, 1096, /born in the Sorbet|nato nel Regno/iu],
  ['ginny', 1130, 1096, /Sorbet/iu],
  ['ginny', 1131, 1097, /Revolutionary|Rivoluzionaria/iu],
  ['sentomaru', 1100, 1069, /Seraphim|serafini/iu],
  ['sentomaru', 1125, 1091, /once of the Marines|un tempo nella Marina/iu],
  ['sentomaru', 1142, 1108, /Once Dr|Un tempo guardia/iu],
  ['s-shark', 1096, 1066, /Special Science Group/iu],
  ['figarland-garling', 1155, 1125, /Five Elders|Astri/iu],
]

const SATELLITES = ['shaka', 'lilith', 'edison', 'pythagoras', 'atlas', 'york']
const ELDERS = [
  'jaygarcia-saturn',
  'marcus-mars',
  'topman-warcury',
  'ethanbaron-v-nusjuro',
  'shepherd-ju-peter',
]
const SORBET = ['jewelry-bonney', 'bartholomew-kuma', 'conney', 'bulldog']

/**
 * What nobody's page may hint at one step below its scene: facts, summary,
 * log, stories and relationship cards, in both languages. Someone's page must
 * say it at the gate, or the words are the wrong ones.
 */
const UNTOLD: {
  chapter: number
  episode: number
  on: string[]
  said: RegExp
  what: string
}[] = [
  {
    what: 'a traitor among the Vegapunks',
    on: [...SATELLITES, 'vegapunk', ...ELDERS],
    episode: 1111,
    chapter: 1078,
    said: /trait|betray|tradi[mt]|shoots Shaka|spara a Shaka/iu,
  },
  {
    what: 'York’s deal',
    on: [...ELDERS, 'york'],
    episode: 1123,
    chapter: 1089,
    said: /in league with the Five Elders|in combutta con i Cinque/iu,
  },
  {
    what: 'Alpha’s guard',
    on: ['alpha', ...SORBET],
    episode: 1135,
    chapter: 1101,
    said: /Cipher Pol 8|Government agent|agente del Governo|surveillance|intercepts|finta infermiera|sorvegliarla/iu,
  },
  {
    what: 'whose daughter Bonney says she is',
    on: ['jewelry-bonney', 'bartholomew-kuma'],
    episode: 1092,
    chapter: 1063,
    said: /father|padre|daughter|figlia/iu,
  },
  {
    what: 'Bonney’s real mother and her illness',
    on: ['jewelry-bonney', 'bartholomew-kuma', 'ginny'],
    episode: 1132,
    chapter: 1098,
    said: /Ginny brings her daughter|Ginny riporta|Sapphire|Zaffir|Adopted|adottiva/iu,
  },
  {
    what: 'Kuma’s past',
    on: ['bartholomew-kuma', 'jewelry-bonney', 'vegapunk'],
    episode: 1129,
    chapter: 1095,
    said: /Buccaneer|Bucanier|God Valley|Ginny/iu,
  },
  {
    what: 'the deal over Kuma’s will',
    on: ['bartholomew-kuma', 'jewelry-bonney'],
    episode: 1134,
    chapter: 1100,
    said: /perda la propria volontà|lose his (?:free )?will/iu,
  },
  {
    what: 'the Stella’s death',
    on: ['vegapunk', 'lilith', 'atlas', 'edison', 'sentomaru'],
    episode: 1142,
    chapter: 1108,
    said: /heartbeat|battito|"deceased"|Once Dr\. Vegapunk/iu,
  },
  {
    what: 'what the Elders turn into',
    on: ELDERS,
    episode: 1144,
    chapter: 1110,
    said: /gyuki|itsumade|fengxi|bakotsu|sandworm/iu,
  },
  {
    what: 'Garling’s kin',
    on: ['figarland-garling'],
    episode: 1167,
    chapter: 1137,
    said: /Shamrock|Shanks|\bson\b|figlio/iu,
  },
]

/** Stories and cards moved or reworded: the pair that opens each phrase. */
const PHRASES: Hidden[] = [
  ['bartholomew-kuma', 1137, 1104, /A punch for an Elder/iu],
  ['bartholomew-kuma', 1137, 1104, /Un pugno a un Anziano/iu],
  ['alpha', 1134, 1100, /Alpha is the nurse at the church in Sorbet/iu],
  ['alpha', 1134, 1100, /Alpha è l’infermiera alla chiesa di Sorbet/iu],
  ['alpha', 1134, 1100, /Bambina che assiste/iu],
  ['alpha', 1135, 1101, /posed as Bonney’s nurse to hold her for the Gov/iu],
  ['alpha', 1135, 1101, /finta infermiera di Bonney per trattenerla/iu],
]

describe('the affiliations and roles of the characters Egghead’s groups touch', () => {
  it.each(lineCases(TIMELINES))(
    'tell the $field of $id from $unit $gate to $until, not before',
    ({ before, gate, text, until, ...line }) => {
      expect(
        [gate - 1, gate, until].map((at) => lineAt(line, at)),
      ).toStrictEqual([before, text, text])
    },
  )

  it.each(CORRECTED)('write in %s “%s”', (id, said, gone) => {
    expect(correctionIn(textsOf(id), said, gone)).toStrictEqual(CORRECT)
  })

  it('call no Knight of God by the older Italian name', () => {
    expect(JSON.stringify(archive)).not.toMatch(/cavalier[eia] di dio/iu)
  })

  it.each(SUMMARIES)('say what %s is', (id, italian, english) => {
    const { summary } = recordIn(archive, id)

    expect(summary).toStrictEqual({ en: english, it: italian })
  })

  it.each(CARDS)(
    'write $id’s card on $on whole at $at',
    ({ at, id, on, summary, type }) => {
      for (const unit of FACTION_UNITS) {
        const cards = archive.latestOf(
          readerOf(archive, unit, at[unit]),
          recordIn(archive, id),
          'relationships',
        )

        expect(cards?.find(({ character }) => character === on)).toStrictEqual({
          character: on,
          summary,
          type,
        })
      }
    },
  )

  it.each(hiddenCases(HIDDEN))(
    'keep $said out of $id’s lines and groups until $unit $gate',
    ({ gate, id, said, unit }) => {
      expect(linesOf(id, unit, gate - 1)).not.toMatch(said)
      expect(linesOf(id, unit, gate)).toMatch(said)
    },
  )

  it.each(UNTOLD)(
    'hint at $what on no page before',
    ({ on, said, ...gates }) => {
      for (const unit of FACTION_UNITS) {
        const saying = (count: number): string[] =>
          on.filter((id) => said.test(pageText(id, unit, count)))

        expect(saying(gates[unit] - 1)).toStrictEqual([])
        expect(saying(gates[unit])).not.toStrictEqual([])
      }
    },
  )

  it.each(hiddenCases(PHRASES))(
    'open $said on $id’s page at $unit $gate',
    ({ gate, id, said, unit }) => {
      expect(pageText(id, unit, gate - 1)).not.toMatch(said)
      expect(pageText(id, unit, gate)).toMatch(said)
    },
  )

  // A covered tile on a group's page says there is someone in it to meet.
  it.each([
    { group: 'cp8', id: 'alpha', at: { episode: 1108, chapter: 1068 } },
    { group: 'ssg', id: 'york', at: { episode: 1096, chapter: 1064 } },
    {
      group: 'sorbet-kingdom',
      id: 'ginny',
      at: { episode: 1100, chapter: 1070 },
    },
  ])('never cover $id on $group', ({ at, group, id }) => {
    const bookmarks = [
      null,
      ...FACTION_UNITS.map((unit) => bookmarkAt(unit, at[unit])),
    ]

    for (const bookmark of bookmarks) {
      expect(coveredOn(archive, group, bookmark)).not.toContain(id)
    }
  })
})
