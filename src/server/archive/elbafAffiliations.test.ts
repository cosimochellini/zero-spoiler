import { describe, expect, it } from 'vitest'

import type { Faction } from '~/lib/view/faction'
import { fruitAlbum } from '~/server/archive/fruits.server'
import {
  CORRECT,
  correctionIn,
  END,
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
 * Every step of the affiliations, roles and statuses #2019 dates, corrects or
 * renames, from the first to the last: the scene in each medium and the line it
 * tells, in Italian and English. Who is in which group, and the ties the God
 * Valley flashback opens and closes under an unchanged line, are pinned in
 * `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

const TIMELINES: LineTimeline[] = [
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
        1168,
        1138,
        'Pirati del Rosso, capitano; Imperatore; nato nella famiglia Figarland; un tempo apprendista dei Pirati di Roger',
        'Red Hair Pirates, captain; Emperor; born into the Figarland family; once an apprentice of the Roger Pirates',
      ],
      [
        null,
        1167,
        'Pirati del Rosso, capitano; Imperatore; nato nella famiglia Figarland; un tempo apprendista dei Pirati di Roger, poi Devota Lama Divina',
        'Red Hair Pirates, captain; Emperor; born into the Figarland family; once an apprentice of the Roger Pirates, then a Devoted Blade of God',
      ],
    ],
  ],
  [
    'monkey-d-dragon',
    'affiliation',
    [
      [
        314,
        432,
        'Armata Rivoluzionaria, comandante supremo',
        'Revolutionary Army, supreme commander',
      ],
      [
        1131,
        1097,
        'Armata Rivoluzionaria, comandante supremo; un tempo nella Marina',
        'Revolutionary Army, supreme commander; once a Marine',
      ],
    ],
  ],
  [
    'marshall-d-teach',
    'affiliation',
    [
      [
        151,
        234,
        'Pirati di Barbanera, capitano; un tempo dei Pirati di Barbabianca',
        'Blackbeard Pirates, captain; formerly of the Whitebeard Pirates',
      ],
      [
        369,
        474,
        'Pirati di Barbanera, capitano; Flotta dei Sette; un tempo dei Pirati di Barbabianca',
        'Blackbeard Pirates, captain; Seven Warlords; formerly of the Whitebeard Pirates',
      ],
      [
        485,
        576,
        'Pirati di Barbanera, capitano; ex membro della Flotta dei Sette; un tempo dei Pirati di Barbabianca',
        'Blackbeard Pirates, captain; former Warlord; formerly of the Whitebeard Pirates',
      ],
      [
        570,
        650,
        'Pirati di Barbanera, capitano; Imperatore; un tempo dei Pirati di Barbabianca',
        'Blackbeard Pirates, captain; Emperor; formerly of the Whitebeard Pirates',
      ],
      [
        null,
        1159,
        'Pirati di Barbanera, capitano; Imperatore; Famiglia Davy; un tempo dei Pirati di Barbabianca',
        'Blackbeard Pirates, captain; Emperor; Davy family; formerly of the Whitebeard Pirates',
      ],
    ],
  ],
  [
    'jaguar-d-saul',
    'affiliation',
    [
      [277, 396, 'Marina, ex viceammiraglio', 'Marines, former vice admiral'],
      [
        1163,
        1133,
        'Erbaf, insegnante di storia; un tempo viceammiraglio della Marina',
        'Elbaph, history teacher; once a Marine vice admiral',
      ],
      [
        1164,
        1134,
        'Scuola del Tricheco, insegnante di storia; un tempo viceammiraglio della Marina',
        'Walrus School, history teacher; once a Marine vice admiral',
      ],
    ],
  ],
  [
    'shakky',
    'affiliation',
    [
      [
        392,
        498,
        'Bar della Rapina, proprietaria',
        'Shakky’s Rip-Off Bar, owner',
      ],
      [
        1088,
        1059,
        'Bar della Rapina, proprietaria; Tribù Kuja, un tempo sua imperatrice e capitana delle Pirate Kuja',
        'Shakky’s Rip-Off Bar, owner; Kuja tribe, once its empress and captain of the Kuja Pirates',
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
      [
        null,
        1096,
        'Amazon Lily, ex imperatrice e anziana; un tempo dei Pirati Rocks',
        'Amazon Lily, former empress and elder; once of the Rocks Pirates',
      ],
      [
        null,
        1156,
        'Amazon Lily, ex imperatrice e anziana; un tempo capitana delle Pirate Kuja, poi nei Pirati Rocks',
        'Amazon Lily, former empress and elder; once captain of the Kuja Pirates, then one of the Rocks Pirates',
      ],
    ],
  ],
  [
    'shiki',
    'affiliation',
    [[958, 962, 'Pirati Rocks, ex membro', 'Rocks Pirates, former member']],
  ],
  [
    'hajrudin',
    'affiliation',
    [
      [639, 714, 'Gladiatore del colosseo', 'Colosseum gladiator'],
      [
        744,
        799,
        'Vuole rifondare i Pirati Giganti Guerrieri con altri quattro giganti',
        'Means to re-form the Giant Warrior Pirates with four other giants',
      ],
      [
        745,
        800,
        'Grande Flotta di Cappello di Paglia, con altri quattro giganti',
        'Straw Hat Grand Fleet, with four other giants',
      ],
      [
        null,
        896,
        'Nuovi Pirati Giganti Guerrieri, capitano; Grande Flotta di Cappello di Paglia',
        'New Giant Warrior Pirates, captain; Straw Hat Grand Fleet',
      ],
      [
        1159,
        null,
        'Nuovi Pirati Giganti Guerrieri, capitano; Grande Flotta di Cappello di Paglia',
        'New Giant Warrior Pirates, captain; Straw Hat Grand Fleet',
      ],
      [
        1160,
        1130,
        'Nuovi Pirati Giganti Guerrieri, capitano; Grande Flotta di Cappello di Paglia; figlio del re di Erbaf',
        'New Giant Warrior Pirates, captain; Straw Hat Grand Fleet; son of the King of Elbaph',
      ],
      [
        1167,
        1137,
        'Nuovi Pirati Giganti Guerrieri, capitano; Grande Flotta di Cappello di Paglia; figlio del re di Erbaf e di una donna che non era la regina',
        'New Giant Warrior Pirates, captain; Straw Hat Grand Fleet; son of the King of Elbaph and of a woman who was not the queen',
      ],
    ],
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
    'streusen',
    'affiliation',
    [
      [830, 867, 'Pirati di Big Mom, capocuoco', 'Big Mom Pirates, head chef'],
      [
        null,
        1096,
        'Pirati di Big Mom, capocuoco; un tempo dei Pirati Rocks',
        'Big Mom Pirates, head chef; once of the Rocks Pirates',
      ],
    ],
  ],
  [
    'gerd',
    'affiliation',
    [
      [
        null,
        901,
        'Nuovi Pirati Giganti Guerrieri, medico; Grande Flotta di Cappello di Paglia',
        'New Giant Warrior Pirates, doctor; Straw Hat Grand Fleet',
      ],
      [
        1161,
        null,
        'Nuovi Pirati Giganti Guerrieri, medico; Grande Flotta di Cappello di Paglia',
        'New Giant Warrior Pirates, doctor; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'jarul',
    'affiliation',
    [
      [
        836,
        866,
        'Erbaf, anziano; un tempo uno dei due capitani dei Pirati Giganti Guerrieri',
        'Elbaph, elder; once co-captain of the Giant Warrior Pirates',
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
        'Al seguito del figlio; un tempo dei Pirati Rocks, sulla stessa nave di Barbabianca',
        'At her son’s side; once of the Rocks Pirates, on the same ship as Whitebeard',
      ],
    ],
  ],
  [
    'rocks-d-xebec',
    'affiliation',
    [
      [958, 957, 'Pirati Rocks, capitano', 'Rocks Pirates, captain'],
      [
        null,
        1159,
        'Pirati Rocks, capitano; Famiglia Davy',
        'Rocks Pirates, captain; Davy family',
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
      [
        1167,
        null,
        'Cinque Astri di Saggezza, Dio Guerriero della Scienza e della Difesa; Nobili Mondiali; Famiglia Figarland; un tempo comandante supremo dei Cavalieri divini',
        'Five Elders, Warrior God of Science and Defence; World Nobles; Figarland family; once Supreme Commander of the Knights of God',
      ],
      [
        null,
        1138,
        'Cinque Astri di Saggezza, Dio Guerriero della Scienza e della Difesa; Nobili Mondiali; Famiglia Figarland; un tempo comandante supremo dei Cavalieri divini',
        'Five Elders, Warrior God of Science and Defence; World Nobles; Figarland family; once Supreme Commander of the Knights of God',
      ],
    ],
  ],
  [
    'road',
    'affiliation',
    [
      [
        1159,
        1129,
        'Nuovi Pirati Giganti Guerrieri, navigatore; Grande Flotta di Cappello di Paglia',
        'New Giant Warrior Pirates, navigator; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'loki',
    'affiliation',
    [
      [
        1160,
        1130,
        'Famiglia reale di Erbaf, principe',
        'Elbaph royal family, prince',
      ],
    ],
  ],
  [
    'goldberg',
    'affiliation',
    [
      [
        1161,
        1131,
        'Nuovi Pirati Giganti Guerrieri, cuoco; Grande Flotta di Cappello di Paglia',
        'New Giant Warrior Pirates, cook; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'ange',
    'affiliation',
    [
      [
        1164,
        1134,
        'Scuola del Tricheco, insegnante di lingue e bibliotecaria',
        'Walrus School, language teacher and librarian',
      ],
    ],
  ],
  [
    'ripley',
    'affiliation',
    [
      [
        1164,
        1134,
        'Scuola del Tricheco, insegnante di biologia',
        'Walrus School, biology teacher',
      ],
    ],
  ],
  [
    'stansen',
    'affiliation',
    [
      [
        1165,
        1135,
        'Nuovi Pirati Giganti Guerrieri; Grande Flotta di Cappello di Paglia',
        'New Giant Warrior Pirates; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'colon',
    'affiliation',
    [
      [
        1165,
        1135,
        'Erbaf; figlio di Ripley, insegnante della Scuola del Tricheco',
        'Elbaph; son of Ripley, a teacher at the Walrus School',
      ],
    ],
  ],
  [
    'gunko',
    'affiliation',
    [
      [1166, null, 'Cavalieri divini', 'Knights of God'],
      [
        null,
        1137,
        'Cavalieri divini; Nobili Mondiali',
        'Knights of God; World Nobles',
      ],
      [
        null,
        1160,
        'Cavalieri divini; Nobili Mondiali; un tempo Devota Lama Divina',
        'Knights of God; World Nobles; once a Devoted Blade of God',
      ],
    ],
  ],
  [
    'harald',
    'affiliation',
    [
      [1167, 1137, 'Famiglia reale di Erbaf, re', 'Elbaph royal family, king'],
      [
        null,
        1167,
        'Famiglia reale di Erbaf, re; un tempo Devota Lama Divina',
        'Elbaph royal family, king; once a Devoted Blade of God',
      ],
      [
        null,
        1168,
        'Famiglia reale di Erbaf, re; un tempo Devota Lama Divina, poi Cavaliere divino',
        'Elbaph royal family, king; once a Devoted Blade of God, then a Knight of God',
      ],
    ],
  ],
  [
    'figarland-shamrock',
    'affiliation',
    [
      [
        1167,
        null,
        'Cavalieri divini, comandante; Nobili Mondiali; Famiglia Figarland',
        'Knights of God, commander; World Nobles; Figarland family',
      ],
      [
        null,
        1137,
        'Cavalieri divini, comandante; Nobili Mondiali',
        'Knights of God, commander; World Nobles',
      ],
      [
        null,
        1138,
        'Cavalieri divini, comandante; Nobili Mondiali; Famiglia Figarland',
        'Knights of God, commander; World Nobles; Figarland family',
      ],
    ],
  ],
  [
    'scopper-gaban',
    'affiliation',
    [[1169, 1139, 'Pirati di Roger, ex', 'Roger Pirates, former']],
  ],
  [
    'shepherd-sommers',
    'affiliation',
    [
      [1170, null, 'Cavalieri divini', 'Knights of God'],
      [
        null,
        1143,
        'Cavalieri divini; Nobili Mondiali',
        'Knights of God; World Nobles',
      ],
    ],
  ],
  [
    'rimoshifu-killingham',
    'affiliation',
    [
      [1170, null, 'Cavalieri divini', 'Knights of God'],
      [
        null,
        1143,
        'Cavalieri divini; Nobili Mondiali',
        'Knights of God; World Nobles',
      ],
    ],
  ],
  [
    'kiba',
    'affiliation',
    [
      [
        1172,
        1142,
        'Scuola del Tricheco, preside; un tempo dei Pirati Giganti Guerrieri',
        'Walrus School, principal; once of the Giant Warrior Pirates',
      ],
    ],
  ],
  [
    'wolf-elbaph',
    'affiliation',
    [
      [
        1172,
        1142,
        'Scuola del Tricheco, insegnante di ginnastica',
        'Walrus School, gym teacher',
      ],
    ],
  ],
  [
    'blade',
    'affiliation',
    [
      [
        1172,
        1142,
        'Scuola del Tricheco, insegnante di matematica',
        'Walrus School, maths teacher',
      ],
    ],
  ],
  [
    'ange',
    'role',
    [
      [
        1164,
        1134,
        'Insegnante di lingue della Scuola del Tricheco',
        'Walrus School language teacher',
      ],
    ],
  ],
  [
    'ripley',
    'role',
    [
      [
        1164,
        1134,
        'Insegnante di biologia della Scuola del Tricheco',
        'Walrus School biology teacher',
      ],
    ],
  ],
  [
    'colon',
    'role',
    [
      [
        1165,
        1135,
        'Ragazzo mezzo gigante di Erbaf',
        'Half-giant boy of Elbaph',
      ],
    ],
  ],
  [
    'kiba',
    'role',
    [
      [
        1172,
        1142,
        'Preside della Scuola del Tricheco',
        'Walrus School principal',
      ],
    ],
  ],
  [
    'wolf-elbaph',
    'role',
    [
      [
        1172,
        1142,
        'Insegnante di ginnastica della Scuola del Tricheco',
        'Walrus School gym teacher',
      ],
    ],
  ],
  [
    'blade',
    'role',
    [
      [
        1172,
        1142,
        'Insegnante di matematica della Scuola del Tricheco',
        'Walrus School maths teacher',
      ],
    ],
  ],
  [
    'scopper-gaban',
    'epithet',
    [[1169, 1139, 'Divora Montagne', 'Mountain-Eater']],
  ],
]

/** What this saga's groups say, and the summaries corrected, whole. */
const SUMMARIES = [
  [
    'elbaph-royal-family',
    'La famiglia dei re di Erbaf. Al suo interno si tramanda un frutto del diavolo leggendario.',
    'The family of Elbaph’s kings. A legendary devil fruit is handed down in it.',
  ],
  [
    'walrus-school',
    'Una scuola per piccoli giganti a Erbaf. Ci lavorano Sauro e Ange, e Ripley insegna biologia.',
    'A school for young giants on Elbaph. Saul and Ange work there, and Ripley teaches biology.',
  ],
  [
    'figarland-family',
    'Una famiglia di Nobili Mondiali. Garling è uno dei Cinque Astri di Saggezza, e suo figlio Shamrock comanda i Cavalieri divini.',
    'A family of World Nobles. Garling sits among the Five Elders, and his son Shamrock commands the Knights of God.',
  ],
  [
    'davy-family',
    'I discendenti del pirata Davy Jones. Il Governo Mondiale cerca da tempo di nascondere che esistono.',
    'The descendants of the pirate Davy Jones. The World Government has long tried to hide that they exist.',
  ],
  [
    'ange',
    'Una giovane insegnante della Scuola del Tricheco, una pila di libri tra le braccia, assistente di Sauro, che insegna le lingue e tiene la biblioteca.',
    'A young teacher at the Walrus School, books stacked in her arms, Saul’s assistant, who teaches languages and keeps the library.',
  ],
  [
    'ripley',
    'Una gigante che insegna biologia alla Scuola del Tricheco, una delle guerriere dell’ultima generazione di Erbaf, che spiega alla ciurma come il defunto re ha cambiato i giganti.',
    'A giantess teaching biology at the Walrus School, one of Elbaph’s last generation of warriors, who tells the crew how the late king changed the giants.',
  ],
  [
    'colon',
    'Un ragazzo mezzo gigante che attacca briga mentre gli altri bambini rifiutano la violenza e vuole a tutti i costi diventare un guerriero.',
    'A half-giant boy who picks fights while the other children shun violence and wants more than anything to become a warrior.',
  ],
  [
    'scopper-gaban',
    'Un vecchio umano con due asce, che su Erbaf si faceva chiamare Mr. Ya e si rivela Scopper Gabin, il Braccio Sinistro del Re dei Pirati.',
    'An old human with two axes, who went by Mr. Ya on Elbaph and turns out to be Scopper Gaban, the Left Hand of the Pirate King.',
  ],
  [
    'shepherd-sommers',
    'Un Cavaliere divino evocato su Erbaf ancora in mutande, che si lamenta della fame a Marijoa e chiede se Shamrock è venuto per la tomba di Harald.',
    'A Knight of God summoned to Elbaph still in his underwear, grumbling about Mary Geoise going hungry and asking if Shamrock came for Harald’s grave.',
  ],
  [
    'kiba',
    'Il preside della Scuola del Tricheco, un vecchio gigante che un tempo navigava con i Pirati Giganti Guerrieri e oggi veglia sui bambini del villaggio.',
    'The principal of the Walrus School, an old giant who once sailed with the Giant Warrior Pirates and now watches over the village children.',
  ],
  [
    'wolf-elbaph',
    'L’insegnante di ginnastica della Scuola del Tricheco, un gigante robusto che viene trovato gravemente ferito e chiede prima di tutto dei bambini.',
    'The Walrus School’s gym teacher, a sturdy giant who is found badly hurt and asks first about the children.',
  ],
  [
    'blade',
    'L’insegnante di matematica della Scuola del Tricheco, il gigante che corre in sala professori ad avvertire che un serpente del Mondo Sotterraneo è arrivato alla scuola.',
    'The Walrus School’s maths teacher, the giant who runs into the staff room to warn that a serpent from the Underworld has reached the school.',
  ],
] as const

/** The logs corrected, whole. */
const LOGS = [
  [
    'ange',
    'Alla Scuola del Tricheco fa da assistente a Sauro, e tra una lezione e l’altra insegna le lingue ai bambini del villaggio. È lei che corre a gridare che Sauro è crollato, ed era d’accordo con lui fin dall’inizio per lo scherzo. Poi si offre di guidare la ciurma per il villaggio.',
    'At the Walrus School she assists Saul, and between lessons she teaches languages to the village children. She is the one who runs shouting that Saul has collapsed, and she was in on his prank from the start. Then she offers to show the crew around the village.',
  ],
  [
    'ripley',
    'Insegna biologia alla Scuola del Tricheco, e la ciurma la incontra standole in piedi sopra senza accorgersene. Racconta che le leggende sui giganti pirati hanno cent’anni, e che il defunto re voleva un’Erbaf che commerciasse invece di saccheggiare. È dell’ultima generazione di guerrieri, e la trasformazione di Rufy le ricorda un eroe delle vecchie storie.',
    'She teaches biology at the Walrus School, and the Straw Hats meet her while standing on her without realising. She tells them the tales of fearsome giant pirates are a century old, and that the late king wanted Elbaph to trade rather than plunder. She is of the last generation of warriors, and Luffy’s transformation reminds her of a hero from the old stories.',
  ],
  [
    'colon',
    'È mezzo gigante, più rissoso di tutti gli altri bambini, e alla Scuola del Tricheco lo conoscono come il teppista. Colpisce Rufy in testa con una spada di legno, che si spezza, ed è entusiasta quando Rufy risponde con un pugno nel terreno; sua madre Ripley lo sgrida ma loda il colpo, e suo padre è un ex pirata umano. Vuole diventare un guerriero di Erbaf, e non gli importa quanti pugni deve prendere per arrivarci.',
    'He is half giant, quicker to fight than any of the other children, and at the Walrus School he is known as the delinquent. He swings a wooden sword at Luffy’s head, which snaps, and is thrilled when Luffy answers with a punch into the ground; his mother Ripley scolds him but praises the strike, and his father is a human former pirate. He wants to become a warrior of Elbaph, and does not care how many punches it takes.',
  ],
  [
    'scopper-gaban',
    'Su Erbaf viveva da anni come Mr. Ya, un vecchio umano con due asce, ex pirata, che i giganti chiamavano con rispetto Ya-san. Poi si rivela Scopper Gabin, il Divora Montagne, il Braccio Sinistro del Re dei Pirati, che navigò con Roger fino alla fine. È il marito di Ripley e il padre di Collon.',
    'For years he lived on Elbaph as Mr. Ya, an old human with two axes, a former pirate the giants respectfully called Ya-san. Then he is revealed as Scopper Gaban, the Mountain-Eater, the Left Hand of the Pirate King, who sailed with Roger to the end. He is Ripley’s husband and Colon’s father.',
  ],
  [
    'kiba',
    'È il preside della Scuola del Tricheco, un vecchio gigante che un tempo navigava con i Pirati Giganti Guerrieri e che ora bada ai bambini. I bambini hanno sentito dire che un tempo era un guerriero, ed è vero. Quando un serpente gigante devasta la scuola lo carica col martello e fa suonare il corno in tutto il paese.',
    'He is the principal of the Walrus School, an old giant who once sailed with the Giant Warrior Pirates and now looks after the children. The children have heard that he was once a warrior, and it is true. When a giant serpent tears into the school he charges it with his hammer and has the horn sounded across the country.',
  ],
  [
    'wolf-elbaph',
    'Alla Scuola del Tricheco insegna ginnastica. Dopo che un serpente gigante attacca la scuola lo trovano gravemente ferito, e quando gli chiedono cosa sia successo parla solo degli alunni. È lui ad avvertire Sauro di non toccare i bambini che camminano nel sonno verso la spiaggia.',
    'At the Walrus School he teaches gym. After a giant serpent attacks the school he is found badly hurt, and when asked what happened he talks only about the pupils. It is he who warns Saul not to touch the children sleepwalking toward the beach.',
  ],
  [
    'blade',
    'Insegna matematica alla Scuola del Tricheco, insieme agli altri insegnanti che la ciurma conosce tra i rami dell’albero. È lui a dare l’allarme in sala professori: un serpente gigante, che dovrebbe vivere nel Mondo Sotterraneo, sta distruggendo la scuola. I colleghi si chiedono chi proteggerà i bambini mentre si chiamano i capi.',
    'He teaches maths at the Walrus School, alongside the other teachers the crew meets among the tree’s branches. He is the one who raises the alarm in the staff room: a giant serpent that should live in the Underworld is tearing the school apart. His colleagues ask who will protect the children while the chiefs are called.',
  ],
] as const

/**
 * Stories and an epithet corrected: what they say now, and the Italian name
 * they no longer use. Their English never changed.
 */
const CORRECTED = [
  ['jaguar-d-saul', 'attacca la Scuola del Tricheco', 'Scuola Walrus'],
  ['scopper-gaban', 'il Braccio Sinistro del Re dei Pirati', 'Mano Sinistra'],
  ['scopper-gaban', 'il Divora Montagne', 'Mangiamontagne'],
  ['jaygarcia-saturn', 'nominano Harald Devota Lama Divina', 'Lama Devota'],
] as const

/** Words neither language of a text may use again. */
const DROPPED = [
  [
    'colon',
    /classmate|pupil|delinquent, who|compagn|alunn|il teppista della/iu,
  ],
  ['shepherd-sommers', /Celestial Dragon|Drago Celeste/iu],
  ['elbaph-royal-family', /reign|regna/iu],
] as const

/**
 * The groups the live album files a fruit under for a chapter reader, before
 * its eater's tie opens and inside it: the present crew never goes.
 */
const ALBUM: {
  chapter: number
  closes?: number
  fruit: string
  gains: Faction
  keeps: Faction[]
}[] = [
  {
    fruit: 'soul-soul-fruit',
    keeps: ['big-mom-pirates', 'independent'],
    gains: 'rocks-pirates',
    chapter: 1156,
    closes: 1165,
  },
  {
    fruit: 'cook-cook-fruit',
    keeps: ['big-mom-pirates'],
    gains: 'rocks-pirates',
    chapter: 1156,
    closes: 1165,
  },
  {
    fruit: 'fish-fish-fruit-mythical-model-azure-dragon',
    keeps: ['beasts-pirates'],
    gains: 'rocks-pirates',
    chapter: 1156,
    closes: 1165,
  },
  {
    fruit: 'dark-dark-fruit',
    keeps: ['blackbeard-pirates', 'emperors'],
    gains: 'davy-family',
    chapter: 1159,
  },
  {
    fruit: 'tremor-tremor-fruit',
    keeps: [
      'blackbeard-pirates',
      'emperors',
      'rocks-pirates',
      'whitebeard-pirates',
    ],
    gains: 'davy-family',
    chapter: 1159,
  },
  {
    fruit: 'arrow-arrow-fruit',
    keeps: ['knights-of-god'],
    gains: 'world-nobles',
    chapter: 1137,
  },
  {
    fruit: 'thorn-thorn-fruit',
    keeps: ['knights-of-god'],
    gains: 'world-nobles',
    chapter: 1143,
  },
  {
    fruit: 'dragon-dragon-fruit-mythical-model-kirin',
    keeps: ['knights-of-god'],
    gains: 'world-nobles',
    chapter: 1143,
  },
]

/** The groups the album files a fruit under, in alphabetical order. */
function albumOf(fruit: string, unit: FactionUnit, count: number): string[] {
  return fruitAlbum(readerOf(archive, unit, count))
    .factions.filter(({ open }) => open.some(({ id }) => id === fruit))
    .map(({ faction }) => String(faction))
    .toSorted((a, b) => a.localeCompare(b))
}

/** Ties, one step below the scene that tells them, on the owner's own lines. */
const HIDDEN: Hidden[] = [
  ['shanks', 1168, 1138, /Figarland/iu],
  ['shanks', null, 1167, /Devoted Blade|Devota Lama/iu],
  ['figarland-garling', 1167, 1138, /Figarland/iu],
  ['figarland-shamrock', null, 1138, /Figarland/iu],
  ['gunko', 1167, 1137, /Manmayer/iu],
  ['hajrudin', 1160, 1130, /King of Elbaph|re di Erbaf|royal family/iu],
  ['hajrudin', 1167, 1137, /queen|regina/iu],
  ['harald', null, 1167, /Devoted Blade|Devota Lama/iu],
  ['harald', null, 1168, /Knight|Cavalier/iu],
  ['gunko', null, 1160, /Devoted Blade|Devota Lama/iu],
  ['jaguar-d-saul', 1163, 1133, /history teacher|insegnante di storia/iu],
  ['nyon', null, 1096, /Rocks/iu],
  ['nyon', null, 1156, /captain|capitana/iu],
  ['streusen', null, 1096, /Rocks/iu],
  ['bakkin', 1105, 1073, /Rocks/iu],
  ['shakky', 1088, 1059, /Kuja/iu],
  ['monkey-d-dragon', 1131, 1097, /Marine|Marina/iu],
  ['rocks-d-xebec', null, 1159, /Davy/iu],
  ['marshall-d-teach', null, 1159, /Davy/iu],
]

const ROYALS = ['loki', 'harald', 'hajrudin', 'jarul']

/**
 * What nobody's page may hint at one step below its scene: facts, summary,
 * log, stories and relationship cards, in both languages. Someone's page must
 * say it at the gate, or the words are the wrong ones.
 */
const UNTOLD: {
  chapter: number
  episode: null | number
  on: string[]
  said: RegExp
  what: string
}[] = [
  {
    what: 'the twins',
    on: ['shanks', 'figarland-shamrock', 'figarland-garling'],
    episode: 1168,
    chapter: 1138,
    said: /twin|gemell/iu,
  },
  {
    what: 'the Figarland family',
    on: ['shanks', 'figarland-shamrock', 'figarland-garling', 'gunko'],
    episode: 1167,
    chapter: 1138,
    said: /Figarland family|Famiglia Figarland/iu,
  },
  {
    what: 'whose sons Loki and Hajrudin are',
    on: ['hajrudin', 'jarul'],
    episode: 1160,
    chapter: 1130,
    said: /King of Elbaph|re di Erbaf|Harald|Loki/iu,
  },
  {
    what: 'what Harald did for the Government',
    on: [...ROYALS, 'figarland-garling', 'topman-warcury', 'im'],
    episode: null,
    chapter: 1167,
    said: /Devoted Blade|Devota Lama|Covenant/iu,
  },
  {
    what: 'Loki’s denial',
    on: ROYALS,
    episode: 1173,
    chapter: 1143,
    said: /denies|nega di|intended to|voleva uccider/iu,
  },
  {
    what: 'Im’s hold on Gunko',
    on: ['im', 'gunko', 'brook', 'colon'],
    episode: 1179,
    chapter: 1149,
    said: /takes control|possess|prende il controllo|possiede/iu,
  },
  {
    what: 'whom Stussy was cloned from',
    on: ['stussy', 'edward-weevil', 'marco'],
    episode: 1105,
    chapter: 1073,
    said: /Buckingham|\bclone of\b|clone d[ei]/iu,
  },
  {
    what: 'Miss Buckin’s old crew and her clone',
    on: ['bakkin'],
    episode: 1105,
    chapter: 1073,
    said: /Rocks|Stussy|MADS|clon/iu,
  },
  {
    what: 'whose son Teach is',
    on: ['rocks-d-xebec', 'marshall-d-teach'],
    episode: null,
    chapter: 1154,
    said: /Teach’s father|padre di Teach/iu,
  },
  {
    what: 'the Davy family',
    on: ['rocks-d-xebec', 'marshall-d-teach', 'harald', 'im'],
    episode: null,
    chapter: 1159,
    said: /Davy/iu,
  },
]

const UNTOLD_CASES = UNTOLD.flatMap(({ chapter, episode, ...row }) => [
  ...(episode === null ?
    []
  : [{ ...row, gate: episode, unit: 'episode' as const }]),
  { ...row, gate: chapter, unit: 'chapter' as const },
])

describe('the affiliations and roles of the characters Elbaph’s groups touch', () => {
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

  it('call the school, the Blade and Gaban by the Italian names alone', () => {
    expect(JSON.stringify(archive)).not.toMatch(
      /Scuola Walrus|Lam[ae] Devot|Mangiamontagne|Mano Sinistra del Re|Pirati Guerrieri Giganti/iu,
    )
  })

  it.each(SUMMARIES)('say what %s is', (id, italian, english) => {
    const { summary } = recordIn(archive, id)

    expect(summary).toStrictEqual({ en: english, it: italian })
  })

  it.each(LOGS)('log %s whole', (id, italian, english) => {
    expect(archive.dossierOf(recordIn(archive, id))?.log).toStrictEqual({
      en: english,
      it: italian,
    })
  })

  it.each(DROPPED)('write no more of %s in the old words', (id, old) => {
    expect(textsOf(id)).not.toMatch(old)
  })

  it.each(ALBUM)(
    'file $fruit under $gains too, beside its eater’s own crew',
    ({ chapter, closes, fruit, gains, keeps }) => {
      const inside = [...keeps, gains].toSorted((a, b) => a.localeCompare(b))
      const last = closes === undefined ? END.chapter : closes - 1

      expect(albumOf(fruit, 'chapter', chapter - 1)).not.toContain(gains)
      expect(albumOf(fruit, 'chapter', chapter)).toStrictEqual(inside)
      expect(albumOf(fruit, 'chapter', last)).toStrictEqual(inside)
      expect(albumOf(fruit, 'chapter', last + 1).includes(gains)).toBe(
        closes === undefined,
      )
      // No episode adapts any of it.
      expect(albumOf(fruit, 'episode', END.episode)).not.toContain(gains)
    },
  )

  it.each(hiddenCases(HIDDEN))(
    'keep $said out of $id’s lines and groups until $unit $gate',
    ({ gate, id, said, unit }) => {
      expect(linesOf(id, unit, gate - 1)).not.toMatch(said)
      expect(linesOf(id, unit, gate)).toMatch(said)
    },
  )

  it.each(UNTOLD_CASES)(
    'hint at $what on no page before $unit $gate',
    ({ gate, on, said, unit }) => {
      const saying = (count: number): string[] =>
        on.filter((id) => said.test(pageText(id, unit, count)))

      expect(saying(gate - 1)).toStrictEqual([])
      expect(saying(gate)).not.toStrictEqual([])
    },
  )

  // The owner's ruling on #1554: a status stops where the anime does, at chapter
  // 1150. Chapters 1151 and 1171 free Gaban and Loki; #1700 waits for them.
  it.each([
    { id: 'loki', is: 'imprisoned' },
    { id: 'scopper-gaban', is: 'presumed-dead' },
  ])(
    'leave $id $is in both media until an episode tells more',
    ({ id, is }) => {
      expect(
        FACTION_UNITS.map((unit) =>
          archive.latestOf(
            readerOf(archive, unit, END[unit]),
            recordIn(archive, id),
            'status',
          ),
        ),
      ).toStrictEqual([is, is])
    },
  )

  // Each opens in several groups at once: the last to open covers them alone,
  // and none does while that one is closed itself.
  it.each([
    {
      id: 'figarland-shamrock',
      on: { episode: null, chapter: 'knights-of-god' },
      off: ['world-nobles', 'figarland-family'],
      at: { episode: 1167, chapter: 1137 },
    },
    {
      id: 'gunko',
      on: { episode: 'knights-of-god', chapter: 'knights-of-god' },
      off: ['world-nobles'],
      at: { episode: 1166, chapter: 1137 },
    },
    {
      id: 'road',
      on: { episode: null, chapter: 'new-giant-warrior-pirates' },
      off: ['straw-hat-grand-fleet'],
      at: { episode: 1159, chapter: 1129 },
    },
  ])('cover $id on one page at most, never on $off', ({ at, id, off, on }) => {
    for (const unit of FACTION_UNITS) {
      const before = bookmarkAt(unit, at[unit] - 1)
      const covering = [...off, 'knights-of-god', 'new-giant-warrior-pirates']

      expect(
        covering.filter((group) =>
          coveredOn(archive, group, before).includes(id),
        ),
      ).toStrictEqual([on[unit]].filter((group) => group !== null))
    }
  })

  // A tile under fog on a page already open says there is someone to meet.
  it.each([
    { group: 'figarland-family', id: 'shanks', unit: 'chapter', count: 1138 },
    {
      group: 'davy-family',
      id: 'marshall-d-teach',
      unit: 'chapter',
      count: 1159,
    },
    {
      group: 'elbaph-royal-family',
      id: 'harald',
      unit: 'episode',
      count: 1160,
    },
  ])('open $group with nobody but the told', ({ count, group, id, unit }) => {
    const covered = coveredOn(archive, group, bookmarkAt(unit, count))

    expect(covered).toStrictEqual(id === 'harald' ? [id] : [])
  })
})
