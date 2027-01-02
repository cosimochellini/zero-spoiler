import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the fifth story’s last characters.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // bane
  baneHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man he meets in the forest',
      it: 'Uomo che incontra nella foresta',
    },
    summary: {
      en: 'Hagrid is looking for a hurt unicorn and asks Bane if he has seen anything. Bane only talks about the stars.',
      it: 'Hagrid cerca un unicorno ferito e chiede a Cassandro se ha visto qualcosa. Cassandro parla solo delle stelle.',
    },
  },
  baneFirenze: {
    character: 'firenze',
    type: {
      en: 'Centaur he is angry with',
      it: 'Centauro con cui si arrabbia',
    },
    summary: {
      en: 'Firenze lets Harry ride on his back to save him. Bane shouts at him, because centaurs do not carry humans.',
      it: 'Fiorenzo si fa cavalcare da Harry per salvarlo. Cassandro lo rimprovera, perché i centauri non portano in groppa gli umani.',
    },
  },
  baneRonan: {
    character: 'ronan',
    type: { en: 'Centaur who is with him', it: 'Centauro che è con lui' },
    summary: {
      en: 'Ronan and Bane live in the forest near Hogwarts. They meet Hagrid there on the same night.',
      it: 'Conan e Cassandro vivono nella foresta vicino a Hogwarts. Una notte incontrano lì Hagrid tutti e due.',
    },
  },
  baneHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he sees on Firenze’s back',
      it: 'Ragazzo che vede in groppa a Fiorenzo',
    },
    summary: {
      en: 'Bane finds Harry riding on Firenze’s back. He thinks that centaurs should not change what the stars have foretold.',
      it: 'Cassandro trova Harry in groppa a Fiorenzo. Pensa che i centauri non debbano cambiare ciò che dicono le stelle.',
    },
  },
  baneFirenzeTeacher: {
    character: 'firenze',
    type: {
      en: 'Centaur he calls a traitor',
      it: 'Centauro che chiama traditore',
    },
    summary: {
      en: 'Firenze agrees to teach at Hogwarts. Bane is furious with him, and the herd drives him out.',
      it: 'Fiorenzo accetta di insegnare a Hogwarts. Cassandro è furioso con lui, e il branco lo caccia.',
    },
  },
  baneHagridBarred: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man no longer welcome in the forest',
      it: 'Uomo non più gradito nella foresta',
    },
    summary: {
      en: 'Hagrid stopped the herd from killing Firenze. Bane and the others now want to keep him out of the forest.',
      it: 'Hagrid ha impedito al branco di uccidere Fiorenzo. Ora Cassandro e gli altri vogliono tenerlo fuori dalla foresta.',
    },
  },
  baneMagorian: {
    character: 'magorian',
    type: { en: 'Centaur of his herd', it: 'Centauro del suo branco' },
    summary: {
      en: 'Hagrid meets Magorian and Bane in the forest. They belong to the same herd, and both are angry about Firenze.',
      it: 'Hagrid incontra Magorian e Cassandro nella foresta. Sono dello stesso branco, e ce l’hanno tutti e due con Fiorenzo.',
    },
  },
  baneUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Woman the herd carries off',
      it: 'Donna che il branco porta via',
    },
    summary: {
      en: 'Umbridge insults the centaurs in their own forest. The herd carries her off among the trees.',
      it: 'La Umbridge insulta i centauri nella loro stessa foresta. Il branco la porta via tra gli alberi.',
    },
  },
  baneHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who leads Umbridge there',
      it: 'Ragazza che porta lì la Umbridge',
    },
    summary: {
      en: 'Hermione tells Umbridge that there is a secret weapon in the forest. It is a trick, and it ends among the centaurs.',
      it: 'Hermione dice alla Umbridge che nella foresta c’è un’arma segreta. È un trucco, e finisce in mezzo ai centauri.',
    },
  },
  baneHarryForest: {
    character: 'harry-potter',
    type: {
      en: 'Boy who comes with Umbridge',
      it: 'Ragazzo che arriva con la Umbridge',
    },
    summary: {
      en: 'Harry walks into the forest with Umbridge. He watches the centaurs take her away.',
      it: 'Harry entra nella foresta con la Umbridge. Vede i centauri che la portano via.',
    },
  },
  baneGrawp: {
    character: 'grawp',
    type: {
      en: 'Giant the herd shoots at',
      it: 'Gigante a cui il branco tira frecce',
    },
    summary: {
      en: 'Grawp comes through the trees while the centaurs are there. They shoot arrows at him.',
      it: 'Grop arriva tra gli alberi mentre ci sono i centauri. Loro gli tirano delle frecce.',
    },
  },
  // ronan
  ronanHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man he meets in the forest',
      it: 'Uomo che incontra nella foresta',
    },
    summary: {
      en: 'Hagrid asks Ronan about the hurt unicorn. Ronan looks up at the sky and says that Mars is bright.',
      it: 'Hagrid chiede a Conan dell’unicorno ferito. Conan guarda il cielo e dice che Marte è luminoso.',
    },
  },
  ronanBane: {
    character: 'bane',
    type: { en: 'Centaur who joins him', it: 'Centauro che lo raggiunge' },
    summary: {
      en: 'Bane meets Hagrid on the same night as Ronan. Both of them say that Mars is bright, and nothing more useful.',
      it: 'Cassandro incontra Hagrid la stessa notte di Conan. Tutti e due dicono che Marte è luminoso, e niente di più utile.',
    },
  },
  ronanFirenze: {
    character: 'firenze',
    type: {
      en: 'Centaur who carries Harry',
      it: 'Centauro che porta Harry in groppa',
    },
    summary: {
      en: 'Ronan and Bane find Firenze with Harry on his back. Bane shouts, but Ronan is sure that Firenze meant well.',
      it: 'Conan e Cassandro trovano Fiorenzo con Harry in groppa. Cassandro urla, ma Conan è sicuro che Fiorenzo avesse buone intenzioni.',
    },
  },
  ronanHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he meets with Hagrid',
      it: 'Ragazzo che incontra con Hagrid',
    },
    summary: {
      en: 'Harry is in the forest with Hagrid for a detention. That night he meets Ronan.',
      it: 'Harry è nella foresta con Hagrid per una punizione. Quella notte incontra Conan.',
    },
  },
  ronanHarryFoal: {
    character: 'harry-potter',
    type: { en: 'Boy he wants to spare', it: 'Ragazzo che vuole risparmiare' },
    summary: {
      en: 'The herd is angry with Harry and Hermione. Ronan reminds the others that they are young, and centaurs do not harm foals.',
      it: 'Il branco è arrabbiato con Harry e Hermione. Conan ricorda agli altri che sono giovani, e che i centauri non toccano i puledri.',
    },
  },
  ronanHermioneFoal: {
    character: 'hermione-granger',
    type: { en: 'Girl he wants to spare', it: 'Ragazza che vuole risparmiare' },
    summary: {
      en: 'Ronan speaks up for Hermione. Then she says that she hoped the centaurs would chase Umbridge away, and the herd is offended.',
      it: 'Conan prende le difese di Hermione. Poi lei dice che sperava che i centauri cacciassero la Umbridge, e il branco si offende.',
    },
  },
  ronanUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Woman the herd carries off',
      it: 'Donna che il branco porta via',
    },
    summary: {
      en: 'Umbridge comes into the forest and insults the centaurs. Ronan’s herd carries her off.',
      it: 'La Umbridge entra nella foresta e insulta i centauri. Il branco di Conan la porta via.',
    },
  },
  // ragnok
  ragnokBill: {
    character: 'bill-weasley',
    type: {
      en: 'Wizard who tries to win him over',
      it: 'Mago che cerca di convincerlo',
    },
    summary: {
      en: 'Bill Weasley works at the bank with the goblins. He hopes to win Ragnok over, but Ragnok is angry with wizards.',
      it: 'Bill Weasley lavora in banca con i folletti. Spera di convincere Ragnok, ma Ragnok ce l’ha con i maghi.',
    },
  },
  ragnokBagman: {
    character: 'ludo-bagman',
    type: {
      en: 'Man who owes the goblins gold',
      it: 'Uomo che deve dell’oro ai folletti',
    },
    summary: {
      en: 'Bagman never paid the goblins the gold that he owed them. Ragnok thinks that the Ministry has covered it up.',
      it: 'Bagman non ha mai dato ai folletti l’oro che doveva. Ragnok pensa che il Ministero abbia nascosto la cosa.',
    },
  },
  ragnokLupin: {
    character: 'remus-lupin',
    type: { en: 'Man who asks about him', it: 'Uomo che chiede di lui' },
    summary: {
      en: 'Lupin wants to know which side the goblins will choose. He asks Bill Weasley if Ragnok has changed his mind.',
      it: 'Lupin vuole sapere da che parte staranno i folletti. Chiede a Bill Weasley se Ragnok ha cambiato idea.',
    },
  },
  // rabastan-lestrange
  rabastanLestrangeRodolphus: {
    character: 'mr-lestrange',
    type: { en: 'His brother', it: 'Suo fratello' },
    summary: {
      en: 'Rabastan and Rodolphus are both Death Eaters. They were sent to Azkaban together.',
      it: 'Rabastan e Rodolphus sono entrambi Mangiamorte. Sono stati mandati insieme ad Azkaban.',
    },
  },
  rabastanLestrangeBellatrix: {
    character: 'mrs-lestrange',
    type: { en: 'His brother’s wife', it: 'Moglie di suo fratello' },
    summary: {
      en: 'Bellatrix is married to Rodolphus. Like Rabastan, she stayed faithful to Voldemort after his fall.',
      it: 'Bellatrix è sposata con Rodolphus. Come Rabastan, è rimasta fedele a Voldemort dopo la sua caduta.',
    },
  },
  rabastanLestrangeFrank: {
    character: 'frank-longbottom',
    type: { en: 'Auror he tortured', it: 'Auror che ha torturato' },
    summary: {
      en: 'Frank was tortured by people who wanted to find Voldemort. Rabastan was one of the four sentenced for it.',
      it: 'Frank è stato torturato da chi voleva ritrovare Voldemort. Rabastan era uno dei quattro condannati per questo.',
    },
  },
  rabastanLestrangeCrouch: {
    character: 'mr-crouchs-son',
    type: { en: 'Man sentenced with him', it: 'Uomo condannato con lui' },
    summary: {
      en: 'Crouch’s son was tried together with Rabastan, his brother and Bellatrix. All four were sent to Azkaban.',
      it: 'Il figlio di Crouch è stato processato con Rabastan, il fratello e Bellatrix. Tutti e quattro sono finiti ad Azkaban.',
    },
  },
  rabastanLestrangeVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he serves', it: 'Padrone che serve' },
    summary: {
      en: 'Rabastan went to Azkaban for Voldemort. Years later he escapes, and goes back to serve him.',
      it: 'Rabastan è finito ad Azkaban per Voldemort. Anni dopo evade, e torna a servirlo.',
    },
  },
  rabastanLestrangeCrabbe: {
    character: 'mr-crabbe',
    type: { en: 'Partner in the search', it: 'Compagno nella ricerca' },
    summary: {
      en: 'The Death Eaters hunt for Harry in the Department of Mysteries. Rabastan searches with Crabbe’s father.',
      it: 'I Mangiamorte cercano Harry nell’Ufficio Misteri. Rabastan fa coppia con il padre di Tiger.',
    },
  },
  // karkus
  karkusHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Visitor who brings him gifts',
      it: 'Visitatore che gli porta doni',
    },
    summary: {
      en: 'Hagrid climbs to the giants’ camp with gifts for Karkus, their chief. Karkus listens to him.',
      it: 'Hagrid sale all’accampamento dei giganti con dei doni per Karkus, il loro capo. Karkus lo ascolta.',
    },
  },
  karkusMaxime: {
    character: 'madame-maxime',
    type: {
      en: 'Visitor who comes with Hagrid',
      it: 'Visitatrice che viene con Hagrid',
    },
    summary: {
      en: 'Madame Maxime goes with Hagrid to meet Karkus. They want the giants on Dumbledore’s side.',
      it: 'Madame Maxime va con Hagrid a incontrare Karkus. Vogliono portare i giganti dalla parte di Silente.',
    },
  },
  karkusDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard who sends him gifts', it: 'Mago che gli manda doni' },
    summary: {
      en: 'Dumbledore sends Karkus a branch that burns for ever and a helmet made by goblins.',
      it: 'Silente manda a Karkus un ramo che brucia per sempre e un elmo fatto dai folletti.',
    },
  },
  karkusGolgomath: {
    character: 'golgomath',
    type: { en: 'Giant who kills him', it: 'Gigante che lo uccide' },
    summary: {
      en: 'The night after the second gift the giants fight. Golgomath kills Karkus and becomes chief.',
      it: 'La notte dopo il secondo dono i giganti si battono. Golgomath uccide Karkus e diventa il capo.',
    },
  },
  // golgomath
  golgomathKarkus: {
    character: 'karkus',
    type: { en: 'Chief he kills', it: 'Capo che uccide' },
    summary: {
      en: 'Karkus was the chief of the giants. Golgomath kills him in a fight, and takes his place and his helmet.',
      it: 'Karkus era il capo dei giganti. Golgomath lo uccide in una lotta, e prende il suo posto e il suo elmo.',
    },
  },
  golgomathHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Visitor he has seized', it: 'Visitatore che fa afferrare' },
    summary: {
      en: 'Hagrid brings a gift to Golgomath as well. The new chief has two of his giants grab him and lift him up.',
      it: 'Hagrid porta un dono anche a Golgomath. Il nuovo capo lo fa afferrare e sollevare da due dei suoi giganti.',
    },
  },
  golgomathMaxime: {
    character: 'madame-maxime',
    type: {
      en: 'Visitor who fights his giants',
      it: 'Visitatrice che affronta i suoi giganti',
    },
    summary: {
      en: 'Golgomath’s giants grab Hagrid. Madame Maxime uses magic on them, and the two manage to get away.',
      it: 'I giganti di Golgomath afferrano Hagrid. Madame Maxime usa la magia contro di loro, e i due riescono a fuggire.',
    },
  },
  golgomathMacnair: {
    character: 'macnair',
    type: {
      en: 'Death Eater he gets on with',
      it: 'Mangiamorte con cui va d’accordo',
    },
    summary: {
      en: 'Macnair comes to the giants for Voldemort. Golgomath likes killing as much as he does, and accepts his gifts.',
      it: 'Macnair va dai giganti per conto di Voldemort. A Golgomath piace uccidere quanto a lui, e accetta i suoi doni.',
    },
  },
  // thestrals
  thestralsHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who can see them', it: 'Ragazzo che riesce a vederli' },
    summary: {
      en: 'Only people who have seen death can see the Thestrals. Harry sees them now, and many of his friends do not.',
      it: 'Solo chi ha visto la morte può vedere i Thestral. Ora Harry li vede, e molti dei suoi amici no.',
    },
  },
  thestralsLuna: {
    character: 'luna-lovegood',
    type: { en: 'Girl who can see them', it: 'Ragazza che riesce a vederli' },
    summary: {
      en: 'Luna can see the Thestrals too. She makes Harry feel that he is not the only one.',
      it: 'Anche Luna vede i Thestral. Grazie a lei Harry capisce di non essere l’unico.',
    },
  },
  thestralsCedric: {
    character: 'cedric-diggory',
    type: {
      en: 'Boy whose death Harry saw',
      it: 'Ragazzo che Harry ha visto morire',
    },
    summary: {
      en: 'Harry was there when Cedric was killed. Since then he can see the Thestrals that pull the school carriages.',
      it: 'Harry era presente quando Cedric è stato ucciso. Da allora vede i Thestral che tirano le carrozze della scuola.',
    },
  },
  thestralsHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who looks after them', it: 'Uomo che si occupa di loro' },
    summary: {
      en: 'Hagrid keeps the herd of Thestrals in the forest. He shows them to his class with pride.',
      it: 'Hagrid alleva il branco di Thestral nella foresta. Li mostra con orgoglio alla sua classe.',
    },
  },
  thestralsNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy who can see them', it: 'Ragazzo che riesce a vederli' },
    summary: {
      en: 'In Hagrid’s lesson Neville can see the Thestrals. He saw his grandfather die.',
      it: 'Alla lezione di Hagrid Neville riesce a vedere i Thestral. Ha visto morire suo nonno.',
    },
  },
  thestralsTenebrus: {
    character: 'tenebrus',
    type: { en: 'Thestral of the herd', it: 'Thestral del branco' },
    summary: {
      en: 'Tenebrus was the first Thestral born in the forest. Hagrid calls him his favourite.',
      it: 'Tenebrus è stato il primo Thestral nato nella foresta. Hagrid dice che è il suo preferito.',
    },
  },
  thestralsHarryFlight: {
    character: 'harry-potter',
    type: {
      en: 'Boy they carry to London',
      it: 'Ragazzo che portano a Londra',
    },
    summary: {
      en: 'Harry has to reach the Ministry in a hurry. He flies to London with his friends on the backs of the Thestrals.',
      it: 'Harry deve raggiungere in fretta il Ministero. Vola a Londra con gli amici in groppa ai Thestral.',
    },
  },
  thestralsLunaIdea: {
    character: 'luna-lovegood',
    type: { en: 'Girl who thinks of flying', it: 'Ragazza che pensa a volare' },
    summary: {
      en: 'Harry does not know how to get to London. Luna answers that they can fly, and the Thestrals take them there.',
      it: 'Harry non sa come arrivare a Londra. Luna risponde che possono volare, e i Thestral li portano fin là.',
    },
  },
  thestralsHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who rides one she cannot see',
      it: 'Ragazza che ne cavalca uno senza vederlo',
    },
    summary: {
      en: 'Hermione cannot see the Thestrals. She climbs on to one all the same, and flies to London with Harry.',
      it: 'Hermione non vede i Thestral. Sale comunque in groppa a uno, e vola a Londra con Harry.',
    },
  },
  // tenebrus
  tenebrusHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man whose favourite he is', it: 'Uomo di cui è il preferito' },
    summary: {
      en: 'Hagrid brings his class into the forest. He says that Tenebrus is his favourite, the first one born there.',
      it: 'Hagrid porta la classe nella foresta. Dice che Tenebrus è il suo preferito, il primo nato lì.',
    },
  },
  tenebrusThestrals: {
    character: 'thestrals',
    type: { en: 'Herd he belongs to', it: 'Branco a cui appartiene' },
    summary: {
      en: 'The Thestrals of the forest pull the school carriages. Tenebrus is one of them.',
      it: 'I Thestral della foresta tirano le carrozze della scuola. Tenebrus è uno di loro.',
    },
  },
  tenebrusHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who can see him', it: 'Ragazzo che riesce a vederlo' },
    summary: {
      en: 'Tenebrus is the first to come out of the trees in the lesson. Harry sees him, but most of the class does not.',
      it: 'Alla lezione Tenebrus è il primo a uscire dagli alberi. Harry lo vede, ma quasi tutta la classe no.',
    },
  },
  // grawp
  grawpHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'His half-brother', it: 'Suo fratellastro' },
    summary: {
      en: 'Hagrid has brought Grawp back from the land of the giants. He hides him in the forest near the school.',
      it: 'Hagrid ha portato Grop con sé dalla terra dei giganti. Lo nasconde nella foresta vicino alla scuola.',
    },
  },
  grawpHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy asked to keep him company',
      it: 'Ragazzo che deve fargli compagnia',
    },
    summary: {
      en: 'Hagrid is afraid of losing his job. He asks Harry and his friends to look after Grawp if he has to go.',
      it: 'Hagrid ha paura di perdere il lavoro. Chiede a Harry e agli amici di occuparsi di Grop se dovrà andarsene.',
    },
  },
  grawpHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl he reaches out for',
      it: 'Ragazza verso cui allunga la mano',
    },
    summary: {
      en: 'Hagrid takes Hermione to meet Grawp. The giant notices her, and stretches out his huge hand to grab her.',
      it: 'Hagrid porta Hermione a conoscere Grop. Il gigante la nota, e allunga la mano enorme per afferrarla.',
    },
  },
  grawpFridwulfa: {
    character: 'fridwulfa',
    type: { en: 'His mother', it: 'Sua madre' },
    summary: {
      en: 'Fridwulfa was a giantess. She left Hagrid’s father, and later had Grawp with another giant.',
      it: 'Fridwulfa era una gigantessa. Ha lasciato il padre di Hagrid, e poi ha avuto Grop con un altro gigante.',
    },
  },
  grawpMagorian: {
    character: 'magorian',
    type: {
      en: 'Centaur who wants him gone',
      it: 'Centauro che lo vuole lontano',
    },
    summary: {
      en: 'Magorian’s herd knows that there is a giant in the forest. The centaurs do not want Grawp there.',
      it: 'Il branco di Magorian sa che nella foresta c’è un gigante. I centauri non vogliono che Grop resti lì.',
    },
  },
  grawpBane: {
    character: 'bane',
    type: {
      en: 'Centaur whose herd shoots at him',
      it: 'Centauro del branco che lo colpisce',
    },
    summary: {
      en: 'Grawp walks in among Bane’s herd in the forest. The centaurs shoot arrows at him.',
      it: 'Nella foresta Grop arriva in mezzo al branco di Cassandro. I centauri gli tirano delle frecce.',
    },
  },
  grawpHagridCalls: {
    character: 'rubeus-hagrid',
    type: { en: 'Half-brother he looks for', it: 'Fratellastro che cerca' },
    summary: {
      en: 'Hagrid hides Grawp in the forest and teaches him a few words. When Hagrid has to flee, Grawp goes round calling him “Hagger”.',
      it: 'Hagrid nasconde Grop nella foresta e gli insegna qualche parola. Quando Hagrid deve fuggire, Grop lo cerca chiamandolo “Hagger”.',
    },
  },
  grawpHarrySaved: {
    character: 'harry-potter',
    type: {
      en: 'Boy he saves without knowing it',
      it: 'Ragazzo che salva senza saperlo',
    },
    summary: {
      en: 'The centaurs are about to attack Harry and Hermione. Grawp arrives looking for Hagrid, and the herd turns on him.',
      it: 'I centauri stanno per aggredire Harry e Hermione. Grop arriva in cerca di Hagrid, e il branco si getta su di lui.',
    },
  },
  grawpDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who finds him a home',
      it: 'Preside che gli trova una casa',
    },
    summary: {
      en: 'After the trouble in the forest Dumbledore has Grawp moved to a cave in the mountains. He is happier there.',
      it: 'Dopo i guai nella foresta Silente fa trasferire Grop in una grotta tra le montagne. Lì sta meglio.',
    },
  },
  // magorian
  magorianHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man he warns off', it: 'Uomo che mette in guardia' },
    summary: {
      en: 'Hagrid saved Firenze from the herd. Magorian tells him that he is no longer welcome in the forest.',
      it: 'Hagrid ha salvato Fiorenzo dal branco. Magorian gli dice che nella foresta non è più gradito.',
    },
  },
  magorianFirenze: {
    character: 'firenze',
    type: {
      en: 'Centaur driven out of the herd',
      it: 'Centauro cacciato dal branco',
    },
    summary: {
      en: 'Firenze teaches humans at Hogwarts. For Magorian and the herd this is a disgrace.',
      it: 'Fiorenzo insegna agli umani a Hogwarts. Per Magorian e il branco è una vergogna.',
    },
  },
  magorianBane: {
    character: 'bane',
    type: { en: 'Centaur of his herd', it: 'Centauro del suo branco' },
    summary: {
      en: 'Bane and Magorian are in the same herd. Both are angry that Firenze teaches at Hogwarts.',
      it: 'Cassandro e Magorian sono dello stesso branco. Sono tutti e due arrabbiati perché Fiorenzo insegna a Hogwarts.',
    },
  },
  magorianHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he lets pass', it: 'Ragazzo che lascia passare' },
    summary: {
      en: 'Harry and Hermione are with Hagrid in the forest. Magorian does not want to harm the young, and lets them go.',
      it: 'Harry e Hermione sono con Hagrid nella foresta. Magorian non vuole fare del male ai giovani, e li lascia andare.',
    },
  },
  magorianUmbridge: {
    character: 'dolores-umbridge',
    type: { en: 'Woman who attacks him', it: 'Donna che lo attacca' },
    summary: {
      en: 'Umbridge insults the centaurs and ties one of them up with ropes. The herd carries her off.',
      it: 'La Umbridge insulta i centauri e ne lega uno con delle corde. Il branco la porta via.',
    },
  },
  magorianHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who leads Umbridge there',
      it: 'Ragazza che porta lì la Umbridge',
    },
    summary: {
      en: 'Hermione brings Umbridge into the forest with a trick. They end up face to face with the centaurs.',
      it: 'Hermione attira la Umbridge nella foresta con un trucco. Si trovano faccia a faccia con i centauri.',
    },
  },
  magorianHarryForest: {
    character: 'harry-potter',
    type: {
      en: 'Boy who comes with Umbridge',
      it: 'Ragazzo che arriva con la Umbridge',
    },
    summary: {
      en: 'Harry is there when Umbridge insults the centaurs. He sees them carry her away.',
      it: 'Harry è presente quando la Umbridge insulta i centauri. Li vede portarla via.',
    },
  },
  magorianGrawp: {
    character: 'grawp',
    type: {
      en: 'Giant the herd shoots at',
      it: 'Gigante a cui il branco tira frecce',
    },
    summary: {
      en: 'The centaurs meet Grawp in the forest. They shoot arrows at the giant.',
      it: 'I centauri incontrano Grop nella foresta. Tirano delle frecce al gigante.',
    },
  },
  // jugson
  jugsonDolohov: {
    character: 'antonin-dolohov',
    type: { en: 'Partner in the search', it: 'Compagno nella ricerca' },
    summary: {
      en: 'Dolohov and Jugson search for Harry together in the Department of Mysteries. They find him with Hermione and Neville.',
      it: 'Dolohov e Jugson cercano insieme Harry nell’Ufficio Misteri. Lo trovano con Hermione e Neville.',
    },
  },
  jugsonLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Man who gives the orders', it: 'Uomo che dà gli ordini' },
    summary: {
      en: 'Lucius leads the Death Eaters at the Ministry. He sends Jugson off with Dolohov to look for Harry.',
      it: 'Lucius guida i Mangiamorte al Ministero. Manda Jugson con Dolohov a cercare Harry.',
    },
  },
  jugsonHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who stops him', it: 'Ragazzo che lo ferma' },
    summary: {
      en: 'Jugson and Dolohov attack Harry and his friends. Harry freezes Jugson with a spell.',
      it: 'Jugson e Dolohov attaccano Harry e i suoi amici. Harry immobilizza Jugson con un incantesimo.',
    },
  },
  jugsonHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl knocked back by a spell',
      it: 'Ragazza colpita da un incantesimo',
    },
    summary: {
      en: 'Jugson and Dolohov burst in on Hermione and the two boys. Their spells throw all three backwards.',
      it: 'Jugson e Dolohov irrompono nella stanza dove sono Hermione e i due ragazzi. Gli incantesimi li gettano all’indietro.',
    },
  },
  jugsonVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he serves', it: 'Padrone che serve' },
    summary: {
      en: 'Voldemort wants a glass ball kept at the Ministry. Jugson is one of the Death Eaters he sends for it.',
      it: 'Voldemort vuole una sfera di vetro custodita al Ministero. Jugson è uno dei Mangiamorte che manda a prenderla.',
    },
  },
} satisfies Record<string, Relationship>

