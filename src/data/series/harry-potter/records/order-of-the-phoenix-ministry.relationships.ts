import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the Ministry of Magic, the hospital and the press.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const phoenixMinistryLinks = {
  // millicent-bagnold
  millicentBagnoldFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who comes after her',
      it: 'Ministro che viene dopo di lei',
    },
    summary: {
      en: 'When Millicent Bagnold retires, it is Fudge who becomes Minister for Magic.',
      it: 'Quando Millicent Bagnold va in pensione, è Caramell a diventare Ministro della Magia.',
    },
  },
  millicentBagnoldDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man many wanted in her place',
      it: 'Uomo che molti volevano al suo posto',
    },
    summary: {
      en: 'Many people want Dumbledore as the next Minister when she retires. He never takes the post.',
      it: 'In molti vogliono Silente come nuovo Ministro quando lei va in pensione. Lui non accetta mai l’incarico.',
    },
  },
  // rufus-scrimgeour
  rufusScrimgeourTonks: {
    character: 'nymphadora-tonks',
    type: { en: 'Auror he questions', it: 'Auror a cui fa domande' },
    summary: {
      en: 'Tonks says that Scrimgeour has been asking her and Kingsley odd questions.',
      it: 'Tonks racconta che Scrimgeour fa domande strane a lei e a Kingsley.',
    },
  },
  rufusScrimgeourKingsley: {
    character: 'kingsley-shacklebolt',
    type: { en: 'Auror he questions', it: 'Auror a cui fa domande' },
    summary: {
      en: 'Scrimgeour asks Kingsley odd questions. Tonks gets them too.',
      it: 'Scrimgeour fa domande strane a Kingsley. Ne fa anche a Tonks.',
    },
  },
  // amelia-bones
  ameliaBonesTonks: {
    character: 'nymphadora-tonks',
    type: { en: 'Auror who trusts her', it: 'Auror che si fida di lei' },
    summary: {
      en: 'On the morning of the hearing Tonks tells Harry not to worry. Amelia Bones is fair, and she will hear him out.',
      it: 'La mattina dell’udienza Tonks dice a Harry di non preoccuparsi. Amelia Bones è giusta, e lo ascolterà.',
    },
  },
  ameliaBonesHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy she votes to clear',
      it: 'Ragazzo che vota per assolvere',
    },
    summary: {
      en: 'Amelia Bones is one of the judges at Harry’s hearing. She raises her hand to clear him of all charges.',
      it: 'Amelia Bones è tra i giudici all’udienza di Harry. Alza la mano per assolverlo da ogni accusa.',
    },
  },
  ameliaBonesFigg: {
    character: 'mrs-figg',
    type: { en: 'Witness she questions', it: 'Testimone che interroga' },
    summary: {
      en: 'Mrs Figg speaks in Harry’s defence. Amelia Bones asks her what the Dementors looked like.',
      it: 'La signora Figg parla in difesa di Harry. Amelia Bones le chiede che aspetto avevano i Dissennatori.',
    },
  },
  ameliaBonesFudge: {
    character: 'cornelius-fudge',
    type: { en: 'Minister she votes against', it: 'Ministro contro cui vota' },
    summary: {
      en: 'Fudge leads the hearing, and he wants Harry found guilty. Amelia Bones votes the other way.',
      it: 'Caramell guida l’udienza, e vuole che Harry sia condannato. Amelia Bones vota al contrario.',
    },
  },
  ameliaBonesUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Judge who votes to convict',
      it: 'Giudice che vota per la condanna',
    },
    summary: {
      en: 'Umbridge is a judge at Harry’s hearing too. She votes to find him guilty.',
      it: 'Anche la Umbridge è tra i giudici all’udienza di Harry. Lei vota per condannarlo.',
    },
  },
  ameliaBonesSusan: {
    character: 'susan-bones',
    type: { en: 'Her niece', it: 'Sua nipote' },
    summary: {
      en: 'Amelia Bones tells Susan about Harry’s hearing. Susan then asks him if his Patronus really is a stag.',
      it: 'Amelia Bones racconta a Susan l’udienza di Harry. Poi Susan gli chiede se il suo Patronus è davvero un cervo.',
    },
  },
  ameliaBonesEdgar: {
    character: 'edgar-bones',
    type: { en: 'Her brother', it: 'Suo fratello' },
    summary: {
      en: 'Edgar belonged to the first Order of the Phoenix. Death Eaters killed him together with his wife and children.',
      it: 'Edgar faceva parte del primo Ordine della Fenice. I Mangiamorte lo hanno ucciso insieme alla moglie e ai figli.',
    },
  },
  // eric-munch
  ericMunchHarry: {
    character: 'harry-potter',
    type: {
      en: 'Visitor whose wand he weighs',
      it: 'Visitatore a cui pesa la bacchetta',
    },
    summary: {
      en: 'Eric checks the visitors at the Ministry. He weighs Harry’s wand, and then he notices the scar.',
      it: 'Eric controlla i visitatori del Ministero. Pesa la bacchetta di Harry, e poi nota la cicatrice.',
    },
  },
  ericMunchArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Colleague who hurries Harry away',
      it: 'Collega che porta via Harry in fretta',
    },
    summary: {
      en: 'Arthur brings Harry to Eric’s desk. When Eric stares at the boy, Arthur leads him away.',
      it: 'Arthur accompagna Harry al banco di Eric. Quando Eric fissa il ragazzo, Arthur lo porta via.',
    },
  },
  ericMunchSturgis: {
    character: 'sturgis-podmore',
    type: {
      en: 'Man he catches at a door',
      it: 'Uomo che sorprende davanti a una porta',
    },
    summary: {
      en: 'At one in the morning Eric finds Sturgis trying to get through a door at the Ministry. Sturgis is sent to Azkaban.',
      it: 'All’una di notte Eric sorprende Sturgis che cerca di aprire una porta al Ministero. Sturgis finisce ad Azkaban.',
    },
  },
  // bob
  bobArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Colleague he meets in the lift',
      it: 'Collega che incontra in ascensore',
    },
    summary: {
      en: 'Bob gets into the lift with a box in his arms. Arthur wants to know what is inside: a chicken that breathes fire.',
      it: 'Bob entra in ascensore con una scatola in braccio. Arthur vuole sapere che cosa c’è dentro: un pollo che sputa fuoco.',
    },
  },
  bobHarry: {
    character: 'harry-potter',
    type: { en: 'Boy in the same lift', it: 'Ragazzo nello stesso ascensore' },
    summary: {
      en: 'Harry is on his way to his hearing at the Ministry. He shares the lift with Bob and his chicken.',
      it: 'Harry sta andando alla sua udienza al Ministero. Fa il viaggio in ascensore con Bob e il suo pollo.',
    },
  },
  // tiberius-ogden
  tiberiusOgdenMarchbanks: {
    character: 'griselda-marchbanks',
    type: {
      en: 'Colleague who resigns with him',
      it: 'Collega che si dimette con lui',
    },
    summary: {
      en: 'Tiberius Ogden and Griselda Marchbanks both leave the Wizengamot in protest.',
      it: 'Tiberius Ogden e Griselda Marchbanks lasciano entrambi il Wizengamot per protesta.',
    },
  },
  tiberiusOgdenUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inquisitor he protests against',
      it: 'Inquisitore contro cui protesta',
    },
    summary: {
      en: 'The Ministry makes Umbridge High Inquisitor of Hogwarts. Tiberius Ogden gives up his seat in protest.',
      it: 'Il Ministero nomina la Umbridge Inquisitore Supremo di Hogwarts. Tiberius Ogden lascia il suo posto per protesta.',
    },
  },
  tiberiusOgdenFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister whose choice he rejects',
      it: 'Ministro di cui rifiuta la scelta',
    },
    summary: {
      en: 'Fudge creates the post of High Inquisitor. Tiberius Ogden will not stay in the Wizengamot after that.',
      it: 'Caramell crea la carica di Inquisitore Supremo. Dopo questa scelta Tiberius Ogden non vuole restare nel Wizengamot.',
    },
  },
  tiberiusOgdenTofty: {
    character: 'professor-tofty',
    type: { en: 'Friend he talks to', it: 'Amico con cui parla' },
    summary: {
      en: 'Professor Tofty is a good friend of his. He learns from Tiberius Ogden about Harry’s Patronus.',
      it: 'Il professor Tofty è un suo caro amico. Viene a sapere da Tiberius Ogden del Patronus di Harry.',
    },
  },
  tiberiusOgdenHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he speaks about', it: 'Ragazzo di cui parla' },
    summary: {
      en: 'Tiberius Ogden knows that Harry can conjure a Patronus, and tells a friend. At the exam Harry is asked to show it.',
      it: 'Tiberius Ogden sa che Harry sa evocare un Patronus, e lo dice a un amico. All’esame chiedono a Harry di mostrarlo.',
    },
  },
  // dawlish
  dawlishDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man he is sent to take away',
      it: 'Uomo che deve portare via',
    },
    summary: {
      en: 'Dawlish is in Dumbledore’s office to take him to Azkaban. Dumbledore disappears with his phoenix instead.',
      it: 'Dawlish è nell’ufficio di Silente per portarlo ad Azkaban. Silente invece sparisce insieme alla sua fenice.',
    },
  },
  dawlishFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who gives him orders',
      it: 'Ministro che gli dà ordini',
    },
    summary: {
      en: 'Fudge wants Dumbledore arrested. He has Dawlish with him in the office to do it.',
      it: 'Caramell vuole far arrestare Silente. Per questo ha con sé Dawlish nell’ufficio.',
    },
  },
  dawlishKingsley: {
    character: 'kingsley-shacklebolt',
    type: { en: 'Colleague at his side', it: 'Collega al suo fianco' },
    summary: {
      en: 'Kingsley comes to Dumbledore’s office together with Dawlish. Fudge counts on them both.',
      it: 'Kingsley va nell’ufficio di Silente insieme a Dawlish. Caramell conta su tutti e due.',
    },
  },
  dawlishUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Woman who wants Dumbledore gone',
      it: 'Donna che vuole cacciare Silente',
    },
    summary: {
      en: 'Umbridge is in the office when Dawlish comes for Dumbledore. She has found the students’ secret group.',
      it: 'La Umbridge è nell’ufficio quando Dawlish viene a prendere Silente. Ha scoperto il gruppo segreto degli studenti.',
    },
  },
  dawlishDumbledoreDuel: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man who knocks him out',
      it: 'Uomo che lo mette fuori combattimento',
    },
    summary: {
      en: 'Dumbledore remembers Dawlish’s fine exam marks, and warns him not to try. Then he knocks him out with the others.',
      it: 'Silente ricorda gli ottimi voti di Dawlish agli esami, e lo avverte di non provarci. Poi lo stende insieme agli altri.',
    },
  },
  dawlishHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man he comes for at night',
      it: 'Uomo che va a prendere di notte',
    },
    summary: {
      en: 'Dawlish goes to Hagrid’s hut at night with Umbridge. He tells him to be reasonable, but Hagrid fights and escapes.',
      it: 'Una notte Dawlish va alla capanna di Hagrid con la Umbridge. Gli dice di essere ragionevole, ma Hagrid lotta e fugge.',
    },
  },
  dawlishMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who runs to stop them',
      it: 'Insegnante che corre a fermarli',
    },
    summary: {
      en: 'McGonagall runs out to defend Hagrid. Four Stunning Spells hit her at once.',
      it: 'La McGranitt esce di corsa per difendere Hagrid. Quattro Schiantesimi la colpiscono insieme.',
    },
  },
  dawlishWilliamson: {
    character: 'williamson',
    type: {
      en: 'Colleague sent down with him',
      it: 'Collega mandato giù con lui',
    },
    summary: {
      en: 'Fudge sends them both down to the Department of Mysteries. Dumbledore has left captured Death Eaters there.',
      it: 'Caramell li manda tutti e due all’Ufficio Misteri. Silente ha lasciato lì dei Mangiamorte catturati.',
    },
  },
  // madam-edgecombe
  madamEdgecombeMarietta: {
    character: 'marietta-edgecombe',
    type: { en: 'Her daughter', it: 'Sua figlia' },
    summary: {
      en: 'Madam Edgecombe works at the Ministry. Her daughter Marietta tells Umbridge about the students’ secret meetings.',
      it: 'La signora Edgecombe lavora al Ministero. La figlia Marietta rivela alla Umbridge le riunioni segrete degli studenti.',
    },
  },
  madamEdgecombeUmbridge: {
    character: 'dolores-umbridge',
    type: { en: 'Woman she helps', it: 'Donna che aiuta' },
    summary: {
      en: 'During the year Madam Edgecombe helps Umbridge to keep watch on the fireplaces of Hogwarts.',
      it: 'Durante l’anno la signora Edgecombe aiuta la Umbridge a tenere sotto controllo i camini di Hogwarts.',
    },
  },
  madamEdgecombeFudge: {
    character: 'cornelius-fudge',
    type: { en: 'Minister she works for', it: 'Ministro per cui lavora' },
    summary: {
      en: 'In Dumbledore’s office Umbridge tells Fudge how useful Madam Edgecombe has been.',
      it: 'Nell’ufficio di Silente la Umbridge racconta a Caramell quanto è stata utile la signora Edgecombe.',
    },
  },
  // williamson
  williamsonVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard he sees with his own eyes',
      it: 'Mago che vede con i suoi occhi',
    },
    summary: {
      en: 'Williamson arrives at the Ministry in time to see Voldemort. He watches him take hold of a woman and vanish.',
      it: 'Williamson arriva al Ministero in tempo per vedere Voldemort. Lo vede afferrare una donna e sparire.',
    },
  },
  williamsonFudge: {
    character: 'cornelius-fudge',
    type: { en: 'Minister he tells', it: 'Ministro a cui lo dice' },
    summary: {
      en: 'Williamson tells Fudge that he has seen Voldemort. Fudge has seen him too, and cannot believe it.',
      it: 'Williamson dice a Caramell di aver visto Voldemort. Anche Caramell lo ha visto, e non riesce a crederci.',
    },
  },
  williamsonBellatrix: {
    character: 'mrs-lestrange',
    type: { en: 'Woman he sees escape', it: 'Donna che vede fuggire' },
    summary: {
      en: 'The woman that Williamson sees with Voldemort is Bellatrix. The two disappear together.',
      it: 'La donna che Williamson vede con Voldemort è Bellatrix. I due spariscono insieme.',
    },
  },
  williamsonDawlish: {
    character: 'dawlish',
    type: {
      en: 'Colleague sent down with him',
      it: 'Collega mandato giù con lui',
    },
    summary: {
      en: 'Williamson and Dawlish go down to the Department of Mysteries to look for the captured Death Eaters.',
      it: 'Williamson e Dawlish scendono all’Ufficio Misteri a cercare i Mangiamorte catturati.',
    },
  },
  // dai-llewellyn
  daiLlewellynArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Patient treated in the ward with his name',
      it: 'Paziente curato nel reparto col suo nome',
    },
    summary: {
      en: 'After the snake’s attack Arthur is taken to St Mungo’s. The Healers treat him in the Dai Llewellyn ward.',
      it: 'Dopo l’attacco del serpente Arthur viene portato al San Mungo. I Guaritori lo curano nel reparto Dai Llewellyn.',
    },
  },
  daiLlewellynSmethwyck: {
    character: 'hippocrates-smethwyck',
    type: {
      en: 'Healer in charge of the ward',
      it: 'Guaritore responsabile del reparto',
    },
    summary: {
      en: 'The ward for serious bites is named after Dai Llewellyn. Hippocrates Smethwyck is in charge of it.',
      it: 'Il reparto dei morsi gravi è intitolato a Dai Llewellyn. Il responsabile è Ippocrate Smethwyck.',
    },
  },
  daiLlewellynPye: {
    character: 'augustus-pye',
    type: { en: 'Trainee in the ward', it: 'Tirocinante del reparto' },
    summary: {
      en: 'Augustus Pye is learning to be a Healer in the ward that has Dai Llewellyn’s name.',
      it: 'Augustus Pye studia da Guaritore nel reparto che porta il nome di Dai Llewellyn.',
    },
  },
  // hippocrates-smethwyck
  hippocratesSmethwyckArthur: {
    character: 'arthur-weasley',
    type: { en: 'Patient in his ward', it: 'Paziente del suo reparto' },
    summary: {
      en: 'Arthur is in the ward that Smethwyck runs. His wounds keep bleeding, because of something in the snake’s fangs.',
      it: 'Arthur è nel reparto diretto da Smethwyck. Le ferite continuano a sanguinare per qualcosa che c’era nei denti del serpente.',
    },
  },
  hippocratesSmethwyckPye: {
    character: 'augustus-pye',
    type: { en: 'Trainee under him', it: 'Tirocinante ai suoi ordini' },
    summary: {
      en: 'Augustus Pye is the trainee Healer in the ward that Smethwyck is in charge of.',
      it: 'Augustus Pye è il tirocinante del reparto di cui Smethwyck è responsabile.',
    },
  },
  hippocratesSmethwyckDai: {
    character: 'dai-llewellyn',
    type: {
      en: 'Man his ward is named after',
      it: 'Uomo a cui è intitolato il reparto',
    },
    summary: {
      en: 'Smethwyck is the Healer in charge of the Dai Llewellyn ward, for patients with serious bites.',
      it: 'Smethwyck è il Guaritore responsabile del reparto Dai Llewellyn, per i pazienti con morsi gravi.',
    },
  },
  hippocratesSmethwyckCure: {
    character: 'arthur-weasley',
    type: { en: 'Patient he cures', it: 'Paziente che guarisce' },
    summary: {
      en: 'Smethwyck finds an antidote to what was in the snake’s fangs. Arthur can go home at last.',
      it: 'Smethwyck trova un antidoto a quello che c’era nei denti del serpente. Arthur può finalmente tornare a casa.',
    },
  },
  hippocratesSmethwyckMolly: {
    character: 'molly-weasley',
    type: {
      en: 'Patient’s wife who praises him',
      it: 'Moglie del paziente che lo elogia',
    },
    summary: {
      en: 'Molly is happy to have her husband home. She says that Smethwyck worked his magic in the end.',
      it: 'Molly è felice di riavere a casa il marito. Dice che alla fine Smethwyck ha fatto la sua magia.',
    },
  },
  // augustus-pye
  augustusPyeArthur: {
    character: 'arthur-weasley',
    type: { en: 'Patient in his ward', it: 'Paziente del suo reparto' },
    summary: {
      en: 'Arthur is in the ward where Augustus Pye is learning to be a Healer.',
      it: 'Arthur è ricoverato nel reparto dove Augustus Pye studia da Guaritore.',
    },
  },
  augustusPyeSmethwyck: {
    character: 'hippocrates-smethwyck',
    type: { en: 'Healer he works under', it: 'Guaritore per cui lavora' },
    summary: {
      en: 'Hippocrates Smethwyck is in charge of the ward. Augustus Pye is the trainee there.',
      it: 'Ippocrate Smethwyck è il responsabile del reparto. Augustus Pye è il tirocinante.',
    },
  },
  augustusPyeStitches: {
    character: 'arthur-weasley',
    type: {
      en: 'Patient he tries stitches on',
      it: 'Paziente a cui prova a mettere i punti',
    },
    summary: {
      en: 'Augustus Pye is curious about Muggle medicine, and Arthur is glad to try it. But the stitches do not hold.',
      it: 'Augustus Pye è curioso della medicina babbana, e Arthur la prova volentieri. Ma i punti non tengono.',
    },
  },
  augustusPyeMolly: {
    character: 'molly-weasley',
    type: {
      en: 'Patient’s wife who is furious',
      it: 'Moglie del paziente che si infuria',
    },
    summary: {
      en: 'Molly finds out that her husband’s wound has been sewn up the Muggle way. She is furious.',
      it: 'Molly scopre che la ferita del marito è stata ricucita alla maniera dei Babbani. È furiosa.',
    },
  },
  augustusPyeDai: {
    character: 'dai-llewellyn',
    type: {
      en: 'Man his ward is named after',
      it: 'Uomo a cui è intitolato il reparto',
    },
    summary: {
      en: 'Augustus Pye works in the Dai Llewellyn ward at St Mungo’s.',
      it: 'Augustus Pye lavora nel reparto Dai Llewellyn del San Mungo.',
    },
  },
  // willy-widdershins
  willyWiddershinsArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Man who looked into his tricks',
      it: 'Uomo che indagava sui suoi scherzi',
    },
    summary: {
      en: 'Someone has been jinxing Muggle toilets, and Arthur has worked on the case. In hospital he reads that it was Willy.',
      it: 'Qualcuno ha stregato dei gabinetti babbani, e Arthur si è occupato del caso. In ospedale legge che è stato Willy.',
    },
  },
  willyWiddershinsUmbridge: {
    character: 'dolores-umbridge',
    type: { en: 'Woman he spies for', it: 'Donna per cui fa la spia' },
    summary: {
      en: 'Willy tells Umbridge what he heard in the Hog’s Head. In return he is not punished for the toilets.',
      it: 'Willy riferisce alla Umbridge quello che ha sentito alla Testa di Porco. In cambio non viene punito per i gabinetti.',
    },
  },
  willyWiddershinsHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he listens to', it: 'Ragazzo che ascolta di nascosto' },
    summary: {
      en: 'Harry meets other students in the Hog’s Head. Willy sits near them, wrapped in bandages, and hears everything.',
      it: 'Harry incontra altri studenti alla Testa di Porco. Willy è seduto vicino, avvolto nelle bende, e sente tutto.',
    },
  },
  willyWiddershinsHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl whose meeting he overhears',
      it: 'Ragazza di cui ascolta la riunione',
    },
    summary: {
      en: 'Hermione gathers the students in the Hog’s Head to learn defence. She does not know that Willy is listening.',
      it: 'Hermione riunisce gli studenti alla Testa di Porco per imparare a difendersi. Non sa che Willy sta ascoltando.',
    },
  },
  // janus-thickey
  janusThickeyLockhart: {
    character: 'gilderoy-lockhart',
    type: {
      en: 'Patient in the ward with this name',
      it: 'Paziente nel reparto con questo nome',
    },
    summary: {
      en: 'Lockhart has lost his memory and lives at St Mungo’s. His bed is in the Janus Thickey ward.',
      it: 'Allock ha perso la memoria e vive al San Mungo. Il suo letto è nel reparto Janus Thickey.',
    },
  },
  janusThickeyFrank: {
    character: 'frank-longbottom',
    type: {
      en: 'Patient in the ward with this name',
      it: 'Paziente nel reparto con questo nome',
    },
    summary: {
      en: 'Frank lives in the Janus Thickey ward, for people with lasting spell damage.',
      it: 'Frank vive nel reparto Janus Thickey, per chi ha danni permanenti da incantesimo.',
    },
  },
  janusThickeyAlice: {
    character: 'alice-longbottom',
    type: {
      en: 'Patient in the ward with this name',
      it: 'Paziente nel reparto con questo nome',
    },
    summary: {
      en: 'Alice is in the Janus Thickey ward with her husband. Neville visits them there at Christmas.',
      it: 'Alice è nel reparto Janus Thickey con il marito. Neville va a trovarli lì a Natale.',
    },
  },
  janusThickeyBode: {
    character: 'bode',
    type: {
      en: 'Patient in the ward with this name',
      it: 'Paziente nel reparto con questo nome',
    },
    summary: {
      en: 'At Christmas Bode lies in the Janus Thickey ward. Someone has sent him a plant in a pot.',
      it: 'A Natale Bode è ricoverato nel reparto Janus Thickey. Qualcuno gli ha mandato una pianta in vaso.',
    },
  },
  janusThickeyAgnes: {
    character: 'agnes',
    type: {
      en: 'Patient in the ward with this name',
      it: 'Paziente nel reparto con questo nome',
    },
    summary: {
      en: 'Agnes is a patient in the Janus Thickey ward. Her face is covered in fur.',
      it: 'Agnes è una paziente del reparto Janus Thickey. Ha il viso coperto di pelo.',
    },
  },
  // agnes
  agnesHarry: {
    character: 'harry-potter',
    type: { en: 'Visitor who sees her', it: 'Visitatore che la vede' },
    summary: {
      en: 'At Christmas Harry ends up in the ward where Agnes lives. He sees her face covered in fur, and hears her bark.',
      it: 'A Natale Harry finisce nel reparto dove vive Agnes. Vede il suo viso coperto di pelo, e la sente abbaiare.',
    },
  },
  agnesLockhart: {
    character: 'gilderoy-lockhart',
    type: {
      en: 'Patient in the same ward',
      it: 'Paziente dello stesso reparto',
    },
    summary: {
      en: 'Lockhart is in the same ward as Agnes at St Mungo’s. He spends his time signing photographs.',
      it: 'Al San Mungo Allock è nello stesso reparto di Agnes. Passa il tempo a firmare fotografie.',
    },
  },
  agnesBode: {
    character: 'bode',
    type: {
      en: 'Patient in the same ward',
      it: 'Paziente dello stesso reparto',
    },
    summary: {
      en: 'Bode is another patient in the ward. At Christmas he gets a plant, and Agnes hears that her son is coming.',
      it: 'Bode è un altro paziente del reparto. A Natale lui riceve una pianta, e Agnes sa che verrà suo figlio.',
    },
  },
  agnesStrout: {
    character: 'miriam-strout',
    type: {
      en: 'Healer who brings her good news',
      it: 'Guaritrice che le dà una bella notizia',
    },
    summary: {
      en: 'At Christmas Miriam Strout tells Agnes that her son will visit that evening. Agnes answers with a bark.',
      it: 'A Natale Miriam Strout dice ad Agnes che il figlio verrà a trovarla la sera. Agnes risponde abbaiando.',
    },
  },
  // miriam-strout
  miriamStroutBode: {
    character: 'bode',
    type: {
      en: 'Patient killed by a plant',
      it: 'Paziente ucciso da una pianta',
    },
    summary: {
      en: 'Miriam Strout puts a plant beside Bode’s bed and does not see that it is Devil’s Snare. It kills him.',
      it: 'Miriam Strout mette una pianta accanto al letto di Bode, e non si accorge che è Tranello del Diavolo. La pianta lo uccide.',
    },
  },
  miriamStroutLockhart: {
    character: 'gilderoy-lockhart',
    type: { en: 'Patient she is fond of', it: 'Paziente a cui vuole bene' },
    summary: {
      en: 'At Christmas Miriam Strout treats Lockhart like a child. She is happy, because she thinks that he has visitors.',
      it: 'A Natale Miriam Strout tratta Allock come un bambino. È contenta, perché crede che abbia visite.',
    },
  },
  miriamStroutHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy she takes for a visitor',
      it: 'Ragazzo che scambia per un visitatore',
    },
    summary: {
      en: 'Harry and his friends meet Lockhart by chance. Miriam Strout thinks that they have come to see him.',
      it: 'Harry e i suoi amici incontrano Allock per caso. Miriam Strout pensa che siano venuti a trovarlo.',
    },
  },
  miriamStroutAgnes: {
    character: 'agnes',
    type: {
      en: 'Patient she brings good news to',
      it: 'Paziente a cui dà una bella notizia',
    },
    summary: {
      en: 'At Christmas Miriam Strout tells Agnes that her son will come in the evening. Agnes barks in reply.',
      it: 'A Natale Miriam Strout dice ad Agnes che il figlio verrà in serata. Agnes risponde abbaiando.',
    },
  },
  miriamStroutJanus: {
    character: 'janus-thickey',
    type: {
      en: 'Wizard the ward is named after',
      it: 'Mago a cui è intitolato il reparto',
    },
    summary: {
      en: 'At Christmas Miriam Strout looks after the patients of the Janus Thickey ward. After Bode’s death the hospital suspends her.',
      it: 'A Natale Miriam Strout si occupa dei pazienti del reparto Janus Thickey. Dopo la morte di Bode l’ospedale la sospende.',
    },
  },
  // wilbert-slinkhard
  wilbertSlinkhardHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student who has to buy his book',
      it: 'Studente che deve comprare il suo libro',
    },
    summary: {
      en: 'Slinkhard’s book on defensive magic is on the list of school books for Harry’s fifth year.',
      it: 'Il libro di Slinkhard sulla magia difensiva è nell’elenco dei testi per il quinto anno di Harry.',
    },
  },
  wilbertSlinkhardUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Teacher who makes the class read his book',
      it: 'Insegnante che fa leggere il suo libro',
    },
    summary: {
      en: 'In her first lesson with Harry’s class Umbridge tells everybody to read Slinkhard’s book. Nobody is allowed to use magic.',
      it: 'Alla prima lezione con la classe di Harry la Umbridge fa leggere a tutti il libro di Slinkhard. Nessuno può usare la magia.',
    },
  },
  wilbertSlinkhardHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Reader who disagrees with him',
      it: 'Lettrice che non è d’accordo con lui',
    },
    summary: {
      en: 'Hermione has already read all of Slinkhard’s book. She tells Umbridge that he is wrong about counter-jinxes.',
      it: 'Hermione ha già letto tutto il libro di Slinkhard. Dice alla Umbridge che sulle controfatture lui si sbaglia.',
    },
  },
  // doris-purkiss
  dorisPurkissStubby: {
    character: 'stubby-boardman',
    type: {
      en: 'Singer she says she dined with',
      it: 'Cantante con cui dice di aver cenato',
    },
    summary: {
      en: 'Doris Purkiss says that she had a candlelit dinner with Stubby Boardman. It was the day of the murders that Sirius Black was sent to prison for.',
      it: 'Doris Purkiss dice di aver cenato a lume di candela con Stubby Boardman. Era il giorno dei delitti per cui Sirius Black è finito in prigione.',
    },
  },
  dorisPurkissSirius: {
    character: 'sirius-black',
    type: { en: 'Man she says is innocent', it: 'Uomo che dice innocente' },
    summary: {
      en: 'Doris Purkiss sees Sirius’s photograph in the newspaper. She is sure that he is really a singer she knows.',
      it: 'Doris Purkiss vede la foto di Sirius sul giornale. È sicura che in realtà sia un cantante che conosce.',
    },
  },
  dorisPurkissFudge: {
    character: 'cornelius-fudge',
    type: { en: 'Minister she writes to', it: 'Ministro a cui scrive' },
    summary: {
      en: 'Doris Purkiss writes to Fudge that Sirius is innocent. She wants him to be given a full pardon.',
      it: 'Doris Purkiss scrive a Caramell che Sirius è innocente. Vuole che gli sia concessa la grazia.',
    },
  },
  dorisPurkissHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who reads her story',
      it: 'Ragazzo che legge la sua storia',
    },
    summary: {
      en: 'Harry reads what Doris Purkiss says about Sirius in The Quibbler, on the train to Hogwarts.',
      it: 'Sul treno per Hogwarts Harry legge sul Cavillo quello che Doris Purkiss racconta di Sirius.',
    },
  },
  // stubby-boardman
  stubbyBoardmanSirius: {
    character: 'sirius-black',
    type: { en: 'Man he is mixed up with', it: 'Uomo con cui lo confondono' },
    summary: {
      en: 'The Quibbler prints a story that Sirius Black is really the singer Stubby Boardman.',
      it: 'Il Cavillo pubblica la storia che Sirius Black sia in realtà il cantante Stubby Boardman.',
    },
  },
  stubbyBoardmanDoris: {
    character: 'doris-purkiss',
    type: {
      en: 'Woman who says she knows him',
      it: 'Donna che dice di conoscerlo',
    },
    summary: {
      en: 'Doris Purkiss tells The Quibbler that Stubby Boardman had dinner with her, so he cannot be a murderer.',
      it: 'Doris Purkiss racconta al Cavillo che Stubby Boardman era a cena con lei, e quindi non può essere un assassino.',
    },
  },
  stubbyBoardmanHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who reads about him', it: 'Ragazzo che legge di lui' },
    summary: {
      en: 'Harry sees Sirius’s name in The Quibbler and opens it. He finds an article about Stubby Boardman.',
      it: 'Harry vede il nome di Sirius sul Cavillo e lo apre. Trova un articolo su Stubby Boardman.',
    },
  },
  // inigo-imago
  inigoImagoTrelawney: {
    character: 'sybill-trelawney',
    type: {
      en: 'Teacher who uses the book',
      it: 'Insegnante che usa il libro',
    },
    summary: {
      en: 'Trelawney has her class work on dreams. They use “The Dream Oracle”, the book by Inigo Imago.',
      it: 'La Cooman fa lavorare la classe sui sogni. Usano “L’Oracolo dei sogni”, il libro di Inigo Imago.',
    },
  },
  inigoImagoHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student who uses the book in class',
      it: 'Studente che usa il libro in classe',
    },
    summary: {
      en: 'In the first Divination lesson of his fifth year Harry looks up the meaning of dreams in Imago’s book. He does not want to talk about his own.',
      it: 'Alla prima lezione di Divinazione del quinto anno Harry cerca il significato dei sogni nel libro di Imago. Non ha voglia di parlare dei suoi.',
    },
  },
  inigoImagoRon: {
    character: 'ron-weasley',
    type: {
      en: 'Student who uses the book in class',
      it: 'Studente che usa il libro in classe',
    },
    summary: {
      en: 'In the first Divination lesson of his fifth year Ron works with Harry. They use Imago’s book to explain each other’s dreams.',
      it: 'Alla prima lezione di Divinazione del quinto anno Ron lavora con Harry. Con il libro di Imago devono spiegare i sogni l’uno dell’altro.',
    },
  },
  inigoImagoTrelawneyAngry: {
    character: 'sybill-trelawney',
    type: {
      en: 'Teacher who throws the books about',
      it: 'Insegnante che lancia i libri',
    },
    summary: {
      en: 'Umbridge has put Trelawney on probation, and she is in a rage. She slams copies of Imago’s book down in front of her students.',
      it: 'La Umbridge ha messo in verifica la Cooman, che è furiosa. Sbatte le copie del libro di Imago davanti agli studenti.',
    },
  },
  inigoImagoSeamus: {
    character: 'seamus-finnigan',
    type: {
      en: 'Boy almost hit by a copy',
      it: 'Ragazzo quasi colpito da una copia',
    },
    summary: {
      en: 'Trelawney throws a copy of Imago’s book, and it only just misses Seamus.',
      it: 'La Cooman lancia una copia del libro di Imago, che manca Seamus per poco.',
    },
  },
  inigoImagoNeville: {
    character: 'neville-longbottom',
    type: {
      en: 'Boy knocked off his seat',
      it: 'Ragazzo che cade dal suo posto',
    },
    summary: {
      en: 'Trelawney pushes Imago’s book at Neville so hard that he slides off his pouffe.',
      it: 'La Cooman spinge il libro di Imago contro Neville con tanta forza che lui scivola giù dal pouf.',
    },
  },
  // paracelsus
  paracelsusHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who finds his card',
      it: 'Ragazzo che trova la sua figurina',
    },
    summary: {
      en: 'Harry opens his first Chocolate Frogs on the train. One of the cards he gets is Paracelsus.',
      it: 'Sul treno Harry apre le sue prime Cioccorane. Una delle figurine che trova è quella di Paracelso.',
    },
  },
  paracelsusPeeves: {
    character: 'peeves',
    type: {
      en: 'Poltergeist who wants to drop his bust',
      it: 'Poltergeist che vuole far cadere il suo busto',
    },
    summary: {
      en: 'There is a bust of Paracelsus in a Hogwarts corridor. Peeves plans to drop it on somebody’s head.',
      it: 'In un corridoio di Hogwarts c’è un busto di Paracelso. Pix vuole farlo cadere in testa a qualcuno.',
    },
  },
  paracelsusNick: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost who warns Harry', it: 'Fantasma che avverte Harry' },
    summary: {
      en: 'Nearly Headless Nick tells Harry not to go past the bust of Paracelsus. He knows what Peeves has in mind.',
      it: 'Nick-Quasi-Senza-Testa dice a Harry di non passare davanti al busto di Paracelso. Sa che cosa ha in mente Pix.',
    },
  },
  // gregory-the-smarmy
  gregoryTheSmarmyFred: {
    character: 'fred-weasley',
    type: {
      en: 'Boy who knows the passage',
      it: 'Ragazzo che conosce il passaggio',
    },
    summary: {
      en: 'A secret passage starts behind the statue of Gregory. Fred finds it with his twin in their first week at school.',
      it: 'Dietro la statua di Gregory comincia un passaggio segreto. Fred lo trova con il gemello nella prima settimana di scuola.',
    },
  },
  gregoryTheSmarmyGeorge: {
    character: 'george-weasley',
    type: {
      en: 'Boy who knows the passage',
      it: 'Ragazzo che conosce il passaggio',
    },
    summary: {
      en: 'George tells Harry that Lee has found a new way out of school. Fred bets that it is the one behind Gregory.',
      it: 'George dice a Harry che Lee ha trovato una nuova uscita dalla scuola. Fred scommette che è quella dietro Gregory.',
    },
  },
  gregoryTheSmarmyLee: {
    character: 'lee-jordan',
    type: {
      en: 'Boy who finds a passage',
      it: 'Ragazzo che trova un passaggio',
    },
    summary: {
      en: 'Lee thinks that he has found a new secret passage. The twins suspect that it is the old one behind Gregory.',
      it: 'Lee crede di aver trovato un nuovo passaggio segreto. I gemelli sospettano che sia quello vecchio dietro Gregory.',
    },
  },
  gregoryTheSmarmyFredSwamp: {
    character: 'fred-weasley',
    type: {
      en: 'Boy who makes a swamp there',
      it: 'Ragazzo che ci crea una palude',
    },
    summary: {
      en: 'Fred and his twin fill Gregory’s corridor with a swamp. It is their last trick before they leave Hogwarts.',
      it: 'Fred e il gemello riempiono di palude il corridoio di Gregory. È il loro ultimo scherzo prima di lasciare Hogwarts.',
    },
  },
  gregoryTheSmarmyGeorgeSwamp: {
    character: 'george-weasley',
    type: {
      en: 'Boy who makes a swamp there',
      it: 'Ragazzo che ci crea una palude',
    },
    summary: {
      en: 'George and Fred set off a swamp in Gregory’s corridor. They do it to keep Umbridge busy.',
      it: 'George e Fred fanno comparire una palude nel corridoio di Gregory. Lo fanno per tenere occupata la Umbridge.',
    },
  },
  gregoryTheSmarmyHarry: {
    character: 'harry-potter',
    type: { en: 'Boy the swamp helps', it: 'Ragazzo che la palude aiuta' },
    summary: {
      en: 'Everyone runs to the swamp in Gregory’s corridor. Harry uses the time to speak to Sirius from Umbridge’s fireplace.',
      it: 'Tutti corrono alla palude nel corridoio di Gregory. Harry ne approfitta per parlare con Sirius dal camino della Umbridge.',
    },
  },
  gregoryTheSmarmyUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress kept busy there',
      it: 'Preside tenuta occupata lì',
    },
    summary: {
      en: 'The swamp in Gregory’s corridor brings Umbridge out of her office. She catches the twins, but they fly away.',
      it: 'La palude nel corridoio di Gregory fa uscire la Umbridge dall’ufficio. Lei sorprende i gemelli, ma loro volano via.',
    },
  },
  // baruffio
  baruffioFlitwick: {
    character: 'flitwick',
    type: {
      en: 'Teacher who tells his story',
      it: 'Insegnante che racconta la sua storia',
    },
    summary: {
      en: 'Flitwick tells the class about Baruffio, who said one letter wrong. He ended up with a buffalo on his chest.',
      it: 'Vitious racconta alla classe di Baruffio, che sbagliò una sola lettera. Si ritrovò con un bufalo sul petto.',
    },
  },
  baruffioHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student who hears his story',
      it: 'Studente che sente la sua storia',
    },
    summary: {
      en: 'Harry is learning to make a feather fly. Flitwick uses Baruffio to explain why every word must be right.',
      it: 'Harry impara a far volare una piuma. Vitious usa Baruffio per spiegare perché ogni parola deve essere giusta.',
    },
  },
  baruffioEddie: {
    character: 'eddie-carmichael',
    type: {
      en: 'Boy who sells an elixir with his name',
      it: 'Ragazzo che vende un elisir col suo nome',
    },
    summary: {
      en: 'Before the exams Eddie sells a potion called Baruffio’s Brain Elixir. He says that it helped him with his marks.',
      it: 'Prima degli esami Eddie vende una pozione che porta il nome di Baruffio. Dice che lo ha aiutato a prendere bei voti.',
    },
  },
  baruffioHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who pours the elixir away',
      it: 'Ragazza che butta via l’elisir',
    },
    summary: {
      en: 'Hermione does not believe in the elixir with Baruffio’s name. She takes it from Eddie and pours it away.',
      it: 'Hermione non crede all’elisir che porta il nome di Baruffio. Lo toglie a Eddie e lo butta via.',
    },
  },
  // lachlan-the-lanky
  lachlanTheLankyRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who hides behind his statue',
      it: 'Ragazzo che si nasconde dietro la sua statua',
    },
    summary: {
      en: 'Ron stands behind Lachlan’s statue with his broom. He does not want his brothers to know that he is practising.',
      it: 'Ron sta dietro la statua di Lachlan con la scopa in mano. Non vuole che i fratelli sappiano che si allena.',
    },
  },
  lachlanTheLankyHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who finds Ron there', it: 'Ragazzo che trova lì Ron' },
    summary: {
      en: 'Harry comes back late from detention. He finds Ron hiding behind the statue of Lachlan.',
      it: 'Harry torna tardi dalla punizione. Trova Ron nascosto dietro la statua di Lachlan.',
    },
  },
  lachlanTheLankyFred: {
    character: 'fred-weasley',
    type: { en: 'Boy Ron hides from', it: 'Ragazzo da cui Ron si nasconde' },
    summary: {
      en: 'Fred has just gone past with George. Ron hides behind Lachlan’s statue until they are gone.',
      it: 'Fred è appena passato con George. Ron resta dietro la statua di Lachlan finché non se ne vanno.',
    },
  },
  lachlanTheLankyGeorge: {
    character: 'george-weasley',
    type: { en: 'Boy Ron hides from', it: 'Ragazzo da cui Ron si nasconde' },
    summary: {
      en: 'Ron is afraid that George and Fred will laugh at him. Lachlan’s statue keeps him out of their sight.',
      it: 'Ron ha paura che George e Fred ridano di lui. La statua di Lachlan lo tiene nascosto ai loro occhi.',
    },
  },
  // wilfred-the-wistful
  wilfredTheWistfulNorris: {
    character: 'mrs-norris',
    type: {
      en: 'Cat that slips behind his statue',
      it: 'Gatta che sparisce dietro la sua statua',
    },
    summary: {
      en: 'Mrs Norris sees Harry in the corridor. Then she slips away behind the statue of Wilfred.',
      it: 'Mrs Purr vede Harry nel corridoio. Poi sparisce dietro la statua di Wilfred.',
    },
  },
  wilfredTheWistfulHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who passes his statue',
      it: 'Ragazzo che passa davanti alla sua statua',
    },
    summary: {
      en: 'Harry is on his way to send a letter by owl. Near Wilfred’s statue he comes across Mrs Norris.',
      it: 'Harry va a spedire una lettera via gufo. Vicino alla statua di Wilfred incontra Mrs Purr.',
    },
  },
  // cassandra-trelawney
  cassandraTrelawneySybill: {
    character: 'sybill-trelawney',
    type: { en: 'Her great-great-granddaughter', it: 'Sua propronipote' },
    summary: {
      en: 'Cassandra was a famous Seer. Sybill is proud to come from her family.',
      it: 'Cassandra era una Veggente famosa. Sibilla è fiera di discendere da lei.',
    },
  },
  cassandraTrelawneyUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inquisitor who asks about her',
      it: 'Inquisitore che chiede di lei',
    },
    summary: {
      en: 'Umbridge inspects the Divination lesson. She asks Sybill if the famous Cassandra was really her ancestor.',
      it: 'La Umbridge ispeziona la lezione di Divinazione. Chiede a Sibilla se la famosa Cassandra era davvero una sua antenata.',
    },
  },
  cassandraTrelawneyDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who remembers her gift',
      it: 'Preside che ricorda il suo dono',
    },
    summary: {
      en: 'Years ago Dumbledore did not want Divination taught any more. He still agreed to meet Sybill, because Cassandra had a true gift.',
      it: 'Anni fa Silente non voleva più che si insegnasse Divinazione. Accettò comunque di incontrare Sibilla, perché Cassandra aveva un vero dono.',
    },
  },
  // ladislaw-zamojski
  ladislawZamojskiRyan: {
    character: 'ryan',
    type: {
      en: 'Keeper who stops his shot',
      it: 'Portiere che para il suo tiro',
    },
    summary: {
      en: 'Zamojski is the top Chaser of Poland. Ryan keeps out one of his shots with his boot.',
      it: 'Zamojski è il miglior Cacciatore della Polonia. Ryan para un suo tiro con lo stivale.',
    },
  },
  ladislawZamojskiRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who copies that save by chance',
      it: 'Ragazzo che per caso imita la parata',
    },
    summary: {
      en: 'At practice Ron stops a ball with his foot by accident. It is the same save that Ryan made against Zamojski.',
      it: 'In allenamento Ron ferma una palla con il piede senza volerlo. È la stessa parata di Ryan contro Zamojski.',
    },
  },
  // pierre-bonaccord
  pierreBonaccordHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student who has to write about him',
      it: 'Studente che deve scrivere di lui',
    },
    summary: {
      en: 'In the History of Magic exam Harry tries to remember what Bonaccord did. He knows that trolls come into it.',
      it: 'All’esame di Storia della Magia Harry cerca di ricordare che cosa fece Bonaccord. Sa che c’entrano i troll.',
    },
  },
} satisfies Record<string, Relationship>

