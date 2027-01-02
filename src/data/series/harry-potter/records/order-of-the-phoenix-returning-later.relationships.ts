import type { Relationship, Timeline } from '~/data/types'

import { creatureLinks as creatures } from './chamber-of-secrets-creatures.relationships'
import { hogwartsLinks as hogwarts } from './chamber-of-secrets-hogwarts.relationships'
import { studentLinks as students } from './chamber-of-secrets-students.relationships'
import { wizardingWorldLinks as wizarding } from './chamber-of-secrets-wizarding-world.relationships'
import { gobletHogwartsLinks as gobletHogwarts } from './goblet-of-fire-hogwarts.relationships'
import { gobletLastLinks as gobletLast } from './goblet-of-fire-last.relationships'
import { gobletLaterLinks as gobletLater } from './goblet-of-fire-returning-later.relationships'
import { gobletTournamentLinks as gobletTournament } from './goblet-of-fire-tournament.relationships'
import { gobletWorldCupLinks as gobletWorldCup } from './goblet-of-fire-world-cup.relationships'
import { gobletLeadLinks as gobletLead } from './goblet-of-fire.relationships'
import { azkabanCreatureLinks as azkabanCreatures } from './prisoner-of-azkaban-creatures.relationships'
import { azkabanHogwartsLinks as azkabanHogwarts } from './prisoner-of-azkaban-hogwarts.relationships'
import { azkabanSecondLinks as azkabanSecond } from './prisoner-of-azkaban-returning-second.relationships'
import { azkabanWorldLinks as azkabanWorld } from './prisoner-of-azkaban-wizarding-world.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the fifth story adds to the cards of the other characters filed earlier.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const phoenixLaterLinks = {
  mundungusFredShop5: {
    character: 'fred-weasley',
    type: {
      en: 'Customer who opens a joke shop',
      it: 'Cliente che apre un negozio di scherzi',
    },
    summary: {
      en: 'Mundungus sells Fred and George rare ingredients for their jokes. In spring the twins leave Hogwarts for their own shop in Diagon Alley.',
      it: 'Mundungus vende a Fred e George ingredienti rari per i loro scherzi. In primavera i gemelli lasciano Hogwarts per il loro negozio a Diagon Alley.',
    },
  },
  // arthur-weasley
  arthurPercyQuarrel5: {
    character: 'percy-weasley',
    type: { en: 'Son he quarrels with', it: 'Figlio con cui litiga' },
    summary: {
      en: 'Percy goes to work for the Minister. Arthur sees a trick in it, and after their quarrel Percy leaves home.',
      it: 'Percy va a lavorare per il Ministro. Arthur ci vede un tranello, e dopo la lite Percy se ne va di casa.',
    },
  },
  arthurHarryHearing5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he takes to his hearing',
      it: 'Ragazzo che accompagna all’udienza',
    },
    summary: {
      en: 'Arthur takes Harry to the Ministry for his hearing, on the Underground. At the courtroom door he has to let him go in alone.',
      it: 'Arthur accompagna Harry al Ministero per l’udienza, in metropolitana. Alla porta dell’aula deve lasciarlo entrare da solo.',
    },
  },
  arthurHarryVision5: {
    character: 'harry-potter',
    type: { en: 'Boy who saves his life', it: 'Ragazzo che gli salva la vita' },
    summary: {
      en: 'Harry sees in a dream that Arthur is being attacked. He raises the alarm, and Arthur is found in time.',
      it: 'Harry vede in sogno che Arthur viene attaccato. Dà l’allarme, e Arthur viene trovato in tempo.',
    },
  },
  arthurNagini5: {
    character: 'nagini',
    type: { en: 'Snake that bites him', it: 'Serpente che lo morde' },
    summary: {
      en: 'Arthur is on guard at night in the Ministry, for the Order of the Phoenix. Nagini, Voldemort’s snake, bites him and leaves him badly hurt.',
      it: 'Arthur è di guardia di notte al Ministero, per l’Ordine della Fenice. Nagini, il serpente di Voldemort, lo morde e lo ferisce gravemente.',
    },
  },
  arthurPye5: {
    character: 'augustus-pye',
    type: {
      en: 'Healer who tries stitches on him',
      it: 'Guaritore che gli mette i punti',
    },
    summary: {
      en: 'At St Mungo’s Augustus Pye closes Arthur’s wound with stitches, as Muggles do. It does not work.',
      it: 'Al San Mungo Augustus Pye chiude la ferita di Arthur con dei punti, come fanno i Babbani. Non funziona.',
    },
  },
  arthurMollyStitches5: {
    character: 'molly-weasley',
    type: {
      en: 'Wife he cannot fool',
      it: 'Moglie che non si lascia ingannare',
    },
    summary: {
      en: 'Arthur lets a young Healer try stitches on him. Molly finds out, and is furious.',
      it: 'Arthur lascia che un giovane Guaritore gli metta dei punti. Molly lo scopre, e va su tutte le furie.',
    },
  },
  // molly-weasley
  mollyPercyDoor5: {
    character: 'percy-weasley',
    type: {
      en: 'Son who breaks her heart',
      it: 'Figlio che le spezza il cuore',
    },
    summary: {
      en: 'Percy leaves the family after a quarrel with his father. Molly goes to talk to him, and he slams the door in her face.',
      it: 'Percy lascia la famiglia dopo una lite con il padre. Molly va a parlargli, e lui le sbatte la porta in faccia.',
    },
  },
  mollySiriusArgues5: {
    character: 'sirius-black',
    type: {
      en: 'Man she argues with about Harry',
      it: 'Uomo con cui discute per Harry',
    },
    summary: {
      en: 'Sirius wants to tell Harry what Voldemort is doing. Molly says that he is too young, and they argue at the table.',
      it: 'Sirius vuole dire a Harry che cosa sta facendo Voldemort. Molly dice che è troppo giovane, e i due discutono a tavola.',
    },
  },
  mollyMundungus5: {
    character: 'mundungus-fletcher',
    type: { en: 'Wizard she is angry with', it: 'Mago con cui si arrabbia' },
    summary: {
      en: 'Mundungus brings stolen cauldrons into the house. Molly is furious, and shouts at him.',
      it: 'Mundungus porta in casa dei calderoni rubati. Molly è furiosa, e gli urla contro.',
    },
  },
  mollyHarryBoggart5: {
    character: 'harry-potter',
    type: {
      en: 'Boy she fears for like a son',
      it: 'Ragazzo per cui teme come per un figlio',
    },
    summary: {
      en: 'A Boggart shows Molly her family dead, one after the other. Harry is among them, as if he were one of her sons.',
      it: 'Un Molliccio mostra a Molly la sua famiglia morta, uno dopo l’altro. C’è anche Harry, come se fosse uno dei suoi figli.',
    },
  },
  mollyLupinComfort5: {
    character: 'remus-lupin',
    type: { en: 'Friend who comforts her', it: 'Amico che la consola' },
    summary: {
      en: 'Molly breaks down in front of the Boggart. Lupin sends it away, and tells her that this time they are better prepared.',
      it: 'Davanti al Molliccio Molly crolla. Lupin lo manda via, e le dice che questa volta sono più preparati.',
    },
  },
  mollyHarryWelcome5: {
    character: 'harry-potter',
    type: { en: 'Boy she takes in again', it: 'Ragazzo che accoglie di nuovo' },
    summary: {
      en: 'Molly is at the secret house of the Order of the Phoenix. She welcomes Harry there with a hug.',
      it: 'Molly è nella casa segreta dell’Ordine della Fenice. Accoglie Harry con un abbraccio.',
    },
  },
  mollyArthurSnake5: {
    character: 'arthur-weasley',
    type: {
      en: 'Husband she nearly loses',
      it: 'Marito che rischia di perdere',
    },
    summary: {
      en: 'Arthur is attacked by a snake while on guard for the Order of the Phoenix. Harry’s dream saves him, and he comes back to Molly.',
      it: 'Arthur viene attaccato da un serpente mentre è di guardia per l’Ordine della Fenice. Il sogno di Harry lo salva, e lui torna da Molly.',
    },
  },
  mollyArthurSaved5: {
    character: 'arthur-weasley',
    type: {
      en: 'Husband she nearly loses',
      it: 'Marito che rischia di perdere',
    },
    summary: {
      en: 'Molly spends the night beside Arthur in hospital. In the morning she thanks Harry, who gave the alarm.',
      it: 'Molly passa la notte accanto ad Arthur in ospedale. Al mattino ringrazia Harry, che ha dato l’allarme.',
    },
  },
  // bill-weasley
  billDumbledoreOrder5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard he comes home to help',
      it: 'Mago per cui torna a casa',
    },
    summary: {
      en: 'Bill Weasley leaves Egypt and takes a desk job in London. He wants to be near the Order that Dumbledore has called together.',
      it: 'Bill Weasley lascia l’Egitto e prende un lavoro d’ufficio a Londra. Vuole stare vicino all’Ordine che Silente ha riunito.',
    },
  },
  billFleurLessons5: {
    character: 'fleur-delacour',
    type: {
      en: 'Colleague he helps with English',
      it: 'Collega che aiuta con l’inglese',
    },
    summary: {
      en: 'Fleur works at Gringotts to improve her English. Bill Weasley gives her a lot of private lessons.',
      it: 'Fleur lavora alla Gringott per migliorare il suo inglese. Bill Weasley le dà molte lezioni private.',
    },
  },
  billRagnok5: {
    character: 'ragnok',
    type: {
      en: 'Goblin he tries to win over',
      it: 'Folletto che cerca di convincere',
    },
    summary: {
      en: 'The Order hopes that the goblins will not side with Voldemort. Bill Weasley works on Ragnok, who is angry with the wizards.',
      it: 'L’Ordine spera che i folletti non si schierino con Voldemort. Bill Weasley ci prova con Ragnok, che è arrabbiato con i maghi.',
    },
  },
  billArthurHospital5: {
    character: 'arthur-weasley',
    type: {
      en: 'Father he visits in hospital',
      it: 'Padre che va a trovare in ospedale',
    },
    summary: {
      en: 'Arthur is attacked while on guard for the Order. Bill Weasley goes to see him at St Mungo’s.',
      it: 'Arthur viene attaccato mentre è di guardia per l’Ordine. Bill Weasley va a trovarlo al San Mungo.',
    },
  },
  // charlie-weasley
  charlieDumbledoreOrder5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard he finds allies for',
      it: 'Mago per cui cerca alleati',
    },
    summary: {
      en: 'Charlie is in the Order of the Phoenix, but stays in Romania. Dumbledore wants foreign wizards on his side, and Charlie looks for them.',
      it: 'Charlie è nell’Ordine della Fenice, ma resta in Romania. Silente vuole dalla sua parte anche maghi stranieri, e Charlie li cerca.',
    },
  },
  // sirius-black
  siriusHarryHouse5: {
    character: 'harry-potter',
    type: {
      en: 'Godson he tells the truth',
      it: 'Figlioccio a cui dice la verità',
    },
    summary: {
      en: 'Sirius is shut in his family’s old house, which the Order uses. He is the one who wants Harry to know what is going on.',
      it: 'Sirius è chiuso nella vecchia casa della sua famiglia, che ora serve all’Ordine. È lui a volere che Harry sappia che cosa succede.',
    },
  },
  siriusMollyArgues5: {
    character: 'molly-weasley',
    type: {
      en: 'Woman he argues with about Harry',
      it: 'Donna con cui discute per Harry',
    },
    summary: {
      en: 'Molly thinks that Sirius tells Harry too much. Sirius answers that he has a right to know.',
      it: 'Molly pensa che Sirius dica troppo a Harry. Sirius risponde che il ragazzo ha il diritto di sapere.',
    },
  },
  siriusDumbledoreShut5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who keeps him indoors',
      it: 'Preside che lo tiene in casa',
    },
    summary: {
      en: 'Sirius gives his house to Dumbledore for the Order. Dumbledore wants him to stay inside, and he hates it.',
      it: 'Sirius dà la sua casa a Silente per l’Ordine. Silente vuole che resti dentro, e lui non lo sopporta.',
    },
  },
  siriusMother5: {
    character: 'mrs-black',
    type: { en: 'Mother he ran away from', it: 'Madre da cui è scappato' },
    summary: {
      en: 'Sirius could not bear his family, who cared only about pure blood. He left home at sixteen, and his mother burnt his name off the family tree.',
      it: 'Sirius non sopportava la sua famiglia, che pensava solo al sangue puro. Se ne andò a sedici anni, e sua madre bruciò il suo nome dall’albero genealogico.',
    },
  },
  siriusJamesHome5: {
    character: 'james-potter',
    type: {
      en: 'Friend whose home he ran to',
      it: 'Amico nella cui casa si rifugiò',
    },
    summary: {
      en: 'At sixteen Sirius ran away from home. James’s parents took him in like a second son.',
      it: 'A sedici anni Sirius scappò di casa. I genitori di James lo accolsero come un secondo figlio.',
    },
  },
  siriusBellatrixCousin5: {
    character: 'mrs-lestrange',
    type: { en: 'Cousin he is ashamed of', it: 'Cugina di cui si vergogna' },
    summary: {
      en: 'Bellatrix is Sirius’s cousin, and a Death Eater in Azkaban. He does not count her as family.',
      it: 'Bellatrix è cugina di Sirius, ed è una Mangiamorte chiusa ad Azkaban. Lui non la considera della famiglia.',
    },
  },
  siriusKreacher5: {
    character: 'kreacher',
    type: {
      en: 'House-elf he cannot stand',
      it: 'Elfo domestico che non sopporta',
    },
    summary: {
      en: 'Kreacher misses Sirius’s mother, and mutters insults at Sirius. Sirius treats him with contempt.',
      it: 'Kreacher rimpiange la madre di Sirius, e mormora insulti contro di lui. Sirius lo tratta con disprezzo.',
    },
  },
  siriusSnapeQuarrel5: {
    character: 'severus-snape',
    type: {
      en: 'Old enemy he nearly fights',
      it: 'Vecchio nemico con cui quasi si batte',
    },
    summary: {
      en: 'Snape comes to the house and mocks Sirius for staying safe indoors. They draw their wands, and Harry has to stand between them.',
      it: 'Piton viene nella casa e deride Sirius perché se ne sta al sicuro. Tirano fuori le bacchette, e Harry deve mettersi in mezzo.',
    },
  },
  siriusBellatrixKills5: {
    character: 'mrs-lestrange',
    type: { en: 'Cousin who kills him', it: 'Cugina che lo uccide' },
    summary: {
      en: 'Sirius comes to the Department of Mysteries to help Harry. His cousin Bellatrix hits him with a spell, and he dies.',
      it: 'Sirius arriva all’Ufficio Misteri ad aiutare Harry. Sua cugina Bellatrix lo colpisce con un incantesimo, e lui muore.',
    },
  },
  siriusHarryFights5: {
    character: 'harry-potter',
    type: { en: 'Godson he dies for', it: 'Figlioccio per cui muore' },
    summary: {
      en: 'All year Sirius hides in his family’s house, and Harry turns to him for advice. When Harry is in danger at the Ministry, he comes at once.',
      it: 'Per tutto l’anno Sirius si nasconde nella casa di famiglia, e Harry si rivolge a lui per un consiglio. Quando Harry è in pericolo al Ministero, lui accorre.',
    },
  },
  siriusKreacherMutters5: {
    character: 'kreacher',
    type: {
      en: 'House-elf of his family',
      it: 'Elfo domestico della sua famiglia',
    },
    summary: {
      en: 'Kreacher is the house-elf of the Black family. Sirius grew up in the house he serves.',
      it: 'Kreacher è l’elfo domestico della famiglia Black. Sirius è cresciuto nella casa in cui lui serve.',
    },
  },
  siriusKreacherBetrays5: {
    character: 'kreacher',
    type: {
      en: 'House-elf who betrays him',
      it: 'Elfo domestico che lo tradisce',
    },
    summary: {
      en: 'Kreacher tells the Malfoys how much Sirius and Harry care for each other. Then he lies to Harry, and helps to set the trap.',
      it: 'Kreacher racconta ai Malfoy quanto Sirius e Harry si vogliono bene. Poi mente a Harry, e aiuta a preparare la trappola.',
    },
  },
  // remus-lupin
  lupinHarryFetch5: {
    character: 'harry-potter',
    type: {
      en: 'Former student he comes to fetch',
      it: 'Ex studente che viene a prendere',
    },
    summary: {
      en: 'Lupin comes to Privet Drive with other witches and wizards. They take Harry to a safe place.',
      it: 'Lupin arriva a Privet Drive con altri maghi e streghe. Portano Harry in un posto sicuro.',
    },
  },
  lupinMollyBoggart5: {
    character: 'molly-weasley',
    type: { en: 'Friend he comforts', it: 'Amica che consola' },
    summary: {
      en: 'A Boggart shows Molly her family dead. Lupin gets rid of it, and promises that the Order will do its best.',
      it: 'Un Molliccio mostra a Molly la sua famiglia morta. Lupin lo scaccia, e le promette che l’Ordine farà del suo meglio.',
    },
  },
  lupinUmbridgeLaw5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Witch whose law keeps him out of work',
      it: 'Strega che con una legge gli toglie il lavoro',
    },
    summary: {
      en: 'Umbridge wrote a law against werewolves. Because of it Lupin can hardly find a job.',
      it: 'La Umbridge ha scritto una legge contro i lupi mannari. Per questo Lupin non trova quasi più lavoro.',
    },
  },
  lupinSnapeBook5: {
    character: 'severus-snape',
    type: { en: 'Boy he does not defend', it: 'Ragazzo che non difende' },
    summary: {
      en: 'At school James and Sirius bully Snape in front of everyone. Lupin keeps his eyes on his book and does not stop them.',
      it: 'A scuola James e Sirius tormentano Piton davanti a tutti. Lupin tiene gli occhi sul libro e non li ferma.',
    },
  },
  lupinHarryHolds5: {
    character: 'harry-potter',
    type: { en: 'Boy he holds back', it: 'Ragazzo che trattiene' },
    summary: {
      en: 'Sirius is killed at the Ministry. Harry wants to run to him, and Lupin holds him tight.',
      it: 'Sirius viene ucciso al Ministero. Harry vuole correre da lui, e Lupin lo tiene stretto.',
    },
  },
  lupinSiriusLoss5: {
    character: 'sirius-black',
    type: { en: 'Friend he loses', it: 'Amico che perde' },
    summary: {
      en: 'Lupin and Sirius are both in the Order of the Phoenix. Lupin is there when Sirius dies, fighting Bellatrix.',
      it: 'Lupin e Sirius sono tutti e due nell’Ordine della Fenice. Lupin è presente quando Sirius muore, mentre combatte contro Bellatrix.',
    },
  },
  lupinVernon5: {
    character: 'vernon-dursley',
    type: {
      en: 'Man he warns to treat Harry well',
      it: 'Uomo che avverte di trattare bene Harry',
    },
    summary: {
      en: 'Lupin and others of the Order meet the Dursleys at King’s Cross. They tell Vernon that they will be checking on Harry.',
      it: 'Lupin e altri dell’Ordine incontrano i Dursley a King’s Cross. Dicono a Vernon che si terranno informati su Harry.',
    },
  },
  // alastor-moody
  moodyHarryGuard5: {
    character: 'harry-potter',
    type: { en: 'Boy he takes to safety', it: 'Ragazzo che porta al sicuro' },
    summary: {
      en: 'Moody is in charge of the guard that comes for Harry. They fly with him from Privet Drive to London.',
      it: 'Moody è a capo della scorta che viene a prendere Harry. Volano con lui da Privet Drive a Londra.',
    },
  },
  moodyTonksGuard5: {
    character: 'nymphadora-tonks',
    type: {
      en: 'Young Auror of the same guard',
      it: 'Giovane Auror della stessa scorta',
    },
    summary: {
      en: 'Tonks is in the guard that Moody leads to Privet Drive. Her hair changes colour, and she does not want to be called by her first name.',
      it: 'Tonks fa parte della scorta che Moody guida a Privet Drive. I capelli le cambiano colore, e non vuole essere chiamata per nome.',
    },
  },
  moodyJamesPhoto5: {
    character: 'james-potter',
    type: {
      en: 'Friend in his old photograph',
      it: 'Amico nella sua vecchia fotografia',
    },
    summary: {
      en: 'Moody has a photograph of the first Order of the Phoenix. He shows Harry his parents in it, and tells him who has died.',
      it: 'Moody ha una fotografia del primo Ordine della Fenice. Mostra a Harry i suoi genitori, e gli racconta chi è morto.',
    },
  },
  moodyBellatrixFight5: {
    character: 'mrs-lestrange',
    type: { en: 'Death Eater he fights', it: 'Mangiamorte che affronta' },
    summary: {
      en: 'Moody comes to the Department of Mysteries with the Order of the Phoenix. They fight Bellatrix and the other Death Eaters, to save Harry and his friends.',
      it: 'Moody arriva all’Ufficio Misteri con l’Ordine della Fenice. Affrontano Bellatrix e gli altri Mangiamorte, per salvare Harry e i suoi amici.',
    },
  },
  moodyDolohov5: {
    character: 'antonin-dolohov',
    type: {
      en: 'Death Eater who knocks him down',
      it: 'Mangiamorte che lo abbatte',
    },
    summary: {
      en: 'Moody fights Dolohov in the Department of Mysteries. A spell hits him on the head, and he loses consciousness.',
      it: 'Moody combatte contro Dolohov nell’Ufficio Misteri. Un incantesimo lo colpisce alla testa, e lui perde i sensi.',
    },
  },
  moodyVernon5: {
    character: 'vernon-dursley',
    type: {
      en: 'Man he frightens at the station',
      it: 'Uomo che spaventa alla stazione',
    },
    summary: {
      en: 'Moody tells Vernon to treat Harry properly. He lifts his hat, so that Vernon sees his magical eye.',
      it: 'Moody dice a Vernon di trattare bene Harry. Si alza il cappello, così Vernon vede il suo occhio magico.',
    },
  },
  // madame-maxime
  maximeHagridGiants5: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man she faces the giants with',
      it: 'Uomo con cui affronta i giganti',
    },
    summary: {
      en: 'Madame Maxime and Hagrid look for the giants in the mountains. Two giants seize Hagrid, and her spells free him.',
      it: 'Madame Maxime e Hagrid cercano i giganti sulle montagne. Due giganti afferrano Hagrid, e gli incantesimi di lei lo liberano.',
    },
  },
  maximeDumbledoreErrand5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster whose errand she takes on',
      it: 'Preside per cui accetta un incarico',
    },
    summary: {
      en: 'Dumbledore needs someone to speak to the giants. Madame Maxime goes there with Hagrid.',
      it: 'A Silente serve qualcuno che parli con i giganti. Madame Maxime ci va con Hagrid.',
    },
  },
  maximeGolgomath5: {
    character: 'golgomath',
    type: {
      en: 'Giant chief who turns on them',
      it: 'Capo dei giganti che li attacca',
    },
    summary: {
      en: 'Madame Maxime and Hagrid bring Golgomath a gift. He does not want to talk, and they have to run.',
      it: 'Madame Maxime e Hagrid portano un dono a Golgomath. Lui non vuole parlare, e devono scappare.',
    },
  },
  maximeKarkus5: {
    character: 'karkus',
    type: {
      en: 'Giant chief who accepts their gifts',
      it: 'Capo dei giganti che accetta i doni',
    },
    summary: {
      en: 'Madame Maxime and Hagrid bring gifts to Karkus, the chief. Before they can agree on anything, he is killed.',
      it: 'Madame Maxime e Hagrid portano dei doni al capo Karkus. Prima che si arrivi a un accordo, lui viene ucciso.',
    },
  },
  // sybill-trelawney
  trelawneyUmbridgeInspects5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who asks for a prediction',
      it: 'Ispettrice che chiede una predizione',
    },
    summary: {
      en: 'Umbridge sits in on Trelawney’s lesson and asks her to predict something. Trelawney is upset, and sees a danger hanging over her.',
      it: 'La Umbridge assiste alla lezione della Cooman e le chiede di predire qualcosa. La Cooman si agita, e vede un pericolo che incombe su di lei.',
    },
  },
  trelawneyCassandra5: {
    character: 'cassandra-trelawney',
    type: { en: 'Famous ancestor', it: 'Antenata famosa' },
    summary: {
      en: 'Trelawney is proud to descend from Cassandra Trelawney, a famous Seer.',
      it: 'La Cooman è fiera di discendere da Cassandra Cooman, una celebre Veggente.',
    },
  },
  trelawneyUmbridgeDismisses5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who dismisses her',
      it: 'Ispettrice che la licenzia',
    },
    summary: {
      en: 'Umbridge inspects Trelawney, and later dismisses her. She wants to drive her from the castle in front of everyone.',
      it: 'La Umbridge ispeziona la Cooman, e più tardi la licenzia. Vuole cacciarla dal castello davanti a tutti.',
    },
  },
  trelawneyMcgonagallHelps5: {
    character: 'minerva-mcgonagall',
    type: { en: 'Colleague who comforts her', it: 'Collega che la consola' },
    summary: {
      en: 'Trelawney is in tears among her trunks. McGonagall goes up to her and comforts her.',
      it: 'La Cooman è in lacrime in mezzo ai suoi bauli. La McGranitt le si avvicina e la consola.',
    },
  },
  trelawneyDumbledoreStays5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who lets her stay',
      it: 'Preside che la fa restare',
    },
    summary: {
      en: 'Trelawney has lost her post. Dumbledore says that only he can send her away from the castle, and that he wants her to stay.',
      it: 'La Cooman ha perso il posto. Silente dice che solo lui può mandarla via dal castello, e che vuole che resti.',
    },
  },
  trelawneyFirenze5: {
    character: 'firenze',
    type: {
      en: 'Centaur who takes her place',
      it: 'Centauro che prende il suo posto',
    },
    summary: {
      en: 'Dumbledore gives Trelawney’s lessons to Firenze. She cannot forgive him, and calls him a nag.',
      it: 'Silente affida a Fiorenzo le lezioni della Cooman. Lei non glielo perdona, e lo chiama ronzino.',
    },
  },
  trelawneyVoldemortProphecy5: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard in her first prophecy',
      it: 'Mago della sua prima profezia',
    },
    summary: {
      en: 'Before Harry is born, Trelawney says in a trance that someone will have the power to defeat Voldemort. She does not remember it.',
      it: 'Prima che Harry nasca, la Cooman dice in trance che qualcuno avrà il potere di sconfiggere Voldemort. Non se ne ricorda.',
    },
  },
  trelawneyDumbledoreHears5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who hears her prophecy',
      it: 'Preside che ascolta la sua profezia',
    },
    summary: {
      en: 'Dumbledore is about to refuse Trelawney the post when she speaks the prophecy. He keeps her at Hogwarts from then on, even after Umbridge dismisses her.',
      it: 'Silente sta per negare il posto alla Cooman, quando lei pronuncia la profezia. Da allora la tiene a Hogwarts, anche dopo che la Umbridge l’ha licenziata.',
    },
  },
  // professor-grubbly-plank
  grubblyPlankUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who is pleased with her',
      it: 'Ispettrice soddisfatta di lei',
    },
    summary: {
      en: 'Umbridge inspects Professor Grubbly-Plank’s lesson, and likes it. She hopes to hear something bad about Hagrid, and hears nothing.',
      it: 'La Umbridge ispeziona la lezione della professoressa Caporal, e ne è contenta. Spera di sentire qualcosa contro Hagrid, e non sente niente.',
    },
  },
  grubblyPlankHedwig5: {
    character: 'hedwig',
    type: { en: 'Owl she looks after', it: 'Civetta che cura' },
    summary: {
      en: 'Someone has attacked Hedwig and hurt her wing. Professor Grubbly-Plank keeps her for a while, to heal her.',
      it: 'Qualcuno ha attaccato Edvige e le ha ferito un’ala. La professoressa Caporal la tiene con sé per un po’, per curarla.',
    },
  },
  grubblyPlankHagridAway5: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher whose classes she takes again',
      it: 'Insegnante che sostituisce di nuovo',
    },
    summary: {
      en: 'Hagrid is not back when term begins. Professor Grubbly-Plank takes his classes in the meantime.',
      it: 'Hagrid non è ancora tornato quando comincia la scuola. Nel frattempo la professoressa Caporal tiene le sue lezioni.',
    },
  },
  // nearly-headless-nick
  nickHarryDeath5: {
    character: 'harry-potter',
    type: {
      en: 'Student he talks to about death',
      it: 'Studente con cui parla della morte',
    },
    summary: {
      en: 'Harry hopes that Sirius can come back as a ghost. Nick tells him kindly that he will not.',
      it: 'Harry spera che Sirius possa tornare come fantasma. Nick gli spiega con delicatezza che non succederà.',
    },
  },
  nickSirius5: {
    character: 'sirius-black',
    type: {
      en: 'Man who will not be a ghost',
      it: 'Uomo che non sarà un fantasma',
    },
    summary: {
      en: 'Nick became a ghost because he was afraid of death. He is sure that Sirius has gone on.',
      it: 'Nick è diventato un fantasma perché aveva paura della morte. È sicuro che Sirius sia andato oltre.',
    },
  },
  nickPeeves5: {
    character: 'peeves',
    type: {
      en: 'Poltergeist he tries to stop',
      it: 'Poltergeist che cerca di fermare',
    },
    summary: {
      en: 'Peeves wants to drop a bust on whoever walks past. Nick warns Harry, and goes to get help.',
      it: 'Pix vuole far cadere un busto in testa a chi passa. Nick avverte Harry, e va a cercare aiuto.',
    },
  },
  // cornelius-fudge
  fudgeHarryHearing5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he wants to expel',
      it: 'Ragazzo che vuole far espellere',
    },
    summary: {
      en: 'Harry uses magic to fight off two Dementors. Fudge has him tried by the whole court, but the court clears him.',
      it: 'Harry usa la magia contro due Dissennatori. Caramell lo fa processare dall’intera corte, ma la corte lo assolve.',
    },
  },
  fudgeDumbledoreFear5: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster he is afraid of', it: 'Preside di cui ha paura' },
    summary: {
      en: 'Fudge has persuaded himself that Dumbledore wants to be Minister. He has the newspaper print that he is an old fool.',
      it: 'Caramell si è convinto che Silente voglia diventare Ministro. Fa scrivere al giornale che è un vecchio sciocco.',
    },
  },
  fudgePercyAssistant5: {
    character: 'percy-weasley',
    type: {
      en: 'Young man he gives a post to',
      it: 'Giovane a cui dà un posto',
    },
    summary: {
      en: 'Fudge makes Percy his Junior Assistant. Arthur thinks that he only wants him as a spy on the Weasleys.',
      it: 'Caramell nomina Percy suo assistente junior. Arthur pensa che lo voglia solo per spiare i Weasley.',
    },
  },
  fudgeUmbridgeSends5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Witch he sends to Hogwarts',
      it: 'Strega che manda a Hogwarts',
    },
    summary: {
      en: 'Fudge wants to know what Dumbledore is doing at the school. He sends Umbridge, and gives her more and more power.',
      it: 'Caramell vuole sapere che cosa fa Silente a scuola. Manda la Umbridge, e le dà sempre più potere.',
    },
  },
  fudgeLuciusGold5: {
    character: 'lucius-malfoy',
    type: { en: 'Rich friend he trusts', it: 'Ricco amico di cui si fida' },
    summary: {
      en: 'Lucius gives gold to good causes, and Fudge receives him at the Ministry. He does not believe that Lucius is a Death Eater.',
      it: 'Lucius dà oro per buone cause, e Caramell lo riceve al Ministero. Non crede che sia un Mangiamorte.',
    },
  },
  fudgeSiriusBlamed5: {
    character: 'sirius-black',
    type: {
      en: 'Man he blames for an escape',
      it: 'Uomo a cui dà la colpa di un’evasione',
    },
    summary: {
      en: 'Ten Death Eaters escape from Azkaban. Fudge will not say that Voldemort is behind it, and tells the newspapers that it is Sirius.',
      it: 'Dieci Mangiamorte evadono da Azkaban. Caramell non vuole ammettere che c’entri Voldemort, e dice ai giornali che è stato Sirius.',
    },
  },
  fudgeVoldemortSeen5: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard he sees with his own eyes',
      it: 'Mago che vede con i suoi occhi',
    },
    summary: {
      en: 'For a year Fudge says that Voldemort is not back. Then he sees him at the Ministry, a moment before he vanishes.',
      it: 'Per un anno Caramell dice che Voldemort non è tornato. Poi lo vede al Ministero, un attimo prima che sparisca.',
    },
  },
  fudgeDumbledoreArrest5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he tries to arrest',
      it: 'Preside che cerca di arrestare',
    },
    summary: {
      en: 'Fudge is sure that Dumbledore is plotting against him, and tries to arrest him. In the end he has to admit that he was right.',
      it: 'Caramell è sicuro che Silente complotti contro di lui, e cerca di arrestarlo. Alla fine deve ammettere che aveva ragione.',
    },
  },
  fudgePercyBeside5: {
    character: 'percy-weasley',
    type: { en: 'Young man at his side', it: 'Giovane al suo fianco' },
    summary: {
      en: 'Percy is with Fudge at Harry’s hearing, and again when the Minister comes for Dumbledore.',
      it: 'Percy è con Caramell all’udienza di Harry, e di nuovo quando il Ministro viene a prendere Silente.',
    },
  },
  // mrs-figg
  mrsFiggHarryWatched5: {
    character: 'harry-potter',
    type: {
      en: 'Boy she watches over in secret',
      it: 'Ragazzo su cui veglia in segreto',
    },
    summary: {
      en: 'Mrs Figg has always known that Harry is a wizard. She finds him after the Dementors attack, and takes him home.',
      it: 'La signora Figg ha sempre saputo che Harry è un mago. Lo trova dopo l’attacco dei Dissennatori, e lo riaccompagna a casa.',
    },
  },
  mrsFiggDumbledoreAsks5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard who gives her the task',
      it: 'Mago che le dà l’incarico',
    },
    summary: {
      en: 'Dumbledore has asked Mrs Figg to keep an eye on Harry. She lives near the Dursleys, and does it for years.',
      it: 'Silente ha chiesto alla signora Figg di tenere d’occhio Harry. Lei abita vicino ai Dursley, e lo fa per anni.',
    },
  },
  mrsFiggMundungusHit5: {
    character: 'mundungus-fletcher',
    type: {
      en: 'Wizard she hits with her shopping',
      it: 'Mago che colpisce con la spesa',
    },
    summary: {
      en: 'Mundungus should have been watching Harry, and went off on business. Mrs Figg hits him with a bag full of tins of cat food.',
      it: 'Mundungus doveva sorvegliare Harry, e se n’è andato per affari. La signora Figg lo colpisce con una borsa piena di scatolette per gatti.',
    },
  },
  mrsFiggFudgeWitness5: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister she speaks before',
      it: 'Ministro davanti a cui parla',
    },
    summary: {
      en: 'Mrs Figg comes to Harry’s hearing as a witness. She tells Fudge that the Dementors were really there.',
      it: 'La signora Figg si presenta all’udienza di Harry come testimone. Dice a Caramell che i Dissennatori c’erano davvero.',
    },
  },
  mrsFiggDudleyHome5: {
    character: 'dudley-dursley',
    type: {
      en: 'Boy she sees after the attack',
      it: 'Ragazzo che vede dopo l’attacco',
    },
    summary: {
      en: 'Dudley cannot stand up after the Dementors attack. Mrs Figg walks back to Privet Drive with him and Harry.',
      it: 'Dudley non si regge in piedi dopo l’attacco dei Dissennatori. La signora Figg torna a Privet Drive con lui e Harry.',
    },
  },
  // mundungus-fletcher
  mundungusHarryGuard5: {
    character: 'harry-potter',
    type: { en: 'Boy he leaves alone', it: 'Ragazzo che lascia solo' },
    summary: {
      en: 'Mundungus has to watch over Harry in secret. He leaves to buy stolen cauldrons, and the Dementors come.',
      it: 'Mundungus deve vegliare su Harry in segreto. Se ne va a comprare dei calderoni rubati, e arrivano i Dissennatori.',
    },
  },
  mundungusFigg5: {
    character: 'mrs-figg',
    type: { en: 'Woman who hits him', it: 'Donna che lo colpisce' },
    summary: {
      en: 'Mundungus leaves his guard duty for a piece of business. Mrs Figg hits him again and again with her shopping bag.',
      it: 'Mundungus abbandona il turno di guardia per un affare. La signora Figg lo colpisce più volte con la borsa della spesa.',
    },
  },
  mundungusMolly5: {
    character: 'molly-weasley',
    type: { en: 'Woman who shouts at him', it: 'Donna che gli urla contro' },
    summary: {
      en: 'Molly does not want stolen goods in the house where the Order meets. Mundungus brings them in all the same.',
      it: 'Molly non vuole merce rubata nella casa dove si riunisce l’Ordine. Mundungus la porta lo stesso.',
    },
  },
  mundungusFred5: {
    character: 'fred-weasley',
    type: {
      en: 'Customer with a joke shop in mind',
      it: 'Cliente che sogna un negozio di scherzi',
    },
    summary: {
      en: 'Fred and George need rare ingredients for their jokes. Mundungus sells them to them.',
      it: 'A Fred e George servono ingredienti rari per i loro scherzi. Mundungus glieli vende.',
    },
  },
  // mafalda-hopkirk
  mafaldaHarryExpelled5: {
    character: 'harry-potter',
    type: {
      en: 'Boy she tells he is expelled',
      it: 'Ragazzo a cui annuncia l’espulsione',
    },
    summary: {
      en: 'Harry drives off the Dementors with a spell, and a letter comes from Mafalda Hopkirk. It says that he is expelled from Hogwarts.',
      it: 'Harry scaccia i Dissennatori con un incantesimo, e arriva una lettera di Mafalda Hopkirk. Dice che è espulso da Hogwarts.',
    },
  },
  mafaldaDementors5: {
    character: 'dementors',
    type: {
      en: 'Creatures Harry was fighting',
      it: 'Creature da cui Harry si difendeva',
    },
    summary: {
      en: 'Harry uses a Patronus to save himself and his cousin from two Dementors. Mafalda Hopkirk’s letter punishes him for that spell.',
      it: 'Harry usa un Patronus per salvare sé stesso e il cugino da due Dissennatori. La lettera di Mafalda Hopkirk lo punisce per quell’incantesimo.',
    },
  },
  // dobby
  dobbyHarryRoom5: {
    character: 'harry-potter',
    type: {
      en: 'Wizard he shows a secret room',
      it: 'Mago a cui rivela una stanza segreta',
    },
    summary: {
      en: 'Harry needs a place for his secret lessons. Dobby tells him about the Room of Requirement.',
      it: 'A Harry serve un posto per le sue lezioni segrete. Dobby gli parla della Stanza delle Necessità.',
    },
  },
  dobbyHermioneHats5: {
    character: 'hermione-granger',
    type: {
      en: 'Girl whose hats he wears',
      it: 'Ragazza di cui porta i cappelli',
    },
    summary: {
      en: 'Hermione knits hats to free the elves, and they take offence. Dobby cleans the tower alone, and wears them all.',
      it: 'Hermione lavora a maglia dei cappelli per liberare gli elfi, che si offendono. Dobby pulisce la torre da solo, e li porta tutti lui.',
    },
  },
  dobbyHedwigReturns5: {
    character: 'hedwig',
    type: { en: 'Owl he brings back', it: 'Civetta che riporta' },
    summary: {
      en: 'Hedwig has been hurt and cured. Dobby brings her back to Harry.',
      it: 'Edvige è stata ferita e curata. Dobby la riporta a Harry.',
    },
  },
  dobbyUmbridgeWarns5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Teacher he warns Harry about',
      it: 'Insegnante da cui mette in guardia Harry',
    },
    summary: {
      en: 'Umbridge forbids the elves to speak. Dobby disobeys, and runs to tell Harry and his friends that she is coming.',
      it: 'La Umbridge vieta agli elfi di parlare. Dobby disubbidisce, e corre a dire a Harry e ai suoi amici che lei sta arrivando.',
    },
  },
  // rita-skeeter
  ritaSkeeterHermioneForces5: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who makes her write the truth',
      it: 'Ragazza che la costringe a scrivere la verità',
    },
    summary: {
      en: 'Hermione knows Rita’s secret, and can report her. She makes her write Harry’s story exactly as he tells it, for nothing.',
      it: 'Hermione conosce il segreto di Rita, e può denunciarla. Le fa scrivere la storia di Harry proprio come lui la racconta, gratis.',
    },
  },
  ritaSkeeterHarryStory5: {
    character: 'harry-potter',
    type: {
      en: 'Boy she interviews again',
      it: 'Ragazzo che intervista di nuovo',
    },
    summary: {
      en: 'Harry tells Rita how Voldemort came back, and names the Death Eaters he saw. This time she has to write it just as he tells it.',
      it: 'Harry racconta a Rita come è tornato Voldemort, e fa i nomi dei Mangiamorte che ha visto. Questa volta lei deve scrivere proprio quello che dice lui.',
    },
  },
  ritaSkeeterLuna5: {
    character: 'luna-lovegood',
    type: {
      en: 'Daughter of the man who prints it',
      it: 'Figlia di chi pubblica l’intervista',
    },
    summary: {
      en: 'Luna’s father owns a magazine, The Quibbler. Rita laughs at it, but her interview with Harry comes out there.',
      it: 'Il padre di Luna ha una rivista, Il Cavillo. Rita ne ride, ma la sua intervista a Harry esce proprio lì.',
    },
  },
  ritaSkeeterUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who bans her article',
      it: 'Ispettrice che vieta il suo articolo',
    },
    summary: {
      en: 'Umbridge forbids the magazine with Rita’s interview. From that day the whole school wants to read it.',
      it: 'La Umbridge vieta la rivista con l’intervista di Rita. Da quel giorno tutta la scuola vuole leggerla.',
    },
  },
  // gilderoy-lockhart
  lockhartHarryAutographs5: {
    character: 'harry-potter',
    type: {
      en: 'Visitor he gives autographs to',
      it: 'Visitatore a cui dà autografi',
    },
    summary: {
      en: 'Harry meets Lockhart at St Mungo’s with no memory of who he was. Lockhart does not know him, but is happy to sign his name for him.',
      it: 'Harry incontra al San Mungo Allock, che non ricorda più chi era. Allock non lo riconosce, ma è felice di firmargli autografi.',
    },
  },
  lockhartGladysLetters5: {
    character: 'gladys-gudgeon',
    type: {
      en: 'Admirer who still writes to him',
      it: 'Ammiratrice che gli scrive ancora',
    },
    summary: {
      en: 'Gladys Gudgeon writes to Lockhart in hospital every week. He has no idea why.',
      it: 'Gladys Gudgeon scrive ogni settimana ad Allock in ospedale. Lui non ha idea del perché.',
    },
  },
  lockhartFrankWard5: {
    character: 'frank-longbottom',
    type: {
      en: 'Patient in the same ward',
      it: 'Paziente della stessa corsia',
    },
    summary: {
      en: 'Lockhart is in a closed ward at St Mungo’s. Neville’s father is there too.',
      it: 'Allock è in una corsia chiusa del San Mungo. C’è anche il padre di Neville.',
    },
  },
  // gladys-gudgeon
  gladysLockhartWard5: {
    character: 'gilderoy-lockhart',
    type: { en: 'Writer she still admires', it: 'Scrittore che ammira ancora' },
    summary: {
      en: 'Lockhart has lost his memory and lives in hospital. Gladys Gudgeon goes on writing to him every week.',
      it: 'Allock ha perso la memoria e vive in ospedale. Gladys Gudgeon continua a scrivergli ogni settimana.',
    },
  },
  // bode
  bodeLuciusCurse5: {
    character: 'lucius-malfoy',
    type: {
      en: 'Death Eater who puts him under a curse',
      it: 'Mangiamorte che lo mette sotto una maledizione',
    },
    summary: {
      en: 'Lucius uses a curse to make Bode steal a prophecy for Voldemort. Bode touches it, and loses his mind.',
      it: 'Lucius usa una maledizione perché Bode rubi una profezia per Voldemort. Bode la tocca, e perde la ragione.',
    },
  },
  bodeMiriamPlant5: {
    character: 'miriam-strout',
    type: {
      en: 'Healer who does not see the danger',
      it: 'Guaritrice che non vede il pericolo',
    },
    summary: {
      en: 'A potted plant arrives for Bode at St Mungo’s. Miriam Strout does not see what it is, and it strangles him.',
      it: 'Al San Mungo arriva per Bode una pianta in vaso. Miriam Strout non si accorge di che cos’è, e la pianta lo strangola.',
    },
  },
  bodeHarryWard5: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees him before he dies',
      it: 'Ragazzo che lo vede prima che muoia',
    },
    summary: {
      en: 'Harry sees Bode in the lift at the Ministry, and later in a hospital bed. Soon he reads that he is dead.',
      it: 'Harry vede Bode nell’ascensore del Ministero, e più tardi in un letto d’ospedale. Poco dopo legge che è morto.',
    },
  },
  // frank-longbottom
  frankLongbottomNevilleWard5: {
    character: 'neville-longbottom',
    type: { en: 'Son who visits him', it: 'Figlio che lo va a trovare' },
    summary: {
      en: 'Frank Longbottom lives in a closed ward at St Mungo’s. Neville comes at Christmas with his grandmother, and his father does not know him.',
      it: 'Frank Paciock vive in una corsia chiusa del San Mungo. A Natale Neville viene con la nonna, e suo padre non lo riconosce.',
    },
  },
  frankLongbottomAliceOrder5: {
    character: 'alice-longbottom',
    type: { en: 'Wife tortured with him', it: 'Moglie torturata con lui' },
    summary: {
      en: 'Frank and Alice Longbottom were both in the first Order of the Phoenix. The Death Eaters tortured them together.',
      it: 'Frank e Alice Paciock erano tutti e due nel primo Ordine della Fenice. I Mangiamorte li torturarono insieme.',
    },
  },
  frankLongbottomBellatrix5: {
    character: 'mrs-lestrange',
    type: { en: 'Woman who tortured him', it: 'Donna che lo ha torturato' },
    summary: {
      en: 'Bellatrix tortured Frank Longbottom and his wife until they lost their minds.',
      it: 'Bellatrix ha torturato Frank Paciock e sua moglie fino a far perdere loro la ragione.',
    },
  },
  frankLongbottomNevilleFights5: {
    character: 'neville-longbottom',
    type: {
      en: 'Son who fights the Death Eaters',
      it: 'Figlio che combatte i Mangiamorte',
    },
    summary: {
      en: 'Neville wants to be worthy of his parents. He goes to the Ministry with Harry, and meets the woman who tortured them.',
      it: 'Neville vuole essere degno dei suoi genitori. Va al Ministero con Harry, e incontra la donna che li ha torturati.',
    },
  },
  // james-potter
  jamesSnapeBully5: {
    character: 'severus-snape',
    type: { en: 'Boy he bullies', it: 'Ragazzo che tormenta' },
    summary: {
      en: 'At Hogwarts James attacks Snape for fun, while his friends look on. Years later Harry sees it in Snape’s memory.',
      it: 'A Hogwarts James attacca Piton per divertirsi, mentre i suoi amici guardano. Anni dopo Harry lo vede nel ricordo di Piton.',
    },
  },
  jamesLilyRefuses5: {
    character: 'lily-potter',
    type: { en: 'Girl who tells him off', it: 'Ragazza che lo rimprovera' },
    summary: {
      en: 'At fifteen James wants Lily to go out with him. She thinks that he is a bully and a show-off, and says no.',
      it: 'A quindici anni James vorrebbe uscire con Lily. Lei pensa che sia un prepotente e uno spaccone, e dice di no.',
    },
  },
  jamesSiriusShelter5: {
    character: 'sirius-black',
    type: {
      en: 'Best friend who comes to live with him',
      it: 'Migliore amico che va a vivere da lui',
    },
    summary: {
      en: 'Sirius runs away from his family at sixteen. He goes to James’s parents, who treat him like a son.',
      it: 'A sedici anni Sirius scappa dalla sua famiglia. Va dai genitori di James, che lo trattano come un figlio.',
    },
  },
  jamesHarryDoubts5: {
    character: 'harry-potter',
    type: {
      en: 'Son who is ashamed of him for a while',
      it: 'Figlio che per un po’ si vergogna di lui',
    },
    summary: {
      en: 'Harry sees in a memory how James treated Snape. Sirius and Lupin tell him that his father grew out of it.',
      it: 'Harry vede in un ricordo come James trattava Piton. Sirius e Lupin gli dicono che crescendo suo padre è cambiato.',
    },
  },
  // lily-potter
  lilySnapeInsult5: {
    character: 'severus-snape',
    type: { en: 'Boy she defends', it: 'Ragazzo che difende' },
    summary: {
      en: 'James torments Snape by the lake, and Lily tells him to stop. Snape insults her for her Muggle parents, and she walks away.',
      it: 'James tormenta Piton vicino al lago, e Lily gli dice di smetterla. Piton la insulta per i suoi genitori Babbani, e lei se ne va.',
    },
  },
  lilyJamesBully5: {
    character: 'james-potter',
    type: {
      en: 'Boy she cannot stand at fifteen',
      it: 'Ragazzo che a quindici anni non sopporta',
    },
    summary: {
      en: 'At fifteen Lily thinks that James is an arrogant bully. Later he changes, and she marries him.',
      it: 'A quindici anni per Lily James è un prepotente arrogante. Più tardi lui cambia, e lei lo sposa.',
    },
  },
  lilyPetuniaBlood5: {
    character: 'petunia-dursley',
    type: {
      en: 'Sister who takes in her son',
      it: 'Sorella che accoglie suo figlio',
    },
    summary: {
      en: 'Lily gives her life for Harry, and that protects him. The protection lasts while he lives with her sister Petunia.',
      it: 'Lily dà la vita per Harry, e questo lo protegge. La protezione dura finché lui vive con Petunia, la sorella di lei.',
    },
  },
  // peter-pettigrew
  peterJamesAdmires5: {
    character: 'james-potter',
    type: { en: 'Friend he looks up to', it: 'Amico che ammira' },
    summary: {
      en: 'At school Peter watches James with open admiration, even when he torments Snape. Years later he gives him away to Voldemort.',
      it: 'A scuola Peter guarda James con aperta ammirazione, anche quando tormenta Piton. Anni dopo lo consegna a Voldemort.',
    },
  },
  // cho-chang
  choFilchDefends5: {
    character: 'filch',
    type: { en: 'Caretaker she contradicts', it: 'Custode che contraddice' },
    summary: {
      en: 'Filch accuses Harry of ordering Dungbombs. Cho says that she saw him send an ordinary letter.',
      it: 'Gazza accusa Harry di aver ordinato Caccabombe. Cho dice di averlo visto spedire una lettera normale.',
    },
  },
  choHarryJoins5: {
    character: 'harry-potter',
    type: {
      en: 'Boy whose lessons she joins',
      it: 'Ragazzo alle cui lezioni partecipa',
    },
    summary: {
      en: 'Cho wants to learn to defend herself after what happened to Cedric. She joins Harry’s secret group.',
      it: 'Dopo quello che è successo a Cedric, Cho vuole imparare a difendersi. Entra nel gruppo segreto di Harry.',
    },
  },
  choMariettaBrings5: {
    character: 'marietta-edgecombe',
    type: { en: 'Friend she brings along', it: 'Amica che porta con sé' },
    summary: {
      en: 'Cho takes Marietta with her to Harry’s secret lessons. Marietta does not really want to be there.',
      it: 'Cho porta con sé Marietta alle lezioni segrete di Harry. Marietta non ne ha molta voglia.',
    },
  },
  choHarryKisses5: {
    character: 'harry-potter',
    type: { en: 'Boy she kisses', it: 'Ragazzo che bacia' },
    summary: {
      en: 'Cho joins Harry’s secret lessons. Before Christmas they kiss under the mistletoe, and she is in tears.',
      it: 'Cho partecipa alle lezioni segrete di Harry. Prima di Natale si baciano sotto il vischio, e lei è in lacrime.',
    },
  },
  choUmbridgeDefies5: {
    character: 'dolores-umbridge',
    type: { en: 'Teacher she disobeys', it: 'Insegnante a cui disubbidisce' },
    summary: {
      en: 'Umbridge forbids student groups. Cho goes to Harry’s secret lessons in spite of her.',
      it: 'La Umbridge vieta i gruppi di studenti. Cho va lo stesso alle lezioni segrete di Harry.',
    },
  },
  choHarryDate5: {
    character: 'harry-potter',
    type: { en: 'Boy she goes out with', it: 'Ragazzo con cui esce' },
    summary: {
      en: 'Cho and Harry go to a tea shop on Valentine’s Day. She is jealous of Hermione, and leaves in tears.',
      it: 'Cho e Harry vanno in una sala da tè il giorno di San Valentino. Lei è gelosa di Hermione, e se ne va in lacrime.',
    },
  },
  choDaviesAsked5: {
    character: 'roger-davies',
    type: {
      en: 'Captain who asked her out',
      it: 'Capitano che le ha chiesto di uscire',
    },
    summary: {
      en: 'Cho tells Harry that Davies asked her out a few weeks before, and that she said no.',
      it: 'Cho racconta a Harry che qualche settimana prima Davies le ha chiesto di uscire, e che lei ha detto di no.',
    },
  },
  choMariettaDefends5: {
    character: 'marietta-edgecombe',
    type: { en: 'Friend she defends', it: 'Amica che difende' },
    summary: {
      en: 'Marietta gives Harry’s group away to Umbridge. Cho says that she only made a mistake, and defends her.',
      it: 'Marietta tradisce il gruppo di Harry con la Umbridge. Cho dice che ha solo fatto un errore, e la difende.',
    },
  },
  choHarryQuarrel5: {
    character: 'harry-potter',
    type: { en: 'Boy she breaks up with', it: 'Ragazzo con cui rompe' },
    summary: {
      en: 'Cho and Harry kiss at Christmas and go out once. They quarrel over Marietta, and it is the end between them.',
      it: 'Cho e Harry si baciano a Natale ed escono una volta. Litigano per Marietta, e tra loro finisce.',
    },
  },
  choGinnySnitch5: {
    character: 'ginny-weasley',
    type: { en: 'Seeker who beats her', it: 'Cercatrice che la batte' },
    summary: {
      en: 'In the last match of the year Ginny takes the Snitch right in front of Cho.',
      it: 'All’ultima partita dell’anno Ginny prende il Boccino proprio davanti a Cho.',
    },
  },
  choMichael5: {
    character: 'michael-corner',
    type: { en: 'New boyfriend', it: 'Nuovo fidanzato' },
    summary: {
      en: 'After her story with Harry is over, Cho goes out with Michael Corner.',
      it: 'Finita la storia con Harry, Cho si mette con Michael Corner.',
    },
  },
  // montague
  montagueDracoTeam5: {
    character: 'draco-malfoy',
    type: { en: 'Seeker on his team', it: 'Cercatore della sua squadra' },
    summary: {
      en: 'Montague is the new captain of Slytherin. Draco plays for him as Seeker.',
      it: 'Montague è il nuovo capitano di Serpeverde. Draco gioca per lui come Cercatore.',
    },
  },
  montagueFredCabinet5: {
    character: 'fred-weasley',
    type: {
      en: 'Student who pushes him into a cabinet',
      it: 'Studente che lo spinge in un armadio',
    },
    summary: {
      en: 'Montague tries to take points from Fred and George. They push him into a broken Vanishing Cabinet, and he turns up later stuck in a toilet.',
      it: 'Montague cerca di togliere punti a Fred e George. Loro lo spingono in un Armadio Svanitore rotto, e lui ricompare più tardi incastrato in un gabinetto.',
    },
  },
  montagueUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he agrees to help',
      it: 'Preside al cui servizio si mette',
    },
    summary: {
      en: 'When Umbridge is in charge, she lets a few students take points from the others. Montague is among them.',
      it: 'Quando comanda la Umbridge, permette ad alcuni studenti di togliere punti agli altri. Montague è tra loro.',
    },
  },
  // warrington
  warringtonRonGoal5: {
    character: 'ron-weasley',
    type: { en: 'Keeper he scores against', it: 'Portiere a cui segna un gol' },
    summary: {
      en: 'Ron plays his first match as Keeper. Warrington gets the ball past him.',
      it: 'Ron gioca la sua prima partita come Portiere. Warrington riesce a segnargli un gol.',
    },
  },
  warringtonUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he agrees to help',
      it: 'Preside al cui servizio si mette',
    },
    summary: {
      en: 'When Umbridge is in charge, Warrington belongs to the group of students who help her to keep order.',
      it: 'Quando comanda la Umbridge, Warrington fa parte del gruppo di studenti che la aiutano a tenere l’ordine.',
    },
  },
  warringtonGinnyHolds5: {
    character: 'ginny-weasley',
    type: { en: 'Girl he catches', it: 'Ragazza che cattura' },
    summary: {
      en: 'Ginny keeps watch while Harry is in Umbridge’s office. Warrington seizes her, but later she gets free.',
      it: 'Ginny fa la guardia mentre Harry è nell’ufficio della Umbridge. Warrington la afferra, ma più tardi lei si libera.',
    },
  },
  // mrs-finnigan
  mrsFinniganHarryDoubts5: {
    character: 'harry-potter',
    type: {
      en: 'Boy she reads about in the newspaper',
      it: 'Ragazzo di cui legge sul giornale',
    },
    summary: {
      en: 'Before term begins Mrs Finnigan reads in the newspaper that Harry is a liar. She would rather keep her son at home.',
      it: 'Prima dell’inizio della scuola la signora Finnigan legge sul giornale che Harry è un bugiardo. Preferirebbe tenere il figlio a casa.',
    },
  },
  mrsFinniganDumbledore5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who says that Voldemort is back',
      it: 'Preside che annuncia il ritorno di Voldemort',
    },
    summary: {
      en: 'Dumbledore says that Voldemort is back. At the start of the year Mrs Finnigan does not believe it, and does not want Seamus at his school.',
      it: 'Silente dice che Voldemort è tornato. All’inizio dell’anno la signora Finnigan non ci crede, e non vuole Seamus nella sua scuola.',
    },
  },
  mrsFinniganSeamusSends5: {
    character: 'seamus-finnigan',
    type: {
      en: 'Son who sends her the truth',
      it: 'Figlio che le manda la verità',
    },
    summary: {
      en: 'Seamus reads what Harry says about the night Voldemort came back, and believes him. He sends the magazine to his mother.',
      it: 'Seamus legge quello che Harry racconta della notte in cui è tornato Voldemort, e gli crede. Manda la rivista a sua madre.',
    },
  },
  // padma-patil
  padmaAnthonyPrefect5: {
    character: 'anthony-goldstein',
    type: { en: 'Prefect with her', it: 'Prefetto insieme a lei' },
    summary: {
      en: 'Padma and Anthony Goldstein are the new prefects of Ravenclaw.',
      it: 'Padma e Anthony Goldstein sono i nuovi prefetti di Corvonero.',
    },
  },
  padmaHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Student whose secret group she joins',
      it: 'Studente nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Padma joins Harry’s secret lessons in defence against the Dark Arts.',
      it: 'Padma partecipa alle lezioni segrete di Harry in difesa contro le Arti Oscure.',
    },
  },
  padmaParvatiArmy5: {
    character: 'parvati-patil',
    type: {
      en: 'Twin sister who joins the same group',
      it: 'Gemella che entra nello stesso gruppo',
    },
    summary: {
      en: 'Padma and her sister Parvati join Harry’s secret group together.',
      it: 'Padma e la sorella Calì entrano insieme nel gruppo segreto di Harry.',
    },
  },
  // ernie-macmillan
  ernieHarryBelieves5: {
    character: 'harry-potter',
    type: {
      en: 'Student he supports in public',
      it: 'Studente che sostiene davanti a tutti',
    },
    summary: {
      en: 'Ernie says in front of everyone that he believes Harry. He joins his secret lessons.',
      it: 'Ernie dice davanti a tutti che crede a Harry. Partecipa alle sue lezioni segrete.',
    },
  },
  ernieHannahPrefect5: {
    character: 'hannah-abbott',
    type: { en: 'Prefect with him', it: 'Prefetta insieme a lui' },
    summary: {
      en: 'Ernie and Hannah are the new prefects of Hufflepuff. They join Harry’s secret lessons together.',
      it: 'Ernie e Hannah sono i nuovi prefetti di Tassorosso. Si uniscono insieme alle lezioni segrete di Harry.',
    },
  },
  ernieDracoTrain5: {
    character: 'draco-malfoy',
    type: {
      en: 'Student he stops with a spell',
      it: 'Studente che ferma con un incantesimo',
    },
    summary: {
      en: 'Draco tries to attack Harry on the train home. Ernie and the others in his compartment see it, and all cast spells at him.',
      it: 'Draco cerca di attaccare Harry sul treno di ritorno. Ernie e gli altri del suo scompartimento lo vedono, e gli lanciano tutti un incantesimo.',
    },
  },
  // colin-creevey
  colinHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Hero whose secret group he joins',
      it: 'Eroe nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Colin still admires Harry, and joins his secret lessons. There he learns a spell to slow his enemies down.',
      it: 'Colin ammira ancora Harry, e partecipa alle sue lezioni segrete. Lì impara un incantesimo per rallentare i nemici.',
    },
  },
  colinDennisArmy5: {
    character: 'dennis-creevey',
    type: {
      en: 'Younger brother who comes along',
      it: 'Fratello minore che va con lui',
    },
    summary: {
      en: 'Dennis joins Harry’s secret lessons with Colin, though he is only in his second year.',
      it: 'Dennis Creevey entra con Colin nel gruppo segreto di Harry, anche se è solo al secondo anno.',
    },
  },
  // dennis-creevey
  dennisColinArmy5: {
    character: 'colin-creevey',
    type: { en: 'Older brother he follows', it: 'Fratello maggiore che segue' },
    summary: {
      en: 'Dennis Creevey and his brother Colin join Harry’s secret lessons together.',
      it: 'Dennis Creevey e suo fratello Colin partecipano insieme alle lezioni segrete di Harry.',
    },
  },
  dennisHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Student whose secret group he joins',
      it: 'Studente nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Dennis Creevey joins the secret group in which Harry teaches the others to defend themselves. He is one of the youngest.',
      it: 'Dennis Creevey entra nel gruppo segreto in cui Harry insegna agli altri a difendersi. È uno dei più piccoli.',
    },
  },
  // roger-davies
  daviesChoRefuses5: {
    character: 'cho-chang',
    type: { en: 'Girl who turns him down', it: 'Ragazza che gli dice di no' },
    summary: {
      en: 'Davies asks Cho to go out with him, and she refuses. Soon he has another girlfriend.',
      it: 'Davies chiede a Cho di uscire con lui, e lei rifiuta. Poco dopo ha un’altra ragazza.',
    },
  },
  daviesHarryTeaShop5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he sees left alone at the table',
      it: 'Ragazzo che vede restare solo al tavolo',
    },
    summary: {
      en: 'Davies is in a tea shop with his girlfriend on Valentine’s Day. Cho leaves Harry there in tears, and Davies stares at him.',
      it: 'Davies è in una sala da tè con la sua ragazza, il giorno di San Valentino. Cho lascia lì Harry in lacrime, e Davies lo fissa.',
    },
  },
  // fleur-delacour
  fleurBillLessons5: {
    character: 'bill-weasley',
    type: {
      en: 'Colleague who gives her lessons',
      it: 'Collega che le dà lezioni',
    },
    summary: {
      en: 'Fleur comes to London to work at Gringotts and improve her English. Bill Weasley gives her private lessons.',
      it: 'Fleur viene a Londra per lavorare alla Gringott e migliorare il suo inglese. Bill Weasley le dà lezioni private.',
    },
  },
  // lucius-malfoy
  luciusFudgeGold5: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister he buys favours from',
      it: 'Ministro da cui compra favori',
    },
    summary: {
      en: 'Lucius gives money to good causes, and the Minister is always glad to see him. Fudge does not believe that he is a Death Eater.',
      it: 'Lucius dà soldi per buone cause, e il Ministro è sempre contento di vederlo. Caramell non crede che sia un Mangiamorte.',
    },
  },
  luciusVoldemortTask5: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who gives him a task',
      it: 'Padrone che gli affida un compito',
    },
    summary: {
      en: 'Voldemort wants a prophecy that is kept at the Ministry. Lucius leads the Death Eaters who have to get it, and they fail.',
      it: 'Voldemort vuole una profezia custodita al Ministero. Lucius guida i Mangiamorte che devono prenderla, e fallisce.',
    },
  },
  luciusHarryProphecy5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he wants the prophecy from',
      it: 'Ragazzo a cui chiede la profezia',
    },
    summary: {
      en: 'Harry takes the prophecy with his name on it from the shelf. Lucius is waiting for him with the Death Eaters, and orders him to hand it over.',
      it: 'Harry prende dallo scaffale la profezia con il suo nome. Lucius lo aspetta con i Mangiamorte, e gli ordina di consegnarla.',
    },
  },
  luciusBellatrixBattle5: {
    character: 'mrs-lestrange',
    type: { en: 'Death Eater beside him', it: 'Mangiamorte al suo fianco' },
    summary: {
      en: 'Lucius and Bellatrix face Harry and his friends at the Ministry. Afterwards he is arrested, and she gets away.',
      it: 'Lucius e Bellatrix affrontano Harry e i suoi amici al Ministero. Alla fine lui viene arrestato, e lei fugge.',
    },
  },
  luciusBodeCurse5: {
    character: 'bode',
    type: {
      en: 'Man he puts under a curse',
      it: 'Uomo che mette sotto una maledizione',
    },
    summary: {
      en: 'Lucius uses a curse to send Bode after the prophecy. Bode loses his mind when he touches it.',
      it: 'Lucius usa una maledizione per mandare Bode a prendere la profezia. Quando la tocca, Bode perde la ragione.',
    },
  },
  // narcissa-malfoy
  narcissaMalfoyBellatrix5: {
    character: 'mrs-lestrange',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Narcissa, Bellatrix and Andromeda are sisters, born into the Black family.',
      it: 'Narcissa, Bellatrix e Andromeda sono sorelle, nate nella famiglia Black.',
    },
  },
  narcissaMalfoySirius5: {
    character: 'sirius-black',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'Sirius shows Harry the family tree of the Blacks. Narcissa is on it: she is his cousin.',
      it: 'Sirius mostra a Harry l’albero genealogico dei Black. C’è anche Narcissa: è sua cugina.',
    },
  },
  narcissaMalfoyKreacher5: {
    character: 'kreacher',
    type: {
      en: 'House-elf who brings her news',
      it: 'Elfo domestico che le porta notizie',
    },
    summary: {
      en: 'Kreacher leaves Sirius’s house and goes to Narcissa, one of the last Blacks he respects. She learns from him how much Sirius means to Harry.',
      it: 'Kreacher lascia la casa di Sirius e va da Narcissa, una degli ultimi Black che rispetta. Da lui lei scopre quanto Harry tiene a Sirius.',
    },
  },
  narcissaMalfoyLuciusCaught5: {
    character: 'lucius-malfoy',
    type: { en: 'Husband who is arrested', it: 'Marito che viene arrestato' },
    summary: {
      en: 'Lucius leads the Death Eaters at the Ministry, and is caught there.',
      it: 'Lucius guida i Mangiamorte al Ministero, e lì viene catturato.',
    },
  },
  // mrs-lestrange
  mrsLestrangeSiriusCousin5: {
    character: 'sirius-black',
    type: { en: 'Cousin who disowns her', it: 'Cugino che la rinnega' },
    summary: {
      en: 'Bellatrix and Sirius are cousins. He tells Harry that she is no family of his.',
      it: 'Bellatrix e Sirius sono cugini. Lui dice a Harry che non la considera della sua famiglia.',
    },
  },
  mrsLestrangeFrankTorture5: {
    character: 'frank-longbottom',
    type: { en: 'Man she tortured', it: 'Uomo che ha torturato' },
    summary: {
      en: 'Bellatrix tortured Frank Longbottom and his wife to find out where Voldemort was. They lost their minds.',
      it: 'Bellatrix torturò Frank Paciock e sua moglie per sapere dov’era Voldemort. Persero la ragione.',
    },
  },
  mrsLestrangeVoldemortFree5: {
    character: 'lord-voldemort',
    type: { en: 'Master she escapes to', it: 'Padrone da cui torna' },
    summary: {
      en: 'Bellatrix went to Azkaban rather than deny Voldemort. She escapes with nine others, and goes back to him.',
      it: 'Bellatrix andò ad Azkaban piuttosto che rinnegare Voldemort. Evade con altri nove, e torna da lui.',
    },
  },
  mrsLestrangeNarcissa5: {
    character: 'narcissa-malfoy',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Bellatrix and Narcissa are sisters. Both married men who serve Voldemort.',
      it: 'Bellatrix e Narcissa sono sorelle. Tutte e due hanno sposato uomini che servono Voldemort.',
    },
  },
  mrsLestrangeSiriusKills5: {
    character: 'sirius-black',
    type: { en: 'Cousin she kills', it: 'Cugino che uccide' },
    summary: {
      en: 'Bellatrix and Sirius fight in the Department of Mysteries. She hits him with a spell and kills him.',
      it: 'Bellatrix e Sirius si battono nell’Ufficio Misteri. Lei lo colpisce con un incantesimo e lo uccide.',
    },
  },
  mrsLestrangeHarryChases5: {
    character: 'harry-potter',
    type: { en: 'Boy who runs after her', it: 'Ragazzo che la insegue' },
    summary: {
      en: 'Bellatrix has killed Sirius. Harry chases her through the Ministry and tries to make her suffer.',
      it: 'Bellatrix ha ucciso Sirius. Harry la insegue per il Ministero e cerca di farla soffrire.',
    },
  },
  mrsLestrangeNevilleMeets5: {
    character: 'neville-longbottom',
    type: {
      en: 'Son of the people she tortured',
      it: 'Figlio delle persone che ha torturato',
    },
    summary: {
      en: 'Bellatrix tortured Neville’s parents. She meets him at the Ministry, where he has come to help Harry.',
      it: 'Bellatrix ha torturato i genitori di Neville. Lo incontra al Ministero, dove lui è andato ad aiutare Harry.',
    },
  },
  mrsLestrangeNevilleTortures5: {
    character: 'neville-longbottom',
    type: {
      en: 'Boy she tortures like his parents',
      it: 'Ragazzo che tortura come i suoi genitori',
    },
    summary: {
      en: 'Bellatrix hears who Neville is, and is pleased. She uses on him the curse that destroyed his parents’ minds.',
      it: 'Bellatrix sente chi è Neville, e ne è contenta. Usa su di lui la maledizione che ha distrutto la mente dei suoi genitori.',
    },
  },
  mrsLestrangeVoldemortTakes5: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who takes her away with him',
      it: 'Padrone che la porta via con sé',
    },
    summary: {
      en: 'The other Death Eaters are caught at the Ministry. Voldemort takes only Bellatrix with him when he flees.',
      it: 'Gli altri Mangiamorte vengono catturati al Ministero. Voldemort fugge portando con sé solo Bellatrix.',
    },
  },
  // mr-lestrange
  mrLestrangeRabastan5: {
    character: 'rabastan-lestrange',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Rodolphus and Rabastan Lestrange are brothers. They went to Azkaban together for torturing the Longbottoms.',
      it: 'Rodolphus e Rabastan Lestrange sono fratelli. Finirono insieme ad Azkaban per aver torturato i Paciock.',
    },
  },
  mrLestrangeWifeFree5: {
    character: 'mrs-lestrange',
    type: { en: 'Wife who gets away', it: 'Moglie che riesce a fuggire' },
    summary: {
      en: 'Rodolphus and Bellatrix fight Harry and his friends at the Ministry. He is caught, and she escapes.',
      it: 'Rodolphus e Bellatrix affrontano Harry e i suoi amici al Ministero. Lui viene catturato, e lei fugge.',
    },
  },
  mrLestrangeHarryBattle5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he hunts through the Ministry',
      it: 'Ragazzo a cui dà la caccia al Ministero',
    },
    summary: {
      en: 'Rodolphus is one of the Death Eaters who want the prophecy. They chase Harry and his friends through the Department of Mysteries.',
      it: 'Rodolphus è uno dei Mangiamorte che vogliono la profezia. Inseguono Harry e i suoi amici per l’Ufficio Misteri.',
    },
  },
  mrLestrangeDumbledoreCatches5: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard who captures him', it: 'Mago che lo cattura' },
    summary: {
      en: 'Dumbledore arrives at the Ministry and stops the Death Eaters. Rodolphus is a prisoner again.',
      it: 'Silente arriva al Ministero e ferma i Mangiamorte. Rodolphus è di nuovo prigioniero.',
    },
  },
  // antonin-dolohov
  dolohovGideon5: {
    character: 'gideon-prewett',
    type: { en: 'Man he murdered', it: 'Uomo che ha assassinato' },
    summary: {
      en: 'Dolohov went to Azkaban for the murder of Gideon and Fabian Prewett.',
      it: 'Dolohov finì ad Azkaban per l’assassinio di Gideon e Fabian Prewett.',
    },
  },
  dolohovVoldemortFree5: {
    character: 'lord-voldemort',
    type: { en: 'Master he goes back to', it: 'Padrone da cui torna' },
    summary: {
      en: 'Dolohov escapes from Azkaban with nine others. He serves Voldemort again.',
      it: 'Dolohov evade da Azkaban con altri nove. Torna al servizio di Voldemort.',
    },
  },
  dolohovHermioneCurse5: {
    character: 'hermione-granger',
    type: { en: 'Girl he wounds', it: 'Ragazza che ferisce' },
    summary: {
      en: 'Hermione takes away Dolohov’s voice with a spell. He still manages to curse her, and she falls to the floor.',
      it: 'Hermione toglie la voce a Dolohov con un incantesimo. Lui riesce lo stesso a maledirla, e lei cade a terra.',
    },
  },
  dolohovHarryBinds5: {
    character: 'harry-potter',
    type: { en: 'Boy who stops him', it: 'Ragazzo che lo ferma' },
    summary: {
      en: 'Dolohov attacks Harry twice in the Department of Mysteries. The second time Harry’s spell makes his body go stiff.',
      it: 'Dolohov attacca Harry due volte nell’Ufficio Misteri. La seconda volta l’incantesimo di Harry lo irrigidisce da capo a piedi.',
    },
  },
  dolohovMoodyFalls5: {
    character: 'alastor-moody',
    type: { en: 'Auror he knocks down', it: 'Auror che abbatte' },
    summary: {
      en: 'In the battle at the Ministry Dolohov fights Moody and leaves him on the floor.',
      it: 'Nella battaglia al Ministero Dolohov si batte con Moody e lo lascia a terra.',
    },
  },
  dolohovNevilleWand5: {
    character: 'neville-longbottom',
    type: {
      en: 'Boy whose wand he breaks',
      it: 'Ragazzo a cui spezza la bacchetta',
    },
    summary: {
      en: 'Neville tries to help Hermione. Dolohov kicks him, and breaks his nose and his wand.',
      it: 'Neville cerca di aiutare Hermione. Dolohov gli dà un calcio, e gli rompe il naso e la bacchetta.',
    },
  },
  // augustus-rookwood
  rookwoodVoldemortTells5: {
    character: 'lord-voldemort',
    type: { en: 'Master he advises', it: 'Padrone che consiglia' },
    summary: {
      en: 'Rookwood escapes from Azkaban. He used to work in the Department of Mysteries, and explains to Voldemort why his plan there has failed.',
      it: 'Rookwood evade da Azkaban. Lavorava all’Ufficio Misteri, e spiega a Voldemort perché lì il suo piano è fallito.',
    },
  },
  rookwoodAveryWrong5: {
    character: 'avery',
    type: {
      en: 'Death Eater he proves wrong',
      it: 'Mangiamorte che smentisce',
    },
    summary: {
      en: 'Avery has given Voldemort bad advice. Rookwood tells the truth, and Avery is punished.',
      it: 'Avery ha dato a Voldemort un consiglio sbagliato. Rookwood dice la verità, e Avery viene punito.',
    },
  },
  rookwoodHarryBattle5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he hunts through the Ministry',
      it: 'Ragazzo a cui dà la caccia al Ministero',
    },
    summary: {
      en: 'Rookwood is one of the Death Eaters who trap Harry at the Ministry. In the end he is caught there.',
      it: 'Rookwood è uno dei Mangiamorte che tendono la trappola a Harry al Ministero. Alla fine viene catturato lì.',
    },
  },
  // avery
  averyVoldemortAdvice5: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who punishes him again',
      it: 'Padrone che lo punisce di nuovo',
    },
    summary: {
      en: 'Voldemort wants something from the Department of Mysteries. Avery tells him that Bode can take it for him, which is not true, and Voldemort tortures him.',
      it: 'Voldemort vuole qualcosa che si trova nell’Ufficio Misteri. Avery gli dice che Bode può prenderla per lui, ma non è vero, e Voldemort lo tortura.',
    },
  },
  averyRookwoodTruth5: {
    character: 'augustus-rookwood',
    type: {
      en: 'Death Eater who corrects him',
      it: 'Mangiamorte che lo corregge',
    },
    summary: {
      en: 'Rookwood knows the Department of Mysteries from the inside. He shows that Avery’s plan could never have worked.',
      it: 'Rookwood conosce l’Ufficio Misteri dall’interno. Dimostra che il piano di Avery non poteva funzionare.',
    },
  },
  averyHarryBattle5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he hunts through the Ministry',
      it: 'Ragazzo a cui dà la caccia al Ministero',
    },
    summary: {
      en: 'Avery is one of the Death Eaters who chase Harry and his friends for the prophecy. They are caught in the end.',
      it: 'Avery è uno dei Mangiamorte che inseguono Harry e i suoi amici per la profezia. Alla fine vengono catturati.',
    },
  },
  // macnair
  macnairGolgomath5: {
    character: 'golgomath',
    type: {
      en: 'Giant chief he wins over',
      it: 'Capo dei giganti che conquista',
    },
    summary: {
      en: 'Voldemort sends Macnair to the giants. Golgomath likes him, and listens to him.',
      it: 'Voldemort manda Macnair dai giganti. A Golgomath lui piace, e gli dà ascolto.',
    },
  },
  macnairHagridGiants5: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man he looks for in the mountains',
      it: 'Uomo che cerca sulle montagne',
    },
    summary: {
      en: 'Hagrid and Macnair both want the giants on their side. Macnair hears that Hagrid is near, and goes after him.',
      it: 'Hagrid e Macnair vogliono tutti e due i giganti dalla loro parte. Macnair sa che Hagrid è vicino, e lo cerca.',
    },
  },
  macnairHarryGrabs5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he grabs by the throat',
      it: 'Ragazzo che afferra alla gola',
    },
    summary: {
      en: 'In the Department of Mysteries Macnair seizes Harry by the neck to take the prophecy from him.',
      it: 'Nell’Ufficio Misteri Macnair afferra Harry per il collo per portargli via la profezia.',
    },
  },
  macnairNevilleWand5: {
    character: 'neville-longbottom',
    type: {
      en: 'Boy who frees Harry from him',
      it: 'Ragazzo che gli strappa Harry',
    },
    summary: {
      en: 'Macnair is choking Harry. Neville sticks a wand in his eye, and he lets go.',
      it: 'Macnair sta soffocando Harry. Neville gli infila una bacchetta in un occhio, e lui molla la presa.',
    },
  },
  // mulciber
  mulciberHarryBattle5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he hunts through the Ministry',
      it: 'Ragazzo a cui dà la caccia al Ministero',
    },
    summary: {
      en: 'Mulciber is free again, and follows Lucius to the Ministry. The Death Eaters want Harry’s prophecy, and end up as prisoners.',
      it: 'Mulciber è di nuovo libero, e segue Lucius al Ministero. I Mangiamorte vogliono la profezia di Harry, e finiscono prigionieri.',
    },
  },
  mulciberLuciusLeads5: {
    character: 'lucius-malfoy',
    type: {
      en: 'Death Eater he is paired with',
      it: 'Mangiamorte con cui fa coppia',
    },
    summary: {
      en: 'Lucius sends the Death Eaters in pairs to look for Harry. He takes Mulciber with him.',
      it: 'Lucius manda i Mangiamorte a coppie a cercare Harry. Lui prende con sé Mulciber.',
    },
  },
  // mr-nott
  mrNottLuciusLeaves5: {
    character: 'lucius-malfoy',
    type: {
      en: 'Death Eater who leaves him behind',
      it: 'Mangiamorte che lo abbandona',
    },
    summary: {
      en: 'Mr Nott is hurt in the room of the prophecies. Lucius orders the others to leave him and go after Harry.',
      it: 'Il signor Nott resta ferito nella sala delle profezie. Lucius ordina agli altri di lasciarlo lì e di inseguire Harry.',
    },
  },
  mrNottHarryCaught5: {
    character: 'harry-potter',
    type: {
      en: 'Boy who was telling the truth',
      it: 'Ragazzo che diceva la verità',
    },
    summary: {
      en: 'Harry has said for a year that Mr Nott is a Death Eater. Now he is caught at the Ministry, among Voldemort’s men.',
      it: 'Da un anno Harry dice che il signor Nott è un Mangiamorte. Ora viene catturato al Ministero, tra gli uomini di Voldemort.',
    },
  },
  mrNottFudgeWrong5: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who believed in him',
      it: 'Ministro che credeva in lui',
    },
    summary: {
      en: 'For a year Fudge refuses to believe that Mr Nott is a Death Eater. Then Mr Nott is captured at the Ministry itself.',
      it: 'Per un anno Caramell si rifiuta di credere che il signor Nott sia un Mangiamorte. Poi il signor Nott viene catturato proprio al Ministero.',
    },
  },
  // mr-crabbe
  mrCrabbeHarryBattle5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he hunts through the Ministry',
      it: 'Ragazzo a cui dà la caccia al Ministero',
    },
    summary: {
      en: 'Mr Crabbe is one of the Death Eaters who want Harry’s prophecy. He is caught in the Department of Mysteries.',
      it: 'Il signor Tiger è uno dei Mangiamorte che vogliono la profezia di Harry. Viene catturato nell’Ufficio Misteri.',
    },
  },
  mrCrabbeSonRevenge5: {
    character: 'crabbe',
    type: {
      en: 'Son who wants to avenge him',
      it: 'Figlio che vuole vendicarlo',
    },
    summary: {
      en: 'Mr Crabbe is arrested. On the train home his son and his friends try to make Harry pay for it.',
      it: 'Il signor Tiger viene arrestato. Sul treno di ritorno suo figlio e gli amici cercano di farla pagare a Harry.',
    },
  },
  mrCrabbeFudgeWrong5: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who believed in him',
      it: 'Ministro che credeva in lui',
    },
    summary: {
      en: 'Fudge has always said that Mr Crabbe is innocent. The battle at the Ministry proves him wrong.',
      it: 'Caramell ha sempre detto che il signor Tiger è innocente. La battaglia al Ministero gli dà torto.',
    },
  },
  // mr-goyle
  mrGoyleHarryInterview5: {
    character: 'harry-potter',
    type: {
      en: 'Boy who names him in public',
      it: 'Ragazzo che fa il suo nome in pubblico',
    },
    summary: {
      en: 'Harry tells a magazine the names of the Death Eaters he saw. Mr Goyle’s is one of them, and the whole school reads it.',
      it: 'Harry fa a una rivista i nomi dei Mangiamorte che ha visto. C’è anche quello del signor Goyle, e tutta la scuola lo legge.',
    },
  },
  // buckbeak
  buckbeakSiriusHouse5: {
    character: 'sirius-black',
    type: { en: 'Wizard he lives with', it: 'Mago con cui vive' },
    summary: {
      en: 'Sirius keeps Buckbeak in his mother’s old bedroom, in the house where he is hiding.',
      it: 'Sirius tiene Fierobecco nella vecchia camera di sua madre, nella casa in cui si nasconde.',
    },
  },
  buckbeakSiriusLost5: {
    character: 'sirius-black',
    type: { en: 'Wizard he lived with', it: 'Mago con cui ha vissuto' },
    summary: {
      en: 'Buckbeak hides with Sirius, first in a cave and then in the old house in London. That ends when Sirius is killed.',
      it: 'Fierobecco si nasconde con Sirius, prima in una grotta e poi nella vecchia casa di Londra. Finisce quando Sirius viene ucciso.',
    },
  },
  buckbeakKreacherHurts5: {
    character: 'kreacher',
    type: {
      en: 'House-elf who hurts him',
      it: 'Elfo domestico che lo ferisce',
    },
    summary: {
      en: 'Kreacher injures Buckbeak to keep Sirius busy upstairs. Harry calls at that moment, and Kreacher lies to him.',
      it: 'Kreacher ferisce Fierobecco per tenere Sirius occupato al piano di sopra. In quel momento Harry lo cerca, e Kreacher gli mente.',
    },
  },
  // hedwig
  hedwigGrubbly5: {
    character: 'professor-grubbly-plank',
    type: { en: 'Teacher who heals her', it: 'Insegnante che la cura' },
    summary: {
      en: 'Hedwig comes back to Harry with a hurt wing. Professor Grubbly-Plank heals her.',
      it: 'Edvige torna da Harry con un’ala ferita. La professoressa Caporal la guarisce.',
    },
  },
  hedwigDobbyReturns5: {
    character: 'dobby',
    type: {
      en: 'House-elf who brings her back',
      it: 'Elfo domestico che la riporta',
    },
    summary: {
      en: 'Hedwig has been in a teacher’s care. When she is well again, Dobby takes her back to Harry.',
      it: 'Edvige è stata affidata alle cure di un’insegnante. Quando sta bene, Dobby la riporta a Harry.',
    },
  },
  hedwigRonPecks5: {
    character: 'ron-weasley',
    type: {
      en: 'Boy she pecks for an answer',
      it: 'Ragazzo che becca per avere risposta',
    },
    summary: {
      en: 'Harry is tired of letters that tell him nothing. Hedwig pecks Ron and Hermione until they write him a long answer.',
      it: 'Harry è stanco di lettere che non gli dicono niente. Edvige becca Ron e Hermione perché gli scrivano una risposta lunga.',
    },
  },
  // fawkes
  fawkesDumbledoreFlees5: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard he carries to safety', it: 'Mago che porta in salvo' },
    summary: {
      en: 'The Minister wants to arrest Dumbledore. Dumbledore takes hold of Fawkes, and both vanish in flames.',
      it: 'Il Ministro vuole arrestare Silente. Silente si aggrappa a Fanny, e tutti e due spariscono tra le fiamme.',
    },
  },
  fawkesVoldemortCurse5: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard whose curse he swallows',
      it: 'Mago di cui ingoia la maledizione',
    },
    summary: {
      en: 'Voldemort aims a deadly curse at Dumbledore. Fawkes swallows it, bursts into flames and is born again as a chick.',
      it: 'Voldemort lancia a Silente una maledizione mortale. Fanny la ingoia, prende fuoco e rinasce come un pulcino.',
    },
  },
  // dementors
  dementorsHarryAlley5: {
    character: 'harry-potter',
    type: {
      en: 'Boy they attack near home',
      it: 'Ragazzo che attaccano vicino a casa',
    },
    summary: {
      en: 'Two Dementors come for Harry in the street near the Dursleys’ house. He drives them off with the Patronus Charm.',
      it: 'Due Dissennatori attaccano Harry vicino a casa dei Dursley. Lui li scaccia con l’Incanto Patronus.',
    },
  },
  dementorsDudleyAlley5: {
    character: 'dudley-dursley',
    type: {
      en: 'Boy whose soul they nearly take',
      it: 'Ragazzo a cui quasi prendono l’anima',
    },
    summary: {
      en: 'Dudley is with Harry when the Dementors attack. One is already bending over him when Harry’s spell drives it away.',
      it: 'Dudley è con Harry quando i Dissennatori attaccano. Uno è già chino su di lui quando l’incantesimo di Harry lo scaccia.',
    },
  },
  dementorsUmbridgeSends5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Witch who sent them after Harry',
      it: 'Strega che li ha mandati contro Harry',
    },
    summary: {
      en: 'Umbridge wanted to silence Harry. She admits that she ordered the two Dementors to attack him.',
      it: 'La Umbridge voleva far tacere Harry. Ammette di aver ordinato lei ai due Dissennatori di attaccarlo.',
    },
  },
  dementorsVoldemortJoins5: {
    character: 'lord-voldemort',
    type: { en: 'Wizard they go over to', it: 'Mago dalla cui parte passano' },
    summary: {
      en: 'The Dementors leave their posts at Azkaban. They are on Voldemort’s side now.',
      it: 'I Dissennatori abbandonano la guardia di Azkaban. Ora stanno dalla parte di Voldemort.',
    },
  },
  // nagini
  naginiArthurBites5: {
    character: 'arthur-weasley',
    type: { en: 'Man she nearly kills', it: 'Uomo che quasi uccide' },
    summary: {
      en: 'Arthur is on guard in the Ministry at night. Nagini bites him again and again, and leaves him bleeding.',
      it: 'Arthur è di guardia di notte al Ministero. Nagini lo morde più volte, e lo lascia in un lago di sangue.',
    },
  },
  naginiHarryEyes5: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees through her eyes',
      it: 'Ragazzo che vede con i suoi occhi',
    },
    summary: {
      en: 'Harry dreams that he is the snake while Nagini attacks Arthur. That is how he can send help.',
      it: 'Harry sogna di essere il serpente mentre Nagini attacca Arthur. È così che può mandare aiuto.',
    },
  },
} satisfies Record<string, Relationship>

