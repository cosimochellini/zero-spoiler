import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import {
  FACTION_UNITS,
  type FactionUnit,
  readerOf,
} from '~/test/factionMembers'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { factionMembers } from './factions.server'

/**
 * Every step of the affiliations, roles and epithets #2017 dates, corrects or
 * renames, for each such character of any saga, from the first to the last: the
 * scene in each medium and the line it tells, in Italian and English. Who is in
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
type Field = 'affiliation' | 'epithet' | 'role'

const TIMELINES: [id: string, field: Field, stages: Stage[]][] = [
  [
    'shanks',
    'affiliation',
    [
      [4, 1, 'Pirati del Rosso, capitano', 'Red Hair Pirates, captain'],
      [
        314,
        432,
        'Pirati del Rosso, capitano; Imperatore',
        'Red Hair Pirates, captain; Emperor',
      ],
      [
        400,
        506,
        'Pirati del Rosso, capitano; Imperatore; un tempo apprendista dei Pirati di Roger',
        'Red Hair Pirates, captain; Emperor; once an apprentice of the Roger Pirates',
      ],
      [
        964,
        964,
        'Pirati del Rosso, capitano; Imperatore; un tempo apprendista dei Pirati di Roger',
        'Red Hair Pirates, captain; Emperor; once an apprentice of the Roger Pirates',
      ],
      [
        969,
        968,
        'Pirati del Rosso, capitano; Imperatore; un tempo apprendista dei Pirati di Roger',
        'Red Hair Pirates, captain; Emperor; once an apprentice of the Roger Pirates',
      ],
    ],
  ],
  [
    'buggy',
    'affiliation',
    [
      [5, 9, 'Pirati di Bagy, capitano', 'Buggy Pirates, captain'],
      [
        400,
        506,
        'Pirati di Bagy, capitano; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; once an apprentice of the Roger Pirates',
      ],
      [
        629,
        700,
        'Pirati di Bagy, capitano; Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; Seven Warlords; once an apprentice of the Roger Pirates',
      ],
      [
        752,
        803,
        'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; Buggy’s Delivery, chairman; Seven Warlords; once an apprentice of the Roger Pirates',
      ],
      [
        957,
        956,
        'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; ex membro della Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; Buggy’s Delivery, chairman; former Warlord; once an apprentice of the Roger Pirates',
      ],
      [
        964,
        964,
        'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; ex membro della Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; Buggy’s Delivery, chairman; former Warlord; once an apprentice of the Roger Pirates',
      ],
      [
        969,
        968,
        'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; ex membro della Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; Buggy’s Delivery, chairman; former Warlord; once an apprentice of the Roger Pirates',
      ],
      [
        1080,
        1053,
        'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; Imperatore; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; Buggy’s Delivery, chairman; Emperor; once an apprentice of the Roger Pirates',
      ],
      [
        1083,
        1056,
        'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; Cross Guild; Imperatore; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; Buggy’s Delivery, chairman; Cross Guild; Emperor; once an apprentice of the Roger Pirates',
      ],
      [
        1086,
        1058,
        'Pirati di Bagy, capitano; Cross Guild; Imperatore; un tempo apprendista dei Pirati di Roger',
        'Buggy Pirates, captain; Cross Guild; Emperor; once an apprentice of the Roger Pirates',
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
      [
        966,
        966,
        'Guardiano del faro dei Promontori Gemelli; un tempo medico di bordo dei Pirati di Roger',
        'Keeper of the Twin Cape lighthouse; once ship’s doctor of the Roger Pirates',
      ],
      [
        969,
        968,
        'Guardiano del faro dei Promontori Gemelli; un tempo medico di bordo dei Pirati di Roger',
        'Keeper of the Twin Cape lighthouse; once ship’s doctor of the Roger Pirates',
      ],
    ],
  ],
  [
    'edward-newgate',
    'affiliation',
    [
      [
        151,
        234,
        'Pirati di Barbabianca, capitano',
        'Whitebeard Pirates, captain',
      ],
      [
        314,
        432,
        'Pirati di Barbabianca, capitano; Imperatore',
        'Whitebeard Pirates, captain; Emperor',
      ],
      [
        958,
        957,
        'Pirati di Barbabianca, capitano; Imperatore; un tempo dei Pirati Rocks',
        'Whitebeard Pirates, captain; Emperor; once of the Rocks Pirates',
      ],
    ],
  ],
  [
    'john',
    'affiliation',
    [
      [
        345,
        455,
        'Thriller Bark, generale zombie; un tempo pirata famigerato',
        'Thriller Bark, zombie general; once a notorious pirate',
      ],
      [
        373,
        481,
        'Un tempo generale zombie dei Pirati di Thriller Bark; in vita pirata famigerato',
        'Once a zombie general of the Thriller Bark Pirates; in life a notorious pirate',
      ],
      [
        958,
        957,
        'Un tempo generale zombie dei Pirati di Thriller Bark; in vita pirata famigerato, un tempo dei Pirati Rocks',
        'Once a zombie general of the Thriller Bark Pirates; in life a notorious pirate, once of the Rocks Pirates',
      ],
    ],
  ],
  [
    'ryuma',
    'affiliation',
    [
      [
        345,
        462,
        'Thriller Bark, generale zombie; un tempo samurai di Wano',
        'Thriller Bark, zombie general; once a samurai of Wano',
      ],
      [
        362,
        467,
        'Un tempo generale zombie dei Pirati di Thriller Bark; in vita samurai di Wano',
        'Once a zombie general of the Thriller Bark Pirates; in life a samurai of Wano',
      ],
      [
        1046,
        1023,
        'Famiglia Shimotsuki, samurai di Wano; un tempo generale zombie dei Pirati di Thriller Bark',
        'Shimotsuki family, samurai of Wano; once a zombie general of the Thriller Bark Pirates',
      ],
    ],
  ],
  [
    'shiki',
    'affiliation',
    [[958, 962, 'Pirati Rocks, ex membro', 'Rocks Pirates, former member']],
  ],
  [
    'kaido',
    'affiliation',
    [
      [
        739,
        795,
        'Pirati delle Cento Bestie; Imperatore',
        'Beasts Pirates; Emperor',
      ],
      [
        913,
        922,
        'Pirati delle Cento Bestie, governatore generale; Imperatore',
        'Beasts Pirates, governor-general; Emperor',
      ],
      [
        958,
        957,
        'Pirati delle Cento Bestie, governatore generale; Imperatore; un tempo dei Pirati Rocks',
        'Beasts Pirates, governor-general; Emperor; once of the Rocks Pirates',
      ],
      [
        1080,
        1053,
        'Pirati delle Cento Bestie, governatore generale; caduto a Wano; un tempo dei Pirati Rocks',
        'Beasts Pirates, governor-general; fell at Wano; once of the Rocks Pirates',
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
        'Ducato di Mokomo, sovrano del giorno',
        'Mokomo Dukedom, ruler of the day',
      ],
      [
        768,
        817,
        'Ducato di Mokomo, sovrano del giorno; al servizio della famiglia Kozuki',
        'Mokomo Dukedom, ruler of the day; retainer of the Kozuki family',
      ],
      [
        772,
        820,
        'Ducato di Mokomo, sovrano del giorno; al servizio della famiglia Kozuki; un tempo sulle navi di Barbabianca e di Roger',
        'Mokomo Dukedom, ruler of the day; retainer of the Kozuki family; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        936,
        939,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano del giorno; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the day; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        964,
        964,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano del giorno; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the day; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        966,
        966,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano del giorno; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the day; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        968,
        967,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano del giorno; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the day; once aboard Whitebeard’s and Roger’s ships',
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
    'nekomamushi',
    'affiliation',
    [
      [
        761,
        813,
        'Ducato di Mokomo, sovrano della notte',
        'Mokomo Dukedom, ruler of the night',
      ],
      [
        768,
        817,
        'Ducato di Mokomo, sovrano della notte; al servizio della famiglia Kozuki',
        'Mokomo Dukedom, ruler of the night; retainer of the Kozuki family',
      ],
      [
        772,
        820,
        'Ducato di Mokomo, sovrano della notte; al servizio della famiglia Kozuki; un tempo sulle navi di Barbabianca e di Roger',
        'Mokomo Dukedom, ruler of the night; retainer of the Kozuki family; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        936,
        939,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano della notte; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the night; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        964,
        964,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano della notte; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the night; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        966,
        966,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano della notte; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the night; once aboard Whitebeard’s and Roger’s ships',
      ],
      [
        968,
        967,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Ducato di Mokomo, sovrano della notte; un tempo sulle navi di Barbabianca e di Roger',
        'Nine Red Scabbards, retainer of the Kozuki family; Mokomo Dukedom, ruler of the night; once aboard Whitebeard’s and Roger’s ships',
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
    'raizo',
    'affiliation',
    [
      [
        768,
        817,
        'Ninja di Wano al servizio della famiglia Kozuki, nascosto a Zo',
        'Ninja of Wano, retainer of the Kozuki family, in hiding on Zou',
      ],
      [
        930,
        935,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki',
        'Nine Red Scabbards, retainer of the Kozuki family',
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
        'Pirati di Big Mom, capitano; Imperatore',
        'Big Mom Pirates, captain; Emperor',
      ],
      [
        958,
        957,
        'Pirati di Big Mom, capitano; Imperatore; un tempo dei Pirati Rocks',
        'Big Mom Pirates, captain; Emperor; once of the Rocks Pirates',
      ],
      [
        1080,
        1053,
        'Pirati di Big Mom, capitano; caduta a Wano; un tempo dei Pirati Rocks',
        'Big Mom Pirates, captain; fell at Wano; once of the Rocks Pirates',
      ],
    ],
  ],
  [
    'kiku',
    'affiliation',
    [
      [
        899,
        914,
        'Casa da tè di Okobore, cameriera',
        'Tea house of Okobore Town, waitress',
      ],
      [
        910,
        920,
        'Samurai di Wano al servizio della famiglia Kozuki',
        'Samurai of Wano, retainer of the Kozuki family',
      ],
      [
        936,
        939,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki',
        'Nine Red Scabbards, retainer of the Kozuki family',
      ],
    ],
  ],
  [
    'holdem',
    'affiliation',
    [
      [
        901,
        915,
        'Pirati delle Cento Bestie, headliner di Bakura',
        'Beasts Pirates, headliner in Bakura Town',
      ],
    ],
  ],
  [
    'speed',
    'affiliation',
    [
      [
        904,
        917,
        'Pirati delle Cento Bestie, headliner di Bakura',
        'Beasts Pirates, headliner in Bakura Town',
      ],
      [
        906,
        918,
        'Al servizio di O-Tama, addomesticata da un suo dango',
        'Tama’s servant, tamed by one of her dango',
      ],
      [
        1078,
        1051,
        'Accanto a O-Tama, come una madre',
        'At Tama’s side, like a mother to her',
      ],
    ],
  ],
  [
    'ashura-doji',
    'affiliation',
    [
      [
        912,
        924,
        'Briganti della Testa montuosa, capo',
        'Mt. Atama Thieves, boss',
      ],
      [
        936,
        939,
        'Nove Foderi Rossi; Briganti della Testa montuosa, capo',
        'Nine Red Scabbards; Mt. Atama Thieves, boss',
      ],
      [
        950,
        950,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Briganti della Testa montuosa, capo',
        'Nine Red Scabbards, retainer of the Kozuki family; Mt. Atama Thieves, boss',
      ],
    ],
  ],
  [
    'kozuki-hiyori',
    'affiliation',
    [
      [
        910,
        920,
        'Famiglia Kozuki, sorella minore di Momonosuke',
        'Kozuki family, Momonosuke’s younger sister',
      ],
      [
        935,
        938,
        'Famiglia Kozuki, sorella minore di Momonosuke; l’oiran Komurasaki della Capitale fiorita',
        'Kozuki family, Momonosuke’s younger sister; Komurasaki, oiran of the Flower Capital',
      ],
    ],
  ],
  [
    'shinobu',
    'affiliation',
    [
      [
        912,
        930,
        'Alleanza ninja-pirati-visoni-samurai, kunoichi',
        'Ninja-Pirate-Mink-Samurai Alliance, kunoichi',
      ],
      [
        931,
        935,
        'Alleanza ninja-pirati-visoni-samurai, kunoichi; un tempo dei Guardiani del cortile',
        'Ninja-Pirate-Mink-Samurai Alliance, kunoichi; once of the Oniwabanshu',
      ],
      [
        972,
        970,
        'Alleanza ninja-pirati-visoni-samurai, kunoichi; un tempo dei Guardiani del cortile',
        'Ninja-Pirate-Mink-Samurai Alliance, kunoichi; once of the Oniwabanshu',
      ],
      [
        974,
        972,
        'Alleanza ninja-pirati-visoni-samurai, kunoichi; un tempo dei Guardiani del cortile',
        'Ninja-Pirate-Mink-Samurai Alliance, kunoichi; once of the Oniwabanshu',
      ],
      [
        975,
        973,
        'Alleanza ninja-pirati-visoni-samurai, kunoichi, al servizio della famiglia Kozuki; un tempo dei Guardiani del cortile',
        'Ninja-Pirate-Mink-Samurai Alliance, kunoichi, retainer of the Kozuki family; once of the Oniwabanshu',
      ],
    ],
  ],
  [
    'shinobu',
    'role',
    [
      [
        912,
        930,
        'Kunoichi alleata dei Kozuki',
        'Kunoichi allied with the Kozuki',
      ],
      [
        975,
        973,
        'Kunoichi al servizio dei Kozuki',
        'Kunoichi in the Kozuki’s service',
      ],
    ],
  ],
  [
    'dobon',
    'affiliation',
    [
      [
        919,
        926,
        'Pirati delle Cento Bestie, Headliner, vicedirettore del campo di lavoro di Udon',
        'Beasts Pirates, Headliner, vice warden of the Udon labour camp',
      ],
      [
        949,
        949,
        'Pirati delle Cento Bestie, Headliner; un tempo vicedirettore del campo di lavoro di Udon',
        'Beasts Pirates, Headliner; once vice warden of the Udon labour camp',
      ],
    ],
  ],
  [
    'dobon',
    'role',
    [
      [
        919,
        926,
        'Vicedirettore del campo di lavoro di Udon',
        'Vice warden of the Udon labour camp',
      ],
      [
        949,
        949,
        'Ex vicedirettore del campo di lavoro di Udon',
        'Former vice warden of the Udon labour camp',
      ],
    ],
  ],
  [
    'toko',
    'affiliation',
    [
      [
        921,
        933,
        'Capitale fiorita, kamuro al servizio di Komurasaki',
        'The Flower Capital, kamuro attending Komurasaki',
      ],
      [939, 943, 'Figlia di Yasuie', 'Yasuie’s daughter'],
    ],
  ],
  [
    'kyoshiro',
    'affiliation',
    [
      [
        921,
        933,
        'Famiglia Kyoshiro, boss, cambiavalute di Orochi',
        'Kyoshiro family, boss, Orochi’s money changer',
      ],
      [
        976,
        973,
        'Famiglia Kyoshiro, boss; il samurai Denjiro',
        'Kyoshiro family, boss; the samurai Denjiro',
      ],
    ],
  ],
  [
    'kyoshiro',
    'role',
    [[921, 933, 'Capo della famiglia Kyoshiro', 'Boss of the Kyoshiro family']],
  ],
  [
    'page-one',
    'affiliation',
    [
      [
        923,
        929,
        'Pirati delle Cento Bestie, Tobiroppo',
        'Beasts Pirates, Tobiroppo',
      ],
      [
        null,
        1148,
        'Al seguito di Yamato; un tempo Tobiroppo dei Pirati delle Cento Bestie',
        'Yamato’s follower; once a Beasts Pirates Tobiroppo',
      ],
    ],
  ],
  [
    'page-one',
    'role',
    [
      [
        923,
        929,
        'Tobiroppo dei Pirati delle Cento Bestie',
        'Beasts Pirates Tobiroppo',
      ],
      [null, 1148, 'Al seguito di Yamato', 'Yamato’s follower'],
    ],
  ],
  [
    'daikoku',
    'affiliation',
    [
      [
        928,
        933,
        'Guardiani del cortile di Orochi, ninja',
        'Orochi Oniwabanshu, ninja',
      ],
      [
        995,
        986,
        'Pirati delle Cento Bestie; un tempo dei Guardiani del cortile di Orochi',
        'Beasts Pirates; once of the Orochi Oniwabanshu',
      ],
    ],
  ],
  [
    'daikoku',
    'role',
    [
      [
        928,
        933,
        'Ninja dei Guardiani del cortile di Orochi',
        'Orochi Oniwabanshu ninja',
      ],
      [995, 986, 'Ninja dei Pirati delle Cento Bestie', 'Beasts Pirates ninja'],
    ],
  ],
  [
    'raijin',
    'affiliation',
    [
      [
        928,
        933,
        'Guardiani del cortile di Orochi, ninja',
        'Orochi Oniwabanshu, ninja',
      ],
      [
        995,
        986,
        'Pirati delle Cento Bestie; un tempo dei Guardiani del cortile di Orochi',
        'Beasts Pirates; once of the Orochi Oniwabanshu',
      ],
    ],
  ],
  [
    'raijin',
    'role',
    [
      [
        928,
        933,
        'Ninja dei Guardiani del cortile di Orochi',
        'Orochi Oniwabanshu ninja',
      ],
      [995, 986, 'Ninja dei Pirati delle Cento Bestie', 'Beasts Pirates ninja'],
    ],
  ],
  [
    'fujin',
    'affiliation',
    [
      [
        928,
        933,
        'Guardiani del cortile di Orochi, ninja',
        'Orochi Oniwabanshu, ninja',
      ],
      [
        995,
        986,
        'Pirati delle Cento Bestie; un tempo dei Guardiani del cortile di Orochi',
        'Beasts Pirates; once of the Orochi Oniwabanshu',
      ],
    ],
  ],
  [
    'fujin',
    'role',
    [
      [
        928,
        933,
        'Ninja dei Guardiani del cortile di Orochi',
        'Orochi Oniwabanshu ninja',
      ],
      [995, 986, 'Ninja dei Pirati delle Cento Bestie', 'Beasts Pirates ninja'],
    ],
  ],
  [
    'alpacaman',
    'affiliation',
    [
      [
        929,
        934,
        'Pirati delle Cento Bestie, Gifter, guardia del campo di lavoro di Udon',
        'Beasts Pirates, Gifter, guard of the Udon labour camp',
      ],
      [
        949,
        949,
        'Pirati delle Cento Bestie, Gifter; un tempo guardia del campo di lavoro di Udon',
        'Beasts Pirates, Gifter; once a guard of the Udon labour camp',
      ],
    ],
  ],
  [
    'alpacaman',
    'role',
    [
      [
        929,
        934,
        'Guardia del campo di lavoro di Udon',
        'Guard of the Udon labour camp',
      ],
      [
        949,
        949,
        'Ex guardia del campo di lavoro di Udon',
        'Former guard of the Udon labour camp',
      ],
    ],
  ],
  [
    'daifugo',
    'affiliation',
    [
      [
        929,
        935,
        'Pirati delle Cento Bestie, Headliner, vicedirettore del campo di lavoro di Udon',
        'Beasts Pirates, Headliner, vice warden of the Udon labour camp',
      ],
      [
        949,
        949,
        'Pirati delle Cento Bestie, Headliner; un tempo vicedirettore del campo di lavoro di Udon',
        'Beasts Pirates, Headliner; once vice warden of the Udon labour camp',
      ],
      [
        1019,
        1004,
        'Pirati delle Cento Bestie, Headliner; addomesticato da O-Tama',
        'Beasts Pirates, Headliner; tamed by Tama',
      ],
    ],
  ],
  [
    'daifugo',
    'role',
    [
      [
        929,
        935,
        'Vicedirettore del campo di lavoro di Udon',
        'Vice warden of the Udon labour camp',
      ],
      [
        949,
        949,
        'Ex vicedirettore del campo di lavoro di Udon',
        'Former vice warden of the Udon labour camp',
      ],
    ],
  ],
  [
    'queen',
    'affiliation',
    [
      [
        930,
        935,
        'Pirati delle Cento Bestie, All-Star, padrone del campo di prigionia di Udon',
        'Beasts Pirates, All-Star, master of the Udon prison camp',
      ],
      [
        949,
        949,
        'Pirati delle Cento Bestie, All-Star',
        'Beasts Pirates, All-Star',
      ],
    ],
  ],
  [
    'babanuki',
    'affiliation',
    [
      [
        930,
        935,
        'Pirati delle Cento Bestie, Headliner, direttore del campo di lavoro di Udon',
        'Beasts Pirates, Headliner, warden of the Udon labour camp',
      ],
      [
        949,
        949,
        'Pirati delle Cento Bestie, Headliner; un tempo direttore del campo di lavoro di Udon',
        'Beasts Pirates, Headliner; once warden of the Udon labour camp',
      ],
      [
        953,
        952,
        'Pirati delle Cento Bestie, Headliner, un tempo direttore del campo di lavoro di Udon; addomesticato da O-Tama',
        'Beasts Pirates, Headliner, once warden of the Udon labour camp; tamed by Tama',
      ],
    ],
  ],
  [
    'babanuki',
    'role',
    [
      [
        930,
        935,
        'Direttore del campo di lavoro di Udon',
        'Warden of the Udon labour camp',
      ],
      [
        949,
        949,
        'Ex direttore del campo di lavoro di Udon',
        'Former warden of the Udon labour camp',
      ],
    ],
  ],
  [
    'solitaire',
    'affiliation',
    [
      [
        930,
        935,
        'Pirati delle Cento Bestie, Headliner, vicedirettrice del campo di lavoro di Udon',
        'Beasts Pirates, Headliner, vice warden of the Udon labour camp',
      ],
      [
        949,
        949,
        'Pirati delle Cento Bestie, Headliner; un tempo vicedirettrice del campo di lavoro di Udon',
        'Beasts Pirates, Headliner; once vice warden of the Udon labour camp',
      ],
    ],
  ],
  [
    'solitaire',
    'role',
    [
      [
        930,
        935,
        'Vicedirettrice del campo di lavoro di Udon',
        'Vice warden of the Udon labour camp',
      ],
      [
        949,
        949,
        'Ex vicedirettrice del campo di lavoro di Udon',
        'Former vice warden of the Udon labour camp',
      ],
    ],
  ],
  [
    'hyogoro',
    'affiliation',
    [
      [
        931,
        935,
        'Prigioniero del campo di lavoro di Udon; un tempo capo della yakuza di Wano',
        'Prisoner of the Udon labour camp; once boss of the Wano yakuza',
      ],
      [
        937,
        940,
        'Alleanza ninja-pirati-visoni-samurai',
        'Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        960,
        960,
        'Alleanza ninja-pirati-visoni-samurai; un tempo capo della famiglia Hyogoro',
        'Ninja-Pirate-Mink-Samurai Alliance; once head of the Hyogoro family',
      ],
      [
        971,
        969,
        'Alleanza ninja-pirati-visoni-samurai; un tempo capo della famiglia Hyogoro',
        'Ninja-Pirate-Mink-Samurai Alliance; once head of the Hyogoro family',
      ],
    ],
  ],
  [
    'gyukimaru',
    'affiliation',
    [
      [
        934,
        943,
        'Ponte di Oihagi, ladro di armi',
        'Oihagi Bridge, robber of weapons',
      ],
      [
        954,
        null,
        'Onimaru, la volpe del daimyo di Ringo, a guardia delle tombe della regione',
        'Onimaru, fox of the daimyo of Ringo, guardian of the region’s graves',
      ],
      [
        null,
        953,
        'Famiglia Shimotsuki, Onimaru, la volpe del daimyo di Ringo, a guardia delle tombe della regione',
        'Shimotsuki family, Onimaru, fox of the daimyo of Ringo, guardian of the region’s graves',
      ],
      [
        965,
        null,
        'Famiglia Shimotsuki, Onimaru, la volpe del daimyo di Ringo, a guardia delle tombe della regione',
        'Shimotsuki family, Onimaru, fox of the daimyo of Ringo, guardian of the region’s graves',
      ],
    ],
  ],
  [
    'fukurokuju',
    'affiliation',
    [
      [
        934,
        943,
        'Guardiani del cortile di Orochi, capo',
        'Orochi Oniwabanshu, leader',
      ],
      [
        995,
        986,
        'Pirati delle Cento Bestie; un tempo capo dei Guardiani del cortile di Orochi',
        'Beasts Pirates; once leader of the Orochi Oniwabanshu',
      ],
      [1025, 1008, 'Di nuovo al fianco di Orochi', 'At Orochi’s side again'],
    ],
  ],
  [
    'fukurokuju',
    'role',
    [
      [934, 943, 'Capo dei Guardiani del cortile', 'Leader of the Oniwabanshu'],
      [995, 986, 'Ninja dei Pirati delle Cento Bestie', 'Beasts Pirates ninja'],
      [1025, 1008, 'Ninja al fianco di Orochi', 'Ninja at Orochi’s side'],
    ],
  ],
  [
    'kawamatsu',
    'affiliation',
    [
      [
        936,
        946,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; prigioniero del campo di lavoro di Udon',
        'Nine Red Scabbards, retainer of the Kozuki family; prisoner of the Udon labour camp',
      ],
      [
        948,
        948,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki',
        'Nine Red Scabbards, retainer of the Kozuki family',
      ],
    ],
  ],
  [
    'shimotsuki-yasuie',
    'affiliation',
    [
      [
        939,
        943,
        'Ex daimyo di Hakumai; Tonoyasu del quartiere di Ebisu',
        'Former daimyo of Hakumai; Tonoyasu of Ebisu Town',
      ],
      [
        null,
        953,
        'Famiglia Shimotsuki, ex daimyo di Hakumai; Tonoyasu del quartiere di Ebisu',
        'Shimotsuki family, former daimyo of Hakumai; Tonoyasu of Ebisu Town',
      ],
      [
        965,
        null,
        'Famiglia Shimotsuki, ex daimyo di Hakumai; Tonoyasu del quartiere di Ebisu',
        'Shimotsuki family, former daimyo of Hakumai; Tonoyasu of Ebisu Town',
      ],
    ],
  ],
  ['shimotsuki-yasuie', 'epithet', [[939, 943, 'Tonoyasu', 'Tonoyasu']]],
  [
    'shimotsuki-ushimaru',
    'affiliation',
    [
      [954, null, 'Ringo, daimyo', 'Ringo, daimyo'],
      [
        null,
        962,
        'Ringo, daimyo; famiglia Shimotsuki',
        'Ringo, daimyo; Shimotsuki family',
      ],
      [
        965,
        null,
        'Ringo, daimyo; famiglia Shimotsuki',
        'Ringo, daimyo; Shimotsuki family',
      ],
      [
        1046,
        1023,
        'Ringo, daimyo; famiglia Shimotsuki, discendente di Ryuma',
        'Ringo, daimyo; Shimotsuki family, descendant of Ryuma',
      ],
    ],
  ],
  [
    'rocks-d-xebec',
    'affiliation',
    [[958, 957, 'Pirati Rocks, capitano', 'Rocks Pirates, captain']],
  ],
  [
    'rocks-d-xebec',
    'role',
    [[958, 957, 'Capitano dei Pirati Rocks', 'Captain of the Rocks Pirates']],
  ],
  [
    'kozuki-oden',
    'affiliation',
    [
      [
        960,
        960,
        'Famiglia Kozuki, daimyo di Kuri; Pirati di Barbabianca, comandante della seconda divisione; Pirati di Roger',
        'Kozuki family, daimyo of Kuri; Whitebeard Pirates, second division commander; Roger Pirates',
      ],
    ],
  ],
  [
    'denjiro',
    'affiliation',
    [
      [
        960,
        960,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki',
        'Nine Red Scabbards, retainer of the Kozuki family',
      ],
      [
        976,
        973,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; famiglia Kyoshiro, boss',
        'Nine Red Scabbards, retainer of the Kozuki family; Kyoshiro family, boss',
      ],
    ],
  ],
  [
    'denjiro',
    'role',
    [
      [
        960,
        960,
        'Un tempo samurai al servizio di Oden',
        'Once a samurai in Oden’s service',
      ],
    ],
  ],
  [
    'kozuki-sukiyaki',
    'affiliation',
    [
      [
        960,
        960,
        'Famiglia Kozuki, ex shogun del Paese di Wano',
        'Kozuki family, former shogun of Wano',
      ],
      [
        1080,
        1053,
        'Famiglia Kozuki, ex shogun; Tengu Yama Hitetsu, fabbro di Amigasa',
        'Kozuki family, former shogun; Tenguyama Hitetsu, swordsmith of Amigasa',
      ],
    ],
  ],
  [
    'kozuki-toki',
    'affiliation',
    [
      [
        963,
        null,
        'Famiglia Kozuki, moglie di Oden',
        'Kozuki family, Oden’s wife',
      ],
      [
        964,
        null,
        'Famiglia Kozuki, moglie di Oden; un tempo a bordo con i Pirati di Barbabianca',
        'Kozuki family, Oden’s wife; once aboard with the Whitebeard Pirates',
      ],
      [
        966,
        966,
        'Famiglia Kozuki, moglie di Oden; un tempo a bordo con i Pirati di Barbabianca e i Pirati di Roger',
        'Kozuki family, Oden’s wife; once aboard with the Whitebeard Pirates and the Roger Pirates',
      ],
    ],
  ],
  [
    'izo',
    'affiliation',
    [
      [
        970,
        971,
        'Pirati di Barbabianca; un tempo seguace di Oden',
        'Whitebeard Pirates; once a follower of Oden',
      ],
    ],
  ],
  [
    'ulti',
    'affiliation',
    [
      [
        982,
        980,
        'Pirati delle Cento Bestie, Tobiroppo',
        'Beasts Pirates, Tobiroppo',
      ],
      [
        null,
        1146,
        'Al seguito di Yamato; un tempo Tobiroppo dei Pirati delle Cento Bestie',
        'Yamato’s follower; once a Beasts Pirates Tobiroppo',
      ],
    ],
  ],
  [
    'ulti',
    'role',
    [
      [
        982,
        980,
        'Tobiroppo dei Pirati delle Cento Bestie',
        'Beasts Pirates Tobiroppo',
      ],
      [null, 1146, 'Al seguito di Yamato', 'Yamato’s follower'],
    ],
  ],
  [
    'whos-who',
    'affiliation',
    [
      [
        982,
        980,
        'Pirati delle Cento Bestie, Tobiroppo',
        'Beasts Pirates, Tobiroppo',
      ],
      [
        1039,
        1017,
        'Pirati delle Cento Bestie, Tobiroppo; un tempo Cipher Pol 9',
        'Beasts Pirates, Tobiroppo; once Cipher Pol 9',
      ],
    ],
  ],
  [
    'bao-huang',
    'affiliation',
    [
      [
        985,
        979,
        'Pirati delle Cento Bestie, headliner',
        'Beasts Pirates, headliner',
      ],
    ],
  ],
  [
    'hatcha',
    'affiliation',
    [
      [987, 981, 'Pirati delle Cento Bestie', 'Beasts Pirates'],
      [
        1002,
        1006,
        'Pirati delle Cento Bestie, Numbers',
        'Beasts Pirates, Numbers',
      ],
    ],
  ],
  [
    'hotei',
    'affiliation',
    [
      [
        995,
        986,
        'Pirati delle Cento Bestie; un tempo capitano del Mimawarigumi di Orochi',
        'Beasts Pirates; once captain of Orochi’s Mimawarigumi',
      ],
    ],
  ],
  [
    'hotei',
    'role',
    [
      [
        995,
        986,
        'Samurai dei Pirati delle Cento Bestie',
        'Beasts Pirates samurai',
      ],
    ],
  ],
  [
    'fuga',
    'affiliation',
    [
      [
        1055,
        1030,
        'Pirati delle Cento Bestie, Numbers',
        'Beasts Pirates, Numbers',
      ],
      [
        1059,
        1032,
        'Pirati delle Cento Bestie, Numbers; al fianco di Yamato',
        'Beasts Pirates, Numbers; at Yamato’s side',
      ],
    ],
  ],
  [
    'kazenbo',
    'affiliation',
    [
      [
        1055,
        1030,
        'Famiglia Kurozumi, creatura di Kanjuro',
        'Kurozumi family, Kanjuro’s creation',
      ],
    ],
  ],
  [
    'shimotsuki-kozaburo',
    'affiliation',
    [
      [
        1060,
        1033,
        'Famiglia Shimotsuki; Villaggio di Shimotsuki, nonno di Kuina',
        'Shimotsuki family; Shimotsuki Village, Kuina’s grandfather',
      ],
    ],
  ],
  ['maha', 'affiliation', [[1068, 1041, 'Cipher Pol 0', 'Cipher Pol 0']]],
  ['guernica', 'affiliation', [[1080, 1053, 'Cipher Pol 0', 'Cipher Pol 0']]],
]

/**
 * A phrase of each text #2017 corrects or renames, with one it replaces, which
 * is in none of the character's texts.
 */
