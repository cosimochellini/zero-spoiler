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
import { FACTION_UNITS } from '~/test/factionMembers'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

/**
 * The ties #2008, #2461 and #2464 close, whole and in both languages: the lines
 * of the alliance of Wano and of Doflamingo's crew that no saga's own test
 * holds, each from the step before the first it changes, and the relationship
 * cards that turn with a tie.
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
      'Employer. Caesar ran his research at Punk Hazard under Doflamingo’s protection.',
      'Datore di lavoro. Caesar svolgeva le sue ricerche a Punk Hazard sotto la protezione di Do Flamingo.',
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
      'Guard captain. Igaram leads Cobra’s royal guard and protected Vivi on her mission.',
      'Capitano della guardia. Igaram guida la guardia reale di Cobra e ha protetto Bibi durante la missione.',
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
  [
    'mr-1',
    'miss-doublefinger',
    127,
    211,
    [
      'Agent partner. Mr. 1 works with Miss Doublefinger on Baroque Works missions.',
      'Collega in missione. Mr. One lavora con Miss Double Finger nelle missioni della Baroque Works.',
    ],
    [
      'Former agent partner. Mr. 1 worked with Miss Doublefinger on Baroque Works missions.',
      'Ex collega in missione. Mr. One lavorava con Miss Double Finger nelle missioni della Baroque Works.',
    ],
  ],
  [
    'miss-doublefinger',
    'mr-1',
    127,
    211,
    [
      'Agent partner. Miss Doublefinger carries out Baroque Works missions with Mr. 1.',
      'Collega in missione. Miss Double Finger svolge le missioni della Baroque Works con Mr. One.',
    ],
    [
      'Former agent partner. Miss Doublefinger carried out Baroque Works missions with Mr. 1.',
      'Ex collega in missione. Miss Double Finger svolgeva le missioni della Baroque Works con Mr. One.',
    ],
  ],
  [
    'mr-3',
    'miss-goldenweek',
    127,
    211,
    [
      'Agent partner. Mr. 3 works in a pair with Miss Goldenweek.',
      'Collega in missione. Mr. Three lavora in coppia con Miss Golden Week.',
    ],
    [
      'Former agent partner. Mr. 3 worked in a pair with Miss Goldenweek for Baroque Works.',
      'Ex collega in missione. Mr. Three lavorava in coppia con Miss Golden Week per la Baroque Works.',
    ],
  ],
  [
    'miss-goldenweek',
    'mr-3',
    127,
    211,
    [
      'Agent partner. Miss Goldenweek works in a pair with Mr. 3.',
      'Collega in missione. Miss Golden Week lavora in coppia con Mr. Three.',
    ],
    [
      'Former agent partner. Miss Goldenweek worked in a pair with Mr. 3 for Baroque Works.',
      'Ex collega in missione. Miss Golden Week lavorava in coppia con Mr. Three per la Baroque Works.',
    ],
  ],
  [
    'mr-5',
    'miss-valentine',
    127,
    211,
    [
      'Agent partner. Mr. 5 works with Miss Valentine to eliminate the infiltrators at Whisky Peak.',
      'Collega in missione. Mr. Five lavora con Miss Valentine per eliminare gli infiltrati a Whisky Peak.',
    ],
    [
      'Former agent partner. Mr. 5 worked with Miss Valentine to eliminate the infiltrators at Whisky Peak.',
      'Ex collega in missione. Mr. Five ha lavorato con Miss Valentine per eliminare gli infiltrati a Whisky Peak.',
    ],
  ],
  [
    'miss-valentine',
    'mr-5',
    127,
    211,
    [
      'Agent partner. Miss Valentine carries out missions with Mr. 5.',
      'Collega in missione. Miss Valentine svolge le missioni con Mr. Five.',
    ],
    [
      'Former agent partner. Miss Valentine carried out Baroque Works missions with Mr. 5.',
      'Ex collega in missione. Miss Valentine svolgeva le missioni della Baroque Works con Mr. Five.',
    ],
  ],
  [
    'mr-5',
    'miss-valentine',
    null,
    365,
    [
      'Former agent partner. Mr. 5 worked with Miss Valentine to eliminate the infiltrators at Whisky Peak.',
      'Ex collega in missione. Mr. Five ha lavorato con Miss Valentine per eliminare gli infiltrati a Whisky Peak.',
    ],
    [
      'Rescue companion. Miss Valentine, once his partner in Baroque Works, leaves Little Garden with him to free their captured colleagues.',
      'Compagna di soccorso. Miss Valentine, un tempo sua collega nella Baroque Works, lascia Little Garden con lui per liberare i colleghi catturati.',
    ],
  ],
  [
    'miss-valentine',
    'mr-5',
    null,
    365,
    [
      'Former agent partner. Miss Valentine carried out Baroque Works missions with Mr. 5.',
      'Ex collega in missione. Miss Valentine svolgeva le missioni della Baroque Works con Mr. Five.',
    ],
    [
      'Rescue companion. Mr. 5, once her partner in Baroque Works, leaves Little Garden with her to free their captured colleagues.',
      'Compagno di soccorso. Mr. Five, un tempo suo collega nella Baroque Works, lascia Little Garden con lei per liberare i colleghi catturati.',
    ],
  ],
  [
    'mr-7',
    'miss-fathers-day',
    127,
    211,
    [
      'Sniper partner. Mr. 7 guards the cannon with Miss Father’s Day.',
      'Collega tiratrice. Mr. Seven sorveglia il cannone con Miss Father’s Day.',
    ],
    [
      'Former sniper partner. Mr. 7 guarded the cannon with Miss Father’s Day.',
      'Ex collega tiratrice. Mr. Seven sorvegliava il cannone con Miss Father’s Day.',
    ],
  ],
  [
    'miss-fathers-day',
    'mr-7',
    127,
    211,
    [
      'Sniper partner. Miss Father’s Day guards the cannon with Mr. 7.',
      'Collega tiratore. Miss Father’s Day sorveglia il cannone con Mr. Seven.',
    ],
    [
      'Former sniper partner. Miss Father’s Day guarded the cannon with Mr. 7.',
      'Ex collega tiratore. Miss Father’s Day sorvegliava il cannone con Mr. Seven.',
    ],
  ],
  [
    'mr-9',
    'miss-monday',
    127,
    211,
    [
      'Colleague. Mr. 9 and Miss Monday work among the bounty hunters of Whisky Peak.',
      'Collega. Mr. Nine e Miss Monday lavorano fra i cacciatori di taglie di Whisky Peak.',
    ],
    [
      'Former colleague. Mr. 9 and Miss Monday worked among the bounty hunters of Whisky Peak.',
      'Ex collega. Mr. Nine e Miss Monday lavoravano fra i cacciatori di taglie di Whisky Peak.',
    ],
  ],
  [
    'miss-monday',
    'mr-9',
    127,
    211,
    [
      'Colleague. Miss Monday and Mr. 9 work together at Whisky Peak.',
      'Collega. Miss Monday e Mr. Nine lavorano insieme a Whisky Peak.',
    ],
    [
      'Former colleague. Miss Monday and Mr. 9 worked together at Whisky Peak.',
      'Ex collega. Miss Monday e Mr. Nine lavoravano insieme a Whisky Peak.',
    ],
  ],
  [
    'mr-13',
    'miss-friday',
    127,
    211,
    [
      'Messenger partner. Mr. 13 travels with Miss Friday to deliver orders and punish agents who fail.',
      'Collega messaggera. Mr. Thirteen viaggia con Miss Friday per consegnare ordini e punire gli agenti che falliscono.',
    ],
    [
      'Former messenger partner. Mr. 13 travelled with Miss Friday to deliver orders and punish agents who failed.',
      'Ex collega messaggera. Mr. Thirteen viaggiava con Miss Friday per consegnare ordini e punire gli agenti che fallivano.',
    ],
  ],
  [
    'miss-friday',
    'mr-13',
    127,
    211,
    [
      'Messenger partner. Miss Friday carries Mr. 13 while they carry out their orders.',
      'Collega messaggero. Miss Friday trasporta Mr. Thirteen mentre eseguono gli ordini.',
    ],
    [
      'Former messenger partner. Miss Friday carried Mr. 13 while they carried out their orders.',
      'Ex collega messaggero. Miss Friday trasportava Mr. Thirteen mentre eseguivano gli ordini.',
    ],
  ],
  [
    'mr-4',
    'miss-merry-christmas',
    127,
    211,
    [
      'Agent partner. Mr. 4 does what Miss Merry Christmas tells him.',
      'Collega in missione. Mr. Four fa quello che gli dice Miss Merry Christmas.',
    ],
    [
      'Former agent partner. Mr. 4 did what Miss Merry Christmas told him.',
      'Ex collega in missione. Mr. Four faceva quello che gli diceva Miss Merry Christmas.',
    ],
  ],
  [
    'miss-merry-christmas',
    'mr-4',
    127,
    211,
    [
      'Agent partner. Miss Merry Christmas gives Mr. 4 his orders and speaks for them both.',
      'Collega in missione. Miss Merry Christmas dà ordini a Mr. Four e parla per tutti e due.',
    ],
    [
      'Former agent partner. Miss Merry Christmas gave Mr. 4 his orders and spoke for them both.',
      'Ex collega in missione. Miss Merry Christmas dava ordini a Mr. Four e parlava per tutti e due.',
    ],
  ],
  [
    'mr-4',
    'lassoo',
    127,
    211,
    [
      'Weapon companion. Lassoo fires the exploding balls that Mr. 4 strikes with his bat.',
      'Compagno d’armi. Laassiù spara le palle esplosive che Mr. Four colpisce con la mazza.',
    ],
    [
      'Weapon companion. Lassoo fired the exploding balls that Mr. 4 struck with his bat.',
      'Compagno d’armi. Laassiù sparava le palle esplosive che Mr. Four colpiva con la mazza.',
    ],
  ],
  [
    'lassoo',
    'mr-4',
    127,
    211,
    [
      'Combat partner. Lassoo supplies Mr. 4 with the exploding balls used in their attacks.',
      'Compagno di combattimento. Laassiù fornisce a Mr. Four le palle esplosive usate nei loro attacchi.',
    ],
    [
      'Combat partner. Lassoo supplied Mr. 4 with the exploding balls used in their attacks.',
      'Compagno di combattimento. Laassiù forniva a Mr. Four le palle esplosive usate nei loro attacchi.',
    ],
  ],
  [
    'mr-1',
    'crocodile',
    127,
    211,
    [
      'Boss. Mr. 1 carries out Crocodile’s orders as a Baroque Works officer.',
      'Capo. Mr. One esegue gli ordini di Crocodile come agente ufficiale della Baroque Works.',
    ],
    [
      'Boss in Baroque Works. Mr. 1 carried out Crocodile’s orders as a Baroque Works officer.',
      'Capo nella Baroque Works. Mr. One eseguiva gli ordini di Crocodile come agente ufficiale della Baroque Works.',
    ],
  ],
  [
    'crocodile',
    'mr-1',
    127,
    211,
    [
      'Officer. Mr. 1 carries out Crocodile’s orders in Alabasta.',
      'Agente ufficiale. Mr. One esegue gli ordini di Crocodile ad Alabasta.',
    ],
    [
      'Officer in Baroque Works. Mr. 1 carried out Crocodile’s orders in Alabasta.',
      'Agente ufficiale nella Baroque Works. Mr. One eseguiva gli ordini di Crocodile ad Alabasta.',
    ],
  ],
  [
    'igaram',
    'miss-monday',
    67,
    null,
    [
      'Agent partner. As Mr. 8, Igaram works with Miss Monday at Whisky Peak.',
      'Collega in missione. Con il nome di Mr. Eight, Igaram lavora con Miss Monday a Whisky Peak.',
    ],
    [
      'Former agent partner. As Mr. 8, Igaram worked with Miss Monday at Whisky Peak.',
      'Ex collega in missione. Con il nome di Mr. Eight, Igaram lavorava con Miss Monday a Whisky Peak.',
    ],
  ],
  [
    'igaram',
    'miss-monday',
    null,
    114,
    [],
    [
      'Former agent partner. As Mr. 8, Igaram worked with Miss Monday at Whisky Peak.',
      'Ex collega in missione. Con il nome di Mr. Eight, Igaram lavorava con Miss Monday a Whisky Peak.',
    ],
  ],
  [
    'miss-monday',
    'igaram',
    67,
    null,
    [
      'Agent partner. Miss Monday works with Mr. 8 among the bounty hunters of Whisky Peak.',
      'Collega in missione. Miss Monday lavora con Mr. Eight fra i cacciatori di taglie di Whisky Peak.',
    ],
    [
      'Former agent partner. Miss Monday worked with Mr. 8 among the bounty hunters of Whisky Peak.',
      'Ex collega in missione. Miss Monday lavorava con Mr. Eight fra i cacciatori di taglie di Whisky Peak.',
    ],
  ],
  [
    'miss-monday',
    'igaram',
    null,
    114,
    [],
    [
      'Former agent partner. Miss Monday worked with Mr. 8 among the bounty hunters of Whisky Peak.',
      'Ex collega in missione. Miss Monday lavorava con Mr. Eight fra i cacciatori di taglie di Whisky Peak.',
    ],
  ],
  [
    'nefertari-cobra',
    'nefertari-vivi',
    93,
    160,
    [],
    [
      'Daughter. Vivi is Cobra’s daughter. She infiltrated Baroque Works to protect Alabasta.',
      'Figlia. Bibi è la figlia di Cobra. Si era infiltrata nella Baroque Works per proteggere Alabasta.',
    ],
  ],
  [
    'usopp',
    'ninjin-piiman-and-tamanegi',
    null,
    40,
    [
      'Young followers. The three children follow Usopp as their pretend pirate captain.',
      'Giovani seguaci. I tre bambini seguono Usop come capitano della loro ciurma per gioco.',
    ],
    [
      'Young friends he led. The three children followed Usopp as their pretend pirate captain.',
      'Giovani amici che guidava. I tre bambini seguivano Usop come capitano della loro ciurma per gioco.',
    ],
  ],
  [
    'ninjin-piiman-and-tamanegi',
    'usopp',
    17,
    41,
    [],
    [
      'Friend and former captain. The children help Usopp protect Kaya and say goodbye when he leaves to become a pirate.',
      'Amico ed ex capitano. I bambini aiutano Usop a proteggere Kaya e lo salutano quando parte per diventare un pirata.',
    ],
  ],
  [
    'nezumi',
    'arlong',
    43,
    94,
    [
      'Corrupt partner. Nezumi helps Arlong by seizing Nami’s savings.',
      'Complice corrotto. Nezumi aiuta Arlong confiscando i risparmi di Nami.',
    ],
    [
      'Former corrupt partner. Nezumi helped Arlong by seizing Nami’s savings.',
      'Ex complice corrotto. Nezumi ha aiutato Arlong confiscando i risparmi di Nami.',
    ],
  ],
  [
    'hatchan',
    'arlong',
    null,
    183,
    [
      'Captain. Hatchan serves as one of Arlong’s officers.',
      'Capitano. Octy serve come ufficiale di Arlong.',
    ],
    [
      'Former captain. Hatchan served as one of Arlong’s officers.',
      'Ex capitano. Octy serviva come ufficiale di Arlong.',
    ],
  ],
  [
    'hatchan',
    'arlong',
    386,
    null,
    [
      'Captain. Hatchan serves as one of Arlong’s officers.',
      'Capitano. Octy serve come ufficiale di Arlong.',
    ],
    [
      'Former captain. Hatchan served as one of Arlong’s officers.',
      'Ex capitano. Octy serviva come ufficiale di Arlong.',
    ],
  ],
  [
    'chew',
    'arlong',
    387,
    492,
    [
      'Captain. Chew serves as one of Arlong’s officers.',
      'Capitano. Pciù serve come ufficiale di Arlong.',
    ],
    [
      'Captain he served. Chew served as one of Arlong’s officers.',
      'Capitano che serviva. Pciù serviva come ufficiale di Arlong.',
    ],
  ],
  [
    'kuroobi',
    'arlong',
    387,
    492,
    [
      'Captain. Kuroobi serves as one of Arlong’s officers.',
      'Capitano. Kuroobi serve come ufficiale di Arlong.',
    ],
    [
      'Captain he served. Kuroobi served as one of Arlong’s officers.',
      'Capitano che serviva. Kuroobi serviva come ufficiale di Arlong.',
    ],
  ],
  [
    'arlong',
    'jinbe',
    541,
    622,
    [],
    [
      'Former fellow officer. Arlong and Jinbe served together under Fisher Tiger.',
      'Ex compagno ufficiale. Arlong e Jinbe servivano insieme sotto Fisher Tiger.',
    ],
  ],
  [
    'arlong',
    'fisher-tiger',
    541,
    622,
    [],
    [
      'Former captain. Arlong served under Fisher Tiger but argued against his refusal to kill humans.',
      'Ex capitano. Arlong serviva sotto Fisher Tiger ma contestava il suo rifiuto di uccidere gli umani.',
    ],
  ],
  [
    'gold-roger',
    'crocus',
    400,
    506,
    [],
    [
      'Ship’s doctor. Crocus accompanied Roger on his final voyage as the crew’s doctor.',
      'Medico di bordo. Crocus ha accompagnato Roger nell’ultimo viaggio come medico della ciurma.',
    ],
  ],
  [
    'yokozuna',
    'tom',
    248,
    357,
    [],
    [
      'Caretaker. Yokozuna lived with Tom and his workers at the shipyard.',
      'Custode. Yokozuna viveva con Tom e i suoi collaboratori nel cantiere.',
    ],
  ],
  [
    'kokoro',
    'tom',
    248,
    357,
    [],
    [
      'Former employer. Kokoro worked as Tom’s secretary during the construction of the sea train.',
      'Ex datore di lavoro. Kokoro lavorava come segretaria di Tom durante la costruzione del treno del mare.',
    ],
  ],
  [
    'kokoro',
    'franky',
    248,
    357,
    [],
    [
      'Apprentice she looked after. Kokoro looked after Franky while he trained at Tom’s workshop.',
      'Apprendista di cui si prendeva cura. Kokoro si prendeva cura di Franky mentre imparava il mestiere nel cantiere di Tom.',
    ],
  ],
  [
    'kokoro',
    'iceburg',
    248,
    357,
    [],
    [
      'Apprentice she looked after. Kokoro knows Iceburg from his apprenticeship with Tom.',
      'Apprendista di cui si prendeva cura. Kokoro conosce Iceburg dai tempi del suo apprendistato con Tom.',
    ],
  ],
  [
    'tom',
    'kokoro',
    250,
    360,
    [],
    [
      'Secretary. Kokoro worked alongside Tom as his secretary at the shipyard.',
      'Segretaria. Kokoro lavorava al fianco di Tom come segretaria del cantiere.',
    ],
  ],
  [
    'tom',
    'iceburg',
    250,
    360,
    [],
    [
      'Apprentice. Iceburg learned shipbuilding from Tom and helped him construct the sea train.',
      'Allievo. Iceburg ha imparato da Tom a costruire navi e lo ha aiutato a realizzare il treno del mare.',
    ],
  ],
  [
    'clover',
    'nico-olvia',
    276,
    394,
    [],
    [
      'Fellow scholar. Clover and Olvia belonged to the scholars researching the forbidden history of Ohara.',
      'Collega studiosa. Clover e Olvia facevano parte degli studiosi che indagavano sulla storia proibita a Ohara.',
    ],
  ],
  [
    'kiwi-and-mozu',
    'franky',
    null,
    654,
    [
      'Boss they support. Kiwi and Mozu accompany the rescue party sent to free Franky from Enies Lobby.',
      'Capo che sostengono. Kiwi e Mozu accompagnano il gruppo partito per liberare Franky da Enies Lobby.',
    ],
    [
      'Former boss they supported. Kiwi and Mozu accompanied the rescue party sent to free Franky from Enies Lobby.',
      'Ex capo che sostenevano. Kiwi e Mozu hanno accompagnato il gruppo partito per liberare Franky da Enies Lobby.',
    ],
  ],
  [
    'oimo-and-kashi',
    'dorry',
    271,
    385,
    [],
    [
      'Captain. Oimo and Kashi served at Enies Lobby after being falsely told that their captain Dorry was imprisoned.',
      'Capitano. Oimo e Karsee hanno prestato servizio a Enies Lobby dopo essere stati ingannati sulla prigionia del loro capitano Dori.',
    ],
  ],
  [
    'oimo-and-kashi',
    'brogy',
    271,
    385,
    [],
    [
      'Captain. Oimo and Kashi were tricked into working for the Government by a false claim that their captain Brogy was imprisoned.',
      'Capitano. Oimo e Karsee sono stati ingannati e hanno lavorato per il Governo a causa della falsa notizia che il loro capitano Brogi fosse prigioniero.',
    ],
  ],
  [
    'hildon',
    'gecko-moria',
    373,
    481,
    [
      'Master. Hildon carries Moria’s summons to his officers and reports on the intruders.',
      'Padrone. Hildon porta agli ufficiali la convocazione di Moria e riferisce sugli intrusi.',
    ],
    [
      'Former master. Hildon carried Moria’s summons to his officers and reported on the intruders.',
      'Ex padrone. Hildon portava agli ufficiali la convocazione di Moria e riferiva sugli intrusi.',
    ],
  ],
  [
    'jigoro',
    'hogback',
    373,
    481,
    [
      'Master he guards. Jigoro obeys Hogback’s orders and guards him against Chopper and Robin.',
      'Padrone che protegge. Jigoro obbedisce agli ordini di Hogback e lo protegge da Chopper e Robin.',
    ],
    [
      'Former master. Jigoro obeyed Hogback’s orders and guarded him against Chopper and Robin.',
      'Ex padrone. Jigoro obbediva agli ordini di Hogback e lo proteggeva da Chopper e Robin.',
    ],
  ],
  [
    'jigoro',
    'roronoa-zoro',
    373,
    481,
    [
      'Owner of the shadow animating him. The zombie Jigoro carries Zoro’s stolen shadow and reproduces his sword techniques.',
      'Proprietario dell’ombra che lo anima. Lo zombie Jigoro porta l’ombra rubata a Zoro e ne riproduce le tecniche di spada.',
    ],
    [
      'Owner of the shadow that animated him. The zombie Jigoro carried Zoro’s stolen shadow and reproduced his sword techniques.',
      'Proprietario dell’ombra che lo animava. Lo zombie Jigoro portava l’ombra rubata a Zoro e ne riproduceva le tecniche di spada.',
    ],
  ],
  [
    'oars',
    'gecko-moria',
    373,
    481,
    [
      'Master controlling his body. Moria commands the zombie Oars and uses his body to fight the Straw Hats.',
      'Padrone che controlla il suo corpo. Moria comanda lo zombie Ozu e ne usa il corpo per combattere i Cappello di Paglia.',
    ],
    [
      'Former master of his body. Moria commanded the zombie Oars and used his body to fight the Straw Hats.',
      'Ex padrone del suo corpo. Moria comandava lo zombie Ozu e ne usava il corpo per combattere i Cappello di Paglia.',
    ],
  ],
  [
    'oars',
    'monkey-d-luffy',
    373,
    481,
    [
      'Owner of the shadow animating him. Moria animates Oars’s corpse with Luffy’s stolen shadow, giving the zombie Luffy’s mannerisms and fighting moves.',
      'Proprietario dell’ombra che lo anima. Moria anima il cadavere di Ozu con l’ombra rubata a Rufy, dando allo zombie i suoi modi di fare e le sue mosse.',
    ],
    [
      'Owner of the shadow that animated him. Moria animated Oars’s corpse with Luffy’s stolen shadow, giving the zombie Luffy’s mannerisms and fighting moves.',
      'Proprietario dell’ombra che lo animava. Moria ha animato il cadavere di Ozu con l’ombra rubata a Rufy, dando allo zombie i suoi modi di fare e le sue mosse.',
    ],
  ],
  [
    'gecko-moria',
    'oars',
    373,
    481,
    [
      'Zombie weapon. Moria uses Luffy’s shadow to animate Oars and turn the giant corpse into a weapon.',
      'Arma zombie. Moria usa l’ombra di Rufy per animare Ozu e trasformare il cadavere gigante in un’arma.',
    ],
    [
      'Former zombie weapon. Moria used Luffy’s shadow to animate Oars and turn the giant corpse into a weapon.',
      'Ex arma zombie. Moria ha usato l’ombra di Rufy per animare Ozu e trasformare il cadavere gigante in un’arma.',
    ],
  ],
  [
    'gecko-moria',
    'hogback',
    373,
    481,
    [
      'Surgeon in his service. Hogback prepares the corpses that Moria animates with stolen shadows.',
      'Chirurgo al suo servizio. Hogback prepara i cadaveri che Moria anima con le ombre rubate.',
    ],
    [
      'Surgeon in his service. Hogback prepared the corpses that Moria animated with stolen shadows on Thriller Bark.',
      'Chirurgo al suo servizio. Hogback preparava i cadaveri che Moria animava con le ombre rubate a Thriller Bark.',
    ],
  ],
  [
    'gecko-moria',
    'perona',
    373,
    481,
    [
      'Officer. Perona serves Moria and commands his wild zombies.',
      'Ufficiale. Perona serve Moria e comanda i suoi zombie selvatici.',
    ],
    [
      'Officer. Perona served Moria on Thriller Bark and commanded his wild zombies.',
      'Ufficiale. Perona serviva Moria a Thriller Bark e comandava i suoi zombie selvatici.',
    ],
  ],
  [
    'gecko-moria',
    'absalom',
    373,
    481,
    [
      'Officer. Absalom serves Moria and commands the soldier and general zombies.',
      'Ufficiale. Absalom serve Moria e comanda gli zombie soldati e generali.',
    ],
    [
      'Officer. Absalom served Moria on Thriller Bark and commanded the soldier and general zombies.',
      'Ufficiale. Absalom serviva Moria a Thriller Bark e comandava gli zombie soldati e generali.',
    ],
  ],
  [
    'hogback',
    'gecko-moria',
    373,
    481,
    [
      'Captain and collaborator. Hogback prepares corpses for Moria to animate with stolen shadows.',
      'Capitano e collaboratore. Hogback prepara i cadaveri che Moria anima con le ombre rubate.',
    ],
    [
      'Captain and collaborator. Hogback prepared corpses for Moria to animate with stolen shadows on Thriller Bark.',
      'Capitano e collaboratore. Hogback preparava i cadaveri che Moria animava con le ombre rubate a Thriller Bark.',
    ],
  ],
  [
    'perona',
    'gecko-moria',
    373,
    481,
    [
      'Captain. Perona commands the wild zombies in Moria’s crew.',
      'Capitano. Perona comanda gli zombie selvatici nella ciurma di Moria.',
    ],
    [
      'Captain. Perona commanded the wild zombies in Moria’s crew on Thriller Bark.',
      'Capitano. Perona comandava gli zombie selvatici nella ciurma di Moria a Thriller Bark.',
    ],
  ],
  [
    'absalom',
    'gecko-moria',
    373,
    481,
    [
      'Captain. Absalom commands zombies for Moria and reports to him on Thriller Bark.',
      'Capitano. Absalom comanda gli zombie di Moria e gli riferisce quanto accade a Thriller Bark.',
    ],
    [
      'Captain. Absalom commanded zombies for Moria and reported to him on Thriller Bark.',
      'Capitano. Absalom comandava gli zombie di Moria e gli riferiva quanto accadeva a Thriller Bark.',
    ],
  ],
  [
    'john',
    'absalom',
    373,
    481,
    [
      'Commander of his zombie body. Absalom summons the zombie John with the other general zombies for the night attack.',
      'Comandante del suo corpo zombie. Absalom convoca lo zombie John insieme agli altri generali zombie per la caccia notturna.',
    ],
    [
      'Former commander of his zombie body. Absalom summoned the zombie John with the other general zombies for the night attack.',
      'Ex comandante del suo corpo zombie. Absalom ha convocato lo zombie John insieme agli altri generali zombie per la caccia notturna.',
    ],
  ],
  [
    'perona',
    'kumashi',
    360,
    465,
    [
      'Servant. Perona gives Kumashi orders but scolds him whenever he speaks.',
      'Servitore. Perona dà ordini a Kumacy ma lo sgrida ogni volta che parla.',
    ],
    [
      'Former servant. Perona gave Kumashi orders but scolded him whenever he spoke.',
      'Ex servitore. Perona dava ordini a Kumacy ma lo sgridava ogni volta che parlava.',
    ],
  ],
  [
    'kumashi',
    'perona',
    360,
    465,
    [
      'Mistress. Kumashi follows Perona’s orders even though she scolds him for speaking.',
      'Padrona. Kumacy esegue gli ordini di Perona anche se lei lo sgrida quando parla.',
    ],
    [
      'Former mistress. Kumashi followed Perona’s orders even though she scolded him for speaking.',
      'Ex padrona. Kumacy eseguiva gli ordini di Perona anche se lei lo sgridava quando parlava.',
    ],
  ],
  [
    'ryuma',
    'brook',
    362,
    467,
    [
      'Owner of the shadow animating him. The zombie Ryuma is animated by Brook’s stolen shadow and uses his sword techniques.',
      'Proprietario dell’ombra che lo anima. Lo zombie Ryuma è animato dall’ombra rubata a Brook e usa le sue tecniche di spada.',
    ],
    [
      'Owner of the shadow that animated him. The zombie Ryuma was animated by Brook’s stolen shadow and used his sword techniques.',
      'Proprietario dell’ombra che lo animava. Lo zombie Ryuma era animato dall’ombra rubata a Brook e usava le sue tecniche di spada.',
    ],
  ],
  [
    'gyoro-nin-and-bao',
    'gecko-moria',
    373,
    null,
    [
      'Master. Gyoro, Nin and Bao wake Moria, deliver reports and open the way to his special freezer on his orders.',
      'Padrone. Gyoro, Nin e Bao svegliano Moria, gli portano notizie e su suo ordine gli aprono la strada verso il suo congelatore speciale.',
    ],
    [
      'Former master. Gyoro, Nin and Bao woke Moria, delivered reports and opened the way to his special freezer on his orders.',
      'Ex padrone. Gyoro, Nin e Bao svegliavano Moria, gli portavano notizie e su suo ordine gli hanno aperto la strada verso il suo congelatore speciale.',
    ],
  ],
  [
    'gyoro-nin-and-bao',
    'gecko-moria',
    null,
    486,
    [],
    [
      'Former master. Gyoro, Nin and Bao woke Moria, delivered reports and opened the way to his special freezer on his orders.',
      'Ex padrone. Gyoro, Nin e Bao svegliavano Moria, gli portavano notizie e su suo ordine gli hanno aperto la strada verso il suo congelatore speciale.',
    ],
  ],
  [
    'thatch',
    'edward-newgate',
    325,
    440,
    [],
    [
      'Captain he served. Thatch served as the fourth division commander in Whitebeard’s crew.',
      'Capitano che serviva. Satch comandava la quarta divisione della ciurma di Barbabianca.',
    ],
  ],
  [
    'edward-newgate',
    'marco',
    485,
    576,
    [
      'Division commander. Marco commands Whitebeard’s first division and is aboard when Shanks comes onto the ship.',
      'Comandante di divisione. Marco comanda la prima divisione di Barbabianca ed è a bordo quando Shanks sale sulla nave.',
    ],
    [
      'Division commander. Marco commanded Whitebeard’s first division and was aboard when Shanks came onto the ship.',
      'Comandante di divisione. Marco comandava la prima divisione di Barbabianca ed era a bordo quando Shanks è salito sulla nave.',
    ],
  ],
  [
    'marco',
    'edward-newgate',
    485,
    576,
    [
      'Captain. Marco commands Whitebeard’s first division and, when Shanks comes aboard, tells the younger men to stand back.',
      'Capitano. Marco comanda la prima divisione di Barbabianca e, quando Shanks sale a bordo, dice ai più giovani di farsi indietro.',
    ],
    [
      'Captain he served. Marco commanded Whitebeard’s first division and, when Shanks came aboard, told the younger men to stand back.',
      'Capitano che serviva. Marco comandava la prima divisione di Barbabianca e, quando Shanks è salito a bordo, ha detto ai più giovani di farsi indietro.',
    ],
  ],
  [
    'jinbe',
    'edward-newgate',
    485,
    576,
    [
      'Protector he defends. Jinbe refuses the order to fight Whitebeard, whose protection keeps Fish-Man Island safe.',
      'Protettore che difende. Jinbe rifiuta l’ordine di combattere contro Barbabianca, che protegge l’Isola degli Uomini-Pesce.',
    ],
    [
      'Protector he defended. Jinbe refused the order to fight Whitebeard, whose protection kept Fish-Man Island safe.',
      'Protettore che ha difeso. Jinbe ha rifiutato l’ordine di combattere contro Barbabianca, che proteggeva l’Isola degli Uomini-Pesce.',
    ],
  ],
  [
    'fisher-tiger',
    'jinbe',
    541,
    626,
    [],
    [
      'Trusted crewmate. Jinbe sailed with Tiger and supported his command of the Sun Pirates.',
      'Compagno fidato. Jinbe navigava con Tiger e ne sosteneva il comando dei Pirati del Sole.',
    ],
  ],
  [
    'aladine',
    'jinbe',
    543,
    628,
    [],
    [
      'Fellow Sun Pirate. Aladine sailed alongside Jinbe in Tiger’s crew.',
      'Compagno dei Pirati del Sole. Aladin navigava al fianco di Jinbe nella ciurma di Tiger.',
    ],
  ],
  [
    'monet',
    'vergo',
    620,
    694,
    [
      'Fellow agent. Monet knows Vergo’s true allegiance while he operates inside the Marines.',
      'Compagno agente. Monet conosce la vera fedeltà di Vergo mentre opera nella Marina.',
    ],
    [
      'Fellow agent she knew. Monet knew Vergo’s true allegiance while he operated inside the Marines.',
      'Compagno agente che conosceva. Monet conosceva la vera fedeltà di Vergo mentre lui operava nella Marina.',
    ],
  ],
  [
    'donquixote-doflamingo',
    'caesar-clown',
    621,
    695,
    [],
    [
      'Captured supplier. Caesar worked for Doflamingo and produced SAD for his business.',
      'Fornitore catturato. Caesar lavorava per Do Flamingo e produceva il SAD per i suoi affari.',
    ],
  ],
  [
    'caesar-clown',
    'donquixote-doflamingo',
    621,
    695,
    [
      'Employer. Caesar runs his research under Doflamingo’s protection.',
      'Datore di lavoro. Caesar svolge le sue ricerche sotto la protezione di Do Flamingo.',
    ],
    [
      'Employer. Caesar ran his research at Punk Hazard under Doflamingo’s protection.',
      'Datore di lavoro. Caesar svolgeva le sue ricerche a Punk Hazard sotto la protezione di Do Flamingo.',
    ],
  ],
  [
    'pedro',
    'pekoms',
    850,
    878,
    [
      'Old companion. Pedro knows Pekoms from their earlier voyages and is chosen to keep him in check.',
      'Vecchio compagno. Pedro conosce Pekoms dai loro viaggi precedenti e viene scelto per tenerlo a bada.',
    ],
    [
      'Old companion. Pedro knew Pekoms from their earlier voyages and was chosen to keep him in check.',
      'Vecchio compagno. Pedro conosceva Pekoms dai loro viaggi precedenti ed era stato scelto per tenerlo a bada.',
    ],
  ],
  [
    'babanuki',
    'queen',
    949,
    949,
    [
      'Commander. Babanuki reports the prison’s troubles to Queen.',
      'Comandante. Babanuki riferisce a Queen i problemi della prigione.',
    ],
    [
      'Commander. Babanuki reported the prison’s troubles to Queen.',
      'Comandante. Babanuki riferiva a Queen i problemi della prigione.',
    ],
  ],
  [
    'hyogoro',
    'queen',
    949,
    949,
    [
      'Jailer. Queen oversees Hyogoro’s imprisonment at Udon.',
      'Carceriere. Queen sorveglia la prigionia di Hyogoro a Udon.',
    ],
    [
      'Former jailer. Queen oversaw Hyogoro’s imprisonment at Udon.',
      'Ex carceriere. Queen sorvegliava la prigionia di Hyogoro a Udon.',
    ],
  ],
  [
    'hyogoro',
    'kozuki-oden',
    971,
    969,
    [],
    [
      'Daimyo he supported. Hyogoro stood by Oden even while he was publicly disgraced under Orochi’s rule.',
      'Daimyo che sosteneva. Hyogoro è rimasto al fianco di Oden anche durante il suo disonore pubblico sotto il governo di Orochi.',
    ],
  ],
  [
    'kurozumi-orochi',
    'kanjuro',
    977,
    974,
    [],
    [
      'Spy. Kanjuro had been reporting the alliance’s plans to Orochi.',
      'Spia. Kanjuro riferiva a Orochi i piani dell’alleanza.',
    ],
  ],
  [
    'kurozumi-semimaru',
    'kurozumi-orochi',
    970,
    969,
    [],
    [
      'Shogun he protected. Semimaru used a barrier to stop Oden from reaching Orochi.',
      'Shogun che proteggeva. Semimaru ha usato una barriera per impedire a Oden di raggiungere Orochi.',
    ],
  ],
  [
    'fukurokuju',
    'kurozumi-orochi',
    995,
    986,
    [
      'Shogun he serves. Fukurokuju leads Orochi’s ninja and orders the search for Robin.',
      'Shogun che serve. Fukurokuju guida i ninja di Orochi e ordina di cercare Robin.',
    ],
    [
      'Shogun he served. Fukurokuju led Orochi’s ninja until he pledged himself to Kaido.',
      'Shogun che serviva. Fukurokuju ha guidato i ninja di Orochi finché non ha giurato fedeltà a Kaido.',
    ],
  ],
  [
    'fukurokuju',
    'kurozumi-orochi',
    1025,
    1008,
    [
      'Shogun he served. Fukurokuju led Orochi’s ninja until he pledged himself to Kaido.',
      'Shogun che serviva. Fukurokuju ha guidato i ninja di Orochi finché non ha giurato fedeltà a Kaido.',
    ],
    [
      'Shogun he returned to. Fukurokuju returned to Orochi’s side after leaving him for Kaido.',
      'Shogun da cui è tornato. Fukurokuju è tornato al fianco di Orochi dopo averlo lasciato per Kaido.',
    ],
  ],
  [
    'whos-who',
    'ulti',
    null,
    1145,
    [
      'Captive he tortures. Who’s-Who tortures Ulti after she refuses to blame Kaido for the crew’s defeat.',
      'Prigioniera che tortura. Who’s-Who tortura Ulti dopo il suo rifiuto di incolpare Kaido per la sconfitta della ciurma.',
    ],
    [
      'Former captive he tortured. Who’s-Who tortured Ulti after she refused to blame Kaido for the crew’s defeat.',
      'Ex prigioniera che ha torturato. Who’s-Who ha torturato Ulti dopo il suo rifiuto di incolpare Kaido per la sconfitta della ciurma.',
    ],
  ],
  [
    'whos-who',
    'page-one',
    null,
    1145,
    [
      'Captive. Who’s-Who holds Page One captive alongside Ulti.',
      'Prigioniero. Who’s-Who tiene prigioniero Page One insieme a Ulti.',
    ],
    [
      'Former captive. Who’s-Who held Page One captive alongside Ulti.',
      'Ex prigioniero. Who’s-Who ha tenuto prigioniero Page One insieme a Ulti.',
    ],
  ],
  [
    'sentomaru',
    'vegapunk',
    1142,
    1108,
    [
      'Benefactor he protects. Sentomaru agrees to protect Vegapunk, who gave him a job when he had nowhere to go.',
      'Benefattore che protegge. Sentomaru accetta di proteggere Vegapunk, che gli ha dato un lavoro quando non aveva dove andare.',
    ],
    [
      'Benefactor he protected. Sentomaru agreed to protect Vegapunk, who had given him a job when he had nowhere to go.',
      'Benefattore che proteggeva. Sentomaru aveva accettato di proteggere Vegapunk, che gli aveva dato un lavoro quando non aveva dove andare.',
    ],
  ],
  [
    'stussy',
    'vegapunk',
    1142,
    1108,
    [
      'Scientist she protects. Stussy reveals that she has been helping Vegapunk from inside CP0.',
      'Scienziato che protegge. Stussy rivela di aver aiutato Vegapunk dall’interno della CP0.',
    ],
    [
      'Scientist she protected. Stussy revealed that she had been helping Vegapunk from inside CP0.',
      'Scienziato che proteggeva. Stussy ha rivelato di aver aiutato Vegapunk dall’interno della CP0.',
    ],
  ],
  [
    'jaygarcia-saturn',
    'borsalino',
    1155,
    1125,
    [
      'Subordinate. Saturn travels to Egghead aboard Kizaru’s ship and discusses Vegapunk with him.',
      'Subordinato. Saturn viaggia verso Egghead sulla nave di Kizaru e discute con lui di Vegapunk.',
    ],
    [
      'Former subordinate. Saturn travelled to Egghead aboard Kizaru’s ship and discussed Vegapunk with him.',
      'Ex subordinato. Saturn ha viaggiato verso Egghead sulla nave di Kizaru e ha discusso con lui di Vegapunk.',
    ],
  ],
  [
    'usopp',
    'ninjin-piiman-and-tamanegi',
    17,
    null,
    [
      'Young followers. The three children follow Usopp as their pretend pirate captain.',
      'Giovani seguaci. I tre bambini seguono Usop come capitano della loro ciurma per gioco.',
    ],
    [
      'Young friends he led. The three children followed Usopp as their pretend pirate captain.',
      'Giovani amici che guidava. I tre bambini seguivano Usop come capitano della loro ciurma per gioco.',
    ],
  ],
  [
    'iceburg',
    'tom',
    248,
    357,
    [],
    [
      'Teacher. Tom trained Iceburg as a shipwright alongside Franky.',
      'Maestro. Tom ha insegnato a Iceburg il mestiere di carpentiere insieme a Franky.',
    ],
  ],
  [
    'tom',
    'gold-roger',
    250,
    360,
    [],
    [
      'Client. Tom built the Oro Jackson for Roger and was proud of his work despite his sentence.',
      'Committente. Tom ha costruito la Oro Jackson per Roger ed era orgoglioso del proprio lavoro nonostante la condanna.',
    ],
  ],
  [
    'caesar-clown',
    'charlotte-linlin',
    843,
    872,
    [
      'Captor and deceived client. Big Mom holds Caesar captive and demands the results of research he has failed to complete.',
      'Carceriera e cliente ingannata. Big Mom tiene Caesar prigioniero e pretende i risultati di ricerche che non è riuscito a completare.',
    ],
    [
      'Former captor and deceived client. Big Mom held Caesar captive and demanded the results of research he had failed to complete.',
      'Ex carceriera e cliente ingannata. Big Mom teneva Caesar prigioniero e pretendeva i risultati di ricerche che non era riuscito a completare.',
    ],
  ],
  [
    'daifugo',
    'hyogoro',
    949,
    949,
    [
      'Prisoner he abuses. Daifugo beats Hyogoro for eating food earned with someone else’s meal tickets.',
      'Prigioniero che maltratta. Daifugo picchia Hyogoro perché mangia cibo ottenuto con i buoni pasto di un altro.',
    ],
    [
      'Prisoner he abused. Daifugo beat Hyogoro for eating food earned with someone else’s meal tickets.',
      'Prigioniero che maltrattava. Daifugo ha picchiato Hyogoro perché mangiava cibo ottenuto con i buoni pasto di un altro.',
    ],
  ],
  [
    'jinbe',
    'portgas-d-ace',
    483,
    574,
    [
      'Friend he tries to rescue. Jinbe leaves his cell and joins the escape to prevent Ace’s execution.',
      'Amico che cerca di salvare. Jinbe lascia la cella e si unisce alla fuga per impedire l’esecuzione di Ace.',
    ],
    [
      'Friend he tried to rescue. Jinbe left his cell and joined the escape to prevent Ace’s execution.',
      'Amico che ha cercato di salvare. Jinbe ha lasciato la cella e si è unito alla fuga per impedire l’esecuzione di Ace.',
    ],
  ],
  [
    'sengoku',
    'portgas-d-ace',
    483,
    574,
    [
      'Prisoner facing execution. Sengoku announces Ace’s parentage before the execution at Marineford.',
      'Prigioniero da giustiziare. Sengoku rivela l’identità del padre di Ace prima dell’esecuzione a Marineford.',
    ],
    [
      'Prisoner he wanted executed. Sengoku announced Ace’s parentage before the execution at Marineford.',
      'Prigioniero che voleva giustiziare. Sengoku ha rivelato l’identità del padre di Ace prima dell’esecuzione a Marineford.',
    ],
  ],
  [
    'kuro',
    'kaya',
    17,
    40,
    [
      'Intended victim. Kuro works as Kaya’s butler while planning to steal her inheritance.',
      'Vittima designata. Kuro lavora come maggiordomo di Kaya mentre progetta di rubarle l’eredità.',
    ],
    [
      'Intended victim. Kuro worked as Kaya’s butler while planning to steal her inheritance.',
      'Vittima designata. Kuro lavorava come maggiordomo di Kaya mentre progettava di rubarle l’eredità.',
    ],
  ],
  [
    'nojiko',
    'nami',
    43,
    94,
    [
      'Adoptive sister. Nojiko grows up with Nami and knows why she works for Arlong.',
      'Sorella adottiva. Nojiko cresce con Nami e sa perché lavora per Arlong.',
    ],
    [
      'Adoptive sister. Nojiko grew up with Nami and knew why she worked for Arlong.',
      'Sorella adottiva. Nojiko è cresciuta con Nami e sapeva perché lavorava per Arlong.',
    ],
  ],
  [
    'genzo',
    'bell-mere',
    36,
    81,
    [],
    [
      'Fellow villager. Genzo knew Bell-mère and tried to hide her daughters from Arlong.',
      'Compagna di villaggio. Genzo conosceva Bellmer e ha cercato di nascondere le sue figlie ad Arlong.',
    ],
  ],
  [
    'gold-roger',
    'silvers-rayleigh',
    400,
    506,
    [],
    [
      'First mate. Rayleigh served as Roger’s first mate until Roger disbanded the crew before turning himself in.',
      'Vicecapitano. Rayleigh è stato il vicecapitano di Roger fino a quando Roger ha sciolto la ciurma prima di consegnarsi.',
    ],
  ],
  [
    'nefertari-vivi',
    'kohza',
    127,
    211,
    [
      'Childhood friend. Kohza was Vivi’s childhood friend and now leads the rebellion against her father.',
      'Amico d’infanzia. Kosa era amico di Bibi da bambino e ora guida la ribellione contro suo padre.',
    ],
    [
      'Childhood friend. Kohza was Vivi’s childhood friend and led the rebellion against her father.',
      'Amico d’infanzia. Kosa era amico di Bibi da bambino e ha guidato la ribellione contro suo padre.',
    ],
  ],
  [
    'nefertari-cobra',
    'igaram',
    127,
    211,
    [
      'Guard captain. Igaram leads Cobra’s royal guard and protects Vivi on her mission.',
      'Capitano della guardia. Igaram guida la guardia reale di Cobra e protegge Bibi durante la missione.',
    ],
    [
      'Guard captain. Igaram leads Cobra’s royal guard and protected Vivi on her mission.',
      'Capitano della guardia. Igaram guida la guardia reale di Cobra e ha protetto Bibi durante la missione.',
    ],
  ],
  [
    'dorry',
    'brogy',
    1109,
    1076,
    [
      'Friend and duelling rival. Dorry and Brogy have continued their duel on Little Garden for a hundred years.',
      'Amico e rivale in duello. Dori e Brogi continuano da cent’anni il loro duello a Little Garden.',
    ],
    [
      'Friend and duelling rival. Dorry and Brogy duelled on Little Garden for a hundred years.',
      'Amico e rivale in duello. Dori e Brogi si sono sfidati in duello a Little Garden per cent’anni.',
    ],
  ],
  [
    'brogy',
    'dorry',
    1109,
    1076,
    [
      'Friend and duelling rival. Brogy and Dorry have continued their duel on Little Garden for a hundred years.',
      'Amico e rivale in duello. Brogi e Dori continuano da cent’anni il loro duello a Little Garden.',
    ],
    [
      'Friend and duelling rival. Brogy and Dorry duelled on Little Garden for a hundred years.',
      'Amico e rivale in duello. Brogi e Dori si sono sfidati in duello a Little Garden per cent’anni.',
    ],
  ],
  [
    'montblanc-cricket',
    'montblanc-noland',
    195,
    303,
    [
      'Ancestor. Cricket searches for the city of gold described by his ancestor Noland, whose reputation has burdened his family.',
      'Antenato. Cricket cerca la città d’oro descritta dal suo antenato Noland, la cui fama ha segnato la sua famiglia.',
    ],
    [
      'Ancestor. Cricket searched for the city of gold described by his ancestor Noland, whose reputation had burdened his family.',
      'Antenato. Cricket ha cercato la città d’oro descritta dal suo antenato Noland, la cui fama aveva segnato la sua famiglia.',
    ],
  ],
  [
    'sengoku',
    'donquixote-rosinante',
    704,
    768,
    [],
    [
      'Undercover officer. Rosinante reported to Sengoku while infiltrating Doflamingo’s crew.',
      'Ufficiale infiltrato. Rosinante riferiva a Sengoku mentre era infiltrato nella ciurma di Do Flamingo.',
    ],
  ],
  [
    'donquixote-rosinante',
    'sengoku',
    706,
    768,
    [],
    [
      'Marine superior. Rosinante reported secretly to Sengoku while infiltrating his brother’s crew.',
      'Superiore nella Marina. Rosinante faceva rapporto in segreto a Sengoku mentre era infiltrato nella ciurma di suo fratello.',
    ],
  ],
  [
    'kaku',
    'iceburg',
    244,
    347,
    [
      'Employer. Kaku works as a shipwright for Iceburg and inspects ships brought to Galley-La.',
      'Datore di lavoro. Kaku lavora come carpentiere per Iceburg e ispeziona le navi portate alla Galley-La.',
    ],
    [
      'Target of his mission. Kaku’s job with Iceburg was a cover for a CP9 mission to obtain the blueprints.',
      'Bersaglio della sua missione. Il lavoro di Kaku per Iceburg era una copertura per una missione del CP9 volta a ottenere i progetti.',
    ],
  ],
  [
    'kaku',
    'rob-lucci',
    244,
    347,
    [
      'Colleague. Kaku and Lucci both work as shipwrights for Galley-La.',
      'Collega. Kaku e Lucci lavorano come carpentieri per la Galley-La.',
    ],
    [
      'Cipher Pol partner. Kaku worked with Lucci as an undercover CP9 agent in Water Seven.',
      'Compagno nel Cipher Pol. Kaku ha lavorato con Lucci come agente del CP9 sotto copertura a Water Seven.',
    ],
  ],
  [
    'rob-lucci',
    'kaku',
    244,
    347,
    [
      'Colleague. Lucci and Kaku work together as Galley-La foremen.',
      'Collega. Lucci e Kaku lavorano insieme come capisquadra della Galley-La.',
    ],
    [
      'Cipher Pol partner. Lucci and Kaku carried out the CP9 infiltration of Water Seven together.',
      'Compagno nel Cipher Pol. Lucci e Kaku hanno svolto insieme la missione di infiltrazione del CP9 a Water Seven.',
    ],
  ],
  [
    'kalifa',
    'iceburg',
    244,
    347,
    [
      'Employer. Kalifa serves as Iceburg’s secretary in Water Seven.',
      'Datore di lavoro. Califa lavora come segretaria di Iceburg a Water Seven.',
    ],
    [
      'Target of her mission. Kalifa’s secretarial job was a cover for a CP9 mission against Iceburg.',
      'Bersaglio della sua missione. Il lavoro di Califa come segretaria era una copertura per una missione del CP9 contro Iceburg.',
    ],
  ],
  [
    'kalifa',
    'rob-lucci',
    244,
    347,
    [],
    [
      'Cipher Pol colleague. Kalifa infiltrated Water Seven alongside Lucci and the other CP9 agents.',
      'Collega nel Cipher Pol. Califa si è infiltrata a Water Seven insieme a Lucci e agli altri agenti del CP9.',
    ],
  ],
  [
    'blueno',
    'rob-lucci',
    245,
    348,
    [],
    [
      'Cipher Pol colleague. Blueno worked with Lucci in the undercover CP9 operation in Water Seven.',
      'Collega nel Cipher Pol. Blueno ha lavorato con Lucci nell’operazione sotto copertura del CP9 a Water Seven.',
    ],
  ],
  [
    'iceburg',
    'rob-lucci',
    252,
    360,
    [
      'Undercover enemy. Lucci turns against Iceburg and seeks the blueprints he protects.',
      'Nemico sotto copertura. Lucci si rivolta contro Iceburg e cerca i progetti che custodisce.',
    ],
    [
      'Undercover enemy. Lucci turned against Iceburg and sought the blueprints he protected.',
      'Nemico sotto copertura. Lucci si è rivoltato contro Iceburg e cercava i progetti che custodiva.',
    ],
  ],
  [
    'corgi',
    'iceburg',
    252,
    360,
    [
      'Person he pressures. Corgi keeps coming back with new offers for “it”, and Iceburg turns him down every time.',
      'Persona su cui fa pressioni. Coogy torna di continuo con nuove offerte per «quella cosa», e Iceburg rifiuta ogni volta.',
    ],
    [
      'Person he pressured. Corgi kept coming back with new offers for “it”, and Iceburg turned him down every time.',
      'Persona su cui faceva pressioni. Coogy tornava di continuo con nuove offerte per «quella cosa», e Iceburg rifiutava ogni volta.',
    ],
  ],
  [
    'clover',
    'vegapunk',
    1097,
    1066,
    [],
    [
      'Old acquaintance. Vegapunk knew Clover from his years as an explorer and visited Ohara after its destruction.',
      'Vecchia conoscenza. Vegapunk conosceva Clover dai suoi anni da esploratore e ha visitato Ohara dopo la sua distruzione.',
    ],
  ],
  [
    'lola',
    'absalom',
    373,
    481,
    [
      'Unrequited love of the zombie bride. The zombie bride Lola pursues Absalom and wants to marry him. He rejects her advances.',
      'Amore non ricambiato della sposa zombie. La sposa zombie Laura insegue Absalom e vuole sposarlo. Lui respinge le sue proposte.',
    ],
    [
      'Unrequited love of the zombie bride. The zombie bride Lola pursued Absalom and wanted to marry him. He rejected her advances.',
      'Amore non ricambiato della sposa zombie. La sposa zombie Laura inseguiva Absalom e voleva sposarlo. Lui respingeva le sue proposte.',
    ],
  ],
  [
    'jewelry-bonney',
    'marshall-d-teach',
    513,
    595,
    [],
    [
      'Captor. Blackbeard held Bonney prisoner and tried to trade her to the Marines for a ship.',
      'Carceriere. Barbanera ha tenuto Bonney prigioniera e ha cercato di scambiarla con la Marina in cambio di una nave.',
    ],
  ],
  [
    'tsuru',
    'donquixote-doflamingo',
    735,
    792,
    [
      'Pirate she pursues. Tsuru repeatedly pursues Doflamingo and his crew in the North Blue.',
      'Pirata a cui dà la caccia. Tsuru dà ripetutamente la caccia a Doflamingo e alla sua ciurma nel North Blue.',
    ],
    [
      'Pirate she pursued. Tsuru repeatedly pursued Doflamingo and his crew in the North Blue.',
      'Pirata a cui dava la caccia. Tsuru ha dato ripetutamente la caccia a Doflamingo e alla sua ciurma nel North Blue.',
    ],
  ],
  [
    'rosward',
    'bartholomew-kuma',
    1081,
    1054,
    [
      'Man he enslaves. Rosward uses Kuma as a slave at Mary Geoise.',
      'Uomo che tiene in schiavitù. Roswald usa Kuma come schiavo a Mary Geoise.',
    ],
    [
      'Man he enslaved. Rosward used Kuma as a slave at Mary Geoise.',
      'Uomo che teneva in schiavitù. Roswald usava Kuma come schiavo a Mary Geoise.',
    ],
  ],
  [
    'curly-dadan',
    'portgas-d-ace',
    493,
    582,
    [],
    [
      'Child she raised. Dadan was already raising Ace when Garp brought Luffy to her home.',
      'Bambino che ha cresciuto. Dadan stava già crescendo Ace quando Garp ha portato Rufy a casa sua.',
    ],
  ],
  [
    'curly-dadan',
    'monkey-d-luffy',
    493,
    582,
    [],
    [
      'Child she raised. Garp left Luffy with Dadan and her mountain bandits.',
      'Bambino che ha cresciuto. Garp ha affidato Rufy a Dadan e ai suoi briganti di montagna.',
    ],
  ],
  [
    'dogra',
    'monkey-d-luffy',
    503,
    588,
    [],
    [
      'Boy he helped raise. Dogra helped Dadan look after Luffy on Mount Colubo.',
      'Ragazzo che ha aiutato a crescere. Dogra ha aiutato Dadan a occuparsi di Rufy sul monte Colubo.',
    ],
  ],
  [
    'dogra',
    'portgas-d-ace',
    503,
    588,
    [],
    [
      'Boy he helped raise. Dogra helped look after Ace and brought him the news of Sabo’s ship being destroyed.',
      'Ragazzo che ha aiutato a crescere. Dogra ha aiutato a occuparsi di Ace e gli ha portato la notizia della distruzione della nave di Sabo.',
    ],
  ],
  [
    'magellan',
    'hannyabal',
    null,
    661,
    [
      'Deputy. Hannyabal serves under Magellan but openly wants his job.',
      'Vice. Hannyabal è il vice di Magellan ma dichiara apertamente di volerne il posto.',
    ],
    [
      'Former deputy. Hannyabal served under Magellan but openly wanted his job.',
      'Ex vice. Hannyabal era il vice di Magellan ma dichiarava apertamente di volerne il posto.',
    ],
  ],
  [
    'hody-jones',
    'neptune',
    569,
    649,
    [
      'King he seeks to overthrow. Hody plans to seize Neptune’s throne.',
      'Re che vuole rovesciare. Hody progetta di impadronirsi del trono di Nettuno.',
    ],
    [
      'King he sought to overthrow. Hody planned to seize Neptune’s throne.',
      'Re che voleva rovesciare. Hody progettava di impadronirsi del trono di Nettuno.',
    ],
  ],
  [
    'neptune',
    'shirahoshi',
    569,
    649,
    [
      'Daughter. Neptune keeps Shirahoshi under guard to protect her from Decken’s attacks.',
      'Figlia. Nettuno fa sorvegliare Shirahoshi per proteggerla dagli attacchi di Decken.',
    ],
    [
      'Daughter. Neptune kept Shirahoshi under guard to protect her from Decken’s attacks.',
      'Figlia. Nettuno faceva sorvegliare Shirahoshi per proteggerla dagli attacchi di Decken.',
    ],
  ],
  [
    'shirahoshi',
    'neptune',
    569,
    649,
    [
      'Father. Neptune is Shirahoshi’s father and fears for her safety outside the tower.',
      'Padre. Nettuno è il padre di Shirahoshi e teme per la sua sicurezza fuori dalla torre.',
    ],
    [
      'Father. Neptune is Shirahoshi’s father and feared for her safety outside the tower.',
      'Padre. Nettuno è il padre di Shirahoshi e temeva per la sua sicurezza fuori dalla torre.',
    ],
  ],
  [
    'vander-decken-ix',
    'shirahoshi',
    569,
    649,
    [
      'Target of his threats. Decken demands that Shirahoshi marry him and threatens to kill her if she refuses.',
      'Bersaglio delle sue minacce. Decken pretende che Shirahoshi lo sposi e minaccia di ucciderla se rifiuta.',
    ],
    [
      'Target of his threats. Decken demanded that Shirahoshi marry him and threatened to kill her if she refused.',
      'Bersaglio delle sue minacce. Decken pretendeva che Shirahoshi lo sposasse e minacciava di ucciderla se avesse rifiutato.',
    ],
  ],
  [
    'neptune',
    'otohime',
    546,
    626,
    [],
    [
      'Late wife. Neptune supported Otohime’s efforts to bring fish-men and humans closer together.',
      'Moglie defunta. Nettuno sosteneva gli sforzi di Otohime per avvicinare uomini-pesce e umani.',
    ],
  ],
  [
    'otohime',
    'neptune',
    546,
    626,
    [],
    [
      'Husband. Neptune supported Otohime’s efforts to improve relations with humans.',
      'Marito. Nettuno sosteneva gli sforzi di Otohime per migliorare i rapporti con gli umani.',
    ],
  ],
  [
    'minister-of-the-left',
    'otohime',
    544,
    626,
    [],
    [
      'Queen he served. The minister wanted Otohime to give her speeches from the safety of the palace.',
      'Regina che serviva. Il ministro avrebbe voluto che Otohime pronunciasse i suoi discorsi dalla sicurezza del palazzo.',
    ],
  ],
  [
    'caesar-clown',
    'trafalgar-law',
    621,
    695,
    [
      'Hostile guest. Law turns against Caesar and plans to capture him.',
      'Ospite ostile. Law si rivolta contro Caesar e progetta di catturarlo.',
    ],
    [
      'Hostile guest. Law turned against Caesar and planned to capture him.',
      'Ospite ostile. Law si è rivoltato contro Caesar e progettava di catturarlo.',
    ],
  ],
  [
    'rebecca',
    'riku-doldo-iii',
    740,
    796,
    [
      'Grandfather. Rebecca is King Riku’s granddaughter and is hated for her family name.',
      'Nonno. Rebecca è la nipote di re Riku ed è odiata per il nome della sua famiglia.',
    ],
    [
      'Grandfather. Rebecca is King Riku’s granddaughter and was hated for her family name.',
      'Nonno. Rebecca è la nipote di re Riku ed era odiata per il nome della sua famiglia.',
    ],
  ],
  [
    'charlotte-chiffon',
    'charlotte-linlin',
    843,
    872,
    [
      'Abusive mother. Big Mom mistreats Chiffon because she resembles Lola, who refused an arranged marriage.',
      'Madre violenta. Big Mom maltratta Chiffon perché somiglia a Laura, che ha rifiutato un matrimonio combinato.',
    ],
    [
      'Abusive mother. Big Mom mistreated Chiffon because she resembled Lola, who had refused an arranged marriage.',
      'Madre violenta. Big Mom maltrattava Chiffon perché somigliava a Laura, che aveva rifiutato un matrimonio combinato.',
    ],
  ],
  [
    'edward-weevil',
    'bakkin',
    1105,
    1073,
    [
      'Mother. Weevil follows his mother’s orders to hunt Whitebeard’s former allies for an inheritance.',
      'Madre. Weeble segue gli ordini della madre e dà la caccia agli ex alleati di Barbabianca per l’eredità.',
    ],
    [
      'Mother. Weevil followed his mother’s orders to hunt Whitebeard’s former allies for an inheritance.',
      'Madre. Weeble seguiva gli ordini della madre e dava la caccia agli ex alleati di Barbabianca per l’eredità.',
    ],
  ],
  [
    'bakkin',
    'edward-weevil',
    1105,
    1073,
    [
      'Son. Miss Buckin directs Weevil to pursue Whitebeard’s alleged fortune.',
      'Figlio. Miss Bakkin indirizza Weeble alla ricerca della presunta fortuna di Barbabianca.',
    ],
    [
      'Son. Miss Buckin directed Weevil to pursue Whitebeard’s alleged fortune.',
      'Figlio. Miss Bakkin indirizzava Weeble alla ricerca della presunta fortuna di Barbabianca.',
    ],
  ],
  [
    'kaido',
    'yamato',
    1076,
    1049,
    [
      'Rebellious son. Yamato is Kaido’s son and opposes his rule over Wano.',
      'Figlio ribelle. Yamato è il figlio di Kaido e si oppone al suo dominio su Wano.',
    ],
    [
      'Rebellious son. Yamato is Kaido’s son and opposed his rule over Wano.',
      'Figlio ribelle. Yamato è il figlio di Kaido e si opponeva al suo dominio su Wano.',
    ],
  ],
  [
    'yamato',
    'kaido',
    1076,
    1049,
    [
      'Father he opposes. Yamato opposes Kaido and wants to fulfil Oden’s wish to open Wano.',
      'Padre a cui si oppone. Yamato si oppone a Kaido e vuole realizzare il desiderio di Oden di aprire Wano.',
    ],
    [
      'Father he opposed. Yamato opposed Kaido and wanted to fulfil Oden’s wish to open Wano.',
      'Padre a cui si opponeva. Yamato si opponeva a Kaido e voleva realizzare il desiderio di Oden di aprire Wano.',
    ],
  ],
  [
    'shimotsuki-yasuie',
    'toko',
    940,
    943,
    [],
    [
      'Daughter. Yasuie cared for Toko, who tried to reach him before his execution.',
      'Figlia. Yasuie si prendeva cura di O-Toko, che ha cercato di raggiungerlo prima dell’esecuzione.',
    ],
  ],
  [
    'solitaire',
    'raizo',
    949,
    949,
    [
      'Thief she pursues. Solitaire orders the search for Raizo after he steals keys from the prison tower.',
      'Ladro a cui dà la caccia. Solitaire ordina di cercare Raizo dopo che ha rubato delle chiavi dalla torre della prigione.',
    ],
    [
      'Thief she pursued. Solitaire ordered the search for Raizo after he stole keys from the prison tower.',
      'Ladro a cui dava la caccia. Solitaire ha ordinato di cercare Raizo dopo che aveva rubato delle chiavi dalla torre della prigione.',
    ],
  ],
  [
    'york',
    'edison',
    1111,
    1078,
    [
      'Fellow satellite. York eats for Edison while he works on new ideas.',
      'Altro satellite. York mangia per Edison mentre lui lavora a nuove idee.',
    ],
    [
      'Fellow satellite. York ate for Edison while he worked on new ideas.',
      'Altro satellite. York mangiava per Edison mentre lui lavorava a nuove idee.',
    ],
  ],
  [
    'megalo',
    'shirahoshi',
    569,
    649,
    [
      'Princess he keeps company. Megalo is Shirahoshi’s trusted companion in the tower.',
      'Principessa a cui tiene compagnia. Megalo è il compagno fidato di Shirahoshi nella torre.',
    ],
    [
      'Princess he keeps company. Megalo is Shirahoshi’s trusted companion and was with her in the tower.',
      'Principessa a cui tiene compagnia. Megalo è il compagno fidato di Shirahoshi ed era con lei nella torre.',
    ],
  ],
  [
    'shirahoshi',
    'megalo',
    569,
    649,
    [
      'Trusted companion. Megalo is Shirahoshi’s companion during her confinement in the tower.',
      'Compagno fidato. Megalo tiene compagnia a Shirahoshi durante la sua reclusione nella torre.',
    ],
    [
      'Trusted companion. Megalo is Shirahoshi’s companion and stayed with her during her confinement in the tower.',
      'Compagno fidato. Megalo è il compagno di Shirahoshi ed è rimasto con lei durante la sua reclusione nella torre.',
    ],
  ],
  [
    'nefertari-vivi',
    'karoo',
    127,
    211,
    [
      'Companion. Karoo accompanies Vivi on her mission and stays at her side.',
      'Compagno. Karl accompagna Bibi nella missione e resta al suo fianco.',
    ],
    [
      'Companion. Karoo is Vivi’s companion and accompanied her on her mission.',
      'Compagno. Karl è il compagno di Bibi e l’ha accompagnata nella missione.',
    ],
  ],
  [
    'genzo',
    'nami',
    43,
    94,
    [
      'Girl he protects. Genzo watches over Nami and tries to protect her family from Arlong.',
      'Ragazza che protegge. Genzo veglia su Nami e cerca di proteggere la sua famiglia da Arlong.',
    ],
    [
      'Girl he cares about. Genzo watched over Nami and tried to protect her family from Arlong.',
      'Ragazza a cui vuole bene. Genzo ha vegliato su Nami e ha cercato di proteggere la sua famiglia da Arlong.',
    ],
  ],
  [
    'minister-of-the-left',
    'neptune',
    544,
    626,
    [],
    [
      'King he advises. The minister advises Neptune and questioned the risks Otohime took by speaking directly to the public.',
      'Re che consiglia. Il ministro consiglia Nettuno e metteva in dubbio i rischi corsi da Otohime parlando direttamente alla popolazione.',
    ],
  ],
  [
    'emporio-ivankov',
    'inazuma',
    451,
    548,
    [
      'Companion in the escape. Inazuma works with Ivankov in the hidden refuge inside Impel Down.',
      'Compagno nella fuga. Inazuma collabora con Ivankov nel rifugio nascosto dentro Impel Down.',
    ],
    [
      'Companion. Inazuma works with Ivankov, as in the hidden refuge inside Impel Down.',
      'Compagno. Inazuma collabora con Ivankov, come nel rifugio nascosto dentro Impel Down.',
    ],
  ],
  [
    'inazuma',
    'emporio-ivankov',
    451,
    548,
    [
      'Leader. Inazuma works alongside Ivankov in Newkama Land.',
      'Capo. Inazuma collabora con Ivankov a Newkama Land.',
    ],
    [
      'Leader. Inazuma works alongside Ivankov, as in Newkama Land.',
      'Capo. Inazuma collabora con Ivankov, come a Newkama Land.',
    ],
  ],
  [
    'leo',
    'kyros',
    736,
    793,
    [
      'Commander. Leo follows Kyros in the rebellion against Doflamingo.',
      'Comandante. Leo segue Kyros nella ribellione contro Do Flamingo.',
    ],
    [
      'Comrade in arms. Leo followed Kyros in the rebellion against Doflamingo.',
      'Compagno d’armi. Leo ha seguito Kyros nella ribellione contro Do Flamingo.',
    ],
  ],
  [
    'zeo',
    'hody-jones',
    569,
    649,
    [
      'Captain. He serves Hody during the rebellion against Ryugu Kingdom.',
      'Capitano. Serve Hody durante la ribellione contro il Regno di Ryugu.',
    ],
    [
      'Captain. He served Hody during the rebellion against Ryugu Kingdom.',
      'Capitano. Ha servito Hody durante la ribellione contro il Regno di Ryugu.',
    ],
  ],
  [
    'daruma',
    'hody-jones',
    569,
    649,
    [
      'Captain. He serves Hody during the rebellion against Ryugu Kingdom.',
      'Capitano. Serve Hody durante la ribellione contro il Regno di Ryugu.',
    ],
    [
      'Captain. He served Hody during the rebellion against Ryugu Kingdom.',
      'Capitano. Ha servito Hody durante la ribellione contro il Regno di Ryugu.',
    ],
  ],
  [
    'ikaros-much',
    'hody-jones',
    569,
    649,
    [
      'Captain. He serves Hody during the rebellion against Ryugu Kingdom.',
      'Capitano. Serve Hody durante la ribellione contro il Regno di Ryugu.',
    ],
    [
      'Captain. He served Hody during the rebellion against Ryugu Kingdom.',
      'Capitano. Ha servito Hody durante la ribellione contro il Regno di Ryugu.',
    ],
  ],
  [
    'dosun',
    'hody-jones',
    569,
    649,
    [
      'Captain. He serves Hody during the rebellion against Ryugu Kingdom.',
      'Capitano. Serve Hody durante la ribellione contro il Regno di Ryugu.',
    ],
    [
      'Captain. He served Hody during the rebellion against Ryugu Kingdom.',
      'Capitano. Ha servito Hody durante la ribellione contro il Regno di Ryugu.',
    ],
  ],
  [
    'hammond',
    'hody-jones',
    569,
    649,
    [
      'Captain. Hammond reports the Straw Hats’ arrival to Hody and receives orders to bring them to him.',
      'Capitano. Hammond riferisce a Hody l’arrivo dei Cappello di Paglia e riceve l’ordine di condurli da lui.',
    ],
    [
      'Captain. Hammond reported the Straw Hats’ arrival to Hody and received orders to bring them to him.',
      'Capitano. Hammond ha riferito a Hody l’arrivo dei Cappello di Paglia e ha ricevuto l’ordine di condurli da lui.',
    ],
  ],
  [
    'hyouzou',
    'hody-jones',
    569,
    649,
    [
      'Employer. Hyouzou fights for Hody as a hired swordsman.',
      'Datore di lavoro. Hyouzou combatte per Hody come spadaccino mercenario.',
    ],
    [
      'Employer. Hyouzou fought for Hody as a hired swordsman.',
      'Datore di lavoro. Hyouzou ha combattuto per Hody come spadaccino mercenario.',
    ],
  ],
  [
    'ankoro',
    'vander-decken-ix',
    569,
    649,
    [
      'Captain. Ankoro accompanies Vander Decken’s crew in the deep sea.',
      'Capitano. Lucetto accompagna la ciurma di Van Der Decken nelle profondità marine.',
    ],
    [
      'Captain. Ankoro accompanied Vander Decken’s crew in the deep sea.',
      'Capitano. Lucetto accompagnava la ciurma di Van Der Decken nelle profondità marine.',
    ],
  ],
  [
    'wadatsumi',
    'vander-decken-ix',
    569,
    649,
    [
      'Captain. Wadatsumi obeys Decken and attacks ships at his command.',
      'Capitano. Wadatsumi obbedisce a Decken e attacca le navi al suo comando.',
    ],
    [
      'Captain. Wadatsumi obeyed Decken and attacked ships at his command.',
      'Capitano. Wadatsumi obbediva a Decken e attaccava le navi al suo comando.',
    ],
  ],
  [
    'vander-decken-ix',
    'wadatsumi',
    569,
    649,
    [
      'Subordinate. Wadatsumi follows Decken’s orders during the attack on the Straw Hats’ ship.',
      'Subordinato. Wadatsumi segue gli ordini di Decken durante l’attacco alla nave dei Cappello di Paglia.',
    ],
    [
      'Subordinate. Wadatsumi followed Decken’s orders during the attack on the Straw Hats’ ship.',
      'Subordinato. Wadatsumi ha seguito gli ordini di Decken durante l’attacco alla nave dei Cappello di Paglia.',
    ],
  ],
  [
    'vander-decken-ix',
    'wadatsumi',
    790,
    785,
    [
      'Subordinate. Wadatsumi followed Decken’s orders during the attack on the Straw Hats’ ship.',
      'Subordinato. Wadatsumi ha seguito gli ordini di Decken durante l’attacco alla nave dei Cappello di Paglia.',
    ],
    [
      'Former subordinate. Wadatsumi followed Decken’s orders during the attack on the Straw Hats’ ship.',
      'Ex subordinato. Wadatsumi ha seguito gli ordini di Decken durante l’attacco alla nave dei Cappello di Paglia.',
    ],
  ],
  [
    'queen',
    'kaido',
    1080,
    1053,
    [
      'Captain. Queen serves Kaido as one of his All-Stars.',
      'Capitano. Queen serve Kaido come uno dei suoi All-Star.',
    ],
    [
      'Captain. Queen fought for Kaido as one of his All-Stars.',
      'Capitano. Queen ha combattuto per Kaido come uno dei suoi All-Star.',
    ],
  ],
  [
    'komurasaki',
    'toko',
    935,
    938,
    [
      'Former attendant. Toko attended Komurasaki as her kamuro.',
      'Ex assistente. O-Toko assisteva Komurasaki come sua kamuro.',
    ],
    [
      'Companion. Toko was her kamuro. The two left the Flower Capital together and remain close.',
      'Compagna. O-Toko era la sua kamuro. Le due hanno lasciato insieme la Capitale fiorita e restano legate.',
    ],
  ],
  [
    'toko',
    'komurasaki',
    935,
    938,
    [
      'Courtesan she served. Toko worked as Komurasaki’s kamuro and accompanied her procession.',
      'Cortigiana che assisteva. O-Toko lavorava come kamuro di Komurasaki e ne accompagnava il corteo.',
    ],
    [
      'Companion. Toko was Komurasaki’s kamuro. The two left the Flower Capital together and remain close.',
      'Compagna. O-Toko era la kamuro di Komurasaki. Le due hanno lasciato insieme la Capitale fiorita e restano legate.',
    ],
  ],
  [
    'kozuki-hiyori',
    'toko',
    936,
    946,
    [],
    [
      'Companion. Toko was her kamuro. The two left the Flower Capital together and remain close.',
      'Compagna. O-Toko era la sua kamuro. Le due hanno lasciato insieme la Capitale fiorita e restano legate.',
    ],
  ],
  [
    'kiku',
    'tsurujo',
    910,
    920,
    [
      'Employer. Kiku works at Tsuru’s tea house in Okobore Town.',
      'Datore di lavoro. Kiku lavora nella casa da tè di O-Tsuru a Okobore.',
    ],
    [
      'Former employer. Kiku worked at Tsuru’s tea house in Okobore Town.',
      'Ex datrice di lavoro. Kiku lavorava nella casa da tè di O-Tsuru a Okobore.',
    ],
  ],
  [
    'tsurujo',
    'kiku',
    910,
    920,
    [
      'Employee. Tsuru employs Kiku at her tea house in Okobore Town.',
      'Dipendente. O-Tsuru impiega Kiku nella propria casa da tè a Okobore.',
    ],
    [
      'Former employee. Tsuru employed Kiku at her tea house in Okobore Town.',
      'Ex dipendente. O-Tsuru impiegava Kiku nella propria casa da tè a Okobore.',
    ],
  ],
  [
    'queen',
    'kaido',
    949,
    949,
    [
      'Captain. Queen runs the Udon prison as one of Kaido’s All-Stars.',
      'Capitano. Queen dirige la prigione di Udon come uno degli All-Star di Kaido.',
    ],
    [
      'Captain. Queen serves Kaido as one of his All-Stars.',
      'Capitano. Queen serve Kaido come uno dei suoi All-Star.',
    ],
  ],
  [
    'komurasaki',
    'toko',
    928,
    null,
    [
      'Attendant. Toko attends Komurasaki as her kamuro.',
      'Assistente. O-Toko assiste Komurasaki come sua kamuro.',
    ],
    [
      'Former attendant. Toko attended Komurasaki as her kamuro.',
      'Ex assistente. O-Toko assisteva Komurasaki come sua kamuro.',
    ],
  ],
  [
    'komurasaki',
    'toko',
    null,
    933,
    [],
    [
      'Former attendant. Toko attended Komurasaki as her kamuro.',
      'Ex assistente. O-Toko assisteva Komurasaki come sua kamuro.',
    ],
  ],
  [
    'toko',
    'komurasaki',
    928,
    null,
    [
      'Courtesan she serves. Toko works as Komurasaki’s kamuro and accompanies her procession.',
      'Cortigiana che assiste. O-Toko lavora come kamuro di Komurasaki e ne accompagna il corteo.',
    ],
    [
      'Courtesan she served. Toko worked as Komurasaki’s kamuro and accompanied her procession.',
      'Cortigiana che assisteva. O-Toko lavorava come kamuro di Komurasaki e ne accompagnava il corteo.',
    ],
  ],
  [
    'toko',
    'komurasaki',
    null,
    933,
    [],
    [
      'Courtesan she served. Toko worked as Komurasaki’s kamuro and accompanied her procession.',
      'Cortigiana che assisteva. O-Toko lavorava come kamuro di Komurasaki e ne accompagnava il corteo.',
    ],
  ],
]

/** The last bookmark of a card that one not pinned here replaces. */
const REPLACED: Record<string, typeof END> = {
  'caesar-clown on donquixote-doflamingo': { episode: 827, chapter: 858 },
  'caesar-clown on vergo': { episode: 794, chapter: 833 },
  'nefertari-cobra on pell': { episode: 1118, chapter: 1084 },
  'nefertari-cobra on chaka': { episode: 1118, chapter: 1084 },
  'donquixote-doflamingo on trebol': { episode: 759, chapter: 809 },
  'donquixote-doflamingo on vergo': { episode: 723, chapter: 781 },
  'kaido on donquixote-doflamingo': { episode: 994, chapter: 984 },
  'momonosuke on monkey-d-luffy': { episode: 1084, chapter: 1056 },
  'mr-9 on miss-monday': { episode: 1180, chapter: 631 },
  'miss-monday on mr-9': { episode: 1180, chapter: 631 },
  'mr-1 on crocodile': { episode: 443, chapter: 540 },
  'crocodile on mr-1': { episode: 511, chapter: 592 },
  'usopp on ninjin-piiman-and-tamanegi': { episode: 71, chapter: 116 },
  'hatchan on arlong': { episode: 540, chapter: 621 },
  'arlong on jinbe': { episode: 543, chapter: 623 },
  'gold-roger on crocus': { episode: 459, chapter: 550 },
  'oimo-and-kashi on dorry': { episode: 1155, chapter: 1125 },
  'oimo-and-kashi on brogy': { episode: 1155, chapter: 1125 },
  'gecko-moria on oars': { episode: 489, chapter: 580 },
  'gecko-moria on hogback': { episode: 916, chapter: 924 },
  'gecko-moria on perona': { episode: 1112, chapter: 1079 },
  'gecko-moria on absalom': { episode: 377, chapter: 485 },
  'perona on gecko-moria': { episode: 916, chapter: 924 },
  'absalom on gecko-moria': { episode: 377, chapter: 485 },
  'edward-newgate on marco': { episode: 963, chapter: 963 },
  'marco on edward-newgate': { episode: 504, chapter: 589 },
  'jinbe on edward-newgate': { episode: 504, chapter: 589 },
  'aladine on jinbe': { episode: 789, chapter: 829 },
  'wadatsumi on vander-decken-ix': { episode: 789, chapter: 784 },
  'donquixote-doflamingo on caesar-clown': { episode: 732, chapter: 789 },
  'sentomaru on vegapunk': { episode: 1153, chapter: 1123 },
  'jaygarcia-saturn on borsalino': { episode: 1180, chapter: 1156 },
  'jinbe on portgas-d-ace': { episode: 504, chapter: 589 },
  'sengoku on portgas-d-ace': { episode: 703, chapter: 767 },
  'nefertari-vivi on kohza': { episode: 128, chapter: 215 },
  'dorry on brogy': { episode: 1155, chapter: 1125 },
  'brogy on dorry': { episode: 1155, chapter: 1125 },
  'sengoku on donquixote-rosinante': { episode: 741, chapter: 797 },
  'donquixote-rosinante on sengoku': { episode: 742, chapter: 797 },
  'rob-lucci on kaku': { episode: 1144, chapter: 1110 },
  'blueno on rob-lucci': { episode: 1180, chapter: 492 },
  'clover on vegapunk': { episode: 1151, chapter: 1119 },
  'lola on absalom': { episode: 796, chapter: 834 },
  'jewelry-bonney on marshall-d-teach': { episode: 1136, chapter: 1102 },
  'tsuru on donquixote-doflamingo': { episode: 745, chapter: 800 },
  'magellan on hannyabal': { episode: 1180, chapter: 664 },
  'shirahoshi on megalo': { episode: 1117, chapter: 1083 },
  'yamato on kaido': { episode: 1180, chapter: 1130 },
  'kiku on tsurujo': { episode: 1180, chapter: 1152 },
  'kozuki-hiyori on toko': { episode: 1067, chapter: 1040 },
  'york on edison': { episode: 1154, chapter: 1124 },
}

