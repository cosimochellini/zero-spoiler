import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the sixth story’s last characters.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // yaxley
  yaxleyVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Master he did not look for',
      it: 'Signore che non ha cercato',
    },
    summary: {
      en: 'When Voldemort lost his powers, Yaxley thought that he was finished. He did not try to find him.',
      it: 'Quando Voldemort perse i poteri, Yaxley pensò che fosse finito. Non provò a cercarlo.',
    },
  },
  yaxleySnape: {
    character: 'severus-snape',
    type: { en: 'Man who names him', it: 'Uomo che fa il suo nome' },
    summary: {
      en: 'Bellatrix asks Snape why he never looked for Voldemort. Snape answers that Yaxley and many others did not either.',
      it: 'Bellatrix chiede a Piton perché non ha mai cercato Voldemort. Piton risponde che non lo hanno fatto neanche Yaxley e molti altri.',
    },
  },
  yaxleyBellatrix: {
    character: 'mrs-lestrange',
    type: {
      en: 'Death Eater who did look',
      it: 'Mangiamorte che invece ha cercato',
    },
    summary: {
      en: 'Bellatrix went to Azkaban because she tried to find Voldemort. Yaxley did nothing of the kind.',
      it: 'Bellatrix è finita ad Azkaban perché ha cercato di ritrovare Voldemort. Yaxley non ha fatto niente del genere.',
    },
  },
  yaxleyGreyback: {
    character: 'fenrir-greyback',
    type: {
      en: 'Follower who did the same',
      it: 'Seguace che ha fatto lo stesso',
    },
    summary: {
      en: 'Snape names Greyback along with Yaxley. Neither of them searched for Voldemort after his fall.',
      it: 'Piton nomina Greyback insieme a Yaxley. Nessuno dei due ha cercato Voldemort dopo la sua caduta.',
    },
  },
  // inferi
  inferiVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard who made an army of them',
      it: 'Mago che ne aveva fatto un esercito',
    },
    summary: {
      en: 'Voldemort used Inferi when he was in power the first time. He had killed enough people to make an army of them.',
      it: 'Voldemort usava gli Inferi la prima volta che era al potere. Aveva ucciso abbastanza persone da farne un esercito.',
    },
  },
  inferiDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man who explains what they are',
      it: 'Uomo che spiega che cosa sono',
    },
    summary: {
      en: 'Dumbledore tells Harry that Inferi are corpses. A Dark wizard bewitches them, and they do as he says.',
      it: 'Silente spiega a Harry che gli Inferi sono cadaveri. Un mago oscuro li strega, e loro fanno quello che vuole.',
    },
  },
  inferiHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who asks about them', it: 'Ragazzo che chiede di loro' },
    summary: {
      en: 'Harry has read about Inferi in a Ministry leaflet. He asks Dumbledore what they are.',
      it: 'Harry ha letto degli Inferi in un opuscolo del Ministero. Chiede a Silente che cosa sono.',
    },
  },
  inferiMundungus: {
    character: 'mundungus-fletcher',
    type: {
      en: 'Thief who pretends to be one',
      it: 'Ladro che finge di essere uno di loro',
    },
    summary: {
      en: 'Mundungus pretends to be an Inferius to rob a house. He is arrested and sent to Azkaban.',
      it: 'Mundungus si finge un Inferius per rubare in una casa. Viene arrestato e mandato ad Azkaban.',
    },
  },
  inferiVoldemortCave: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard whose secret they guard',
      it: 'Mago di cui custodiscono il segreto',
    },
    summary: {
      en: 'Voldemort hid a Horcrux in a cave by the sea. The Inferi lie in the lake there.',
      it: 'Voldemort ha nascosto un Horcrux in una caverna sul mare. Gli Inferi giacciono nel lago al suo interno.',
    },
  },
  inferiHarryLake: {
    character: 'harry-potter',
    type: { en: 'Boy they drag away', it: 'Ragazzo che trascinano via' },
    summary: {
      en: 'Harry takes water from the lake for Dumbledore, and the Inferi wake. They seize him, and his spells do not stop them.',
      it: 'Harry prende l’acqua del lago per Silente, e gli Inferi si svegliano. Lo afferrano, e i suoi incantesimi non li fermano.',
    },
  },
  inferiDumbledoreFire: {
    character: 'albus-dumbledore',
    type: { en: 'Man who drives them back', it: 'Uomo che li respinge' },
    summary: {
      en: 'Dumbledore is very weak from the potion in the cave. He still makes a great fire, and the Inferi let Harry go.',
      it: 'Silente è debolissimo per la pozione della caverna. Riesce comunque a creare un grande fuoco, e gli Inferi lasciano andare Harry.',
    },
  },
  // arnold
  arnoldGinny: {
    character: 'ginny-weasley',
    type: { en: 'Girl he belongs to', it: 'Ragazza a cui appartiene' },
    summary: {
      en: 'Ginny chose Arnold in her brothers’ shop. She takes him with her to Hogwarts.',
      it: 'Ginny ha scelto Arnold nel negozio dei fratelli. Lo porta con sé a Hogwarts.',
    },
  },
  arnoldFred: {
    character: 'fred-weasley',
    type: {
      en: 'One of the twins who bred him',
      it: 'Uno dei gemelli che lo hanno allevato',
    },
    summary: {
      en: 'Fred and his twin breed Pygmy Puffs and sell them in their shop. Arnold is one of them.',
      it: 'Fred e il suo gemello allevano Puffole Pigmee e le vendono nel loro negozio. Arnold è una di queste.',
    },
  },
  arnoldGeorge: {
    character: 'george-weasley',
    type: {
      en: 'The other twin who bred him',
      it: 'L’altro gemello che lo ha allevato',
    },
    summary: {
      en: 'George runs the shop with Fred. Arnold came from there before he went to live with Ginny.',
      it: 'George gestisce il negozio con Fred. Arnold stava lì, prima di andare a vivere con Ginny.',
    },
  },
  arnoldCrookshanks: {
    character: 'crookshanks',
    type: { en: 'Cat who follows him', it: 'Gatto che lo segue' },
    summary: {
      en: 'Arnold is riding on Ginny’s shoulder. Crookshanks walks behind them, with his yellow eyes fixed on him.',
      it: 'Arnold sta sulla spalla di Ginny. Grattastinchi cammina dietro di loro, con gli occhi gialli fissi su di lui.',
    },
  },
  // amycus-carrow
  amycusCarrowDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he helps to corner',
      it: 'Preside che aiuta a intrappolare',
    },
    summary: {
      en: 'Amycus is one of the Death Eaters who find Dumbledore, weak and tired, at the top of a tower. He is there when Dumbledore dies.',
      it: 'Amycus è uno dei Mangiamorte che trovano Silente, debole e stanco, in cima a una torre. È lì quando Silente muore.',
    },
  },
  amycusCarrowAlecto: {
    character: 'alecto-carrow',
    type: { en: 'Death Eater at his side', it: 'Mangiamorte al suo fianco' },
    summary: {
      en: 'Alecto and Amycus get into Hogwarts together. After Dumbledore’s death they both flee from the tower.',
      it: 'Alecto e Amycus entrano insieme a Hogwarts. Dopo la morte di Silente scappano tutti e due dalla torre.',
    },
  },
  amycusCarrowDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy who lets him in', it: 'Ragazzo che lo fa entrare' },
    summary: {
      en: 'Draco lets Amycus and the other Death Eaters into Hogwarts. They wait for him to kill Dumbledore, but he cannot do it.',
      it: 'Draco fa entrare a Hogwarts Amycus e gli altri Mangiamorte. Loro aspettano che uccida Silente, ma lui non ci riesce.',
    },
  },
  amycusCarrowSnape: {
    character: 'severus-snape',
    type: { en: 'Man who kills Dumbledore', it: 'Uomo che uccide Silente' },
    summary: {
      en: 'Snape joins Amycus and the others on the tower. He kills Dumbledore himself, and they all run.',
      it: 'Piton raggiunge Amycus e gli altri sulla torre. Uccide Silente di persona, e tutti scappano.',
    },
  },
  amycusCarrowVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he serves', it: 'Signore che serve' },
    summary: {
      en: 'Amycus is one of Voldemort’s Death Eaters. He takes part in the attack on Hogwarts for him.',
      it: 'Amycus è uno dei Mangiamorte di Voldemort. Partecipa per lui all’attacco a Hogwarts.',
    },
  },
  amycusCarrowDumbledoreMocks: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster he mocks', it: 'Preside che deride' },
    summary: {
      en: 'Amycus laughs at Dumbledore because he is so weak. Dumbledore calmly answers that old age may come to him too, if he is lucky.',
      it: 'Amycus ride di Silente perché è così debole. Lui risponde con calma che la vecchiaia può toccare anche a lui, se è fortunato.',
    },
  },
  amycusCarrowGinny: {
    character: 'ginny-weasley',
    type: { en: 'Girl he duels', it: 'Ragazza con cui duella' },
    summary: {
      en: 'Amycus throws one Cruciatus Curse after another at Ginny. She keeps dodging them.',
      it: 'Amycus lancia a Ginny una Maledizione Cruciatus dopo l’altra. Lei continua a schivarle.',
    },
  },
  amycusCarrowHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who knocks him down', it: 'Ragazzo che lo atterra' },
    summary: {
      en: 'Harry sees Amycus attacking Ginny. He hits him with a jinx that throws him against the wall.',
      it: 'Harry vede Amycus che attacca Ginny. Lo colpisce con una fattura che lo scaraventa contro il muro.',
    },
  },
  amycusCarrowMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who drives him off',
      it: 'Insegnante che lo mette in fuga',
    },
    summary: {
      en: 'Professor McGonagall sends spell after spell at Amycus and Alecto. They run with their arms over their heads.',
      it: 'La professoressa McGranitt lancia un incantesimo dopo l’altro contro Amycus e Alecto. Loro scappano con le braccia sopra la testa.',
    },
  },
  // alecto-carrow
  alectoCarrowDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster she sees die', it: 'Preside che vede morire' },
    summary: {
      en: 'Alecto climbs a tower at Hogwarts with the other Death Eaters. Dumbledore is there, and she watches him die.',
      it: 'Alecto sale su una torre di Hogwarts con gli altri Mangiamorte. Lì c’è Silente, e lei lo vede morire.',
    },
  },
  alectoCarrowAmycus: {
    character: 'amycus-carrow',
    type: { en: 'Death Eater at her side', it: 'Mangiamorte al suo fianco' },
    summary: {
      en: 'Amycus is with Alecto in the attack on Hogwarts. They go up the tower together and run away together.',
      it: 'Amycus è con Alecto nell’attacco a Hogwarts. Salgono insieme sulla torre e insieme scappano.',
    },
  },
  alectoCarrowDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy who lets her in', it: 'Ragazzo che la fa entrare' },
    summary: {
      en: 'Draco finds a way to bring the Death Eaters into Hogwarts. Alecto is one of them.',
      it: 'Draco trova il modo di far entrare i Mangiamorte a Hogwarts. Alecto è una di loro.',
    },
  },
  alectoCarrowSnape: {
    character: 'severus-snape',
    type: { en: 'Man who kills Dumbledore', it: 'Uomo che uccide Silente' },
    summary: {
      en: 'Alecto and the others wait for Draco to act. Then Snape arrives and kills Dumbledore in his place.',
      it: 'Alecto e gli altri aspettano che Draco agisca. Poi arriva Piton e uccide Silente al posto suo.',
    },
  },
  alectoCarrowVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master she serves', it: 'Signore che serve' },
    summary: {
      en: 'Alecto is a Death Eater, one of Voldemort’s followers. She goes into Hogwarts for him.',
      it: 'Alecto è una Mangiamorte, una dei seguaci di Voldemort. Entra a Hogwarts per lui.',
    },
  },
  alectoCarrowDumbledoreJokes: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster whose manners annoy her',
      it: 'Preside che la irrita con la sua cortesia',
    },
    summary: {
      en: 'Dumbledore greets Alecto politely. She asks if his little jokes will help him on his deathbed, and he says that they are just good manners.',
      it: 'Silente saluta Alecto con cortesia. Lei chiede se le battute lo aiuteranno in punto di morte, e lui risponde che è solo buona educazione.',
    },
  },
  alectoCarrowMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who drives her off',
      it: 'Insegnante che la mette in fuga',
    },
    summary: {
      en: 'Alecto comes down from the tower into a battle. Professor McGonagall’s spells make her run.',
      it: 'Alecto scende dalla torre e si trova in mezzo a una battaglia. Gli incantesimi della professoressa McGranitt la fanno scappare.',
    },
  },
  alectoCarrowHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who trips her up', it: 'Ragazzo che la fa inciampare' },
    summary: {
      en: 'Harry gets to the school grounds before Alecto and Amycus. His jinx hits one of them, and the other falls too.',
      it: 'Harry arriva nel parco della scuola prima di Alecto e Amycus. La sua fattura colpisce uno dei due, e cade anche l’altro.',
    },
  },
  // gibbon
  gibbonLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Man the deadly curse just misses',
      it: 'Uomo mancato di poco dalla maledizione',
    },
    summary: {
      en: 'Gibbon runs back into the fight, close to Lupin. A Killing Curse misses Lupin and hits Gibbon.',
      it: 'Gibbon torna di corsa nella battaglia, vicino a Lupin. Un Anatema che Uccide manca Lupin e colpisce Gibbon.',
    },
  },
  gibbonDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he will not wait for',
      it: 'Preside che non vuole aspettare',
    },
    summary: {
      en: 'Gibbon goes up the tower alone, and the Dark Mark appears above it. Lupin thinks that he did not want to face Dumbledore by himself.',
      it: 'Gibbon sale da solo sulla torre, e lì sopra appare il Marchio Nero. Lupin pensa che non volesse affrontare Silente da solo.',
    },
  },
  gibbonDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy who lets him in', it: 'Ragazzo che lo fa entrare' },
    summary: {
      en: 'Draco brings Gibbon and the other Death Eaters into Hogwarts. Gibbon does not leave it alive.',
      it: 'Draco fa entrare a Hogwarts Gibbon e gli altri Mangiamorte. Gibbon non ne esce vivo.',
    },
  },
  gibbonTonks: {
    character: 'nymphadora-tonks',
    type: {
      en: 'Auror who sees the battle',
      it: 'Auror che vede la battaglia',
    },
    summary: {
      en: 'Tonks says that her side was losing, even with Gibbon down. The other Death Eaters were ready to fight to the death.',
      it: 'Tonks dice che la sua parte stava perdendo, anche con Gibbon a terra. Gli altri Mangiamorte erano pronti a combattere fino alla morte.',
    },
  },
  gibbonHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who hears how he died',
      it: 'Ragazzo che sente come è morto',
    },
    summary: {
      en: 'Harry was not there when Gibbon fell. Lupin tells him about it in the hospital wing.',
      it: 'Harry non c’era quando Gibbon è caduto. Lupin glielo racconta in infermeria.',
    },
  },
} satisfies Record<string, Relationship>