const CORRECTED = [
  ['fukurokuju', 'Guida i Guardiani del cortile, i ninja', 'l’Oniwabanshu'],
  [
    'daikoku',
    'i Guardiani del cortile servono i Pirati delle Cento Bestie',
    'l’Oniwabanshu',
  ],
  [
    'raijin',
    'che i Guardiani del cortile avevano messo alle strette',
    'l’Oniwabanshu',
  ],
  ['raijin', 'entrano anche i Guardiani del cortile', 'l’Oniwabanshu'],
  ['fujin', 'I Guardiani del cortile arrivano nello scontro', 'L’Oniwabanshu'],
  [
    'fujin',
    'e, grazie a [[basil-hawkins|Hawkins]], riconoscono',
    'riconosce i Pirati',
  ],
  ['john', 'sotto il comando di Rocks nei Pirati Rocks', 'Pirati di Rocks'],
  ['shiki', 'hanno navigato insieme nei Pirati Rocks', 'Pirati di Rocks'],
  ['silvers-rayleigh', 'Pirati Rocks', 'Pirati di Rocks'],
  [
    'rocks-d-xebec',
    'Il capitano che un tempo riunì i pirati',
    'quarant’anni fa',
  ],
  ['rocks-d-xebec', 'The captain who once gathered', 'forty years ago'],
  [
    'rocks-d-xebec',
    'una ciurma che un tempo metteva insieme',
    'Pirati di Rocks',
  ],
  [
    'rocks-d-xebec',
    'a crew that once held men who are legends',
    'forty years ago',
  ],
  [
    'shinobu',
    'Una kunoichi veterana alleata dei Kozuki, che dice',
    'al servizio dei Kozuki, che dice',
  ],
  [
    'shinobu',
    'A veteran kunoichi allied with the Kozuki, who says',
    'in the service of the Kozuki, who',
  ],
  [
    'shimotsuki-ushimaru',
    'Il defunto daimyo di Ringo, che aveva una volpe',
    'del clan Shimotsuki',
  ],
  [
    'shimotsuki-ushimaru',
    'The late daimyo of Ringo, who had a fox',
    'of the Shimotsuki Clan',
  ],
] as const

