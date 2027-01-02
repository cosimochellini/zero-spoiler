import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the Black family and of the portraits.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const phoenixPortraitsLinks = {
  // mrs-black
  mrsBlackSirius: {
    character: 'sirius-black',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Sirius grimly tells Harry that the screaming portrait is his mother. He pulls the curtains shut over her.',
      it: 'Sirius spiega cupo a Harry che il ritratto urlante è sua madre. Le chiude sopra le tende.',
    },
  },
  mrsBlackTonks: {
    character: 'nymphadora-tonks',
    type: {
      en: 'Witch who wakes her portrait',
      it: 'Strega che sveglia il suo ritratto',
    },
    summary: {
      en: 'Tonks knocks over the umbrella stand in the hall. The portrait of Mrs Black wakes up and screams.',
      it: 'Tonks fa cadere il portaombrelli dell’ingresso. Il ritratto della Signora Black si sveglia e urla.',
    },
  },
  mrsBlackDisowned: {
    character: 'sirius-black',
    type: { en: 'Son she disowns', it: 'Figlio che rinnega' },
    summary: {
      en: 'Sirius ran away from home at sixteen. His mother burned his name off the family tree.',
      it: 'Sirius scappò di casa a sedici anni. Sua madre bruciò il suo nome sull’albero genealogico.',
    },
  },
  mrsBlackRegulus: {
    character: 'regulus-black',
    type: { en: 'Favourite son', it: 'Figlio preferito' },
    summary: {
      en: 'Sirius was always told that Regulus was the better son.',
      it: 'A Sirius dicevano sempre che Regulus era un figlio migliore di lui.',
    },
  },
  mrsBlackKreacher: {
    character: 'kreacher',
    type: { en: 'Devoted house-elf', it: 'Elfo domestico devoto' },
    summary: {
      en: 'Kreacher still serves Mrs Black in his heart. He mutters to her portrait and repeats her insults.',
      it: 'In cuor suo Kreacher serve ancora la Signora Black. Borbotta davanti al suo ritratto e ripete i suoi insulti.',
    },
  },
  mrsBlackAlphard: {
    character: 'alphard-black',
    type: {
      en: 'Relative she strikes off the tree',
      it: 'Parente che cancella dall’albero',
    },
    summary: {
      en: 'Alphard left gold to Sirius. Mrs Black burned his name off the tapestry too, and Sirius tells Harry that this is probably why.',
      it: 'Alphard lasciò dell’oro a Sirius. La Signora Black bruciò anche il suo nome sull’arazzo, e Sirius dice a Harry che il motivo è probabilmente questo.',
    },
  },
  mrsBlackAraminta: {
    character: 'araminta-meliflua',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'Araminta Meliflua is a cousin of Mrs Black. She tried to have the hunting of Muggles made legal.',
      it: 'Araminta Meliflua è una cugina della Signora Black. Cercò di far rendere legale la caccia ai Babbani.',
    },
  },
  // andromeda-tonks
  andromedaTonksSirius: {
    character: 'sirius-black',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'Andromeda is the cousin Sirius liked best. The family burned both their names off the tapestry.',
      it: 'Andromeda è la cugina che Sirius preferiva. La famiglia bruciò i nomi di tutti e due sull’arazzo.',
    },
  },
  andromedaTonksTed: {
    character: 'ted-tonks',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Andromeda married Ted, who is Muggle-born. The Blacks struck her off the family tree for it.',
      it: 'Andromeda sposò Ted, che è nato Babbano. Per questo i Black la cancellarono dall’albero genealogico.',
    },
  },
  andromedaTonksTonks: {
    character: 'nymphadora-tonks',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Andromeda is the mother of Tonks, the young Auror in the Order.',
      it: 'Andromeda è la madre di Tonks, la giovane Auror dell’Ordine.',
    },
  },
  andromedaTonksBellatrix: {
    character: 'mrs-lestrange',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Bellatrix made the kind of marriage the Blacks wanted. She is still on the tapestry, and Andromeda is not.',
      it: 'Bellatrix fece il matrimonio che i Black volevano. Lei è ancora sull’arazzo, Andromeda no.',
    },
  },
  andromedaTonksNarcissa: {
    character: 'narcissa-malfoy',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Narcissa married Lucius Malfoy, a pure-blood. Andromeda chose differently.',
      it: 'Narcissa sposò Lucius Malfoy, un Purosangue. Andromeda scelse in modo diverso.',
    },
  },
  // ted-tonks
  tedTonksAndromeda: {
    character: 'andromeda-tonks',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Ted is Muggle-born. Andromeda Black married him, and her family cut her off.',
      it: 'Ted è nato Babbano. Andromeda Black lo sposò, e la famiglia ruppe con lei.',
    },
  },
  tedTonksTonks: {
    character: 'nymphadora-tonks',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Ted is the father of Tonks, who works as an Auror.',
      it: 'Ted è il padre di Tonks, che lavora come Auror.',
    },
  },
  // regulus-black
  regulusBlackSirius: {
    character: 'sirius-black',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Sirius calls Regulus an idiot for believing what their parents taught them.',
      it: 'Sirius dà dell’idiota a Regulus perché credeva a quello che insegnavano i genitori.',
    },
  },
  regulusBlackMother: {
    character: 'mrs-black',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Regulus was the son who pleased his parents. They were proud of him when he joined the Death Eaters.',
      it: 'Regulus era il figlio che accontentava i genitori. Quando si unì ai Mangiamorte furono fieri di lui.',
    },
  },
  regulusBlackVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Master he tried to leave',
      it: 'Padrone che cercò di lasciare',
    },
    summary: {
      en: 'Regulus became a Death Eater. Sirius says that he took fright, tried to back out and was killed.',
      it: 'Regulus diventò un Mangiamorte. Sirius dice che ebbe paura, cercò di tirarsi indietro e fu ucciso.',
    },
  },
  // alphard-black
  alphardBlackSirius: {
    character: 'sirius-black',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Alphard left Sirius a good deal of gold. With it Sirius could live on his own.',
      it: 'Alphard lasciò a Sirius parecchio oro. Grazie a quello Sirius poté vivere per conto suo.',
    },
  },
  alphardBlackMother: {
    character: 'mrs-black',
    type: {
      en: 'Relative who strikes him off the tree',
      it: 'Parente che lo cancella dall’albero',
    },
    summary: {
      en: 'Mrs Black burned Alphard’s name off the tapestry. Sirius tells Harry that it was probably because Alphard had left him gold.',
      it: 'La Signora Black bruciò il nome di Alphard sull’arazzo. Sirius dice a Harry che probabilmente fu perché Alphard gli aveva lasciato dell’oro.',
    },
  },
  // araminta-meliflua
  aramintaMelifluaCousin: {
    character: 'mrs-black',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'Araminta was a cousin of Sirius’s mother. She wanted a law that allowed people to hunt Muggles.',
      it: 'Araminta era una cugina della madre di Sirius. Voleva una legge che permettesse di dare la caccia ai Babbani.',
    },
  },
  aramintaMelifluaSirius: {
    character: 'sirius-black',
    type: {
      en: 'Relative who tells about her',
      it: 'Parente che parla di lei',
    },
    summary: {
      en: 'Sirius tells Harry that Araminta tried to make Muggle-hunting legal. He uses her to show what his family is like.',
      it: 'Sirius racconta a Harry che Araminta cercò di rendere legale la caccia ai Babbani. È un esempio di com’è la sua famiglia.',
    },
  },
  // elladora-black
  elladoraBlackKreacher: {
    character: 'kreacher',
    type: {
      en: 'House-elf who admires her custom',
      it: 'Elfo domestico che ammira la sua usanza',
    },
    summary: {
      en: 'Elladora had old house-elves beheaded when they could no longer carry the tea tray. Kreacher would like the same end.',
      it: 'Elladora faceva decapitare gli elfi domestici troppo vecchi per portare il vassoio del tè. Kreacher vorrebbe la stessa fine.',
    },
  },
  elladoraBlackSirius: {
    character: 'sirius-black',
    type: {
      en: 'Relative who tells her story',
      it: 'Parente che racconta la sua storia',
    },
    summary: {
      en: 'Sirius speaks of his relative Elladora with irony. Her custom explains the heads on the wall by the stairs.',
      it: 'Sirius parla con ironia della sua parente Elladora. La sua usanza spiega le teste appese lungo le scale.',
    },
  },
  // phineas-nigellus
  phineasNigellusSirius: {
    character: 'sirius-black',
    type: { en: 'Great-great-grandson', it: 'Trisnipote' },
    summary: {
      en: 'Sirius is the great-great-grandson of Phineas. He says that Hogwarts never had a less popular headmaster.',
      it: 'Sirius è il trisnipote di Phineas. Dice che Hogwarts non ha mai avuto un preside meno amato.',
    },
  },
  phineasNigellusDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who gives him orders',
      it: 'Preside che gli dà ordini',
    },
    summary: {
      en: 'A portrait of Phineas hangs in Dumbledore’s office. Dumbledore sends him to his other portrait with urgent news.',
      it: 'Un ritratto di Phineas è appeso nell’ufficio di Silente. Silente lo manda nell’altro suo ritratto con notizie urgenti.',
    },
  },
  phineasNigellusMessage: {
    character: 'sirius-black',
    type: { en: 'Man he takes news to', it: 'Uomo a cui porta notizie' },
    summary: {
      en: 'Phineas has a portrait in the house of Sirius’s family too. He goes there to say that Mr Weasley is hurt.',
      it: 'Phineas ha un ritratto anche nella casa della famiglia di Sirius. Va lì a dire che il signor Weasley è ferito.',
    },
  },
  phineasNigellusArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Wounded man he brings news of',
      it: 'Ferito di cui porta notizie',
    },
    summary: {
      en: 'Mr Weasley is attacked at night. Phineas carries the news from one portrait to the other.',
      it: 'Il signor Weasley viene aggredito di notte. Phineas porta la notizia da un ritratto all’altro.',
    },
  },
  phineasNigellusHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he scolds', it: 'Ragazzo che rimprovera' },
    summary: {
      en: 'Harry wants to run away from Sirius’s house. Phineas passes on Dumbledore’s order to stay, and mocks him.',
      it: 'Harry vuole scappare dalla casa di Sirius. Phineas gli riferisce l’ordine di Silente di restare, e lo prende in giro.',
    },
  },
  phineasNigellusFudge: {
    character: 'cornelius-fudge',
    type: { en: 'Minister he talks back to', it: 'Ministro a cui risponde' },
    summary: {
      en: 'Dumbledore escapes under Fudge’s nose. Phineas tells Fudge that, like it or not, Dumbledore has style.',
      it: 'Silente scappa sotto il naso di Caramell. Phineas dice a Caramell che, piaccia o no, Silente ha stile.',
    },
  },
  phineasNigellusSiriusDeath: {
    character: 'sirius-black',
    type: { en: 'Great-great-grandson he loses', it: 'Trisnipote che perde' },
    summary: {
      en: 'Phineas used to call Sirius worthless. Even so, the news of his death upsets him.',
      it: 'Phineas diceva che Sirius non valeva niente. Eppure la notizia della sua morte lo turba.',
    },
  },
  phineasNigellusFortescue: {
    character: 'fortescue-headmaster',
    type: {
      en: 'Former headmaster who tells him off',
      it: 'Ex preside che lo sgrida',
    },
    summary: {
      en: 'Phineas pretends to be asleep when Dumbledore needs him. The portrait of Fortescue shouts at him for it.',
      it: 'Phineas finge di dormire quando Silente ha bisogno di lui. Il ritratto di Fortescue lo sgrida a gran voce.',
    },
  },
  // everard
  everardDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who sends him out',
      it: 'Preside che lo manda in missione',
    },
    summary: {
      en: 'Everard has a portrait in Dumbledore’s office and one at the Ministry. Dumbledore sends him to raise the alarm.',
      it: 'Everard ha un ritratto nell’ufficio di Silente e uno al Ministero. Silente lo manda a dare l’allarme.',
    },
  },
  everardArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Wounded man he helps to save',
      it: 'Ferito che aiuta a salvare',
    },
    summary: {
      en: 'Everard makes sure that Mr Weasley is found at the Ministry. Then he reports back to Dumbledore.',
      it: 'Everard fa in modo che il signor Weasley sia trovato al Ministero. Poi torna a riferire a Silente.',
    },
  },
  everardDilys: {
    character: 'dilys-derwent',
    type: {
      en: 'Former headmistress sent out with him',
      it: 'Ex preside mandata in missione con lui',
    },
    summary: {
      en: 'Dumbledore sends Everard to the Ministry and Dilys to St Mungo’s on the same night.',
      it: 'Silente manda Everard al Ministero e Dilys al San Mungo la stessa notte.',
    },
  },
  everardElfrida: {
    character: 'elfrida-cragg',
    type: { en: 'Portrait he runs to', it: 'Ritratto da cui corre' },
    summary: {
      en: 'Everard runs to the portrait of Elfrida Cragg at the Ministry. From there he sees Mr Weasley carried past.',
      it: 'Everard corre fino al ritratto di Elfrida Cragg al Ministero. Da lì vede passare il signor Weasley, portato a braccia.',
    },
  },
  // dilys-derwent
  dilysDerwentDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who sends her out',
      it: 'Preside che la manda in missione',
    },
    summary: {
      en: 'Dilys has a portrait in Dumbledore’s office and one at St Mungo’s. Dumbledore asks her to watch for Mr Weasley.',
      it: 'Dilys ha un ritratto nell’ufficio di Silente e uno al San Mungo. Silente le chiede di stare attenta all’arrivo del signor Weasley.',
    },
  },
  dilysDerwentArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Wounded man she looks out for',
      it: 'Ferito di cui attende l’arrivo',
    },
    summary: {
      en: 'From her frame at St Mungo’s Dilys sees Mr Weasley brought in. She tells Dumbledore that he looks bad.',
      it: 'Dalla sua cornice al San Mungo Dilys vede arrivare il signor Weasley. Dice a Silente che ha un brutto aspetto.',
    },
  },
  dilysDerwentEverard: {
    character: 'everard',
    type: {
      en: 'Former headmaster sent out with her',
      it: 'Ex preside mandato in missione con lei',
    },
    summary: {
      en: 'Dilys and Everard leave their frames together. He goes to the Ministry, she goes to St Mungo’s.',
      it: 'Dilys ed Everard lasciano insieme le cornici. Lui va al Ministero, lei al San Mungo.',
    },
  },
  // elfrida-cragg
  elfridaCraggEverard: {
    character: 'everard',
    type: {
      en: 'Portrait who visits hers',
      it: 'Ritratto che viene a trovarla',
    },
    summary: {
      en: 'Everard runs to Elfrida’s portrait at the Ministry, because he can see more from there.',
      it: 'Everard corre nel ritratto di Elfrida al Ministero, perché da lì si vede meglio.',
    },
  },
  elfridaCraggArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Wounded man carried past her',
      it: 'Ferito che le passa davanti',
    },
    summary: {
      en: 'Mr Weasley is carried past Elfrida’s portrait on the night of the attack.',
      it: 'Il signor Weasley viene portato a braccia davanti al ritratto di Elfrida la notte dell’aggressione.',
    },
  },
  // urquhart-rackharrow
  urquhartRackharrowArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Patient taken to the ward with his portrait',
      it: 'Paziente portato nel reparto con il suo ritratto',
    },
    summary: {
      en: 'After the snake’s attack Mr Weasley is taken to St Mungo’s. They put him in the ward where the portrait of Urquhart Rackharrow hangs.',
      it: 'Dopo l’attacco del serpente il signor Weasley viene portato al San Mungo. Lo mettono nel reparto dove è appeso il ritratto di Urquhart Rackharrow.',
    },
  },
  urquhartRackharrowHarry: {
    character: 'harry-potter',
    type: { en: 'Visitor to the ward', it: 'Visitatore del reparto' },
    summary: {
      en: 'Harry visits the ward where the portrait of Urquhart Rackharrow hangs. He invented a terrible curse.',
      it: 'Harry va in visita nel reparto dove è appeso il ritratto di Urquhart Rackharrow. Inventò una maledizione terribile.',
    },
  },
  // fortescue-headmaster
  fortescueHeadmasterFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who makes him angry',
      it: 'Ministro che lo fa arrabbiare',
    },
    summary: {
      en: 'A criminal goes free because he spied for Umbridge. Fortescue shouts at Fudge from his frame that this is corruption.',
      it: 'Un criminale resta libero perché ha fatto la spia per la Umbridge. Dalla cornice Fortescue grida a Caramell che è corruzione.',
    },
  },
  fortescueHeadmasterDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he stands up for',
      it: 'Preside di cui prende le difese',
    },
    summary: {
      en: 'On the night Mr Weasley is hurt, Dumbledore needs help from the portraits of the old heads. Fortescue thinks it is their duty to obey.',
      it: 'La notte in cui il signor Weasley è ferito, Silente chiede aiuto ai ritratti degli ex presidi. Per Fortescue obbedire è un dovere.',
    },
  },
  fortescueHeadmasterPhineas: {
    character: 'phineas-nigellus',
    type: { en: 'Former headmaster he tells off', it: 'Ex preside che sgrida' },
    summary: {
      en: 'Phineas does not feel like helping when Mr Weasley is hurt. Fortescue shouts at him from his own frame.',
      it: 'Phineas non ha voglia di aiutare quando il signor Weasley è ferito. Fortescue lo sgrida dalla sua cornice.',
    },
  },
} satisfies Record<string, Relationship>