const CARD_TURNS = turnedCases(CARDS)

/** The last bookmark of a turned card, before its next turn. */
function lastOf({ card, gate, id, unit }: TurnedCase): number {
  const next = CARD_TURNS.filter(
    (turn) => turn.id === id && turn.card === card && turn.unit === unit,
  )
    .map((turn) => turn.gate - 1)
    .filter((count) => count >= gate)

  return Math.min((REPLACED[`${id} on ${card}`] ?? END)[unit], ...next)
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

/** The turns of the same card that one medium tells, the earliest first. */
function turnsOf({ card, id, unit }: Omit<TurnedCase, 'gate'>): TurnedCase[] {
  return CARD_TURNS.filter(
    (turn) => turn.id === id && turn.card === card && turn.unit === unit,
  ).toSorted((one, other) => one.gate - other.gate)
}

/**
 * A turn one medium alone tells, read in the other one: a cover the anime has
 * not, or a card the two tell at a pair of rows. Its gate there is the last
 * bookmark before that medium tells the same turn, if it does.
 */
const UNTOLD_TURNS: TurnedCase[] = CARDS.flatMap(
  ([id, card, episode, chapter, before, after]) =>
    FACTION_UNITS.filter(
      (unit) => (unit === 'episode' ? episode : chapter) === null,
    ).map((unit) => {
      const turn = { after, before, card, id, unit }
      const told = turnsOf(turn).find(
        (other) => other.after.join('') === after.join(''),
      )

      return { ...turn, gate: (told?.gate ?? END[unit] + 1) - 1 }
    }),
)

/** The card the medium does tell at a bookmark, from the turns it has. */
function oldCard(turn: TurnedCase, count: number): string[] {
  const told = turnsOf(turn)
  const last = told.findLast(({ gate }) => gate <= count)

  return last?.after ?? told.at(0)?.before ?? turn.before
}

/** The first line of each is there as what the next one replaces. */
const TURNS = lineCases(LINES).filter(({ before }) => before !== undefined)

describe('the ties #2008, #2461 and #2464 close', () => {
  it.each(TURNS)(
    'turn $id’s $field at $unit $gate',
    ({ before, field, gate, id, text, unit, until }) => {
      const at = (count: number): unknown => lineAt({ field, id, unit }, count)

      expect(at(gate - 1)).toStrictEqual(before)
      expect(at(gate)).toStrictEqual(text)
      expect(at(until)).toStrictEqual(text)
    },
  )

  it.each(CARD_TURNS)('turn $id’s card on $card at $unit $gate', (turn) => {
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
  })

  it.each(UNTOLD_TURNS)(
    'keep the turn of $id’s card on $card from the $unit reader up to $gate',
    (turn) => {
      const { gate, id, unit } = turn
      const steps = archive.dossierOf(recordIn(archive, id))?.relationships
      // A step of the other medium counts too: its number here only orders it.
      const counts = (steps ?? [])
        .map((step) => step[unit])
        .filter((count) => count !== undefined)
        .filter((count) => count <= gate)

      for (const count of [...counts, gate]) {
        expect(
          [[], oldCard(turn, count)],
          `${unit} ${String(count)}`,
        ).toContainEqual(cardOn(turn, count))
      }
    },
  )
})