/** Each new group's whole summary, in Italian and in English. */
const SUMMARIES = [
  [
    'mt-atama-thieves',
    'La banda guidata da Shutenmaru. Ruba il cibo dalla fattoria dello shogun.',
    'The gang led by Shutenmaru. They steal food from the shogun’s farm.',
  ],
  [
    'kyoshiro-family',
    'La yakuza della Capitale fiorita. Fa pagare la propria protezione a chi ha un’attività e distrugge il banco di chi rifiuta.',
    'The yakuza of the Flower Capital. They make shopkeepers pay for their protection and wreck the stall of anyone who refuses.',
  ],
  [
    'orochi-oniwabanshu',
    'I ninja che servono in segreto lo shogun Orochi. Sorprendono Robin mentre fruga nel suo castello.',
    'The ninja who serve the shogun Orochi in secret. They catch Robin searching his castle.',
  ],
  [
    'rocks-pirates',
    'Una ciurma così violenta che i suoi membri si combattevano a bordo della stessa nave. Garp e Roger unirono le forze per sconfiggerla a God Valley.',
    'A crew so violent that its members fought one another aboard the same ship. Garp and Roger joined forces to defeat it at God Valley.',
  ],
  [
    'hyogoro-family',
    'La yakuza di Hyogoro nella Capitale fiorita, ai tempi in cui Oden era giovane.',
    'Hyogoro’s yakuza in the Flower Capital, in the days when Oden was young.',
  ],
  [
    'shimotsuki-family',
    'Una famiglia che un tempo governava due regioni del Paese di Wano, Ringo e Hakumai.',
    'A family that once ruled two regions of Wano, Ringo and Hakumai.',
  ],
] as const