export const phoenixLastRelationships = {
  'bane': [
    {
      ...NOT_SHOWN,
      chapter: 15,
      value: [
        links.baneFirenze,
        links.baneHagrid,
        links.baneRonan,
        links.baneHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.baneFirenzeTeacher,
        links.baneHagrid,
        links.baneRonan,
        links.baneHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [
        links.baneFirenzeTeacher,
        links.baneHagridBarred,
        links.baneMagorian,
        links.baneRonan,
        links.baneHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: [
        links.baneUmbridge,
        links.baneHermione,
        links.baneHarryForest,
        links.baneGrawp,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 128,
      value: [
        links.baneUmbridge,
        links.baneFirenzeTeacher,
        links.baneHagridBarred,
        links.baneGrawp,
        links.baneMagorian,
      ],
    },
  ],
  'ronan': [
    {
      ...NOT_SHOWN,
      chapter: 15,
      value: [
        links.ronanHagrid,
        links.ronanBane,
        links.ronanHarry,
        links.ronanFirenze,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 127,
      value: [
        links.ronanHarryFoal,
        links.ronanHermioneFoal,
        links.ronanUmbridge,
        links.ronanBane,
        links.ronanHagrid,
      ],
    },
  ],
  'ragnok': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [links.ragnokBill, links.ragnokBagman, links.ragnokLupin],
    },
  ],
  'rabastan-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.rabastanLestrangeRodolphus,
        links.rabastanLestrangeBellatrix,
        links.rabastanLestrangeFrank,
        links.rabastanLestrangeCrouch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.rabastanLestrangeVoldemort,
        links.rabastanLestrangeRodolphus,
        links.rabastanLestrangeBellatrix,
        links.rabastanLestrangeFrank,
        links.rabastanLestrangeCrouch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      value: [
        links.rabastanLestrangeVoldemort,
        links.rabastanLestrangeRodolphus,
        links.rabastanLestrangeBellatrix,
        links.rabastanLestrangeFrank,
        links.rabastanLestrangeCrabbe,
      ],
    },
  ],
  'karkus': [
    {
      ...NOT_SHOWN,
      chapter: 114,
      value: [
        links.karkusGolgomath,
        links.karkusHagrid,
        links.karkusMaxime,
        links.karkusDumbledore,
      ],
    },
  ],
  'golgomath': [
    {
      ...NOT_SHOWN,
      chapter: 114,
      value: [
        links.golgomathKarkus,
        links.golgomathHagrid,
        links.golgomathMacnair,
        links.golgomathMaxime,
      ],
    },
  ],
  'thestrals': [
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: [links.thestralsHarry, links.thestralsLuna, links.thestralsCedric],
    },
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [
        links.thestralsHarry,
        links.thestralsHagrid,
        links.thestralsLuna,
        links.thestralsNeville,
        links.thestralsTenebrus,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 128,
      film: 5,
      value: [
        links.thestralsHarryFlight,
        links.thestralsLunaIdea,
        links.thestralsHermione,
        links.thestralsCedric,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      value: [
        links.thestralsHarryFlight,
        links.thestralsHagrid,
        links.thestralsLunaIdea,
        links.thestralsNeville,
        links.thestralsTenebrus,
      ],
    },
  ],
  'tenebrus': [
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: [
        links.tenebrusHagrid,
        links.tenebrusThestrals,
        links.tenebrusHarry,
      ],
    },
  ],
  'grawp': [
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [links.grawpHagrid, links.grawpHarry, links.grawpHermione],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.grawpHagrid,
        links.grawpFridwulfa,
        links.grawpHarry,
        links.grawpHermione,
        links.grawpMagorian,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: [
        links.grawpHagrid,
        links.grawpHermione,
        links.grawpHarry,
        links.grawpBane,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 128,
      value: [
        links.grawpHagridCalls,
        links.grawpHarrySaved,
        links.grawpHermione,
        links.grawpFridwulfa,
        links.grawpBane,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.grawpHagridCalls,
        links.grawpHarrySaved,
        links.grawpDumbledore,
        links.grawpHermione,
        links.grawpFridwulfa,
      ],
    },
  ],
  'magorian': [
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [
        links.magorianHagrid,
        links.magorianFirenze,
        links.magorianBane,
        links.magorianHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: [
        links.magorianUmbridge,
        links.magorianHermione,
        links.magorianHarryForest,
        links.magorianGrawp,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 128,
      value: [
        links.magorianUmbridge,
        links.magorianHagrid,
        links.magorianFirenze,
        links.magorianBane,
        links.magorianGrawp,
      ],
    },
  ],
  'jugson': [
    {
      ...NOT_SHOWN,
      chapter: 129,
      value: [
        links.jugsonDolohov,
        links.jugsonHarry,
        links.jugsonLucius,
        links.jugsonHermione,
        links.jugsonVoldemort,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