const links = phoenixMinistryLinks

export const phoenixMinistryRelationships = {
  'millicent-bagnold': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [links.millicentBagnoldFudge, links.millicentBagnoldDumbledore],
    },
  ],
  'rufus-scrimgeour': [
    {
      ...NOT_SHOWN,
      chapter: 101,
      value: [links.rufusScrimgeourTonks, links.rufusScrimgeourKingsley],
    },
  ],
  'amelia-bones': [
    { ...NOT_SHOWN, chapter: 101, value: [links.ameliaBonesTonks] },
    {
      ...NOT_SHOWN,
      chapter: 102,
      film: 5,
      value: [
        links.ameliaBonesHarry,
        links.ameliaBonesFigg,
        links.ameliaBonesFudge,
        links.ameliaBonesUmbridge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.ameliaBonesHarry,
        links.ameliaBonesEdgar,
        links.ameliaBonesFigg,
        links.ameliaBonesFudge,
        links.ameliaBonesUmbridge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 110,
      value: [
        links.ameliaBonesHarry,
        links.ameliaBonesSusan,
        links.ameliaBonesEdgar,
        links.ameliaBonesFigg,
        links.ameliaBonesFudge,
      ],
    },
  ],
  'eric-munch': [
    {
      ...NOT_SHOWN,
      chapter: 101,
      value: [links.ericMunchHarry, links.ericMunchArthur],
    },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.ericMunchSturgis,
        links.ericMunchHarry,
        links.ericMunchArthur,
      ],
    },
  ],
  'bob': [
    {
      ...NOT_SHOWN,
      chapter: 101,
      film: 5,
      value: [links.bobArthur, links.bobHarry],
    },
  ],
  'tiberius-ogden': [
    {
      ...NOT_SHOWN,
      chapter: 109,
      value: [
        links.tiberiusOgdenMarchbanks,
        links.tiberiusOgdenUmbridge,
        links.tiberiusOgdenFudge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.tiberiusOgdenTofty,
        links.tiberiusOgdenHarry,
        links.tiberiusOgdenMarchbanks,
        links.tiberiusOgdenUmbridge,
        links.tiberiusOgdenFudge,
      ],
    },
  ],
  'dawlish': [
    {
      ...NOT_SHOWN,
      chapter: 121,
      film: 5,
      value: [
        links.dawlishDumbledore,
        links.dawlishFudge,
        links.dawlishKingsley,
        links.dawlishUmbridge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.dawlishDumbledoreDuel,
        links.dawlishFudge,
        links.dawlishKingsley,
        links.dawlishUmbridge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.dawlishHagrid,
        links.dawlishDumbledoreDuel,
        links.dawlishMcGonagall,
        links.dawlishFudge,
        links.dawlishKingsley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.dawlishHagrid,
        links.dawlishDumbledoreDuel,
        links.dawlishWilliamson,
        links.dawlishMcGonagall,
        links.dawlishFudge,
      ],
    },
  ],
  'madam-edgecombe': [
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.madamEdgecombeMarietta,
        links.madamEdgecombeUmbridge,
        links.madamEdgecombeFudge,
      ],
    },
  ],
  'williamson': [
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.williamsonVoldemort,
        links.williamsonFudge,
        links.williamsonBellatrix,
        links.williamsonDawlish,
      ],
    },
  ],
  'dai-llewellyn': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [
        links.daiLlewellynArthur,
        links.daiLlewellynSmethwyck,
        links.daiLlewellynPye,
      ],
    },
  ],
  'hippocrates-smethwyck': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [
        links.hippocratesSmethwyckArthur,
        links.hippocratesSmethwyckPye,
        links.hippocratesSmethwyckDai,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 118,
      value: [
        links.hippocratesSmethwyckCure,
        links.hippocratesSmethwyckMolly,
        links.hippocratesSmethwyckPye,
        links.hippocratesSmethwyckDai,
      ],
    },
  ],
  'augustus-pye': [
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [
        links.augustusPyeArthur,
        links.augustusPyeSmethwyck,
        links.augustusPyeDai,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.augustusPyeStitches,
        links.augustusPyeMolly,
        links.augustusPyeSmethwyck,
        links.augustusPyeDai,
      ],
    },
  ],
  'willy-widdershins': [
    { ...NOT_SHOWN, chapter: 116, value: [links.willyWiddershinsArthur] },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.willyWiddershinsUmbridge,
        links.willyWiddershinsHarry,
        links.willyWiddershinsHermione,
        links.willyWiddershinsArthur,
      ],
    },
  ],
  'janus-thickey': [
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.janusThickeyLockhart,
        links.janusThickeyFrank,
        links.janusThickeyAlice,
        links.janusThickeyBode,
        links.janusThickeyAgnes,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.janusThickeyLockhart,
        links.janusThickeyFrank,
        links.janusThickeyAlice,
        links.janusThickeyAgnes,
      ],
    },
  ],
  'agnes': [
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [links.agnesHarry, links.agnesLockhart, links.agnesBode],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [links.agnesStrout, links.agnesHarry, links.agnesLockhart],
    },
  ],
  'miriam-strout': [
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.miriamStroutBode,
        links.miriamStroutLockhart,
        links.miriamStroutHarry,
        links.miriamStroutAgnes,
        links.miriamStroutJanus,
      ],
    },
  ],
  'wilbert-slinkhard': [
    { ...NOT_SHOWN, chapter: 103, value: [links.wilbertSlinkhardHarry] },
    {
      ...NOT_SHOWN,
      chapter: 106,
      value: [links.wilbertSlinkhardUmbridge, links.wilbertSlinkhardHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 109,
      value: [
        links.wilbertSlinkhardHermione,
        links.wilbertSlinkhardUmbridge,
        links.wilbertSlinkhardHarry,
      ],
    },
  ],
  'doris-purkiss': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.dorisPurkissStubby,
        links.dorisPurkissSirius,
        links.dorisPurkissFudge,
        links.dorisPurkissHarry,
      ],
    },
  ],
  'stubby-boardman': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.stubbyBoardmanSirius,
        links.stubbyBoardmanDoris,
        links.stubbyBoardmanHarry,
      ],
    },
  ],
  'inigo-imago': [
    {
      ...NOT_SHOWN,
      chapter: 106,
      value: [
        links.inigoImagoTrelawney,
        links.inigoImagoHarry,
        links.inigoImagoRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 111,
      value: [
        links.inigoImagoTrelawneyAngry,
        links.inigoImagoNeville,
        links.inigoImagoSeamus,
        links.inigoImagoHarry,
        links.inigoImagoRon,
      ],
    },
  ],
  'paracelsus': [
    { ...NOT_SHOWN, chapter: 6, value: [links.paracelsusHarry] },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.paracelsusPeeves,
        links.paracelsusNick,
        links.paracelsusHarry,
      ],
    },
  ],
  'gregory-the-smarmy': [
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [
        links.gregoryTheSmarmyFred,
        links.gregoryTheSmarmyGeorge,
        links.gregoryTheSmarmyLee,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      value: [
        links.gregoryTheSmarmyFredSwamp,
        links.gregoryTheSmarmyGeorgeSwamp,
        links.gregoryTheSmarmyUmbridge,
        links.gregoryTheSmarmyHarry,
        links.gregoryTheSmarmyLee,
      ],
    },
  ],
  'baruffio': [
    {
      ...NOT_SHOWN,
      chapter: 10,
      value: [links.baruffioFlitwick, links.baruffioHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.baruffioEddie,
        links.baruffioHermione,
        links.baruffioFlitwick,
        links.baruffioHarry,
      ],
    },
  ],
  'lachlan-the-lanky': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: [
        links.lachlanTheLankyRon,
        links.lachlanTheLankyHarry,
        links.lachlanTheLankyFred,
        links.lachlanTheLankyGeorge,
      ],
    },
  ],
  'wilfred-the-wistful': [
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [links.wilfredTheWistfulNorris, links.wilfredTheWistfulHarry],
    },
  ],
  'cassandra-trelawney': [
    {
      ...NOT_SHOWN,
      chapter: 109,
      value: [links.cassandraTrelawneySybill, links.cassandraTrelawneyUmbridge],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.cassandraTrelawneySybill,
        links.cassandraTrelawneyDumbledore,
        links.cassandraTrelawneyUmbridge,
      ],
    },
  ],
  'ladislaw-zamojski': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [links.ladislawZamojskiRyan, links.ladislawZamojskiRon],
    },
  ],
  'pierre-bonaccord': [
    { ...NOT_SHOWN, chapter: 125, value: [links.pierreBonaccordHarry] },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