const links = phoenixPortraitsLinks

export const phoenixPortraitsRelationships = {
  'mrs-black': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: [links.mrsBlackSirius, links.mrsBlackTonks],
    },
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.mrsBlackDisowned,
        links.mrsBlackKreacher,
        links.mrsBlackRegulus,
        links.mrsBlackAlphard,
        links.mrsBlackAraminta,
      ],
    },
  ],
  'andromeda-tonks': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.andromedaTonksTonks,
        links.andromedaTonksTed,
        links.andromedaTonksSirius,
        links.andromedaTonksBellatrix,
        links.andromedaTonksNarcissa,
      ],
    },
  ],
  'ted-tonks': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [links.tedTonksAndromeda, links.tedTonksTonks],
    },
  ],
  'regulus-black': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.regulusBlackSirius,
        links.regulusBlackVoldemort,
        links.regulusBlackMother,
      ],
    },
  ],
  'alphard-black': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [links.alphardBlackSirius, links.alphardBlackMother],
    },
  ],
  'araminta-meliflua': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [links.aramintaMelifluaCousin, links.aramintaMelifluaSirius],
    },
  ],
  'elladora-black': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [links.elladoraBlackKreacher, links.elladoraBlackSirius],
    },
  ],
  'phineas-nigellus': [
    { ...NOT_SHOWN, chapter: 100, value: [links.phineasNigellusSirius] },
    {
      ...NOT_SHOWN,
      chapter: 116,
      film: 5,
      value: [
        links.phineasNigellusDumbledore,
        links.phineasNigellusMessage,
        links.phineasNigellusArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.phineasNigellusDumbledore,
        links.phineasNigellusHarry,
        links.phineasNigellusMessage,
        links.phineasNigellusArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.phineasNigellusDumbledore,
        links.phineasNigellusHarry,
        links.phineasNigellusMessage,
        links.phineasNigellusFudge,
        links.phineasNigellusFortescue,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.phineasNigellusSiriusDeath,
        links.phineasNigellusDumbledore,
        links.phineasNigellusHarry,
        links.phineasNigellusFudge,
        links.phineasNigellusFortescue,
      ],
    },
  ],
  'everard': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      film: 5,
      value: [links.everardDumbledore, links.everardArthur],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.everardDumbledore,
        links.everardArthur,
        links.everardElfrida,
        links.everardDilys,
      ],
    },
  ],
  'dilys-derwent': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [
        links.dilysDerwentDumbledore,
        links.dilysDerwentArthur,
        links.dilysDerwentEverard,
      ],
    },
  ],
  'elfrida-cragg': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [links.elfridaCraggEverard, links.elfridaCraggArthur],
    },
  ],
  'urquhart-rackharrow': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [links.urquhartRackharrowArthur, links.urquhartRackharrowHarry],
    },
  ],
  'fortescue-headmaster': [
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.fortescueHeadmasterFudge,
        links.fortescueHeadmasterPhineas,
        links.fortescueHeadmasterDumbledore,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