export const princeLastRelationships = {
  'yaxley': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      value: [
        links.yaxleyVoldemort,
        links.yaxleySnape,
        links.yaxleyBellatrix,
        links.yaxleyGreyback,
      ],
    },
  ],
  'inferi': [
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [links.inferiVoldemort, links.inferiDumbledore, links.inferiHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [
        links.inferiVoldemort,
        links.inferiDumbledore,
        links.inferiMundungus,
        links.inferiHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 158,
      film: 6,
      value: [
        links.inferiHarryLake,
        links.inferiDumbledoreFire,
        links.inferiVoldemortCave,
      ],
    },
  ],
  'arnold': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [links.arnoldGinny, links.arnoldFred, links.arnoldGeorge],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.arnoldGinny,
        links.arnoldCrookshanks,
        links.arnoldFred,
        links.arnoldGeorge,
      ],
    },
  ],
  'amycus-carrow': [
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.amycusCarrowDumbledore,
        links.amycusCarrowDraco,
        links.amycusCarrowAlecto,
        links.amycusCarrowSnape,
        links.amycusCarrowVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      value: [
        links.amycusCarrowDumbledoreMocks,
        links.amycusCarrowGinny,
        links.amycusCarrowHarry,
        links.amycusCarrowMcGonagall,
        links.amycusCarrowAlecto,
      ],
    },
  ],
  'alecto-carrow': [
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.alectoCarrowDumbledore,
        links.alectoCarrowAmycus,
        links.alectoCarrowDraco,
        links.alectoCarrowSnape,
        links.alectoCarrowVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      value: [
        links.alectoCarrowDumbledoreJokes,
        links.alectoCarrowMcGonagall,
        links.alectoCarrowHarry,
        links.alectoCarrowAmycus,
        links.alectoCarrowSnape,
      ],
    },
  ],
  'gibbon': [
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.gibbonLupin,
        links.gibbonDumbledore,
        links.gibbonDraco,
        links.gibbonTonks,
        links.gibbonHarry,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
