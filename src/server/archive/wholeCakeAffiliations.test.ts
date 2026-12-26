import { describe, expect, it } from 'vitest'

import {
  cardOn,
  CORRECT,
  correctionIn,
  type Hidden,
  hiddenCases,
  italianTexts,
  lineAt,
  lineCases,
  linesOf,
  type LineTimeline,
  pageText,
  textsOf,
  type Turned,
  turnedCases,
  type Untold,
  untoldCases,
  whoSays,
} from '~/test/affiliationLines'
import { coveredOn } from '~/test/factionMembers'
import { bookmarkAt, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * Every step of the affiliations, roles and epithets #2420 dates, corrects or
 * renames, from the first to the last: the scene in each medium and the line it
 * tells, in Italian and English. Who is in which group, and the ties that open
 * and close under an unchanged line, are pinned in `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

const TIMELINES: LineTimeline[] = [
  [
    'sheepshead',
    'affiliation',
    [
      [
        739,
        795,
        'Pirati, squadra in cerca di un samurai',
        'Pirates, a party hunting a samurai',
      ],
      [
        757,
        808,
        'Pirati delle Cento Bestie, headliner dei Gifters',
        'Beasts Pirates, headliner of the Gifters',
      ],
    ],
  ],
  [
    'edward-weevil',
    'affiliation',
    [
      [751, 802, 'Flotta dei Sette', 'Seven Warlords of the Sea'],
      [
        957,
        956,
        'Pirata, ex membro della Flotta dei Sette',
        'Pirate, former Warlord',
      ],
    ],
  ],
  [
    'bakkin',
    'affiliation',
    [
      [
        752,
        802,
        'Al seguito del figlio, Edward Weeble',
        'At the side of her son, Edward Weevil',
      ],
      [
        890,
        909,
        'Al seguito del figlio; un tempo piratessa, sulla stessa nave di Barbabianca',
        'At her son’s side; once a pirate, on the same ship as Whitebeard',
      ],
      [
        1105,
        1073,
        'Madre di Edward Weeble, prigioniero; un tempo dei Pirati Rocks, sulla stessa nave di Barbabianca, e del MADS',
        'Mother of the imprisoned Edward Weevil; once of the Rocks Pirates, on the same ship as Whitebeard, and of MADS',
      ],
    ],
  ],
  [
    'carrot',
    'affiliation',
    [
      [753, 807, 'Ducato di Mokomo', 'Mokomo Dukedom'],
      [
        758,
        809,
        'Ducato di Mokomo, Moschettieri di Cane-tempesta',
        'Mokomo Dukedom, Inuarashi Musketeers',
      ],
      [
        772,
        820,
        'Ducato di Mokomo, Moschettieri di Cane-tempesta; Alleanza ninja-pirati-visoni-samurai',
        'Mokomo Dukedom, Inuarashi Musketeers; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Ducato di Mokomo, sovrana; un tempo dei Moschettieri di Cane-tempesta',
        'Mokomo Dukedom, ruler; once of the Inuarashi Musketeers',
      ],
    ],
  ],
  [
    'wanda',
    'affiliation',
    [
      [754, 807, 'Ducato di Mokomo', 'Mokomo Dukedom'],
      [
        758,
        809,
        'Ducato di Mokomo, Moschettieri di Cane-tempesta',
        'Mokomo Dukedom, Inuarashi Musketeers',
      ],
      [
        772,
        820,
        'Ducato di Mokomo, Moschettieri di Cane-tempesta; Alleanza ninja-pirati-visoni-samurai',
        'Mokomo Dukedom, Inuarashi Musketeers; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Ducato di Mokomo, Moschettieri di Cane-tempesta',
        'Mokomo Dukedom, Inuarashi Musketeers',
      ],
    ],
  ],
  [
    'pedro',
    'affiliation',
    [
      [757, 810, 'Ducato di Mokomo, Guardiani', 'Mokomo Dukedom, Guardians'],
      [
        765,
        814,
        'Ducato di Mokomo, capitano dei Guardiani',
        'Mokomo Dukedom, Guardians captain',
      ],
      [
        772,
        820,
        'Ducato di Mokomo, capitano dei Guardiani; Alleanza ninja-pirati-visoni-samurai',
        'Mokomo Dukedom, Guardians captain; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        816,
        849,
        'Ducato di Mokomo, capitano dei Guardiani; Alleanza ninja-pirati-visoni-samurai; un tempo capitano dei Pirati Nox',
        'Mokomo Dukedom, Guardians captain; Ninja-Pirate-Mink-Samurai Alliance; once captain of the Nox Pirates',
      ],
    ],
  ],
  [
    'inuarashi',
    'affiliation',
    [
      [
        758,
        808,
        'Ducato di Mokomo, sovrano del giorno, con i Moschettieri di Cane-tempesta',
        'Mokomo Dukedom, ruler of the day, with the Inuarashi Musketeers',
      ],
      [
        768,
        817,
        'Ducato di Mokomo, sovrano del giorno, con i Moschettieri di Cane-tempesta; al servizio della famiglia Kozuki',
        'Mokomo Dukedom, ruler of the day, with the Inuarashi Musketeers; retainer of the Kozuki family',
      ],
      [
        772,
        820,
        'Ducato di Mokomo, sovrano del giorno, con i Moschettieri di Cane-tempesta; al servizio della famiglia Kozuki; Alleanza ninja-pirati-visoni-samurai; un tempo sulle navi di Barbabianca e di Roger',
        'Mokomo Dukedom, ruler of the day, with the Inuarashi Musketeers; retainer of the Kozuki family; Ninja-Pirate-Mink-Samurai Alliance; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        936,
        939,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano del giorno, con i Moschettieri di Cane-tempesta; Alleanza ninja-pirati-visoni-samurai; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the day, with the Inuarashi Musketeers; Ninja-Pirate-Mink-Samurai Alliance; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        1083,
        1056,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; a Wano con Momonosuke; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; in Wano with Momonosuke; once aboard Whitebeard’s and Roger’s ships',
      ],
    ],
  ],
  [
    'shishilian',
    'affiliation',
    [
      [
        758,
        808,
        'Ducato di Mokomo, capitano dei Moschettieri di Cane-tempesta',
        'Mokomo Dukedom, Inuarashi Musketeers captain',
      ],
      [
        772,
        820,
        'Ducato di Mokomo, capitano dei Moschettieri di Cane-tempesta; Alleanza ninja-pirati-visoni-samurai',
        'Mokomo Dukedom, Inuarashi Musketeers captain; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Ducato di Mokomo, capitano dei Moschettieri di Cane-tempesta',
        'Mokomo Dukedom, Inuarashi Musketeers captain',
      ],
    ],
  ],
  [
    'nekomamushi',
    'affiliation',
    [
      [
        761,
        813,
        'Ducato di Mokomo, sovrano della notte, alla guida dei Guardiani',
        'Mokomo Dukedom, ruler of the night, leading the Guardians',
      ],
      [
        768,
        817,
        'Ducato di Mokomo, sovrano della notte, alla guida dei Guardiani; al servizio della famiglia Kozuki',
        'Mokomo Dukedom, ruler of the night, leading the Guardians; retainer of the Kozuki family',
      ],
      [
        772,
        820,
        'Ducato di Mokomo, sovrano della notte, alla guida dei Guardiani; al servizio della famiglia Kozuki; Alleanza ninja-pirati-visoni-samurai; un tempo sulle navi di Barbabianca e di Roger',
        'Mokomo Dukedom, ruler of the night, leading the Guardians; retainer of the Kozuki family; Ninja-Pirate-Mink-Samurai Alliance; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        936,
        939,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano della notte, alla guida dei Guardiani; Alleanza ninja-pirati-visoni-samurai; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the night, leading the Guardians; Ninja-Pirate-Mink-Samurai Alliance; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        1083,
        1056,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; a Wano con Momonosuke; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; in Wano with Momonosuke; once aboard Whitebeard’s and Roger’s ships',
      ],
    ],
  ],
  [
    'sanji',
    'affiliation',
    [
      [20, 43, 'Baratie, vice-cuoco', 'Baratie, sous-chef'],
      [30, 68, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        763,
        812,
        'Pirati di Cappello di Paglia; per nascita, terzo figlio della famiglia Vinsmoke',
        'Straw Hat Pirates; by birth, third son of the Vinsmoke family',
      ],
      [
        804,
        841,
        'Pirati di Cappello di Paglia; nato Vinsmoke, rinnegato dal padre',
        'Straw Hat Pirates; born a Vinsmoke, disowned by his father',
      ],
    ],
  ],
  [
    'gotti',
    'affiliation',
    [[783, 825, 'Pirati Firetank', 'Fire Tank Pirates']],
  ],
  ['vito', 'affiliation', [[785, 830, 'Pirati Firetank', 'Fire Tank Pirates']]],
  [
    'vinsmoke-reiju',
    'affiliation',
    [
      [784, 826, 'Germa 66; famiglia Vinsmoke', 'Germa 66; Vinsmoke family'],
      [
        785,
        826,
        'Germa 66, Poison Pink; famiglia Vinsmoke',
        'Germa 66, Poison Pink; Vinsmoke family',
      ],
    ],
  ],
  [
    'vinsmoke-yonji',
    'affiliation',
    [
      [
        784,
        826,
        'Germa 66, Winch Green; famiglia Vinsmoke',
        'Germa 66, Winch Green; Vinsmoke family',
      ],
    ],
  ],
  [
    'charlotte-linlin',
    'affiliation',
    [
      [
        786,
        831,
        'Pirati di Big Mom, capitana; Imperatrice; a capo della famiglia Charlotte',
        'Big Mom Pirates, captain; Emperor; head of the Charlotte family',
      ],
      [
        836,
        866,
        'Pirati di Big Mom, capitana; Imperatrice; a capo della famiglia Charlotte; un tempo tra i bambini della Casa delle Pecorelle',
        'Big Mom Pirates, captain; Emperor; head of the Charlotte family; once among the children of the Sheep’s House',
      ],
      [
        958,
        957,
        'Pirati di Big Mom, capitana; Imperatrice; a capo della famiglia Charlotte; un tempo tra i bambini della Casa delle Pecorelle, poi dei Pirati Rocks',
        'Big Mom Pirates, captain; Emperor; head of the Charlotte family; once among the children of the Sheep’s House, then of the Rocks Pirates',
      ],
      [
        1080,
        1053,
        'Pirati di Big Mom, capitana; caduta a Wano; a capo della famiglia Charlotte; un tempo tra i bambini della Casa delle Pecorelle, poi dei Pirati Rocks',
        'Big Mom Pirates, captain; fell at Wano; head of the Charlotte family; once among the children of the Sheep’s House, then of the Rocks Pirates',
      ],
    ],
  ],
  [
    'charlotte-pudding',
    'affiliation',
    [
      [
        786,
        831,
        'Pirati di Big Mom; famiglia Charlotte',
        'Big Mom Pirates; Charlotte family',
      ],
    ],
  ],
  [
    'praline',
    'affiliation',
    [
      [
        790,
        830,
        'Pirati del Sole, moglie di Aladin; figlia di Big Mom, famiglia Charlotte',
        'Sun Pirates, Aladine’s wife; Big Mom’s daughter, Charlotte family',
      ],
    ],
  ],
  [
    'charlotte-brulee',
    'affiliation',
    [
      [
        792,
        834,
        'Pirati di Big Mom; famiglia Charlotte',
        'Big Mom Pirates; Charlotte family',
      ],
    ],
  ],
  [
    'randolph',
    'affiliation',
    [[792, 832, 'Pirati di Big Mom', 'Big Mom Pirates']],
  ],
  [
    'vinsmoke-judge',
    'affiliation',
    [
      [
        793,
        837,
        'Regno di Germa, re; Germa 66, comandante; a capo della famiglia Vinsmoke',
        'Germa Kingdom, king; Germa 66, commander; head of the Vinsmoke family',
      ],
      [
        null,
        1078,
        'Regno di Germa, re; Germa 66, comandante; a capo della famiglia Vinsmoke; NEO MADS, fondatore',
        'Germa Kingdom, king; Germa 66, commander; head of the Vinsmoke family; NEO MADS, founder',
      ],
    ],
  ],
  [
    'charlotte-perospero',
    'affiliation',
    [
      [
        795,
        834,
        'Pirati di Big Mom, ministro delle caramelle; famiglia Charlotte',
        'Big Mom Pirates, minister of candy; Charlotte family',
      ],
    ],
  ],
  [
    'charlotte-chiffon',
    'affiliation',
    [
      [
        795,
        834,
        'Pirati Firetank, moglie di Bege; figlia di Big Mom, famiglia Charlotte',
        'Fire Tank Pirates, Bege’s wife; Big Mom’s daughter, Charlotte family',
      ],
      [
        827,
        858,
        'Pirati Firetank, moglie di Bege; figlia di Big Mom, un tempo della famiglia Charlotte',
        'Fire Tank Pirates, Bege’s wife; Big Mom’s daughter, once of the Charlotte family',
      ],
    ],
  ],
  [
    'charlotte-cracker',
    'affiliation',
    [
      [
        796,
        835,
        'Pirati di Big Mom, generale dei dolci; famiglia Charlotte',
        'Big Mom Pirates, Sweet Commander; Charlotte family',
      ],
    ],
  ],
  [
    'lola',
    'affiliation',
    [
      [370, 476, 'Pirati Rolling, capitano', 'Rolling Pirates, captain'],
      [
        375,
        483,
        'Pirati Rolling, capitano; Associazione vittime del furto d’ombra',
        'Rolling Pirates, captain; Thriller Bark Victims’ Association',
      ],
      [
        797,
        835,
        'Pirati Rolling, capitano; figlia di Big Mom, famiglia Charlotte; Associazione vittime del furto d’ombra',
        'Rolling Pirates, captain; Big Mom’s daughter, Charlotte family; Thriller Bark Victims’ Association',
      ],
    ],
  ],
  [
    'vinsmoke-ichiji',
    'affiliation',
    [
      [
        800,
        839,
        'Germa 66, Sparking Red; famiglia Vinsmoke',
        'Germa 66, Sparking Red; Vinsmoke family',
      ],
    ],
  ],
  [
    'vinsmoke-niji',
    'affiliation',
    [
      [
        800,
        839,
        'Germa 66, Electric Blue; famiglia Vinsmoke',
        'Germa 66, Electric Blue; Vinsmoke family',
      ],
    ],
  ],
  [
    'charlotte-opera',
    'affiliation',
    [
      [
        806,
        843,
        'Pirati di Big Mom, ministro della panna montata; famiglia Charlotte',
        'Big Mom Pirates, minister of cream; Charlotte family',
      ],
    ],
  ],
  [
    'prometheus',
    'affiliation',
    [
      [
        806,
        843,
        'Pirati di Big Mom, homie di Big Mom',
        'Big Mom Pirates, Big Mom’s homie',
      ],
    ],
  ],
  [
    'zeus',
    'affiliation',
    [
      [
        806,
        843,
        'Pirati di Big Mom, homie di Big Mom',
        'Big Mom Pirates, Big Mom’s homie',
      ],
      [
        865,
        null,
        'Al servizio di Nami; un tempo dei Pirati di Big Mom',
        'Nami’s servant; once of the Big Mom Pirates',
      ],
      [
        null,
        903,
        'Al servizio di Nami; un tempo dei Pirati di Big Mom',
        'Nami’s servant; once of the Big Mom Pirates',
      ],
      [
        998,
        988,
        'Di nuovo nei Pirati di Big Mom, homie di Big Mom',
        'Big Mom Pirates again, Big Mom’s homie',
      ],
      [1033, 1013, 'Scartato da Big Mom', 'Cast off by Big Mom'],
      [
        1037,
        1016,
        'Nel Clima-Tact di Nami; un tempo dei Pirati di Big Mom',
        'In Nami’s Clima-Tact; once of the Big Mom Pirates',
      ],
      [
        1040,
        1018,
        'Compagno di Nami; un tempo dei Pirati di Big Mom',
        'Nami’s partner; once of the Big Mom Pirates',
      ],
    ],
  ],
  [
    'amande',
    'affiliation',
    [
      [809, 845, 'Pirati di Big Mom', 'Big Mom Pirates'],
      [
        849,
        877,
        'Pirati di Big Mom, ministra di Nuts Island',
        'Big Mom Pirates, minister of Nuts Island',
      ],
      [
        859,
        885,
        'Pirati di Big Mom, ministra di Nuts Island; figlia di Big Mom, famiglia Charlotte',
        'Big Mom Pirates, minister of Nuts Island; Big Mom’s daughter, Charlotte family',
      ],
    ],
  ],
  [
    'charlotte-mont-dor',
    'affiliation',
    [
      [
        811,
        855,
        'Pirati di Big Mom, ministro del formaggio; famiglia Charlotte',
        'Big Mom Pirates, minister of cheese; Charlotte family',
      ],
    ],
  ],
  [
    'charlotte-smoothie',
    'affiliation',
    [
      [
        812,
        854,
        'Pirati di Big Mom, generale dei dolci; famiglia Charlotte',
        'Big Mom Pirates, Sweet Commander; Charlotte family',
      ],
    ],
  ],
  [
    'napoleon',
    'affiliation',
    [
      [
        816,
        853,
        'Pirati di Big Mom, homie di Big Mom',
        'Big Mom Pirates, Big Mom’s homie',
      ],
    ],
  ],
  [
    'vinsmoke-sora',
    'affiliation',
    [
      [
        819,
        852,
        'Regno di Germa, regina; famiglia Vinsmoke',
        'Germa Kingdom, queen; Vinsmoke family',
      ],
    ],
  ],
  [
    'charlotte-katakuri',
    'affiliation',
    [
      [
        825,
        860,
        'Pirati di Big Mom, generale dei dolci; famiglia Charlotte',
        'Big Mom Pirates, Sweet Commander; Charlotte family',
      ],
    ],
  ],
  [
    'charlotte-daifuku',
    'affiliation',
    [
      [
        826,
        864,
        'Pirati di Big Mom, ministro dei fagiolini; famiglia Charlotte',
        'Big Mom Pirates, minister of beans; Charlotte family',
      ],
    ],
  ],
  [
    'charlotte-oven',
    'affiliation',
    [
      [
        827,
        864,
        'Pirati di Big Mom, ministro della tostatura; famiglia Charlotte',
        'Big Mom Pirates, minister of browning; Charlotte family',
      ],
    ],
  ],
  [
    'stussy',
    'affiliation',
    [
      [
        null,
        860,
        'Malavita, regina dei quartieri del divertimento',
        'Underworld, queen of the pleasure district',
      ],
      [
        830,
        861,
        'Signori della malavita, regina dei quartieri del divertimento',
        'Emperors of the Underworld, queen of the pleasure district',
      ],
      [
        841,
        871,
        'Cipher Pol 0, in incognito tra i Signori della malavita',
        'Cipher Pol 0, undercover among the Emperors of the Underworld',
      ],
      [
        1104,
        1072,
        'Disertrice del Cipher Pol 0; Signori della malavita; clone creato dal MADS',
        'Defector from Cipher Pol 0; Emperors of the Underworld; a clone made by MADS',
      ],
      [
        1105,
        1073,
        'Alleata di Vegapunk, disertrice del Cipher Pol 0; Signori della malavita; clone creato dal MADS',
        'Vegapunk’s ally, defector from Cipher Pol 0; Emperors of the Underworld; a clone made by MADS',
      ],
    ],
  ],
  [
    'morgans',
    'affiliation',
    [
      [
        null,
        860,
        'Quotidiano dell’economia, presidente',
        'World Economy News Paper, president',
      ],
      [
        830,
        861,
        'Signori della malavita; Quotidiano dell’economia, presidente',
        'Emperors of the Underworld; World Economy News Paper, president',
      ],
    ],
  ],
  [
    'lu-feld',
    'affiliation',
    [
      [
        null,
        860,
        'Malavita, re degli strozzini; Conglomerato Du Feld',
        'Underworld, Loan Shark King; Lu Feld Conglomerate',
      ],
      [
        830,
        861,
        'Signori della malavita, re degli strozzini; Conglomerato Du Feld',
        'Emperors of the Underworld, Loan Shark King; Lu Feld Conglomerate',
      ],
    ],
  ],
  [
    'charlotte-compote',
    'affiliation',
    [
      [
        831,
        861,
        'Pirati di Big Mom, ministra della frutta; famiglia Charlotte',
        'Big Mom Pirates, minister of fruit; Charlotte family',
      ],
    ],
  ],
  [
    'carmel',
    'affiliation',
    [
      [
        836,
        866,
        'Casa delle Pecorelle, Mamma Carmel',
        'Sheep’s House, Mother Carmel',
      ],
    ],
  ],
  [
    'charlotte-nusstorte',
    'affiliation',
    [
      [
        855,
        882,
        'Pirati di Big Mom; famiglia Charlotte',
        'Big Mom Pirates; Charlotte family',
      ],
    ],
  ],
  [
    'charlotte-flampe',
    'affiliation',
    [
      [
        867,
        892,
        'Pirati di Big Mom; famiglia Charlotte; fan club di Katakuri, presidente',
        'Big Mom Pirates; Charlotte family; Katakuri’s fan club, president',
      ],
    ],
  ],
  [
    'sterry',
    'affiliation',
    [[883, 906, 'Regno di Goa, re', 'Goa Kingdom, king']],
  ],
  [
    'donquixote-mjosgard',
    'affiliation',
    [
      [
        886,
        907,
        'Nobili Mondiali, Draghi Celesti',
        'World Nobles, Celestial Dragons',
      ],
    ],
  ],
  [
    'gion',
    'affiliation',
    [[887, 907, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'tokikake',
    'affiliation',
    [[887, 907, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  ['wanda', 'role', [[754, 806, 'Visone di Zo', 'Mink of Zou']]],
  [
    'pedro',
    'role',
    [
      [757, 810, 'Uno dei Guardiani di Zo', 'One of Zou’s Guardians'],
      [765, 814, 'Capitano dei Guardiani', 'Captain of the Guardians'],
    ],
  ],
  [
    'zeus',
    'role',
    [
      [
        806,
        843,
        'Homie nuvola del tuono di Big Mom',
        'Big Mom’s thundercloud homie',
      ],
      [
        865,
        null,
        'Nuvola del tuono al servizio di Nami',
        'Thundercloud serving Nami',
      ],
      [
        null,
        903,
        'Nuvola del tuono al servizio di Nami',
        'Thundercloud serving Nami',
      ],
      [
        998,
        988,
        'Homie nuvola del tuono di Big Mom',
        'Big Mom’s thundercloud homie',
      ],
      [
        1033,
        1013,
        'Nuvola del tuono scartata da Big Mom',
        'Thundercloud cast off by Big Mom',
      ],
      [
        1037,
        1016,
        'Nuvola del tuono nel Clima-Tact di Nami',
        'Thundercloud in Nami’s Clima-Tact',
      ],
      [1040, 1018, 'Compagno di Nami', 'Nami’s partner'],
    ],
  ],
  [
    'charlotte-daifuku',
    'role',
    [[826, 864, 'Ministro dei fagiolini', 'Minister of beans']],
  ],
  [
    'charlotte-oven',
    'role',
    [[827, 864, 'Ministro della tostatura', 'Minister of browning']],
  ],
  [
    'morgans',
    'role',
    [
      [
        830,
        860,
        'Presidente del Quotidiano dell’economia',
        'World Economy News Paper president',
      ],
    ],
  ],
  [
    'carmel',
    'role',
    [
      [
        836,
        866,
        'Madre della Casa delle Pecorelle',
        'Mother of the Sheep’s House',
      ],
    ],
  ],
  [
    'stussy',
    'epithet',
    [
      [
        830,
        860,
        'Regina dei quartieri del divertimento',
        'Queen of the Pleasure District',
      ],
    ],
  ],
]

/** What this saga's groups say, and the summaries corrected, whole. */
const SUMMARIES = [
  [
    'goa-kingdom',
    'Un regno dell’East Blue, con una discarica fuori dalle mura. Ace e Rufy crescono lì intorno.',
    'A kingdom of the East Blue, with a rubbish tip outside its walls. Ace and Luffy grow up around it.',
  ],
  [
    'mokomo-dukedom',
    'Il paese di Zo, un’isola sulla schiena di un elefante gigantesco. I Cappello di Paglia lo trovano in rovina.',
    'The country on Zou, an island on the back of a giant elephant. The Straw Hats find it in ruins.',
  ],
  [
    'whale-forest-guardians',
    'Visoni che fanno la guardia alla Foresta della Balena, a Zo. Attaccano chiunque ci entri.',
    'Minks who guard the Whale Forest on Zou. They attack anyone who enters it.',
  ],
  [
    'inuarashi-musketeers',
    'I soldati del duca Cane-tempesta, nel Ducato di Mokomo. Il loro capitano è Sicilian.',
    'The soldiers of Duke Inuarashi, in the Mokomo Dukedom. Shishilian is their captain.',
  ],
  [
    'charlotte-family',
    'La famiglia della sposa promessa a Sanji. L’invito alle nozze arriva da Big Mom.',
    'The family of the bride promised to Sanji. The invitation to the wedding comes from Big Mom.',
  ],
  [
    'vinsmoke-family',
    'La famiglia di Sanji, che ne è il terzo figlio. Per lui è stato combinato un matrimonio.',
    'Sanji’s family. He is its third son, and a wedding has been arranged for him.',
  ],
  [
    'germa-66',
    'Un esercito della malavita, comandato dalla famiglia Vinsmoke.',
    'An army of the underworld, commanded by the Vinsmoke family.',
  ],
  [
    'underworld-emperors',
    'Le persone più potenti della malavita. Big Mom le ha invitate alle nozze di Pudding.',
    'The most powerful people in the underworld. Big Mom has invited them to Pudding’s wedding.',
  ],
  [
    'sheeps-house',
    'Una casa per bambini smarriti a Erbaf, diretta da Mamma Carmel. Accoglie tutte le razze.',
    'A home for lost children on Elbaph, run by Mother Carmel. It takes in every race.',
  ],
  [
    'wanda',
    'Una visone cane che ferma i Guardiani mentre attaccano Rufy, gli racconta come è stato distrutto il paese e gli offre un passaggio sulla sua cavalcatura.',
    'A dog mink who stops the Guardians attacking Luffy, tells him how the country was ruined and offers him a ride on her mount.',
  ],
  [
    'pedro',
    'Un visone giaguaro dei Guardiani della foresta di Zo, che li richiama da Rufy quando Wanda glielo chiede.',
    'A jaguar mink of the Guardians of Zou’s forest, who calls them off Luffy when Wanda asks him to.',
  ],
  [
    'stussy',
    'La regina dei quartieri del divertimento, invitata alle nozze tra i pezzi grossi della malavita, con un cappello da sole fiorito e una borsetta rosa.',
    'The queen of the pleasure district, a guest at the wedding among the bosses of the underworld, in a sunhat with a flower and carrying a pink handbag.',
  ],
  [
    'charlotte-daifuku',
    'Il ministro dei fagiolini di Tottoland e il terzo figlio di Big Mom, dal cui corpo esce un genio gigantesco.',
    'The minister of beans of Totto Land and Big Mom’s third son, out of whose body comes a giant genie.',
  ],
  [
    'charlotte-oven',
    'Il ministro della tostatura di Tottoland e il quarto figlio di Big Mom, che rende rovente tutto quello che tocca.',
    'The minister of browning of Totto Land and Big Mom’s fourth son, who makes whatever he touches burning hot.',
  ],
] as const

/** The logs corrected, whole. */
const LOGS = [
  [
    'wanda',
    'Indica agli sbarcati la strada per la Foresta del Fianco Destro e corre via in sella a Warney. Quando i Guardiani attaccano Rufy, che è entrato nella loro foresta, li ferma: il loro compito è cacciare gli invasori, e lei promette di portarlo fuori. Dice che il paese è stato distrutto, poi offre a Rufy un passaggio sulla sua cavalcatura.',
    'She tells the new arrivals the way to the Rightflank Forest and rides off on Warney. When the Guardians attack Luffy for entering their forest, she stops them: their job is to throw invaders out, and she promises to take him away. She says that the country has been laid waste, then offers Luffy a ride on her mount.',
  ],
  [
    'pedro',
    'I Guardiani, che hanno il compito di cacciare gli intrusi dalla foresta, circondano Rufy. Quando arriva Wanda e gli chiede di richiamarli, lui dà l’ordine di ritirarsi. Rufy non si era accorto di essere circondato.',
    'The Guardians, whose job is to throw intruders out of the forest, surround Luffy there. When Wanda arrives and asks him to call them back, he gives the order to retreat. Luffy had not noticed that he was surrounded.',
  ],
  [
    'stussy',
    'Nella malavita la chiamano la regina dei quartieri del divertimento, e il titolo le vale un invito al Tea Party insieme agli altri pezzi grossi della malavita. Arriva con un abito color salmone e un cappello da sole con un fiore, una borsetta rosa al braccio. Quando due degli altri ospiti cominciano a insultarsi davanti al castello, li zittisce dando loro dei meschini, e nel salotto accetta un bicchiere del succo che Smoothie spreme da una giraffa.',
    'In the underworld they call her the queen of the pleasure district, and the title gets her an invitation to the Tea Party with the other bosses of the underworld. She arrives in a salmon dress and a sunhat with a flower on it, a pink handbag on her arm. When two of the other guests start trading insults outside the chateau she tells them to stop being so small-minded, and in the lounge she takes a cup of the juice Smoothie squeezes out of a giraffe.',
  ],
  [
    'charlotte-oven',
    'È il quarto figlio della famiglia Charlotte e il ministro della tostatura di Tottoland. È enorme e porta un mantello arancione dal colletto alto, chiuso sul davanti da un grande fiocco giallo. Il calore viene dal suo corpo, e quello che tocca diventa rovente.',
    'He is the fourth son of the Charlotte family and Totto Land’s minister of browning. He is huge, and wears a high-collared orange cape tied at the front with a big yellow bow. The heat comes from his own body, and whatever he touches turns burning hot.',
  ],
  [
    'charlotte-daifuku',
    'È il terzo figlio della famiglia Charlotte e il ministro dei fagiolini di Tottoland. È altissimo e massiccio, con la testa rasata, dei baffetti e una lampada da genio sulla fibbia della cintura. Dal suo corpo esce un genio gigantesco che fa le cose al posto suo.',
    'He is the third son of the Charlotte family and Totto Land’s minister of beans. He is very tall and broad, with a shaved head, a small moustache and a genie’s lamp on his belt buckle. A giant genie comes out of his body and does things for him.',
  ],
  [
    'jarul',
    'Nel ricordo è uno dei due vecchi capitani che i giganti di Erbaf trattano da eroi, alto il doppio di chiunque altro e con una barba che gli copre quasi tutto il corpo. Ai giovani ricorda che il commercio al posto del saccheggio, come predica Carmel, va benissimo, ma i giganti non devono mai dimenticare di essere guerrieri. Poi viene con il vecchio compagno a prendere gli orfani della Casa delle Pecorelle per mangiare la semla prima del digiuno.',
    'In the memory he is one of the two old captains the giants of Elbaph treat as heroes, twice as tall as anyone else, with a beard that covers nearly his whole body. He tells the young that trade over plunder, as Carmel preaches, is all very well, but giants must never forget they are warriors. Then he comes with his old comrade to fetch the Sheep’s House orphans for semla before the fast.',
  ],
  [
    'jorul',
    'Nel ricordo è uno dei due ex capitani dei Pirati Giganti Guerrieri, un eroe a cui ogni gigante guarda con rispetto, con una barba che cade fino a terra come l’acqua. Arriva al villaggio con il vecchio compagno per dividere la semla con i bambini della Casa delle Pecorelle prima del digiuno.',
    'In the memory he is one of the two former captains of the Giant Warrior Pirates, a hero every giant looks up to, with a beard that falls to the ground like water. He comes into the village with his old comrade to share semla with the children of the Sheep’s House before the fast.',
  ],
] as const

/** Texts corrected: what they say now, and the words they no longer use. */
const CORRECTED = [
  [
    'pedro',
    'e tra loro c’è Pedro, un visone giaguaro',
    'dalla cima di un albero',
  ],
  ['pedro', 'and among them is Pedro, a jaguar mink', 'from a treetop'],
  ['charlotte-linlin', 'L’Imperatrice che regna su Tottoland', 'L’Imperatore'],
  ['pound', 'un tempo sposò l’Imperatrice di Tottoland', 'l’Imperatore'],
  ['whole-cake-island-arc', 'dove regna un’Imperatrice', 'un Imperatore'],
  ['charlotte-perospero', 'la ciurma di un’Imperatrice', 'un Imperatore'],
  ['pedro', 'he gives the order to retreat', 'moonlit night'],
  [
    'charlotte-chiffon',
    'overjoyed to hear from Nami how Lola',
    'helped her leave',
  ],
  [
    'charlotte-chiffon',
    'quando Nami le racconta di Laura',
    'aiutata a lasciare',
  ],
  ['zeus', 'Nami’s servant; once of the Big Mom Pirates', 'Straw Hat Pirates'],
  ['charlotte-oven', 'il ministro della tostatura', 'doratura'],
  ['charlotte-daifuku', 'il ministro dei fagiolini', 'dei fagioli '],
  ['stussy', 'regina dei quartieri del divertimento', 'quartiere dei piaceri'],
  ['morgans', 'Quotidiano dell’economia', 'Presidente del World Economy'],
  ['bepo', '"it":"Zo"', 'Mokomo'],
] as const

/** Ties, one step below the scene that tells them, on the owner's own lines. */
const HIDDEN: Hidden[] = [
  ['sanji', 763, 812, /Vinsmoke/iu],
  ['sanji', 804, 841, /disowned|rinnegato/iu],
  ['wanda', 754, 807, /Mokomo/iu],
  ['carrot', 758, 809, /Musketeers|Moschettieri/iu],
  ['pedro', 765, 814, /captain|capitano/iu],
  ['pedro', 816, 849, /Nox/iu],
  ['vinsmoke-reiju', 785, 826, /Poison Pink/iu],
  ['stussy', 841, 871, /Cipher Pol/iu],
  ['stussy', 1104, 1072, /clon|MADS/iu],
  ['stussy', 1105, 1073, /Vegapunk/iu],
  ['bakkin', 1105, 1073, /MADS|prisoner|prigioniero/iu],
  ['charlotte-linlin', 836, 866, /Sheep’s House|Pecorelle/iu],
  ['charlotte-chiffon', 827, 858, /once of|un tempo/iu],
  ['lola', 797, 835, /Big Mom|Charlotte/iu],
  ['amande', 859, 885, /Charlotte|daughter|figlia/iu],
  ['lu-feld', 830, 861, /Emperors|Signori della malavita/iu],
  ['morgans', 830, 861, /Emperors|Signori della malavita/iu],
  ['vinsmoke-judge', null, 1078, /NEO MADS/iu],
]

/**
 * The cards that turn with a side, a role or a rank, whole, in English and
 * Italian: one step before the scene, and from it.
 */
const TURNED: Turned[] = [
  [
    'zeus',
    'nami',
    865,
    null,
    [
      'Weather sorceress who tempts him. Nami lures Zeus away from Big Mom by feeding him thunderclouds.',
      'Esperta del clima che lo tenta. Nami attira Zeus lontano da Big Mom dandogli da mangiare nuvole temporalesche.',
    ],
    [
      'Mistress. Zeus agrees to serve Nami.',
      'Padrona. Zeus accetta di servire Nami.',
    ],
  ],
  [
    'zeus',
    'charlotte-linlin',
    865,
    903,
    [
      'Creator and mistress. Zeus is Big Mom’s thundercloud homie and fights at her command.',
      'Creatrice e padrona. Zeus è l’homie nuvola di Big Mom e combatte ai suoi ordini.',
    ],
    [
      'Creator and former mistress. Zeus is Big Mom’s thundercloud homie, but he serves Nami now.',
      'Creatrice ed ex padrona. Zeus è l’homie nuvola di Big Mom, ma ora serve Nami.',
    ],
  ],
  [
    'zeus',
    'nami',
    878,
    null,
    [
      'Mistress. Zeus agrees to serve Nami.',
      'Padrona. Zeus accetta di servire Nami.',
    ],
    [
      'Mistress. Zeus lives inside Nami’s Clima-Tact and accepts being her servant.',
      'Padrona. Zeus vive nel Clima-Tact di Nami e accetta di essere il suo servitore.',
    ],
  ],
  [
    'zeus',
    'nami',
    null,
    903,
    [
      'Weather sorceress who tempts him. Nami lures Zeus away from Big Mom by feeding him thunderclouds.',
      'Esperta del clima che lo tenta. Nami attira Zeus lontano da Big Mom dandogli da mangiare nuvole temporalesche.',
    ],
    [
      'Mistress. Zeus lives inside Nami’s Clima-Tact and accepts being her servant.',
      'Padrona. Zeus vive nel Clima-Tact di Nami e accetta di essere il suo servitore.',
    ],
  ],
  [
    'zeus',
    'nami',
    998,
    988,
    [
      'Mistress. Zeus lives inside Nami’s Clima-Tact and accepts being her servant.',
      'Padrona. Zeus vive nel Clima-Tact di Nami e accetta di essere il suo servitore.',
    ],
    [
      'Former mistress. Back under Big Mom’s control, Zeus attacks Nami.',
      'Ex padrona. Tornato sotto il controllo di Big Mom, Zeus attacca Nami.',
    ],
  ],
  [
    'zeus',
    'charlotte-linlin',
    998,
    988,
    [
      'Creator and former mistress. Zeus is Big Mom’s thundercloud homie, but he serves Nami now.',
      'Creatrice ed ex padrona. Zeus è l’homie nuvola di Big Mom, ma ora serve Nami.',
    ],
    [
      'Creator and mistress. Zeus is Big Mom’s thundercloud homie and fights at her command.',
      'Creatrice e padrona. Zeus è l’homie nuvola di Big Mom e combatte ai suoi ordini.',
    ],
  ],
  [
    'zeus',
    'nami',
    1033,
    1013,
    [
      'Former mistress. Back under Big Mom’s control, Zeus attacks Nami.',
      'Ex padrona. Tornato sotto il controllo di Big Mom, Zeus attacca Nami.',
    ],
    [
      'Former mistress. Zeus attacked Nami while he was back under Big Mom’s control.',
      'Ex padrona. Zeus ha attaccato Nami quando era tornato sotto il controllo di Big Mom.',
    ],
  ],
  [
    'zeus',
    'charlotte-linlin',
    1033,
    1013,
    [
      'Creator and mistress. Zeus is Big Mom’s thundercloud homie and fights at her command.',
      'Creatrice e padrona. Zeus è l’homie nuvola di Big Mom e combatte ai suoi ordini.',
    ],
    [
      'Creator who discards him. Big Mom tells Zeus that she no longer needs him.',
      'Creatrice che lo ripudia. Big Mom dice a Zeus che non ha più bisogno di lui.',
    ],
  ],
  [
    'zeus',
    'nami',
    1037,
    1016,
    [
      'Former mistress. Zeus attacked Nami while he was back under Big Mom’s control.',
      'Ex padrona. Zeus ha attaccato Nami quando era tornato sotto il controllo di Big Mom.',
    ],
    [
      'Owner of the weapon he lives in. Zeus is inside Nami’s Clima-Tact and helps her fight Ulti.',
      'Proprietaria dell’arma in cui vive. Zeus è dentro il Clima-Tact di Nami e la aiuta a combattere Ulti.',
    ],
  ],
  [
    'zeus',
    'charlotte-linlin',
    1037,
    1016,
    [
      'Creator who discards him. Big Mom tells Zeus that she no longer needs him.',
      'Creatrice che lo ripudia. Big Mom dice a Zeus che non ha più bisogno di lui.',
    ],
    [
      'Creator who discards him. Big Mom replaces Zeus and orders Hera to eat him.',
      'Creatrice che lo ripudia. Big Mom sostituisce Zeus e ordina a Hera di mangiarlo.',
    ],
  ],
  [
    'zeus',
    'nami',
    1040,
    1018,
    [
      'Owner of the weapon he lives in. Zeus is inside Nami’s Clima-Tact and helps her fight Ulti.',
      'Proprietaria dell’arma in cui vive. Zeus è dentro il Clima-Tact di Nami e la aiuta a combattere Ulti.',
    ],
    [
      'Partner. Nami takes Zeus as her partner after he helps her defeat Ulti from inside the Clima-Tact.',
      'Compagna. Nami prende Zeus come compagno dopo che lui l’ha aiutata a sconfiggere Ulti dall’interno del Clima-Tact.',
    ],
  ],
  [
    'nami',
    'zeus',
    1040,
    1018,
    [],
    [
      'Partner. Zeus lives in Nami’s Clima-Tact and helps her defeat Ulti.',
      'Compagno. Zeus vive nel Clima-Tact di Nami e la aiuta a sconfiggere Ulti.',
    ],
  ],
  [
    'wanda',
    'inuarashi',
    1083,
    1056,
    [
      'Duke she serves. Wanda defends Inuarashi’s strength after the attack on Zou.',
      'Duca che serve. Wanda difende il valore di Cane-tempesta dopo l’attacco a Zo.',
    ],
    [
      'Duke she served. Wanda defends Inuarashi’s strength after the attack on Zou.',
      'Duca che serviva. Wanda difende il valore di Cane-tempesta dopo l’attacco a Zo.',
    ],
  ],
  [
    'shishilian',
    'inuarashi',
    1083,
    1056,
    [
      'Duke. Shishilian serves Inuarashi as captain of his musketeers.',
      'Duca. Sicilian serve Cane-tempesta come capitano dei suoi moschettieri.',
    ],
    [
      'Former duke. Shishilian served Inuarashi as captain of his musketeers.',
      'Ex duca. Sicilian serviva Cane-tempesta come capitano dei suoi moschettieri.',
    ],
  ],
  [
    'capone-bege',
    'charlotte-linlin',
    826,
    857,
    [
      'Leader. Bege serves Big Mom and carries out her orders.',
      'Comandante. Bege è al servizio di Big Mom e ne esegue gli ordini.',
    ],
    [
      'Leader he plots against. Bege is plotting against Big Mom while he serves in her crew.',
      'Comandante contro cui complotta. Bege complotta contro Big Mom mentre è al suo servizio.',
    ],
  ],
  [
    'capone-bege',
    'charlotte-linlin',
    827,
    858,
    [
      'Leader he plots against. Bege is plotting against Big Mom while he serves in her crew.',
      'Comandante contro cui complotta. Bege complotta contro Big Mom mentre è al suo servizio.',
    ],
    [
      'Leader he plots to kill. Bege plans to assassinate Big Mom from within her organisation.',
      'Comandante che vuole uccidere. Bege progetta di assassinare Big Mom dall’interno della sua organizzazione.',
    ],
  ],
  [
    'capone-bege',
    'charlotte-linlin',
    843,
    872,
    [
      'Leader he plots to kill. Bege plans to assassinate Big Mom from within her organisation.',
      'Comandante che vuole uccidere. Bege progetta di assassinare Big Mom dall’interno della sua organizzazione.',
    ],
    [
      'Former leader and enemy. Bege escapes Big Mom after his attempt to assassinate her fails.',
      'Ex comandante e nemica. Bege sfugge a Big Mom dopo il fallimento del suo tentativo di assassinarla.',
    ],
  ],
  [
    'charlotte-chiffon',
    'charlotte-linlin',
    827,
    858,
    [],
    [
      'Abusive mother. Big Mom mistreats Chiffon because she resembles Lola, who refused an arranged marriage.',
      'Madre violenta. Big Mom maltratta Chiffon perché somiglia a Laura, che ha rifiutato un matrimonio combinato.',
    ],
  ],
  [
    'pekoms',
    'capone-bege',
    826,
    857,
    [
      'Crewmate who shoots him. Bege shoots Pekoms when he refuses to carry out the mission against the Straw Hats as planned.',
      'Compagno che gli spara. Bege spara a Pekoms quando lui rifiuta di eseguire la missione contro i Cappello di Paglia come previsto.',
    ],
    [
      'Attacker he refuses to join. Pekoms refuses Bege’s plot against Big Mom. Bege shoots him off a cliff.',
      'Aggressore a cui rifiuta di unirsi. Pekoms rifiuta il complotto di Bege contro Big Mom. Bege gli spara e lo fa cadere da una scogliera.',
    ],
  ],
  [
    'pekoms',
    'pedro',
    816,
    850,
    [
      'Old shipmate. Pekoms once sailed with Pedro as a pirate, looking for Poneglyphs.',
      'Vecchio compagno di viaggio. Pekoms un tempo navigava con Pedro come pirata, alla ricerca dei Poneglyph.',
    ],
    [
      'Former captain. Pekoms once sailed with Pedro in the Nox Pirates.',
      'Ex capitano. Pekoms un tempo navigava con Pedro nei Pirati Nox.',
    ],
  ],
  [
    'pekoms',
    'charlotte-linlin',
    871,
    896,
    [
      'Captain. Pekoms serves Big Mom and fears the consequences of disobeying her.',
      'Capitana. Pekoms serve Big Mom e teme le conseguenze della disobbedienza.',
    ],
    [
      'Captain he defies. Pekoms goes against Big Mom’s crew to help Luffy escape.',
      'Capitana a cui disobbedisce. Pekoms si mette contro la ciurma di Big Mom per aiutare Rufy a fuggire.',
    ],
  ],
  [
    'charlotte-pudding',
    'sanji',
    817,
    850,
    [
      'Arranged fiancé. Pudding is promised to Sanji in a marriage arranged by their families.',
      'Promesso sposo. Pudding è promessa a Sanji in un matrimonio organizzato dalle loro famiglie.',
    ],
    [
      'Intended victim. Pudding reveals that she plans to shoot Sanji during their wedding.',
      'Vittima designata. Pudding rivela di voler sparare a Sanji durante le nozze.',
    ],
  ],
  [
    'charlotte-pudding',
    'sanji',
    832,
    862,
    [
      'Intended victim. Pudding reveals that she plans to shoot Sanji during their wedding.',
      'Vittima designata. Pudding rivela di voler sparare a Sanji durante le nozze.',
    ],
    [
      'Man she falls for. Sanji calls Pudding’s third eye beautiful, leaving her unable to carry out the assassination.',
      'Uomo di cui si innamora. Sanji trova bello il terzo occhio di Pudding, che non riesce più a portare a termine l’assassinio.',
    ],
  ],
  [
    'sanji',
    'monkey-d-luffy',
    808,
    844,
    [
      'Captain. Sanji leaves the Baratie to join Luffy and search for the All Blue.',
      'Capitano. Sanji lascia il Baratie per unirsi a Rufy e cercare l’All Blue.',
    ],
    [
      'Captain he turns away. Sanji attacks Luffy and tells him to leave to keep his friends out of the marriage plot.',
      'Capitano che respinge. Sanji attacca Rufy e gli dice di andarsene per tenere gli amici fuori dal complotto matrimoniale.',
    ],
  ],
  [
    'sanji',
    'monkey-d-luffy',
    825,
    856,
    [
      'Captain he turns away. Sanji attacks Luffy and tells him to leave to keep his friends out of the marriage plot.',
      'Capitano che respinge. Sanji attacca Rufy e gli dice di andarsene per tenere gli amici fuori dal complotto matrimoniale.',
    ],
    [
      'Captain he returns to. Sanji tells Luffy he wants to return to the crew and asks for help saving his family.',
      'Capitano da cui torna. Sanji dice a Rufy che vuole tornare nella ciurma e chiede aiuto per salvare la famiglia.',
    ],
  ],
  [
    'stussy',
    'kaku',
    1104,
    1072,
    [
      'CP0 colleague. Stussy travels to Egghead with Kaku as part of CP0’s mission.',
      'Collega della CP0. Stussy raggiunge Egghead con Kaku per la missione della CP0.',
    ],
    [
      'Colleague she incapacitates. Stussy bites Kaku and puts him to sleep, turning against her CP0 partners.',
      'Collega che neutralizza. Stussy morde Kaku e lo addormenta, rivoltandosi contro i compagni della CP0.',
    ],
  ],
  [
    'stussy',
    'rob-lucci',
    1104,
    1072,
    [
      'CP0 colleague. Stussy accompanies Lucci on CP0’s mission to Egghead.',
      'Collega della CP0. Stussy accompagna Lucci nella missione della CP0 a Egghead.',
    ],
    [
      'Former CP0 colleague. Stussy comes to Egghead with Lucci, then turns against CP0.',
      'Ex collega della CP0. Stussy arriva a Egghead con Lucci, poi si rivolta contro la CP0.',
    ],
  ],
  [
    'stussy',
    'rob-lucci',
    1105,
    1073,
    [
      'Former CP0 colleague. Stussy comes to Egghead with Lucci, then turns against CP0.',
      'Ex collega della CP0. Stussy arriva a Egghead con Lucci, poi si rivolta contro la CP0.',
    ],
    [
      'Colleague she incapacitates. Stussy uses seastone to weaken Lucci and puts him to sleep with a bite.',
      'Collega che neutralizza. Stussy usa l’agalmatolite per indebolire Lucci e lo addormenta con un morso.',
    ],
  ],
  [
    'rob-lucci',
    'stussy',
    1104,
    1072,
    [
      'Cipher Pol colleague. Lucci travels with Stussy and Kaku on the mission to eliminate Vegapunk.',
      'Collega nel Cipher Pol. Lucci viaggia con Stussy e Kaku nella missione per eliminare Vegapunk.',
    ],
    [
      'Former colleague who turns on him. Stussy puts Kaku to sleep and turns on Lucci.',
      'Ex collega che gli si rivolta contro. Stussy addormenta Kaku e si rivolta contro Lucci.',
    ],
  ],
  [
    'rob-lucci',
    'stussy',
    1105,
    1073,
    [
      'Former colleague who turns on him. Stussy puts Kaku to sleep and turns on Lucci.',
      'Ex collega che gli si rivolta contro. Stussy addormenta Kaku e si rivolta contro Lucci.',
    ],
    [
      'Colleague who betrays him. Stussy reveals her allegiance to Vegapunk and puts Lucci to sleep after attacking Kaku.',
      'Collega che lo tradisce. Stussy rivela di essere alleata di Vegapunk e addormenta Lucci dopo aver attaccato Kaku.',
    ],
  ],
]

/** What nobody's page may hint at one step below its scene. */
const UNTOLD: Untold[] = [
  {
    what: 'Bege’s plot',
    on: [
      'pekoms',
      'capone-bege',
      'charlotte-chiffon',
      'praline',
      'vito',
      'gotti',
      'jinbe',
      'caesar-clown',
      'charlotte-linlin',
    ],
    episode: 826,
    chapter: 857,
    said: /plot(?:ting)? against|complotto di|complotta contro|assassinat|assassinar/iu,
  },
  {
    what: 'Pudding’s true face, and the plan against the Vinsmokes',
    on: [
      'charlotte-pudding',
      'vinsmoke-reiju',
      'vinsmoke-judge',
      'sanji',
      'charlotte-linlin',
      'monkey-d-luffy',
      'nami',
    ],
    episode: 817,
    chapter: 850,
    said: /third eye|terzo occhio|massacr/iu,
  },
  {
    what: 'who Stussy serves',
    on: ['stussy', 'morgans', 'lu-feld', 'rob-lucci'],
    episode: 841,
    chapter: 871,
    said: /Stussy.{0,200}Cipher Pol|Cipher Pol.{0,200}Stussy|undercover|in incognito/iu,
  },
  {
    what: 'what Stussy is',
    on: ['stussy', 'rob-lucci', 'kaku', 'bakkin', 'edward-weevil'],
    episode: 1104,
    chapter: 1072,
    said: /\bclone\b/iu,
  },
  {
    what: 'whose side Stussy is on',
    on: ['stussy', 'rob-lucci', 'kaku'],
    episode: 1105,
    chapter: 1073,
    said: /allegiance to Vegapunk|alleata di Vegapunk/iu,
  },
  {
    what: 'Miss Buckin’s years at MADS',
    on: ['bakkin', 'edward-weevil', 'stussy'],
    episode: 1105,
    chapter: 1073,
    said: /and of MADS|e del MADS|Buckingham/iu,
  },
  {
    what: 'Reiju’s and Sanji’s mother',
    on: ['vinsmoke-reiju', 'sanji', 'vinsmoke-judge'],
    episode: 819,
    chapter: 852,
    said: /\bSora\b/iu,
  },
  {
    what: 'Sanji’s name and family',
    on: [
      'sanji',
      'nami',
      'tony-tony-chopper',
      'brook',
      'zeff',
      'caesar-clown',
      'capone-bege',
      'monkey-d-luffy',
    ],
    episode: 763,
    chapter: 812,
    said: /Vinsmoke|\bGerma\b/iu,
  },
  {
    what: 'where Sanji was born',
    on: ['sanji'],
    episode: 793,
    chapter: 837,
    said: /Germa Kingdom|Regno di Germa/iu,
  },
  {
    what: 'Pedro’s fate',
    on: ['pedro', 'pekoms', 'carrot', 'nekomamushi', 'baron-tamago'],
    episode: 850,
    chapter: 878,
    said: /deceased|sacrific|Pedro’s death|morte di Pedro/iu,
  },
  {
    what: 'Carmel’s trade',
    on: ['carmel', 'charlotte-linlin', 'jarul', 'jorul'],
    episode: 837,
    chapter: 867,
    said: /plans to sell|vuole vendere/iu,
  },
  {
    what: 'what became of Carmel',
    on: ['carmel', 'charlotte-linlin', 'streusen'],
    episode: 838,
    chapter: 868,
    said: /Carmel.{0,40}(?:disappear|vanish|scompar|sparit)/iu,
  },
  {
    what: 'Chiffon’s twin',
    on: ['charlotte-chiffon', 'capone-bege'],
    episode: 827,
    chapter: 858,
    said: /Lola|Laura/iu,
  },
  {
    what: 'whose daughter Lola is',
    on: ['lola', 'gecko-moria', 'absalom', 'charlotte-linlin'],
    episode: 797,
    chapter: 835,
    said: /Lola.{0,60}(?:daughter|Big Mom)|figlia di Big Mom/iu,
  },
  {
    what: 'the Nox Pirates',
    on: ['pedro', 'pekoms', 'baron-tamago'],
    episode: 816,
    chapter: 849,
    said: /\bNox\b/iu,
  },
  {
    what: 'who sits on the Empty Throne',
    on: ['im', 'nefertari-cobra', 'sabo', 'donquixote-mjosgard'],
    episode: 889,
    chapter: 908,
    said: /Empty Throne|Trono Vuoto|\bIm\b/u,
  },
]

/** Every group a member of this saga's can be covered on. */
const COVERING = [
  'mokomo-dukedom',
  'whale-forest-guardians',
  'inuarashi-musketeers',
  'charlotte-family',
  'vinsmoke-family',
  'germa-66',
  'underworld-emperors',
  'sheeps-house',
  'goa-kingdom',
  'big-mom-pirates',
  'fire-tank-pirates',
  'sun-pirates',
  'emperors',
  'cp0',
  'beasts-pirates',
  'warlords',
  'marines',
  'world-nobles',
]

/** The one page of fog of each, a step below the record, in each medium. */
const COVERED: [id: string, episode: null | string, chapter: null | string][] =
  [
    ['carrot', null, null],
    ['wanda', 'mokomo-dukedom', null],
    ['pedro', 'whale-forest-guardians', 'mokomo-dukedom'],
    ['inuarashi', null, null],
    ['nekomamushi', 'whale-forest-guardians', 'mokomo-dukedom'],
    ['charlotte-linlin', 'charlotte-family', 'charlotte-family'],
    ['charlotte-pudding', 'charlotte-family', 'charlotte-family'],
    ['praline', 'charlotte-family', 'charlotte-family'],
    ['charlotte-chiffon', 'charlotte-family', 'charlotte-family'],
    ['amande', 'big-mom-pirates', 'big-mom-pirates'],
    ['vinsmoke-judge', 'germa-66', 'germa-66'],
    ['vinsmoke-sora', 'vinsmoke-family', 'vinsmoke-family'],
    ['stussy', null, null],
    ['gotti', 'fire-tank-pirates', 'fire-tank-pirates'],
    ['sterry', 'goa-kingdom', 'goa-kingdom'],
    ['donquixote-mjosgard', 'world-nobles', 'world-nobles'],
    ['gion', 'marines', 'marines'],
  ]

describe('the affiliations and roles of the characters Whole Cake Island’s groups touch', () => {
  it.each(lineCases(TIMELINES))(
    'tell the $field of $id from $unit $gate to $until, not before',
    ({ before, gate, text, until, ...line }) => {
      expect(
        [gate - 1, gate, until].map((at) => lineAt(line, at)),
      ).toStrictEqual([before, text, text])
    },
  )

  it.each(SUMMARIES)('say what %s is', (id, italian, english) => {
    expect(recordIn(archive, id).summary).toStrictEqual({
      en: english,
      it: italian,
    })
  })

  it.each(LOGS)('log %s whole', (id, italian, english) => {
    expect(archive.dossierOf(recordIn(archive, id))?.log).toStrictEqual({
      en: english,
      it: italian,
    })
  })

  it.each(CORRECTED)('write in %s “%s”', (id, said, gone) => {
    expect(correctionIn(textsOf(id), said, gone)).toStrictEqual(CORRECT)
  })

  it('call the house and the Guardians by their Italian names alone', () => {
    expect(italianTexts()).not.toMatch(
      /Casa delle Pecore\b|Le Guardie (?:mentre|attaccano)/iu,
    )
  })

  it('call the minks, Totto Land and its commanders by the dub’s words alone', () => {
    // An id keeps the English word, between hyphens.
    expect(italianTexts()).not.toMatch(
      /(?<!-)\bminks?\b(?!-)|Totto[ -]Land|Sweet Commander/iu,
    )
  })

  it.each(hiddenCases(HIDDEN))(
    'keep $said out of $id’s lines and groups until $unit $gate',
    ({ gate, id, said, unit }) => {
      expect(linesOf(id, unit, gate - 1)).not.toMatch(said)
      expect(linesOf(id, unit, gate)).toMatch(said)
    },
  )

  it.each(untoldCases(UNTOLD))(
    'hint at $what on no page before $unit $gate',
    ({ gate, unit, ...untold }) => {
      expect(whoSays(untold, unit, gate - 1)).toStrictEqual([])
      expect(whoSays(untold, unit, gate)).not.toStrictEqual([])
    },
  )

  // Pekoms and Pedro were pirates together before the pages say who led them.
  it.each([
    ['episode', 790, 816],
    ['chapter', 831, 850],
  ] as const)(
    'call Pedro an old shipmate of Pekoms from %s %i, no captain before %i',
    (unit, from, told) => {
      for (const count of [from, told - 1]) {
        const text = pageText('pekoms', unit, count)

        expect(text).toMatch(/Old shipmate/u)
        expect(text).not.toMatch(/Former captain|Ex capitano/u)
      }
      expect(pageText('pekoms', unit, told)).toMatch(/in the Nox Pirates/u)
    },
  )

  // The new card opens as the old one goes, on the page of its owner.
  it.each(turnedCases(TURNED))(
    'turn $id’s card about $card at $unit $gate',
    ({ after, before, gate, ...turned }) => {
      expect(cardOn(turned, gate - 1)).toStrictEqual(before)
      expect(cardOn(turned, gate)).toStrictEqual(after)
    },
  )

  it.each(COVERED)('cover %s on one page at most', (id, episode, chapter) => {
    const { revealedAtChapter, revealedAtEpisode } = recordIn(archive, id)
    const coveredAt = (unit: 'chapter' | 'episode', count: number): string[] =>
      COVERING.filter((group) =>
        coveredOn(archive, group, bookmarkAt(unit, count - 1)).includes(id),
      )

    expect(coveredAt('episode', revealedAtEpisode)).toStrictEqual(
      [episode].filter((group) => group !== null),
    )
    expect(coveredAt('chapter', revealedAtChapter)).toStrictEqual(
      [chapter].filter((group) => group !== null),
    )
  })

  // Who joins a group after their own record opens is no tile under its fog.
  it.each([
    ['vinsmoke-family', 763, 'sanji'],
    ['charlotte-family', 796, 'lola'],
    ['sheeps-house', 836, 'charlotte-linlin'],
  ] as const)('cover nobody on %s at %i who is %s', (group, count, id) => {
    expect(
      coveredOn(archive, group, bookmarkAt('episode', count)),
    ).not.toContain(id)
  })
})