const links = phoenixLaterLinks

export const phoenixReturningLaterRelationships = {
  'arthur-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: [
        links.arthurPercyQuarrel5,
        gobletLater.arthurLuciusCup4,
        wizarding.arthurMolly,
        gobletLater.arthurAmos4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 101,
      value: [
        links.arthurHarryHearing5,
        links.arthurPercyQuarrel5,
        gobletLater.arthurLuciusCup4,
        wizarding.arthurMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.arthurHarryVision5,
        links.arthurMollyStitches5,
        links.arthurPye5,
        links.arthurPercyQuarrel5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 118,
      film: 5,
      value: [
        links.arthurNagini5,
        links.arthurHarryVision5,
        wizarding.arthurMolly,
        gobletLater.arthurLuciusCup4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.arthurNagini5,
        links.arthurHarryVision5,
        links.arthurPercyQuarrel5,
        links.arthurMollyStitches5,
        links.arthurPye5,
      ],
    },
  ],
  'molly-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [
        links.mollySiriusArgues5,
        links.mollyPercyDoor5,
        gobletLater.mollyHarryHug4,
        gobletLater.mollyFredHug4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.mollyHarryBoggart5,
        links.mollyPercyDoor5,
        links.mollyLupinComfort5,
        links.mollySiriusArgues5,
        links.mollyMundungus5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 118,
      film: 5,
      value: [
        links.mollyHarryWelcome5,
        links.mollyArthurSnake5,
        wizarding.mollyGinny,
        wizarding.mollyRonHowler,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.mollyHarryBoggart5,
        links.mollyArthurSaved5,
        links.mollyPercyDoor5,
        links.mollyLupinComfort5,
        links.mollySiriusArgues5,
      ],
    },
  ],
  'bill-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [
        links.billFleurLessons5,
        links.billDumbledoreOrder5,
        links.billRagnok5,
        gobletLater.billHarryTask4,
        wizarding.billMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [
        links.billFleurLessons5,
        links.billArthurHospital5,
        links.billDumbledoreOrder5,
        links.billRagnok5,
        gobletLater.billHarryTask4,
      ],
    },
  ],
  'charlie-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: [
        links.charlieDumbledoreOrder5,
        gobletLater.charlieHarryDragon4,
        gobletLater.charlieMollyDragons4,
        wizarding.charlieHagrid,
        wizarding.charlieBill,
      ],
    },
  ],
  'sirius-black': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [
        links.siriusHarryHouse5,
        links.siriusMollyArgues5,
        links.siriusDumbledoreShut5,
        gobletLater.siriusSnapeHands4,
        azkabanWorld.siriusPeterTraitor,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.siriusHarryHouse5,
        links.siriusMother5,
        links.siriusJamesHome5,
        links.siriusKreacher5,
        links.siriusBellatrixCousin5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 118,
      value: [
        links.siriusHarryHouse5,
        links.siriusSnapeQuarrel5,
        links.siriusMother5,
        links.siriusJamesHome5,
        links.siriusKreacher5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.siriusBellatrixKills5,
        links.siriusHarryFights5,
        links.siriusKreacherMutters5,
        azkabanWorld.siriusJamesLoyal,
        azkabanWorld.siriusPeterTraitor,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.siriusBellatrixKills5,
        links.siriusHarryFights5,
        links.siriusKreacherBetrays5,
        links.siriusJamesHome5,
        links.siriusSnapeQuarrel5,
      ],
    },
  ],
  'remus-lupin': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.lupinHarryFetch5,
        azkabanWorld.lupinSiriusTruth,
        azkabanWorld.lupinPeter,
        azkabanWorld.lupinJamesAnimals,
        azkabanWorld.lupinSnapeTells,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.lupinHarryFetch5,
        links.lupinMollyBoggart5,
        links.lupinUmbridgeLaw5,
        azkabanWorld.lupinSiriusTruth,
        azkabanWorld.lupinPeter,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.lupinHarryFetch5,
        links.lupinSnapeBook5,
        links.lupinMollyBoggart5,
        links.lupinUmbridgeLaw5,
        azkabanWorld.lupinSiriusTruth,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.lupinHarryHolds5,
        links.lupinSiriusLoss5,
        azkabanWorld.lupinPeter,
        azkabanWorld.lupinJamesKnown,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.lupinHarryHolds5,
        links.lupinSiriusLoss5,
        links.lupinSnapeBook5,
        links.lupinUmbridgeLaw5,
        links.lupinVernon5,
      ],
    },
  ],
  'alastor-moody': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.moodyHarryGuard5,
        links.moodyTonksGuard5,
        gobletLead.moodySon,
        gobletLead.moodyDumbledoreTrunk,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.moodyHarryGuard5,
        links.moodyTonksGuard5,
        links.moodyJamesPhoto5,
        gobletLead.moodySon,
        gobletLead.moodyDumbledoreTrunk,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.moodyHarryGuard5,
        links.moodyBellatrixFight5,
        links.moodyTonksGuard5,
        gobletLead.moodySon,
        gobletLead.moodyDumbledoreTrunk,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.moodyHarryGuard5,
        links.moodyDolohov5,
        links.moodyJamesPhoto5,
        links.moodyVernon5,
        gobletLead.moodySon,
      ],
    },
  ],
  'madame-maxime': [
    {
      ...NOT_SHOWN,
      chapter: 114,
      value: [
        links.maximeHagridGiants5,
        links.maximeDumbledoreErrand5,
        links.maximeKarkus5,
        links.maximeGolgomath5,
        gobletTournament.maximeFleur,
      ],
    },
  ],
  'sybill-trelawney': [
    {
      ...NOT_SHOWN,
      chapter: 109,
      value: [
        links.trelawneyUmbridgeInspects5,
        links.trelawneyCassandra5,
        gobletLater.trelawneyHarryDream4,
        azkabanWorld.trelawneyPeter,
        azkabanWorld.trelawneyLavender,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      film: 5,
      value: [
        links.trelawneyUmbridgeDismisses5,
        links.trelawneyMcgonagallHelps5,
        links.trelawneyDumbledoreStays5,
        azkabanWorld.trelawneyHarryTrance,
        azkabanWorld.trelawneyVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.trelawneyVoldemortProphecy5,
        links.trelawneyDumbledoreHears5,
        links.trelawneyUmbridgeDismisses5,
        links.trelawneyMcgonagallHelps5,
        links.trelawneyFirenze5,
      ],
    },
  ],
  'professor-grubbly-plank': [
    {
      ...NOT_SHOWN,
      chapter: 111,
      value: [
        links.grubblyPlankHagridAway5,
        links.grubblyPlankHedwig5,
        links.grubblyPlankUmbridge5,
        gobletHogwarts.grubblyPlankParvati,
      ],
    },
  ],
  'nearly-headless-nick': [
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.nickPeeves5,
        hogwarts.nickHarryFinds,
        hogwarts.nickJustin,
        hogwarts.nickMonster,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.nickHarryDeath5,
        links.nickSirius5,
        links.nickPeeves5,
        hogwarts.nickJustin,
        hogwarts.nickMonster,
      ],
    },
  ],
  'cornelius-fudge': [
    {
      ...NOT_SHOWN,
      chapter: 102,
      value: [
        links.fudgeHarryHearing5,
        links.fudgeDumbledoreFear5,
        links.fudgePercyAssistant5,
        gobletLater.fudgeImpostor4,
        gobletLater.fudgeLuciusGuest4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 109,
      value: [
        links.fudgeDumbledoreFear5,
        links.fudgeUmbridgeSends5,
        links.fudgeHarryHearing5,
        links.fudgePercyAssistant5,
        links.fudgeLuciusGold5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.fudgeDumbledoreFear5,
        links.fudgeUmbridgeSends5,
        links.fudgeHarryHearing5,
        links.fudgeSiriusBlamed5,
        links.fudgeLuciusGold5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: [
        links.fudgeVoldemortSeen5,
        links.fudgeDumbledoreArrest5,
        links.fudgeHarryHearing5,
        links.fudgeUmbridgeSends5,
        links.fudgePercyBeside5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.fudgeVoldemortSeen5,
        links.fudgeDumbledoreArrest5,
        links.fudgeHarryHearing5,
        links.fudgeUmbridgeSends5,
        links.fudgeSiriusBlamed5,
      ],
    },
  ],
  'mrs-figg': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: [
        links.mrsFiggHarryWatched5,
        links.mrsFiggMundungusHit5,
        links.mrsFiggDumbledoreAsks5,
        links.mrsFiggDudleyHome5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 102,
      film: 5,
      value: [
        links.mrsFiggHarryWatched5,
        links.mrsFiggDumbledoreAsks5,
        links.mrsFiggFudgeWitness5,
        links.mrsFiggDudleyHome5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.mrsFiggHarryWatched5,
        links.mrsFiggDumbledoreAsks5,
        links.mrsFiggFudgeWitness5,
        links.mrsFiggMundungusHit5,
        links.mrsFiggDudleyHome5,
      ],
    },
  ],
  'mundungus-fletcher': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: [
        links.mundungusHarryGuard5,
        links.mundungusFigg5,
        gobletLater.mundungusDumbledore4,
        gobletLater.mundungusPercy4,
        wizarding.mundungusArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.mundungusHarryGuard5,
        links.mundungusFigg5,
        links.mundungusMolly5,
        links.mundungusFred5,
        gobletLater.mundungusDumbledore4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      value: [
        links.mundungusHarryGuard5,
        links.mundungusFigg5,
        links.mundungusMolly5,
        links.mundungusFredShop5,
        gobletLater.mundungusDumbledore4,
      ],
    },
  ],
  'mafalda-hopkirk': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      film: 5,
      value: [links.mafaldaHarryExpelled5, links.mafaldaDementors5],
    },
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.mafaldaHarryExpelled5,
        links.mafaldaDementors5,
        wizarding.mafaldaDobby,
      ],
    },
  ],
  'dobby': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.dobbyHarryRoom5,
        links.dobbyHermioneHats5,
        links.dobbyHedwigReturns5,
        gobletLater.dobbyWinky4,
        gobletLater.dobbyDumbledore4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.dobbyHarryRoom5,
        links.dobbyUmbridgeWarns5,
        links.dobbyHermioneHats5,
        gobletLater.dobbyWinky4,
        gobletLater.dobbyDumbledore4,
      ],
    },
  ],
  'rita-skeeter': [
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.ritaSkeeterHermioneForces5,
        links.ritaSkeeterHarryStory5,
        gobletLead.ritaSkeeterHagridSpied,
        gobletLead.ritaSkeeterDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.ritaSkeeterHermioneForces5,
        links.ritaSkeeterHarryStory5,
        links.ritaSkeeterLuna5,
        links.ritaSkeeterUmbridge5,
        gobletLead.ritaSkeeterHagridSpied,
      ],
    },
  ],
  'gilderoy-lockhart': [
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.lockhartHarryAutographs5,
        links.lockhartGladysLetters5,
        wizarding.lockhartRon,
        links.lockhartFrankWard5,
      ],
    },
  ],
  'gladys-gudgeon': [
    { ...NOT_SHOWN, chapter: 117, value: [links.gladysLockhartWard5] },
  ],
  'bode': [
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [links.bodeMiriamPlant5, links.bodeHarryWard5],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      value: [
        links.bodeLuciusCurse5,
        links.bodeMiriamPlant5,
        links.bodeHarryWard5,
      ],
    },
  ],
  'frank-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.frankLongbottomNevilleWard5,
        links.frankLongbottomAliceOrder5,
        links.frankLongbottomBellatrix5,
        gobletLast.frankLongbottomDumbledore,
        gobletLast.frankLongbottomSon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.frankLongbottomBellatrix5,
        links.frankLongbottomAliceOrder5,
        links.frankLongbottomNevilleFights5,
        gobletLast.frankLongbottomSon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.frankLongbottomBellatrix5,
        links.frankLongbottomAliceOrder5,
        links.frankLongbottomNevilleWard5,
        gobletLast.frankLongbottomSon,
        gobletLast.frankLongbottomDumbledore,
      ],
    },
  ],
  'james-potter': [
    {
      ...NOT_SHOWN,
      chapter: 122,
      film: 5,
      value: [
        links.jamesSnapeBully5,
        wizarding.jamesLily,
        gobletLater.jamesHarryEcho4,
        azkabanSecond.jamesSirius,
        azkabanSecond.jamesPettigrewTraitor,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      value: [
        links.jamesHarryDoubts5,
        links.jamesSnapeBully5,
        links.jamesLilyRefuses5,
        links.jamesSiriusShelter5,
        azkabanSecond.jamesPettigrewTraitor,
      ],
    },
  ],
  'lily-potter': [
    {
      ...NOT_SHOWN,
      chapter: 123,
      value: [
        links.lilySnapeInsult5,
        links.lilyJamesBully5,
        gobletLater.lilyHarryEcho4,
        azkabanSecond.lilyPettigrew,
        wizarding.lilyVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        gobletLater.lilyHarryEcho4,
        links.lilyJamesBully5,
        links.lilySnapeInsult5,
        links.lilyPetuniaBlood5,
        wizarding.lilyVoldemort,
      ],
    },
  ],
  'peter-pettigrew': [
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        gobletLater.peterVoldemortHand4,
        gobletLater.peterCedric4,
        links.peterJamesAdmires5,
        gobletLater.peterHarryBlood4,
        azkabanCreatures.peterSiriusBlamed,
      ],
    },
  ],
  'cho-chang': [
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.choFilchDefends5,
        gobletLater.choCedricLoss4,
        gobletLater.choHarryBall4,
        azkabanHogwarts.choDavies,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.choHarryJoins5,
        links.choMariettaBrings5,
        gobletLater.choCedricLoss4,
        links.choFilchDefends5,
        azkabanHogwarts.choDavies,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 115,
      film: 5,
      value: [
        links.choHarryKisses5,
        gobletLater.choCedricLoss4,
        links.choUmbridgeDefies5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.choHarryDate5,
        gobletLater.choCedricLoss4,
        links.choDaviesAsked5,
        links.choMariettaBrings5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.choHarryQuarrel5,
        links.choMariettaDefends5,
        gobletLater.choCedricLoss4,
        links.choDaviesAsked5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.choHarryQuarrel5,
        links.choMichael5,
        gobletLater.choCedricLoss4,
        links.choMariettaDefends5,
        links.choGinnySnitch5,
      ],
    },
  ],
  'montague': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.montagueDracoTeam5,
        azkabanHogwarts.montagueKatie,
        azkabanHogwarts.montagueHooch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.montagueFredCabinet5,
        links.montagueUmbridge5,
        links.montagueDracoTeam5,
        azkabanHogwarts.montagueKatie,
        azkabanHogwarts.montagueHooch,
      ],
    },
  ],
  'warrington': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.warringtonRonGoal5,
        azkabanHogwarts.warringtonFlint,
        azkabanHogwarts.warringtonLee,
        azkabanHogwarts.warringtonFred,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 127,
      value: [
        links.warringtonUmbridge5,
        links.warringtonGinnyHolds5,
        links.warringtonRonGoal5,
        azkabanHogwarts.warringtonLee,
        azkabanHogwarts.warringtonFred,
      ],
    },
  ],
  'mrs-finnigan': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: [
        links.mrsFinniganHarryDoubts5,
        links.mrsFinniganDumbledore5,
        gobletWorldCup.mrsFinniganSeamus,
        gobletWorldCup.mrsFinniganDean,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.mrsFinniganSeamusSends5,
        links.mrsFinniganHarryDoubts5,
        links.mrsFinniganDumbledore5,
        gobletWorldCup.mrsFinniganDean,
      ],
    },
  ],
  'padma-patil': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.padmaAnthonyPrefect5,
        gobletHogwarts.padmaRonLeft,
        gobletHogwarts.padmaParvati,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      film: 5,
      value: [links.padmaHarryArmy5, links.padmaParvatiArmy5],
    },
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.padmaHarryArmy5,
        links.padmaAnthonyPrefect5,
        links.padmaParvatiArmy5,
        gobletHogwarts.padmaRonLeft,
      ],
    },
  ],
  'ernie-macmillan': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.ernieHarryBelieves5,
        links.ernieHannahPrefect5,
        students.ernieJustin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.ernieHarryBelieves5,
        links.ernieDracoTrain5,
        links.ernieHannahPrefect5,
      ],
    },
  ],
  'colin-creevey': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.colinHarryArmy5,
        links.colinDennisArmy5,
        students.colinMonster,
      ],
    },
  ],
  'dennis-creevey': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.dennisHarryArmy5,
        links.dennisColinArmy5,
        gobletHogwarts.dennisSquid,
        gobletHogwarts.dennisHat,
      ],
    },
  ],
  'roger-davies': [
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.daviesChoRefuses5,
        gobletLater.daviesFleurStare4,
        links.daviesHarryTeaShop5,
      ],
    },
  ],
  'fleur-delacour': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: [
        links.fleurBillLessons5,
        gobletLead.fleurHarryGoodbye,
        gobletLead.fleurGabrielle,
        gobletLead.fleurSon,
        gobletLead.fleurMaxime,
      ],
    },
  ],
  'lucius-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.luciusFudgeGold5,
        gobletLater.luciusVoldemort4,
        gobletLater.luciusArthurCup4,
        wizarding.luciusDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: [
        links.luciusHarryProphecy5,
        links.luciusVoldemortTask5,
        links.luciusBellatrixBattle5,
        wizarding.luciusDraco,
        gobletLater.luciusArthurCup4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.luciusHarryProphecy5,
        links.luciusVoldemortTask5,
        links.luciusBellatrixBattle5,
        links.luciusBodeCurse5,
        wizarding.luciusDraco,
      ],
    },
  ],
  'narcissa-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.narcissaMalfoyBellatrix5,
        gobletWorldCup.narcissaMalfoyDracoSchool,
        gobletWorldCup.narcissaMalfoyLucius,
        links.narcissaMalfoySirius5,
        gobletWorldCup.narcissaMalfoyHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.narcissaMalfoyKreacher5,
        links.narcissaMalfoyLuciusCaught5,
        links.narcissaMalfoyBellatrix5,
        gobletWorldCup.narcissaMalfoyDracoSchool,
        links.narcissaMalfoySirius5,
      ],
    },
  ],
  'mrs-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.mrsLestrangeFrankTorture5,
        gobletLast.mrsLestrangeVoldemort,
        links.mrsLestrangeSiriusCousin5,
        gobletLast.mrsLestrangeHusband,
        links.mrsLestrangeNarcissa5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.mrsLestrangeVoldemortFree5,
        links.mrsLestrangeFrankTorture5,
        links.mrsLestrangeSiriusCousin5,
        links.mrsLestrangeNarcissa5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: [
        links.mrsLestrangeSiriusKills5,
        links.mrsLestrangeVoldemortFree5,
        links.mrsLestrangeHarryChases5,
        links.mrsLestrangeNevilleMeets5,
        links.mrsLestrangeFrankTorture5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.mrsLestrangeSiriusKills5,
        links.mrsLestrangeVoldemortTakes5,
        links.mrsLestrangeNevilleTortures5,
        links.mrsLestrangeHarryChases5,
        links.mrsLestrangeFrankTorture5,
      ],
    },
  ],
  'mr-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        gobletLast.mrLestrangeVoldemort,
        gobletLast.mrLestrangeWife,
        links.mrLestrangeRabastan5,
        gobletLast.mrLestrangeSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        gobletLast.mrLestrangeVoldemort,
        links.mrLestrangeRabastan5,
        gobletLast.mrLestrangeSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.mrLestrangeHarryBattle5,
        links.mrLestrangeWifeFree5,
        gobletLast.mrLestrangeVoldemort,
        links.mrLestrangeDumbledoreCatches5,
        links.mrLestrangeRabastan5,
      ],
    },
  ],
  'antonin-dolohov': [
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.dolohovGideon5,
        links.dolohovVoldemortFree5,
        gobletLast.dolohovKarkaroff,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.dolohovHermioneCurse5,
        links.dolohovHarryBinds5,
        links.dolohovNevilleWand5,
        links.dolohovMoodyFalls5,
        links.dolohovGideon5,
      ],
    },
  ],
  'augustus-rookwood': [
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.rookwoodVoldemortTells5,
        links.rookwoodAveryWrong5,
        gobletLast.rookwoodKarkaroff,
        gobletLast.rookwoodBagman,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.rookwoodVoldemortTells5,
        links.rookwoodHarryBattle5,
        links.rookwoodAveryWrong5,
        gobletLast.rookwoodKarkaroff,
        gobletLast.rookwoodBagman,
      ],
    },
  ],
  'avery': [
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.averyVoldemortAdvice5,
        links.averyRookwoodTruth5,
        gobletLast.averySnape,
        gobletLast.averySirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.averyVoldemortAdvice5,
        links.averyHarryBattle5,
        links.averyRookwoodTruth5,
        gobletLast.averySnape,
        gobletLast.averySirius,
      ],
    },
  ],
  'macnair': [
    {
      ...NOT_SHOWN,
      chapter: 114,
      value: [
        links.macnairGolgomath5,
        links.macnairHagridGiants5,
        gobletLater.macnairVoldemortVictims4,
        azkabanWorld.macnairBuckbeakGone,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.macnairHarryGrabs5,
        links.macnairNevilleWand5,
        links.macnairGolgomath5,
        links.macnairHagridGiants5,
        azkabanWorld.macnairBuckbeakGone,
      ],
    },
  ],
  'mulciber': [
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.mulciberHarryBattle5,
        links.mulciberLuciusLeads5,
        gobletLast.mulciberVoldemort,
        gobletLast.mulciberKarkaroff,
      ],
    },
  ],
  'mr-nott': [
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.mrNottLuciusLeaves5,
        links.mrNottHarryCaught5,
        gobletLast.mrNottVoldemort,
        links.mrNottFudgeWrong5,
      ],
    },
  ],
  'mr-crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.mrCrabbeHarryBattle5,
        gobletLast.mrCrabbeVoldemort,
        links.mrCrabbeFudgeWrong5,
        gobletLast.mrCrabbeSon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.mrCrabbeHarryBattle5,
        links.mrCrabbeSonRevenge5,
        gobletLast.mrCrabbeVoldemort,
        links.mrCrabbeFudgeWrong5,
      ],
    },
  ],
  'mr-goyle': [
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.mrGoyleHarryInterview5,
        gobletLast.mrGoyleVoldemort,
        gobletLast.mrGoyleSon,
        gobletLast.mrGoyleMrCrabbe,
      ],
    },
  ],
  'buckbeak': [
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.buckbeakSiriusHouse5,
        azkabanCreatures.buckbeakHarrySaved,
        azkabanCreatures.buckbeakHermioneSaved,
        azkabanCreatures.buckbeakHagridGlad,
        azkabanCreatures.buckbeakDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      value: [
        links.buckbeakSiriusLost5,
        azkabanCreatures.buckbeakHarrySaved,
        azkabanCreatures.buckbeakHermioneSaved,
        azkabanCreatures.buckbeakHagridGlad,
        azkabanCreatures.buckbeakDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.buckbeakSiriusLost5,
        links.buckbeakKreacherHurts5,
        azkabanCreatures.buckbeakHarrySaved,
        azkabanCreatures.buckbeakHermioneSaved,
        azkabanCreatures.buckbeakHagridGlad,
      ],
    },
  ],
  'hedwig': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        creatures.hedwigHarry,
        links.hedwigGrubbly5,
        links.hedwigDobbyReturns5,
        links.hedwigRonPecks5,
        creatures.hedwigHagrid,
      ],
    },
  ],
  'fawkes': [
    {
      ...NOT_SHOWN,
      chapter: 121,
      film: 5,
      value: [
        links.fawkesDumbledoreFlees5,
        creatures.fawkesHarrySaved,
        creatures.fawkesMonster,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.fawkesDumbledoreFlees5,
        links.fawkesVoldemortCurse5,
        gobletLater.fawkesHarryWands4,
        creatures.fawkesMonster,
      ],
    },
  ],
  'dementors': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      film: 5,
      value: [
        links.dementorsHarryAlley5,
        links.dementorsDudleyAlley5,
        azkabanCreatures.dementorsSiriusFree,
        azkabanCreatures.dementorsLupin,
        azkabanCreatures.dementorsDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 126,
      value: [
        links.dementorsHarryAlley5,
        links.dementorsUmbridgeSends5,
        links.dementorsDudleyAlley5,
        azkabanCreatures.dementorsSiriusFree,
        gobletLater.dementorsImpostor4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.dementorsHarryAlley5,
        links.dementorsUmbridgeSends5,
        links.dementorsVoldemortJoins5,
        links.dementorsDudleyAlley5,
        gobletLater.dementorsImpostor4,
      ],
    },
  ],
  'nagini': [
    {
      ...NOT_SHOWN,
      chapter: 118,
      film: 5,
      value: [
        gobletLast.naginiVoldemort,
        links.naginiArthurBites5,
        links.naginiHarryEyes5,
        gobletLast.naginiFrankBryce,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