/**
 * What a character's own texts and groups must not say before the scene that
 * reveals it, and do say from there on: a second name, a master, a family.
 */
const HIDDEN: [id: string, episode: number, chapter: number, said: RegExp][] = [
  ['kyoshiro', 976, 973, /Denjiro/u],
  ['denjiro', 976, 973, /Kyoshiro/u],
  ['komurasaki', 935, 938, /Hiyori|Kozuki/u],
  ['kozuki-hiyori', 935, 938, /Komurasaki/u],
  ['tenguyama-hitetsu', 1080, 1053, /Sukiyaki|Kozuki/u],
  ['kozuki-sukiyaki', 1080, 1053, /Hitetsu|Amigasa/u],
  ['kanjuro', 977, 974, /Orochi|Kurozumi/u],
  ['x-drake', 957, 956, /SWORD/u],
  ['momonosuke', 768, 817, /Kozuki/u],
  ['yamato', 1007, 994, /Alliance|Alleanza/u],
  ['kiku', 909, 919, /Kin’emon/u],
  ['kiku', 910, 920, /Kozuki|Samurai/u],
  ['kiku', 936, 939, /Scabbard|Foderi/u],
  ['ashura-doji', 936, 939, /Scabbard|Foderi/u],
  ['inuarashi', 768, 817, /Kozuki/u],
  ['nekomamushi', 768, 817, /Kozuki/u],
  ['nekomamushi', 936, 939, /Scabbard|Foderi/u],
  ['shanks', 400, 506, /Roger/u],
  ['buggy', 400, 506, /Roger/u],
  ['inuarashi', 772, 820, /Roger|Whitebeard|Barbabianca/u],
  ['nekomamushi', 772, 820, /Roger|Whitebeard|Barbabianca/u],
  ['kaido', 958, 957, /Rocks/u],
  ['charlotte-linlin', 958, 957, /Rocks/u],
  ['shinobu', 931, 935, /Oniwabanshu|Guardiani/u],
  ['shinobu', 975, 973, /retainer|service|al servizio/u],
  ['shimotsuki-yasuie', 965, 953, /Shimotsuki/u],
  ['ryuma', 1046, 1023, /Shimotsuki/u],
]

