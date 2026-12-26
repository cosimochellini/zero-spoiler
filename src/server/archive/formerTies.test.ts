import { describe, expect, it } from 'vitest'

import {
  cardOn,
  END,
  lineAt,
  lineCases,
  type LineTimeline,
  type Turned,
  type TurnedCase,
  turnedCases,
} from '~/test/affiliationLines'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

/**
 * The ties #2008 and #2461 close, whole and in both languages: the lines of the alliance
 * of Wano and of Doflamingo's crew that no saga's own test holds, each from the
 * step before the first it changes, and the relationship cards that turn with
 * a tie.
 */

const LINES: LineTimeline[] = [
  [
    'roronoa-zoro',
    'affiliation',
    [
      [3, 6, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        772,
        820,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'nami',
    'affiliation',
    [
      [44, 95, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        772,
        820,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'usopp',
    'affiliation',
    [
      [323, 438, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        772,
        820,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'tony-tony-chopper',
    'affiliation',
    [
      [90, 152, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        772,
        820,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'nico-robin',
    'affiliation',
    [
      [
        130,
        null,
        'Pirati di Cappello di Paglia; un tempo vicepresidente di Baroque Works',
        'Straw Hat Pirates; once vice-president of Baroque Works',
      ],
      [
        240,
        340,
        'Ha lasciato i Pirati di Cappello di Paglia',
        'Left the Straw Hat Pirates',
      ],
      [
        275,
        392,
        'Ha lasciato i Pirati di Cappello di Paglia; un tempo studiosa di Ohara',
        'Left the Straw Hat Pirates; once a scholar of Ohara',
      ],
      [278, 398, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        772,
        820,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'franky',
    'affiliation',
    [
      [322, 437, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        772,
        820,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'brook',
    'affiliation',
    [
      [381, 489, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        772,
        820,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
    ],
  ],
  [
    'sanji',
    'affiliation',
    [
      [
        804,
        841,
        'Pirati di Cappello di Paglia; nato Vinsmoke, rinnegato dal padre',
        'Straw Hat Pirates; born a Vinsmoke, disowned by his father',
      ],
      [
        911,
        921,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai; nato Vinsmoke, rinnegato dal padre',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance; born a Vinsmoke, disowned by his father',
      ],
      [
        1083,
        1056,
        'Pirati di Cappello di Paglia; nato Vinsmoke, rinnegato dal padre',
        'Straw Hat Pirates; born a Vinsmoke, disowned by his father',
      ],
    ],
  ],
  [
    'trafalgar-law',
    'affiliation',
    [
      [
        706,
        767,
        'Ex membro della Flotta dei Sette; Pirati Heart; da bambino è scappato dai Pirati di Donquijote',
        'Former Warlord; Heart Pirates; as a boy he got away from the Donquixote Pirates',
      ],
      [
        772,
        820,
        'Ex membro della Flotta dei Sette; Pirati Heart; Alleanza ninja-pirati-visoni-samurai; da bambino è scappato dai Pirati di Donquijote',
        'Former Warlord; Heart Pirates; Ninja-Pirate-Mink-Samurai Alliance; as a boy he got away from the Donquixote Pirates',
      ],
      [
        1083,
        1056,
        'Ex membro della Flotta dei Sette; Pirati Heart; da bambino è scappato dai Pirati di Donquijote',
        'Former Warlord; Heart Pirates; as a boy he got away from the Donquixote Pirates',
      ],
    ],
  ],
  [
    'bepo',
    'affiliation',
    [
      [392, 498, 'Pirati Heart, membro', 'Heart Pirates, member'],
      [
        772,
        820,
        'Pirati Heart, membro; Alleanza ninja-pirati-visoni-samurai',
        'Heart Pirates, member; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati Heart, membro', 'Heart Pirates, member'],
    ],
  ],
  [
    'jean-bart',
    'affiliation',
    [
      [399, 505, 'Pirati Heart, membro', 'Heart Pirates, member'],
      [
        772,
        820,
        'Pirati Heart, membro; Alleanza ninja-pirati-visoni-samurai',
        'Heart Pirates, member; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Pirati Heart, membro', 'Heart Pirates, member'],
    ],
  ],
  [
    'marco',
    'affiliation',
    [
      [
        890,
        909,
        'Medico dell’isola natale di Barbabianca',
        'Doctor on Whitebeard’s home island',
      ],
      [
        992,
        984,
        'Medico dell’isola natale di Barbabianca; Alleanza ninja-pirati-visoni-samurai',
        'Doctor on Whitebeard’s home island; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Medico dell’isola natale di Barbabianca',
        'Doctor on Whitebeard’s home island',
      ],
    ],
  ],
  [
    'x-drake',
    'affiliation',
    [
      [
        401,
        508,
        'Pirati di Drake, capitano, ex contrammiraglio della Marina',
        'Drake Pirates, captain, former Marine rear admiral',
      ],
      [
        706,
        767,
        'Pirati di Drake, capitano, ex contrammiraglio della Marina; un tempo nei Pirati Barrels',
        'Drake Pirates, captain, former Marine rear admiral; once of the Barrels Pirates',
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
      [
        1002,
        991,
        'Marina, capitano dello SWORD; Alleanza ninja-pirati-visoni-samurai',
        'Marines, SWORD captain; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [1083, 1056, 'Marina, capitano dello SWORD', 'Marines, SWORD captain'],
    ],
  ],
  [
    'tama',
    'affiliation',
    [
      [
        894,
        912,
        'Kuri, Paese di Wano, bambina del villaggio di Amigasa',
        'Kuri, Wano, a child of Amigasa Village',
      ],
      [
        1019,
        1004,
        'Kuri, Paese di Wano, bambina del villaggio di Amigasa; Alleanza ninja-pirati-visoni-samurai',
        'Kuri, Wano, a child of Amigasa Village; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Servitori dei Kozuki, allieva',
        'Kozuki retainers, apprentice',
      ],
    ],
  ],
  [
    'yamato',
    'affiliation',
    [
      [
        1007,
        994,
        'Alleanza ninja-pirati-visoni-samurai',
        'Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Nessuna: un tempo nell’Alleanza ninja-pirati-visoni-samurai',
        'None: once of the Ninja-Pirate-Mink-Samurai Alliance',
      ],
    ],
  ],
  [
    'buffalo',
    'affiliation',
    [
      [
        618,
        null,
        'Pirati di Donquijote, combattente',
        'Donquixote Pirates, combatant',
      ],
      [
        736,
        793,
        'Un tempo dei Pirati di Donquijote, in arresto',
        'Once of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'trebol',
    'affiliation',
    [
      [
        652,
        722,
        'Pirati di Donquijote, ufficiale supremo',
        'Donquixote Pirates, elite officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale supremo dei Pirati di Donquijote, in arresto',
        'Once an elite officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'pica',
    'affiliation',
    [
      [
        652,
        722,
        'Pirati di Donquijote, ufficiale supremo',
        'Donquixote Pirates, elite officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale supremo dei Pirati di Donquijote, in arresto',
        'Once an elite officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'diamante',
    'affiliation',
    [
      [
        652,
        722,
        'Pirati di Donquijote, ufficiale supremo; eroe del colosseo',
        'Donquixote Pirates, elite officer; colosseum hero',
      ],
      [
        736,
        793,
        'Un tempo ufficiale supremo dei Pirati di Donquijote, in arresto',
        'Once an elite officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'sugar',
    'affiliation',
    [
      [
        664,
        732,
        'Pirati di Donquijote, ufficiale dell’Armata Trebol',
        'Donquixote Pirates, Trebol Army officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
        'Once an officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'jora',
    'affiliation',
    [
      [
        664,
        732,
        'Pirati di Donquijote, ufficiale dell’Armata Trebol',
        'Donquixote Pirates, Trebol Army officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
        'Once an officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'senor-pink',
    'affiliation',
    [
      [
        664,
        732,
        'Pirati di Donquijote, ufficiale dell’Armata Diamante',
        'Donquixote Pirates, Diamante Army officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
        'Once an officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'machvise',
    'affiliation',
    [
      [
        664,
        732,
        'Pirati di Donquijote, ufficiale dell’Armata Diamante',
        'Donquixote Pirates, Diamante Army officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
        'Once an officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'gladius',
    'affiliation',
    [
      [
        664,
        732,
        'Pirati di Donquijote, ufficiale dell’Armata Pica',
        'Donquixote Pirates, Pica Army officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
        'Once an officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
]

/** Each card, in English and Italian, before the tie ends and from there. */
const CARDS: Turned[] = [
  [
    'bellamy',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain who manipulates him. Doflamingo uses Bellamy as a shield and forces him to attack Luffy.',
      'Capitano che lo manipola. Do Flamingo usa Bellamy come scudo e lo costringe ad attaccare Rufy.',
    ],
    [
      'Former captain who used him. Doflamingo turned Bellamy into a shield and an unwilling attacker despite Bellamy’s loyalty.',
      'Ex capitano che lo ha usato. Do Flamingo ha usato Bellamy come scudo e lo ha costretto ad attaccare nonostante la sua lealtà.',
    ],
  ],
  [
    'donquixote-doflamingo',
    'trebol',
    736,
    793,
    [
      'Longstanding officer. Trebol gives the young Doflamingo a pistol and a Devil Fruit and helps him build his power.',
      'Ufficiale di lunga data. Trebol dà al giovane Do Flamingo una pistola e un frutto del diavolo e lo aiuta a costruire il suo potere.',
    ],
    [
      'Former officer. Trebol gave the young Doflamingo a pistol and a Devil Fruit and helped him build his power.',
      'Ex ufficiale. Trebol ha dato al giovane Do Flamingo una pistola e un frutto del diavolo e lo ha aiutato a costruire il suo potere.',
    ],
  ],
  [
    'gedatsu',
    'enel',
    172,
    263,
    [
      'Ruler he serves. Gedatsu serves Enel and fights the intruders on Upper Yard.',
      'Governante che serve. Gedatsu serve Ener e combatte gli intrusi a Upper Yard.',
    ],
    [
      'Ruler he served. Gedatsu served Enel and fought the intruders on Upper Yard.',
      'Governante che serviva. Gedatsu serviva Ener e ha combattuto gli intrusi a Upper Yard.',
    ],
  ],
  [
    'trafalgar-law',
    'monkey-d-luffy',
    1083,
    1056,
    [
      'Alliance partner. Law forms an alliance with Luffy on Punk Hazard to bring down an Emperor.',
      'Alleato. Law stringe un’alleanza con Rufy a Punk Hazard per abbattere un imperatore.',
    ],
    [
      'Former alliance partner. After the victory in Wano, Law and Luffy end their alliance and take separate routes.',
      'Ex alleato. Dopo la vittoria a Wano, Law e Rufy sciolgono l’alleanza e prendono rotte diverse.',
    ],
  ],
  [
    'kinemon',
    'monkey-d-luffy',
    1083,
    1056,
    [
      'Ally. Kin’emon asks Luffy to help defeat Kaido and free Wano.',
      'Alleato. Kin’emon chiede a Rufy di aiutarlo a sconfiggere Kaido e liberare Wano.',
    ],
    [
      'Ally. Kin’emon asked Luffy to help defeat Kaido and free Wano.',
      'Alleato. Kin’emon ha chiesto a Rufy di aiutarlo a sconfiggere Kaido e liberare Wano.',
    ],
  ],
  [
    'baby-5',
    'donquixote-doflamingo',
    710,
    771,
    [
      'Captain. Baby 5 attacks Doflamingo but still accepts his orders.',
      'Capitano. Baby 5 attacca Do Flamingo ma continua ad accettare i suoi ordini.',
    ],
    [
      'Former captain. Baby 5 attacked Doflamingo but went on accepting his orders.',
      'Ex capitano. Baby 5 ha attaccato Do Flamingo ma ha continuato ad accettare i suoi ordini.',
    ],
  ],
  [
    'baby-5',
    'buffalo',
    710,
    771,
    [
      'Mission partner. Baby 5 travels and fights alongside Buffalo on Punk Hazard.',
      'Compagno di missione. Baby 5 viaggia e combatte con Buffalo a Punk Hazard.',
    ],
    [
      'Former mission partner. Baby 5 travelled and fought alongside Buffalo on Punk Hazard.',
      'Ex compagno di missione. Baby 5 ha viaggiato e combattuto con Buffalo a Punk Hazard.',
    ],
  ],
  [
    'baby-5',
    'lao-g',
    710,
    771,
    [],
    [
      'Former crewmate who exploited her. Lao G treated Baby 5’s willingness to obey as something useful to the crew.',
      'Ex compagno che la sfruttava. Lao G considerava la disponibilità di Baby 5 a obbedire una comodità per la ciurma.',
    ],
  ],
  [
    'momonosuke',
    'monkey-d-luffy',
    1083,
    1056,
    [
      'Ally. Momonosuke asks Luffy to help him defeat Kaido and avenge his family.',
      'Alleato. Momonosuke chiede a Rufy di aiutarlo a sconfiggere Kaido e vendicare la sua famiglia.',
    ],
    [
      'Ally. Momonosuke asked Luffy to help him defeat Kaido and avenge his family.',
      'Alleato. Momonosuke ha chiesto a Rufy di aiutarlo a sconfiggere Kaido e vendicare la sua famiglia.',
    ],
  ],
  [
    'buffalo',
    'baby-5',
    710,
    771,
    [
      'Mission partner. Buffalo carries Baby 5 to Punk Hazard and fights alongside her.',
      'Compagna di missione. Buffalo porta Baby 5 a Punk Hazard e combatte al suo fianco.',
    ],
    [
      'Former mission partner. Buffalo carried Baby 5 to Punk Hazard and fought alongside her.',
      'Ex compagna di missione. Buffalo ha portato Baby 5 a Punk Hazard e ha combattuto al suo fianco.',
    ],
  ],
  [
    'buffalo',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Buffalo goes to Punk Hazard on Doflamingo’s orders.',
      'Capitano. Buffalo va a Punk Hazard su ordine di Do Flamingo.',
    ],
    [
      'Former captain. Buffalo went to Punk Hazard on Doflamingo’s orders.',
      'Ex capitano. Buffalo è andato a Punk Hazard su ordine di Do Flamingo.',
    ],
  ],
  [
    'trebol',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain he helped empower. Trebol gives the young Doflamingo a Devil Fruit and a pistol to pursue his ambitions.',
      'Capitano a cui ha dato potere. Trebol dà al giovane Do Flamingo un Frutto del Diavolo e una pistola per realizzare le sue ambizioni.',
    ],
    [
      'Former captain. Trebol gave the young Doflamingo a Devil Fruit and a pistol to pursue his ambitions.',
      'Ex capitano. Trebol ha dato al giovane Do Flamingo un Frutto del Diavolo e una pistola per realizzare le sue ambizioni.',
    ],
  ],
  [
    'trebol',
    'sugar',
    736,
    793,
    [
      'Person he guards. Trebol guards Sugar because her power sustains the family’s control over Dressrosa.',
      'Persona che protegge. Trebol protegge Sugar perché il suo potere sostiene il controllo della famiglia su Dressrosa.',
    ],
    [
      'Person he guarded. Trebol guarded Sugar because her power sustained the family’s control over Dressrosa.',
      'Persona che proteggeva. Trebol proteggeva Sugar perché il suo potere sosteneva il controllo della famiglia su Dressrosa.',
    ],
  ],
  [
    'diamante',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Doflamingo trusts Diamante to guard the tournament’s prize.',
      'Capitano. Do Flamingo affida a Diamante la custodia del premio del torneo.',
    ],
    [
      'Former captain. Doflamingo trusted Diamante to guard the tournament’s prize.',
      'Ex capitano. Do Flamingo ha affidato a Diamante la custodia del premio del torneo.',
    ],
  ],
  [
    'senor-pink',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Señor Pink serves Doflamingo as an officer of his crew.',
      'Capitano. Senor Pink serve Do Flamingo come ufficiale della sua ciurma.',
    ],
    [
      'Former captain. Señor Pink served Doflamingo as an officer of his crew.',
      'Ex capitano. Senor Pink serviva Do Flamingo come ufficiale della sua ciurma.',
    ],
  ],
  [
    'dellinger',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Dellinger fights for Doflamingo’s crew.',
      'Capitano. Dellinger combatte per la ciurma di Do Flamingo.',
    ],
    [
      'Former captain. Dellinger fought for Doflamingo’s crew.',
      'Ex capitano. Dellinger combatteva per la ciurma di Do Flamingo.',
    ],
  ],
  [
    'lao-g',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Lao G treats Doflamingo’s decisions as orders the family must follow.',
      'Capitano. Lao G considera le decisioni di Do Flamingo ordini che la famiglia deve seguire.',
    ],
    [
      'Former captain. Lao G treated Doflamingo’s decisions as orders the family had to follow.',
      'Ex capitano. Lao G considerava le decisioni di Do Flamingo ordini che la famiglia doveva seguire.',
    ],
  ],
  [
    'lao-g',
    'baby-5',
    710,
    771,
    [],
    [
      'Former crewmate he exploited. Lao G valued Baby 5 because she obeyed whatever the crew asked of her.',
      'Ex compagna che sfruttava. Lao G apprezzava Baby 5 perché obbediva a qualunque richiesta della ciurma.',
    ],
  ],
  [
    'machvise',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Machvise fights for Doflamingo’s crew.',
      'Capitano. Machvise combatte per la ciurma di Do Flamingo.',
    ],
    [
      'Former captain. Machvise fought for Doflamingo’s crew.',
      'Ex capitano. Machvise combatteva per la ciurma di Do Flamingo.',
    ],
  ],
  [
    'jora',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Jora serves Doflamingo and asks him not to give in when she is taken hostage.',
      'Capitano. Jora serve Do Flamingo e gli chiede di non cedere quando viene presa in ostaggio.',
    ],
    [
      'Former captain. Jora served Doflamingo and asked him not to give in when she was taken hostage.',
      'Ex capitano. Jora serviva Do Flamingo e gli ha chiesto di non cedere quando è stata presa in ostaggio.',
    ],
  ],
  [
    'pica',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Pica serves Doflamingo as one of his elite officers.',
      'Capitano. Pica serve Do Flamingo come uno dei suoi ufficiali supremi.',
    ],
    [
      'Former captain. Pica served Doflamingo as one of his elite officers.',
      'Ex capitano. Pica serviva Do Flamingo come uno dei suoi ufficiali supremi.',
    ],
  ],
  [
    'gladius',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Gladius serves Doflamingo and is furious when someone betrays him.',
      'Capitano. Gladius serve Do Flamingo e si infuria quando qualcuno lo tradisce.',
    ],
    [
      'Former captain. Gladius served Doflamingo and was furious when someone betrayed him.',
      'Ex capitano. Gladius serviva Do Flamingo e si infuriava quando qualcuno lo tradiva.',
    ],
  ],
  [
    'sugar',
    'donquixote-doflamingo',
    736,
    793,
    [
      'Captain. Sugar uses her power to sustain Doflamingo’s rule over Dressrosa.',
      'Capitano. Sugar usa il proprio potere per sostenere il governo di Do Flamingo su Dressrosa.',
    ],
    [
      'Former captain. Sugar used her power to sustain Doflamingo’s rule over Dressrosa.',
      'Ex capitano. Sugar usava il proprio potere per sostenere il governo di Do Flamingo su Dressrosa.',
    ],
  ],
  [
    'sugar',
    'trebol',
    736,
    793,
    [
      'Bodyguard. Trebol protects Sugar because the crew depends on her power.',
      'Guardia del corpo. Trebol protegge Sugar perché la ciurma dipende dal suo potere.',
    ],
    [
      'Former bodyguard. Trebol protected Sugar because the crew depended on her power.',
      'Ex guardia del corpo. Trebol proteggeva Sugar perché la ciurma dipendeva dal suo potere.',
    ],
  ],
  [
    'izo',
    'edward-newgate',
    992,
    984,
    [
      'Captain. Izo remains aboard Whitebeard’s ship when Oden joins Roger.',
      'Capitano. Izo resta sulla nave di Barbabianca quando Oden si unisce a Roger.',
    ],
    [
      'Former captain. Izo remained aboard Whitebeard’s ship when Oden joined Roger.',
      'Ex capitano. Izo è rimasto sulla nave di Barbabianca quando Oden si è unito a Roger.',
    ],
  ],
  [
    'page-one',
    'x-drake',
    1001,
    990,
    [
      'Fellow officer. Page One accompanies Drake to punish the soba seller who opposed their crew.',
      'Compagno ufficiale. Page One accompagna Drake per punire il venditore di soba che si è opposto alla ciurma.',
    ],
    [
      'Former fellow officer. Page One accompanied Drake to punish the soba seller who had opposed their crew.',
      'Ex compagno ufficiale. Page One ha accompagnato Drake per punire il venditore di soba che si era opposto alla ciurma.',
    ],
  ],
  [
    'kaido',
    'donquixote-doflamingo',
    739,
    795,
    [],
    [
      'Former supplier. Kaido relied on Doflamingo for the artificial fruits used to strengthen his army.',
      'Ex fornitore. Kaido si affidava a Do Flamingo per i frutti artificiali con cui rafforzava il proprio esercito.',
    ],
  ],
  [
    'donquixote-doflamingo',
    'kaido',
    760,
    810,
    [],
    [
      'Former business partner. Doflamingo supplied Kaido with SMILE fruits until his capture cut off that supply.',
      'Ex socio in affari. Do Flamingo ha fornito a Kaido i frutti SMILE finché la sua cattura non ha interrotto le forniture.',
    ],
  ],
  [
    'caesar-clown',
    'donquixote-doflamingo',
    735,
    792,
    [
      'Employer. Caesar runs his research under Doflamingo’s protection.',
      'Datore di lavoro. Caesar svolge le sue ricerche sotto la protezione di Do Flamingo.',
    ],
    [
      'Former employer. Caesar ran his research under Doflamingo’s protection.',
      'Ex datore di lavoro. Caesar svolgeva le sue ricerche sotto la protezione di Do Flamingo.',
    ],
  ],
  [
    'issho',
    'donquixote-doflamingo',
    735,
    792,
    [
      'Warlord he distrusts. Issho cooperates with Doflamingo while prioritising the safety of Dressrosa’s people.',
      'Membro della Flotta dei Sette di cui diffida. Issho collabora con Do Flamingo dando la precedenza alla sicurezza degli abitanti di Dressrosa.',
    ],
    [
      'Warlord he distrusted. Issho cooperated with Doflamingo while prioritising the safety of Dressrosa’s people.',
      'Membro della Flotta dei Sette di cui diffidava. Issho ha collaborato con Do Flamingo dando la precedenza alla sicurezza degli abitanti di Dressrosa.',
    ],
  ],
  [
    'vergo',
    'donquixote-doflamingo',
    624,
    698,
    [
      'Captain. Vergo infiltrates the Marines while secretly serving Doflamingo.',
      'Capitano. Vergo si infiltra nella Marina mentre serve in segreto Do Flamingo.',
    ],
    [
      'Captain he served. Vergo infiltrated the Marines while secretly serving Doflamingo.',
      'Capitano che serviva. Vergo si era infiltrato nella Marina mentre serviva in segreto Do Flamingo.',
    ],
  ],
  [
    'vergo',
    'caesar-clown',
    624,
    698,
    [
      'Accomplice. Vergo helps Caesar conceal the kidnapping of children.',
      'Complice. Vergo aiuta Caesar a nascondere i rapimenti dei bambini.',
    ],
    [
      'Accomplice. Vergo helped Caesar conceal the kidnapping of children.',
      'Complice. Vergo ha aiutato Caesar a nascondere i rapimenti dei bambini.',
    ],
  ],
  [
    'donquixote-doflamingo',
    'vergo',
    624,
    698,
    [
      'Infiltrator. Vergo serves Doflamingo while hiding his allegiance inside the Marines.',
      'Infiltrato. Vergo serve Do Flamingo nascondendo la propria lealtà all’interno della Marina.',
    ],
    [
      'Former infiltrator. Vergo served Doflamingo while hiding his allegiance inside the Marines.',
      'Ex infiltrato. Vergo serviva Do Flamingo nascondendo la propria lealtà all’interno della Marina.',
    ],
  ],
  [
    'satori',
    'enel',
    193,
    300,
    [
      'Ruler he serves. Satori serves Enel and fights the intruders on Upper Yard.',
      'Governante che serve. Satori serve Ener e combatte gli intrusi a Upper Yard.',
    ],
    [
      'Ruler he served. Satori served Enel and fought the intruders on Upper Yard.',
      'Governante che serviva. Satori serviva Ener e ha combattuto gli intrusi a Upper Yard.',
    ],
  ],
  [
    'shura',
    'enel',
    193,
    300,
    [
      'Ruler he serves. Shura serves Enel and fights the intruders on Upper Yard.',
      'Governante che serve. Shura serve Ener e combatte gli intrusi a Upper Yard.',
    ],
    [
      'Ruler he served. Shura served Enel and fought the intruders on Upper Yard.',
      'Governante che serviva. Shura serviva Ener e ha combattuto gli intrusi a Upper Yard.',
    ],
  ],
  [
    'ohm',
    'enel',
    193,
    300,
    [
      'Ruler he serves. Ohm serves Enel and fights the intruders on Upper Yard.',
      'Governante che serve. Ohm serve Ener e combatte gli intrusi a Upper Yard.',
    ],
    [
      'Ruler he served. Ohm served Enel and fought the intruders on Upper Yard.',
      'Governante che serviva. Ohm serviva Ener e ha combattuto gli intrusi a Upper Yard.',
    ],
  ],
  [
    'yama',
    'enel',
    193,
    300,
    [
      'Ruler he serves. Yama serves Enel and fights the intruders on Upper Yard.',
      'Governante che serve. Yama serve Ener e combatte gli intrusi a Upper Yard.',
    ],
    [
      'Ruler he served. Yama served Enel and fought the intruders on Upper Yard.',
      'Governante che serviva. Yama serviva Ener e ha combattuto gli intrusi a Upper Yard.',
    ],
  ],
  [
    'gan-fall',
    'enel',
    193,
    299,
    [
      'Usurper. Enel overthrew Gan Fall and took control of Skypiea. Gan Fall opposes his rule.',
      'Usurpatore. Ener ha spodestato Gan Foll e si è impadronito di Skypiea. Gan Foll si oppone al suo dominio.',
    ],
    [
      'Usurper. Enel overthrew Gan Fall and took control of Skypiea. Gan Fall opposed his rule.',
      'Usurpatore. Ener ha spodestato Gan Foll e si è impadronito di Skypiea. Gan Foll si opponeva al suo dominio.',
    ],
  ],
  [
    'enel',
    'gan-fall',
    193,
    299,
    [
      'Deposed ruler. Enel took Gan Fall’s position and rules Skypiea in his place.',
      'Governante spodestato. Ener ha preso il posto di Gan Foll e governa Skypiea al suo posto.',
    ],
    [
      'Deposed ruler. Enel took Gan Fall’s position and ruled Skypiea in his place.',
      'Governante spodestato. Ener ha preso il posto di Gan Foll e ha governato Skypiea al suo posto.',
    ],
  ],
  [
    'chess',
    'wapol',
    89,
    151,
    [
      'Ruler he serves. Chess follows Wapol and fights to restore his rule over Drum.',
      'Sovrano che serve. Scacco segue Wapol e combatte per riportarlo sul trono di Drum.',
    ],
    [
      'Ruler he served. Chess followed Wapol and fought to restore his rule over Drum.',
      'Sovrano che serviva. Scacco seguiva Wapol e ha combattuto per riportarlo sul trono di Drum.',
    ],
  ],
  [
    'kuromarimo',
    'wapol',
    89,
    151,
    [
      'Ruler he serves. Kuromarimo follows Wapol and fights to restore his rule over Drum.',
      'Sovrano che serve. Kuromarino segue Wapol e combatte per riportarlo sul trono di Drum.',
    ],
    [
      'Ruler he served. Kuromarimo followed Wapol and fought to restore his rule over Drum.',
      'Sovrano che serviva. Kuromarino seguiva Wapol e ha combattuto per riportarlo sul trono di Drum.',
    ],
  ],
  [
    'caesar-clown',
    'vergo',
    624,
    698,
    [
      'Accomplice. Caesar entrusts Law’s heart to Vergo to keep him under control.',
      'Complice. Caesar affida a Vergo il cuore di Law per tenerlo sotto controllo.',
    ],
    [
      'Accomplice. Caesar entrusted Law’s heart to Vergo to keep him under control.',
      'Complice. Caesar ha affidato a Vergo il cuore di Law per tenerlo sotto controllo.',
    ],
  ],
  [
    'wyper',
    'enel',
    193,
    300,
    [
      'Enemy. Wyper fights to take Upper Yard back from Enel.',
      'Nemico. Wiper combatte per strappare Upper Yard al dominio di Ener.',
    ],
    [
      'Enemy. Wyper fought to take Upper Yard back from Enel.',
      'Nemico. Wiper ha combattuto per strappare Upper Yard al dominio di Ener.',
    ],
  ],
  [
    'pell',
    'nefertari-cobra',
    1081,
    1054,
    [
      'King he guards. Pell serves Cobra in Alabasta’s royal guard.',
      'Re che protegge. Pell serve Cobra nella guardia reale di Alabasta.',
    ],
    [
      'King he guarded. Pell served Cobra in Alabasta’s royal guard.',
      'Re che proteggeva. Pell serviva Cobra nella guardia reale di Alabasta.',
    ],
  ],
  [
    'chaka',
    'nefertari-cobra',
    1081,
    1054,
    [
      'King he guards. Chaka serves Cobra in Alabasta’s royal guard.',
      'Re che protegge. Chaka serve Cobra nella guardia reale di Alabasta.',
    ],
    [
      'King he guarded. Chaka served Cobra in Alabasta’s royal guard.',
      'Re che proteggeva. Chaka serviva Cobra nella guardia reale di Alabasta.',
    ],
  ],
  [
    'nefertari-cobra',
    'igaram',
    1081,
    1054,
    [
      'Guard captain. Igaram leads Cobra’s royal guard and protects Vivi on her mission.',
      'Capitano della guardia. Igaram guida la guardia reale di Cobra e protegge Bibi durante la missione.',
    ],
    [
      'Guard captain. Igaram led Cobra’s royal guard and protected Vivi on her mission.',
      'Capitano della guardia. Igaram guidava la guardia reale di Cobra e ha protetto Bibi durante la missione.',
    ],
  ],
  [
    'nefertari-cobra',
    'pell',
    1081,
    1054,
    [
      'Royal guard. Pell serves Cobra and protects the royal family.',
      'Guardia reale. Pell serve Cobra e protegge la famiglia reale.',
    ],
    [
      'Royal guard. Pell served Cobra and protected the royal family.',
      'Guardia reale. Pell serviva Cobra e proteggeva la famiglia reale.',
    ],
  ],
  [
    'nefertari-cobra',
    'chaka',
    1081,
    1054,
    [
      'Royal guard. Chaka serves Cobra and helps defend the palace.',
      'Guardia reale. Chaka serve Cobra e contribuisce alla difesa del palazzo.',
    ],
    [
      'Royal guard. Chaka served Cobra and helped defend the palace.',
      'Guardia reale. Chaka serviva Cobra e ha contribuito alla difesa del palazzo.',
    ],
  ],
]

/** The last bookmark of a card that turns again, or that another replaces. */
const REPLACED: Record<string, typeof END> = {
  'caesar-clown on donquixote-doflamingo': { episode: 827, chapter: 858 },
  'caesar-clown on vergo': { episode: 794, chapter: 833 },
  'nefertari-cobra on pell': { episode: 1118, chapter: 1084 },
  'nefertari-cobra on chaka': { episode: 1118, chapter: 1084 },
  'donquixote-doflamingo on trebol': { episode: 759, chapter: 809 },
  'donquixote-doflamingo on vergo': { episode: 723, chapter: 781 },
  'kaido on donquixote-doflamingo': { episode: 994, chapter: 984 },
  'momonosuke on monkey-d-luffy': { episode: 1084, chapter: 1056 },
}

/** The last bookmark of a turned card. */
function lastOf({ card, id, unit }: TurnedCase): number {
  return (REPLACED[`${id} on ${card}`] ?? END)[unit]
}

/** Each step of the owner's cards past the turn, and the card's last bookmark. */
function laterThan(turn: TurnedCase): number[] {
  const { gate, id, unit } = turn
  const steps = archive.dossierOf(recordIn(archive, id))?.relationships ?? []

  return [
    lastOf(turn),
    ...steps
      .map((step) => step[unit])
      .filter((count) => count !== undefined)
      .filter((count) => count > gate && count <= END[unit]),
  ]
}

/** The first line of each is there as what the next one replaces. */
const TURNS = lineCases(LINES).filter(({ before }) => before !== undefined)

describe('the ties #2008 and #2461 close', () => {
  it.each(TURNS)(
    'turn $id’s $field at $unit $gate',
    ({ before, field, gate, id, text, unit, until }) => {
      const at = (count: number): unknown => lineAt({ field, id, unit }, count)

      expect(at(gate - 1)).toStrictEqual(before)
      expect(at(gate)).toStrictEqual(text)
      expect(at(until)).toStrictEqual(text)
    },
  )

  it.each(turnedCases(CARDS))(
    'turn $id’s card on $card at $unit $gate',
    (turn) => {
      const { after, before, gate, unit } = turn
      const later = laterThan(turn)
      const kept = later.filter((step) => step <= lastOf(turn))

      expect(cardOn(turn, gate - 1)).toStrictEqual(before)
      expect(cardOn(turn, gate)).toStrictEqual(after)
      for (const count of kept) {
        expect(cardOn(turn, count), `${unit} ${String(count)}`).toStrictEqual(
          after,
        )
      }
      // Past its last bookmark another card may stand, never the old one.
      for (const count of later) {
        expect(
          cardOn(turn, count).filter((text) => before.includes(text)),
          `${unit} ${String(count)}`,
        ).toStrictEqual([])
      }
    },
  )
})