/** The ties only the author's letters to readers tell: never here. */
const NEVER = [
  ['tama', 'kurozumi-family', /Kurozumi/u],
  [
    'roronoa-zoro',
    'shimotsuki-family',
    /Shimotsuki family|famiglia Shimotsuki/iu,
  ],
  ['kuina', 'shimotsuki-family', /Shimotsuki family|famiglia Shimotsuki/iu],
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

/** A character's current lines and group names, as one reader reads them. */
function linesOf(id: string, unit: FactionUnit, count: number): string {
  const reader = readerOf(archive, unit, count)
  const record = recordIn(archive, id)
  const groups = archive.entities
    .filter((entity) => entity.kind === 'faction' && reader.sees(entity))
    .filter((faction) => {
      const { current, former } = factionMembers(faction, reader)
      return [...current, ...former].some((member) => member.id === id)
    })
    .map(({ name }) => name)

  return JSON.stringify([
    archive.roleOf(reader, record),
    archive.latestOf(reader, record, 'affiliation'),
    archive.latestOf(reader, record, 'epithet'),
    groups,
  ])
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

describe('the affiliations and roles of the characters Wano’s groups touch', () => {
  it.each(CASES)(
    'tell the $field of $id from $unit $gate to $until, not before',
    ({ before, field, first, gate, id, text, unit, until }) => {
      const record = recordIn(archive, id)
      const at = (count: number): unknown => {
        const reader = readerOf(archive, unit, count)
        if (field !== 'role') {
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

  it.each(SUMMARIES)('say what %s is', (id, italian, english) => {
    expect(recordIn(archive, id).summary).toStrictEqual({
      en: english,
      it: italian,
    })
  })

  it.each(
    HIDDEN.flatMap(([id, episode, chapter, said]) => [
      { gate: episode, id, said, unit: 'episode' as const },
      { gate: chapter, id, said, unit: 'chapter' as const },
    ]),
  )(
    'keep $said out of $id’s lines and groups until $unit $gate',
    ({ gate, id, said, unit }) => {
      expect(linesOf(id, unit, gate - 1)).not.toMatch(said)
      expect(linesOf(id, unit, gate)).toMatch(said)
    },
  )

  it.each(NEVER)('never tie %s to %s', (id, group, said) => {
    for (const unit of FACTION_UNITS) {
      expect(linesOf(id, unit, END[unit])).not.toMatch(said)
    }

    const dossier = archive.dossierOf(recordIn(archive, id))
    expect(JSON.stringify(dossier)).not.toContain(group)
  })
})
