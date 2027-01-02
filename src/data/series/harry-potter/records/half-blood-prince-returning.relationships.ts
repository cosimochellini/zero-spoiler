import type { Relationship, Timeline } from '~/data/types'

import { returningLinks as second } from './chamber-of-secrets-returning.relationships'
import { gobletReturningLinks as gobletReturning } from './goblet-of-fire-returning.relationships'
import { phoenixReturningLinks as phoenixReturning } from './order-of-the-phoenix-returning.relationships'
import { philosophersStoneLinks as first } from './philosophers-stone.relationships'
import { azkabanReturningLinks as azkabanReturning } from './prisoner-of-azkaban-returning.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the sixth story adds to the cards of the first story’s characters.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // albus-dumbledore
  dumbledoreSlughornReturn6: {
    character: 'horace-slughorn',
    type: {
      en: 'Old colleague he brings back to school',
      it: 'Vecchio collega che riporta a scuola',
    },
    summary: {
      en: 'Slughorn has retired, and is hiding from the Death Eaters. Dumbledore goes to see him with Harry, and Slughorn agrees to teach again.',
      it: 'Lumacorno è in pensione e si nasconde dai Mangiamorte. Silente va a trovarlo con Harry, e Lumacorno accetta di tornare a insegnare.',
    },
  },
  dumbledoreVernonVisit6: {
    character: 'vernon-dursley',
    type: {
      en: 'Man he tells off in his own house',
      it: 'Uomo che rimprovera in casa sua',
    },
    summary: {
      en: 'Dumbledore comes to fetch Harry from the Dursleys. He tells Vernon and Petunia that they have never treated the boy as a son.',
      it: 'Silente va a prendere Harry dai Dursley. Dice a Vernon e Petunia che non hanno mai trattato il ragazzo come un figlio.',
    },
  },
  dumbledoreHarryMemories6: {
    character: 'harry-potter',
    type: {
      en: 'Student he shows old memories to',
      it: 'Studente a cui mostra vecchi ricordi',
    },
    summary: {
      en: 'Dumbledore gives Harry private lessons. Together they go into other people’s memories, to learn who Voldemort was.',
      it: 'Silente dà a Harry delle lezioni private. Insieme entrano nei ricordi di altre persone, per scoprire chi era Voldemort.',
    },
  },
  dumbledoreRiddleOrphan6: {
    character: 'tom-riddle',
    type: {
      en: 'Boy he brings to Hogwarts',
      it: 'Ragazzo che porta a Hogwarts',
    },
    summary: {
      en: 'Dumbledore goes to the orphanage to tell young Tom that he is a wizard. He does not know yet who the boy will become.',
      it: 'Silente va all’orfanotrofio a dire al piccolo Tom che è un mago. Non sa ancora chi diventerà quel bambino.',
    },
  },
  dumbledoreMorfinFree6: {
    character: 'morfin-gaunt',
    type: {
      en: 'Innocent man he tries to free',
      it: 'Innocente che cerca di liberare',
    },
    summary: {
      en: 'Morfin is in Azkaban for murders that he has not committed. Dumbledore finds the truth in his memory, but Morfin dies before he can be freed.',
      it: 'Orfin è ad Azkaban per degli omicidi che non ha commesso. Silente trova la verità nella sua memoria, ma Orfin muore prima di essere liberato.',
    },
  },
  dumbledoreSnapeKills6: {
    character: 'severus-snape',
    type: { en: 'Man who kills him', it: 'Uomo che lo uccide' },
    summary: {
      en: 'For years Dumbledore trusts Snape. At the top of a tower Snape kills him.',
      it: 'Per anni Silente si fida di Piton. In cima a una torre Piton lo uccide.',
    },
  },
  dumbledoreDracoTower6: {
    character: 'draco-malfoy',
    type: {
      en: 'Student who has orders to kill him',
      it: 'Studente che ha l’ordine di ucciderlo',
    },
    summary: {
      en: 'Draco takes Dumbledore’s wand from him on the tower. Dumbledore talks to him calmly, and Draco cannot bring himself to kill him.',
      it: 'Sulla torre Draco gli toglie la bacchetta. Silente gli parla con calma, e Draco non riesce a ucciderlo.',
    },
  },
  dumbledoreHarryCave6: {
    character: 'harry-potter',
    type: {
      en: 'Student he takes to the cave',
      it: 'Studente che porta nella caverna',
    },
    summary: {
      en: 'Dumbledore takes Harry with him to look for a piece of Voldemort’s soul. Harry has to make him drink a terrible potion.',
      it: 'Silente porta Harry con sé a cercare un pezzo dell’anima di Voldemort. Harry deve fargli bere una pozione terribile.',
    },
  },
  dumbledoreHagridCarries6: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Friend who carries him to his tomb',
      it: 'Amico che lo porta alla tomba',
    },
    summary: {
      en: 'At the funeral Hagrid carries Dumbledore’s body in his arms, and weeps.',
      it: 'Al funerale Hagrid porta in braccio il corpo di Silente, e piange.',
    },
  },
  // severus-snape
  snapeNarcissaVow6: {
    character: 'narcissa-malfoy',
    type: { en: 'Mother he makes a vow to', it: 'Madre a cui fa un voto' },
    summary: {
      en: 'Narcissa comes to Snape, afraid for her son. He makes an Unbreakable Vow: he will protect Draco, and will do the boy’s task himself if Draco fails.',
      it: 'Narcissa va da Piton, in pena per il figlio. Lui fa un Voto Infrangibile: proteggerà Draco, e porterà a termine il compito al posto suo se il ragazzo fallirà.',
    },
  },
  snapeBellatrixDoubts6: {
    character: 'mrs-lestrange',
    type: {
      en: 'Death Eater who does not trust him',
      it: 'Mangiamorte che non si fida di lui',
    },
    summary: {
      en: 'Bellatrix doubts Snape. Even so, she uses her wand to seal the vow he makes to Narcissa.',
      it: 'Bellatrix dubita di Piton. Eppure è lei a sigillare con la bacchetta il voto che lui fa a Narcissa.',
    },
  },
  snapePeterHouse6: {
    character: 'peter-pettigrew',
    type: { en: 'Man he keeps in his house', it: 'Uomo che tiene in casa' },
    summary: {
      en: 'Pettigrew is living with Snape, on Voldemort’s orders. Snape has him serve the drinks, and catches him listening at the door.',
      it: 'Minus vive da Piton, per ordine di Voldemort. Piton gli fa servire da bere, e lo scopre a origliare alla porta.',
    },
  },
  snapeHarryDefence6: {
    character: 'harry-potter',
    type: {
      en: 'Student he now teaches Defence',
      it: 'Studente a cui ora insegna Difesa',
    },
    summary: {
      en: 'Snape at last gets the post he has always wanted, Defence Against the Dark Arts. In the first lesson he and Harry clash at once.',
      it: 'Piton ottiene finalmente il posto che ha sempre voluto, quello di Difesa contro le Arti Oscure. Alla prima lezione lui e Harry si scontrano subito.',
    },
  },
  snapeDracoHelp6: {
    character: 'draco-malfoy',
    type: {
      en: 'Student who refuses his help',
      it: 'Studente che rifiuta il suo aiuto',
    },
    summary: {
      en: 'Snape tells Draco that he has sworn to protect him, and asks what he is planning. Draco does not want his help.',
      it: 'Piton dice a Draco che ha giurato di proteggerlo, e gli chiede che cosa ha in mente. Draco non vuole il suo aiuto.',
    },
  },
  snapeVoldemortProphecy6: {
    character: 'lord-voldemort',
    type: {
      en: 'Master he tells about the prophecy',
      it: 'Padrone a cui riferisce la profezia',
    },
    summary: {
      en: 'Years ago Snape overhears part of a prophecy and takes it to Voldemort. He does not know then which family it is about.',
      it: 'Anni fa Piton sente per caso una parte di una profezia e la riferisce a Voldemort. In quel momento non sa di quale famiglia parla.',
    },
  },
  snapeDumbledoreKills6: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster he kills', it: 'Preside che uccide' },
    summary: {
      en: 'Dumbledore has always said that he trusts Snape. At the top of a tower Snape kills him in front of the Death Eaters.',
      it: 'Silente ha sempre detto di fidarsi di Piton. In cima a una torre Piton lo uccide davanti ai Mangiamorte.',
    },
  },
  snapeDracoTower6: {
    character: 'draco-malfoy',
    type: {
      en: 'Student he takes away with him',
      it: 'Studente che porta via con sé',
    },
    summary: {
      en: 'Draco has been ordered to kill Dumbledore, and cannot do it. Snape does it instead, and flees from the school with the boy.',
      it: 'Draco ha l’ordine di uccidere Silente e non ci riesce. Lo fa Piton al suo posto, e poi fugge dalla scuola insieme al ragazzo.',
    },
  },
  snapeHarryPrince6: {
    character: 'harry-potter',
    type: {
      en: 'Student who has used his old book',
      it: 'Studente che ha usato il suo vecchio libro',
    },
    summary: {
      en: 'All year Harry learns spells from the notes of an unknown “Half-Blood Prince”. When he tries them on Snape, Snape tells him that the Prince is himself.',
      it: 'Per tutto l’anno Harry impara incantesimi dagli appunti di un misterioso “Principe Mezzosangue”. Quando li usa contro Piton, Piton gli dice che il Principe è lui.',
    },
  },
  snapeEileen6: {
    character: 'eileen-prince',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Hermione finds Eileen Prince in the old newspapers. She married a Muggle called Tobias Snape, and Severus is their son.',
      it: 'Hermione trova Eileen Prince nei vecchi giornali. Sposò un Babbano di nome Tobias Piton, e Severus è loro figlio.',
    },
  },
  // lord-voldemort
  voldemortDracoTask6: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy he gives a task to',
      it: 'Ragazzo a cui affida un compito',
    },
    summary: {
      en: 'Lucius has failed Voldemort, and is in prison. Voldemort now gives a secret task to his son Draco.',
      it: 'Lucius ha deluso Voldemort ed è in prigione. Ora Voldemort affida un compito segreto a suo figlio Draco.',
    },
  },
  voldemortMerope6: {
    character: 'merope-gaunt',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Merope is a witch from the Gaunt family, descended from Salazar Slytherin. She marries a Muggle, who leaves her before Voldemort is born.',
      it: 'Merope è una strega della famiglia Gaunt, che discende da Salazar Serpeverde. Sposa un Babbano, che la lascia prima della nascita di Voldemort.',
    },
  },
  voldemortNaginiSoul6: {
    character: 'nagini',
    type: { en: 'Snake he keeps close', it: 'Serpente che tiene vicino a sé' },
    summary: {
      en: 'Voldemort has hidden pieces of his soul in several objects. Dumbledore thinks that one of them may be in Nagini.',
      it: 'Voldemort ha nascosto pezzi della sua anima in diversi oggetti. Silente pensa che uno possa essere in Nagini.',
    },
  },
  voldemortSnapeProphecy6: {
    character: 'severus-snape',
    type: {
      en: 'Servant who brings him the prophecy',
      it: 'Servo che gli porta la profezia',
    },
    summary: {
      en: 'Snape overhears the first part of the prophecy and tells Voldemort. That is why Voldemort goes after the Potters.',
      it: 'Piton sente la prima parte della profezia e la riferisce a Voldemort. È per questo che Voldemort dà la caccia ai Potter.',
    },
  },
  voldemortDumbledoreDead6: {
    character: 'albus-dumbledore',
    type: { en: 'Enemy he wants dead', it: 'Nemico che vuole morto' },
    summary: {
      en: 'Voldemort orders Draco to kill Dumbledore. In the end it is Snape who does it.',
      it: 'Voldemort ordina a Draco di uccidere Silente. Alla fine a farlo è Piton.',
    },
  },
  voldemortDracoOrder6: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy he orders to kill',
      it: 'Ragazzo a cui ordina di uccidere',
    },
    summary: {
      en: 'Voldemort chooses Draco to kill Dumbledore. Draco gets as far as pointing his wand at him, and cannot go on.',
      it: 'Voldemort sceglie Draco per uccidere Silente. Draco arriva a puntargli contro la bacchetta, e non riesce ad andare avanti.',
    },
  },
  voldemortHarrySecret6: {
    character: 'harry-potter',
    type: {
      en: 'Student who learns his secret',
      it: 'Studente che scopre il suo segreto',
    },
    summary: {
      en: 'Harry learns that Voldemort has split his soul, and hidden the pieces. As long as they exist, Voldemort cannot die.',
      it: 'Harry scopre che Voldemort ha diviso la sua anima e ne ha nascosto i pezzi. Finché esistono, Voldemort non può morire.',
    },
  },
  voldemortSlughornTeacher6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who told him too much',
      it: 'Insegnante che gli ha detto troppo',
    },
    summary: {
      en: 'As a student Voldemort asks Slughorn about Horcruxes, objects that hide a piece of a soul. Slughorn answers him, and is ashamed of it for years.',
      it: 'Da studente Voldemort chiede a Lumacorno degli Horcrux, oggetti che nascondono un pezzo di anima. Lumacorno gli risponde, e se ne vergogna per anni.',
    },
  },
  // ollivander
  ollivanderHarryEmpty6: {
    character: 'harry-potter',
    type: {
      en: 'Customer who finds his shop empty',
      it: 'Cliente che trova il negozio vuoto',
    },
    summary: {
      en: 'Ollivander sold Harry a wand whose twin is Voldemort’s. Now Harry goes back to Diagon Alley, and sees that the wandmaker has disappeared.',
      it: 'Olivander ha venduto a Harry una bacchetta gemella di quella di Voldemort. Ora Harry torna a Diagon Alley, e vede che il fabbricante di bacchette è sparito.',
    },
  },
  ollivanderNevilleWand6: {
    character: 'neville-longbottom',
    type: {
      en: 'One of his last customers',
      it: 'Uno dei suoi ultimi clienti',
    },
    summary: {
      en: 'Neville’s old wand broke at the Ministry. Ollivander sells him a new one, and disappears the next day.',
      it: 'La vecchia bacchetta di Neville si è rotta al Ministero. Olivander gliene vende una nuova, e il giorno dopo sparisce.',
    },
  },
  // percy-weasley
  percyScrimgeourVisit6: {
    character: 'rufus-scrimgeour',
    type: { en: 'Minister who uses him', it: 'Ministro che si serve di lui' },
    summary: {
      en: 'The Minister wants to talk to Harry alone. He brings Percy home at Christmas, so that he has an excuse to call.',
      it: 'Il Ministro vuole parlare con Harry da solo. A Natale porta Percy a casa, così ha una scusa per presentarsi.',
    },
  },
  percyMollyHug6: {
    character: 'molly-weasley',
    type: {
      en: 'Mother who runs to hug him',
      it: 'Madre che corre ad abbracciarlo',
    },
    summary: {
      en: 'Molly is beside herself with joy when she sees Percy. He answers stiffly, and leaves without making peace.',
      it: 'Molly è fuori di sé dalla gioia quando vede Percy. Lui le risponde in modo freddo, e se ne va senza fare la pace.',
    },
  },
  percyFredParsnip6: {
    character: 'fred-weasley',
    type: {
      en: 'Brother who wants him gone',
      it: 'Fratello che non lo vuole in casa',
    },
    summary: {
      en: 'Percy storms out of The Burrow with his glasses covered in parsnip. Fred, George and Ginny each say that they threw it.',
      it: 'Percy esce furioso dalla Tana con gli occhiali coperti di purè di pastinache. Fred, George e Ginny si prendono tutti e tre il merito.',
    },
  },
  // fred-weasley
  fredRonPays6: {
    character: 'ron-weasley',
    type: { en: 'Brother who has to pay', it: 'Fratello che deve pagare' },
    summary: {
      en: 'Fred and George’s joke shop is a great success. When Ron wants to take something, his brothers make him pay.',
      it: 'Il negozio di scherzi di Fred e George è un grande successo. Quando Ron vuole prendere qualcosa, i fratelli lo fanno pagare.',
    },
  },
  fredHermioneCharm6: {
    character: 'hermione-granger',
    type: {
      en: 'Customer he gives a present to',
      it: 'Cliente a cui fa un regalo',
    },
    summary: {
      en: 'Hermione says that one of the twins’ inventions is really clever magic. Fred is so pleased that he gives her one for free.',
      it: 'Hermione dice che una delle invenzioni dei gemelli è davvero una bella magia. Fred è così contento che gliene regala una.',
    },
  },
  fredPercyParsnip6: {
    character: 'percy-weasley',
    type: { en: 'Brother he will not forgive', it: 'Fratello che non perdona' },
    summary: {
      en: 'Percy comes home at Christmas only because of the Minister. Fred says that he threw the mashed parsnips at him, and so do George and Ginny.',
      it: 'A Natale Percy torna a casa solo per via del Ministro. Fred dice di avergli tirato lui il purè di pastinache, e lo dicono anche George e Ginny.',
    },
  },
  fredArthurVow6: {
    character: 'arthur-weasley',
    type: {
      en: 'Father he once made furious',
      it: 'Padre che una volta ha fatto infuriare',
    },
    summary: {
      en: 'When they were little, Fred and George nearly made Ron take an Unbreakable Vow. Arthur caught them in time, and Fred has never forgotten the punishment.',
      it: 'Da piccoli Fred e George stavano per far fare a Ron un Voto Infrangibile. Arthur li scoprì in tempo, e Fred non ha mai dimenticato la punizione.',
    },
  },
  // george-weasley
  georgeRonPays6: {
    character: 'ron-weasley',
    type: {
      en: 'Brother who gets no discount',
      it: 'Fratello che non ha sconti',
    },
    summary: {
      en: 'George and Fred now have their own shop in Diagon Alley. Ron hopes to get things for nothing, but they make him pay.',
      it: 'Ora George e Fred hanno un negozio tutto loro a Diagon Alley. Ron spera di avere le cose gratis, ma loro lo fanno pagare.',
    },
  },
  georgeHarryFree6: {
    character: 'harry-potter',
    type: {
      en: 'Friend who never has to pay',
      it: 'Amico che non deve mai pagare',
    },
    summary: {
      en: 'Harry gave the twins the money to start their shop. They will not let him pay for anything he takes.',
      it: 'Harry ha dato ai gemelli i soldi per aprire il negozio. Loro non vogliono che paghi niente di quello che prende.',
    },
  },
  georgePercyParsnip6: {
    character: 'percy-weasley',
    type: {
      en: 'Brother who is not welcome',
      it: 'Fratello che non è il benvenuto',
    },
    summary: {
      en: 'Percy comes to The Burrow at Christmas with the Minister. George does not greet him, and Percy leaves with parsnip on his glasses.',
      it: 'A Natale Percy arriva alla Tana con il Ministro. George non lo saluta, e Percy se ne va con il purè di pastinache sugli occhiali.',
    },
  },
  // rubeus-hagrid
  hagridHarryDrops6: {
    character: 'harry-potter',
    type: {
      en: 'Friend who drops his subject',
      it: 'Amico che lascia la sua materia',
    },
    summary: {
      en: 'Harry, Ron and Hermione do not take Hagrid’s class this year. He is hurt and will not speak to them, until they come to see him.',
      it: 'Quest’anno Harry, Ron e Hermione non seguono le lezioni di Hagrid. Lui ci resta male e non parla più con loro, finché non vanno a trovarlo.',
    },
  },
  hagridAragogIll6: {
    character: 'aragog',
    type: { en: 'Old friend who is ill', it: 'Vecchio amico malato' },
    summary: {
      en: 'Aragog is ill, and is getting worse. Hagrid cries when he talks about it.',
      it: 'Aragog è malato e peggiora. Hagrid piange quando ne parla.',
    },
  },
  hagridAragogBuries6: {
    character: 'aragog',
    type: { en: 'Old friend he buries', it: 'Vecchio amico che seppellisce' },
    summary: {
      en: 'Hagrid has loved Aragog since he was a boy. When the spider dies he digs a grave for him near the hut.',
      it: 'Hagrid vuole bene ad Aragog da quando era ragazzo. Quando il ragno muore, gli scava una fossa vicino alla capanna.',
    },
  },
  hagridSlughornDrink6: {
    character: 'horace-slughorn',
    type: {
      en: 'Colleague who drinks with him',
      it: 'Collega che beve con lui',
    },
    summary: {
      en: 'Slughorn comes to Aragog’s burial, and says some fine words. Afterwards he and Hagrid drink and sing together.',
      it: 'Lumacorno viene alla sepoltura di Aragog, e dice delle belle parole. Poi lui e Hagrid bevono e cantano insieme.',
    },
  },
  hagridKatieCarries6: {
    character: 'katie-bell',
    type: {
      en: 'Student he carries to the castle',
      it: 'Studentessa che porta al castello',
    },
    summary: {
      en: 'Katie touches a cursed necklace on the way back from Hogsmeade. Hagrid picks her up, and carries her to the castle.',
      it: 'Katie tocca una collana maledetta mentre torna da Hogsmeade. Hagrid la prende in braccio e la porta al castello.',
    },
  },
  hagridHarryBurial6: {
    character: 'harry-potter',
    type: {
      en: 'Friend who comes to the burial',
      it: 'Amico che viene alla sepoltura',
    },
    summary: {
      en: 'Harry slips out of the castle to be with Hagrid when he buries Aragog.',
      it: 'Harry esce di nascosto dal castello per stare con Hagrid quando seppellisce Aragog.',
    },
  },
  hagridSnapeBelieves6: {
    character: 'severus-snape',
    type: {
      en: 'Colleague he had always defended',
      it: 'Collega che ha sempre difeso',
    },
    summary: {
      en: 'Harry tells Hagrid that Snape has killed Dumbledore. Hagrid cannot believe it, until he sees the body.',
      it: 'Harry dice a Hagrid che Piton ha ucciso Silente. Hagrid non riesce a crederci, finché non vede il corpo.',
    },
  },
  hagridDumbledoreCarries6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Friend he carries to his tomb',
      it: 'Amico che porta alla tomba',
    },
    summary: {
      en: 'Dumbledore gave Hagrid a home at Hogwarts. At the funeral Hagrid carries his body, and cannot stop crying.',
      it: 'Silente ha dato a Hagrid una casa a Hogwarts. Al funerale Hagrid ne porta il corpo, e non smette di piangere.',
    },
  },
  hagridGrawpFuneral6: {
    character: 'grawp',
    type: {
      en: 'Half-brother who comforts him',
      it: 'Fratellastro che lo consola',
    },
    summary: {
      en: 'Grawp comes to Dumbledore’s funeral in a jacket, and sits next to Hagrid. He pats him hard on the head.',
      it: 'Grop viene al funerale di Silente con una giacca, e si siede accanto a Hagrid. Gli dà delle grandi pacche sulla testa.',
    },
  },
  hagridMaximeFuneral6: {
    character: 'madame-maxime',
    type: {
      en: 'Friend who falls into his arms',
      it: 'Amica che gli cade tra le braccia',
    },
    summary: {
      en: 'Madame Maxime arrives for Dumbledore’s funeral. She gets out of her carriage, and throws herself sobbing into Hagrid’s arms.',
      it: 'Madame Maxime arriva per il funerale di Silente. Scende dalla carrozza, e si getta tra le braccia di Hagrid singhiozzando.',
    },
  },
  // minerva-mcgonagall
  mcgonagallHarryPotions6: {
    character: 'harry-potter',
    type: {
      en: 'Student she sends to Potions',
      it: 'Studente che manda a Pozioni',
    },
    summary: {
      en: 'Harry thinks that he cannot go on with Potions. McGonagall tells him that Slughorn will take him, and sends him to the class.',
      it: 'Harry pensa di non poter continuare Pozioni. La McGranitt gli dice che Lumacorno lo accetta, e lo manda a lezione.',
    },
  },
  mcgonagallNevillePride6: {
    character: 'neville-longbottom',
    type: { en: 'Student she encourages', it: 'Studente che incoraggia' },
    summary: {
      en: 'Neville’s grandmother wants him to drop Charms. McGonagall tells him to take it, and that his grandmother should be proud of him.',
      it: 'La nonna di Neville vuole che lui lasci Incantesimi. La McGranitt gli dice di seguirlo, e che la nonna dovrebbe essere fiera di lui.',
    },
  },
  mcgonagallDracoDoubt6: {
    character: 'draco-malfoy',
    type: {
      en: 'Student she will not accuse',
      it: 'Studente che non vuole accusare',
    },
    summary: {
      en: 'Katie is hurt by a cursed necklace, and Harry says that it was Draco. McGonagall tells him that this is a very serious accusation.',
      it: 'Katie è colpita da una collana maledetta, e Harry dice che è stato Draco. La McGranitt gli risponde che è un’accusa molto grave.',
    },
  },
  mcgonagallDumbledoreLoss6: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster she mourns', it: 'Preside di cui piange la morte' },
    summary: {
      en: 'McGonagall has worked beside Dumbledore for years. When he is killed at Hogwarts, she is heartbroken.',
      it: 'La McGranitt ha lavorato per anni accanto a Silente. Quando lo uccidono a Hogwarts, ha il cuore spezzato.',
    },
  },
  mcgonagallSnapeKills6: {
    character: 'severus-snape',
    type: {
      en: 'Colleague who kills the Headmaster',
      it: 'Collega che uccide il preside',
    },
    summary: {
      en: 'McGonagall has taught with Snape for years. He kills Dumbledore, and flees with the Death Eaters.',
      it: 'La McGranitt ha insegnato per anni insieme a Piton. Lui uccide Silente, e fugge con i Mangiamorte.',
    },
  },
  mcgonagallHarrySilent6: {
    character: 'harry-potter',
    type: {
      en: 'Student who will not tell her',
      it: 'Studente che non le dice tutto',
    },
    summary: {
      en: 'Dumbledore is dead, and McGonagall is in charge. She asks Harry where the two of them went that night, and he does not tell her.',
      it: 'Silente è morto, e ora comanda la McGranitt. Chiede a Harry dove sono andati loro due quella notte, e lui non glielo dice.',
    },
  },
  // firenze
  firenzeTrelawneyShares6: {
    character: 'sybill-trelawney',
    type: {
      en: 'Teacher he shares the classes with',
      it: 'Insegnante con cui divide le classi',
    },
    summary: {
      en: 'Firenze goes on teaching Divination, and Trelawney takes the other classes. She is not at all pleased to share.',
      it: 'Fiorenzo continua a insegnare Divinazione, e la Cooman ha le altre classi. A lei non piace affatto dividerle.',
    },
  },
  firenzeUmbridgeFuneral6: {
    character: 'dolores-umbridge',
    type: {
      en: 'Witch who is frightened by him',
      it: 'Strega che ha paura di lui',
    },
    summary: {
      en: 'The centaurs once carried Umbridge off into the Forest. At Dumbledore’s funeral she sees Firenze, jumps, and hurries away.',
      it: 'Una volta i centauri trascinarono via la Umbridge nella Foresta. Al funerale di Silente lei vede Fiorenzo, sobbalza e si allontana in fretta.',
    },
  },
  // filch
  filchDracoParty6: {
    character: 'draco-malfoy',
    type: {
      en: 'Student he drags to a party',
      it: 'Studente che trascina a una festa',
    },
    summary: {
      en: 'Filch finds Draco in an upstairs corridor at night. He pulls him into Slughorn’s party, and Snape takes the boy away.',
      it: 'Di sera Gazza trova Draco in un corridoio ai piani alti. Lo trascina alla festa di Lumacorno, e Piton porta via il ragazzo.',
    },
  },
  filchCrabbeHead6: {
    character: 'crabbe',
    type: {
      en: 'Student he searches at the door',
      it: 'Studente che perquisisce all’ingresso',
    },
    summary: {
      en: 'This year Filch checks everything the students bring in. He takes a shrunken head away from Crabbe.',
      it: 'Quest’anno Gazza controlla tutto quello che gli studenti portano a scuola. A Tiger toglie una testa rimpicciolita.',
    },
  },
  filchPinceFuneral6: {
    character: 'madam-pince',
    type: {
      en: 'Colleague who stands beside him',
      it: 'Collega che gli sta accanto',
    },
    summary: {
      en: 'On the day of Dumbledore’s funeral Filch wears an old black suit. Madam Pince stands beside him in a long black veil.',
      it: 'Il giorno del funerale di Silente Gazza porta un vecchio completo nero. Madama Pince gli sta accanto con un lungo velo nero.',
    },
  },
  // flitwick
  flitwickSnapeStuns6: {
    character: 'severus-snape',
    type: {
      en: 'Colleague who knocks him out',
      it: 'Collega che lo mette fuori combattimento',
    },
    summary: {
      en: 'Flitwick runs to tell Snape that Death Eaters are in the castle. Snape leaves him unconscious in his office, and goes up alone.',
      it: 'Vitious corre a dire a Piton che nel castello ci sono i Mangiamorte. Piton lo lascia svenuto nel suo ufficio, e sale da solo.',
    },
  },
  flitwickMcgonagallSends6: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Colleague who sends him for help',
      it: 'Collega che lo manda a cercare aiuto',
    },
    summary: {
      en: 'McGonagall is fighting the Death Eaters in the castle. She sends Flitwick to fetch Snape.',
      it: 'La McGranitt combatte contro i Mangiamorte nel castello. Manda Vitious a chiamare Piton.',
    },
  },
  flitwickHermioneHelps6: {
    character: 'hermione-granger',
    type: {
      en: 'Student who takes care of him',
      it: 'Studentessa che si prende cura di lui',
    },
    summary: {
      en: 'Hermione and Luna are outside Snape’s office. Snape tells them that Flitwick has collapsed, and they go in to help him.',
      it: 'Hermione e Luna sono fuori dall’ufficio di Piton. Piton dice che Vitious è svenuto, e loro entrano ad aiutarlo.',
    },
  },
  // petunia-dursley
  petuniaDumbledoreScolds6: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard who tells her off', it: 'Mago che la rimprovera' },
    summary: {
      en: 'Dumbledore comes to her house, and says that she and Vernon have been cruel to Harry. Petunia blushes, and says nothing.',
      it: 'Silente va a casa sua, e dice che lei e Vernon sono stati crudeli con Harry. Petunia arrossisce, e non dice niente.',
    },
  },
  petuniaHarryOnceMore6: {
    character: 'harry-potter',
    type: {
      en: 'Nephew who will come back once more',
      it: 'Nipote che tornerà ancora una volta',
    },
    summary: {
      en: 'Dumbledore asks Petunia to take Harry in for one more summer, until he comes of age. After that her house will no longer protect him.',
      it: 'Silente chiede a Petunia di accogliere Harry ancora per un’estate, finché non diventa maggiorenne. Dopo la sua casa non lo proteggerà più.',
    },
  },
  // vernon-dursley
  vernonDumbledoreVisit6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Guest he cannot send away',
      it: 'Ospite che non riesce a mandare via',
    },
    summary: {
      en: 'Dumbledore comes in politely, and sits down without being asked. Vernon is furious, but he does not dare to throw him out.',
      it: 'Silente entra con gentilezza, e si siede senza essere invitato. Vernon è furioso, ma non osa buttarlo fuori.',
    },
  },
  vernonHarryHouse6: {
    character: 'harry-potter',
    type: {
      en: 'Nephew who inherits a house',
      it: 'Nipote che eredita una casa',
    },
    summary: {
      en: 'Vernon hears that Harry’s godfather is dead and has left him a house. Suddenly he listens with interest.',
      it: 'Vernon sente che il padrino di Harry è morto e gli ha lasciato una casa. All’improvviso ascolta con interesse.',
    },
  },
  vernonKreacherCarpet6: {
    character: 'kreacher',
    type: {
      en: 'Elf who appears on his carpet',
      it: 'Elfo che compare sul suo tappeto',
    },
    summary: {
      en: 'Dumbledore makes Kreacher appear in the living room. The elf screams and stamps his dirty feet, and the Dursleys are horrified.',
      it: 'Silente fa comparire Kreacher in salotto. L’elfo urla e pesta i piedi sporchi, e i Dursley sono inorriditi.',
    },
  },
  // dudley-dursley
  dudleyDumbledorePity6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard who feels sorry for him',
      it: 'Mago che ha pena di lui',
    },
    summary: {
      en: 'Dumbledore says that Vernon and Petunia have done Dudley great harm. Dudley does not understand what he means.',
      it: 'Silente dice che Vernon e Petunia hanno fatto un gran danno a Dudley. Dudley non capisce che cosa intenda.',
    },
  },
  // harry-potter
  harryKreacher6: {
    character: 'kreacher',
    type: { en: 'House-elf he inherits', it: 'Elfo domestico che eredita' },
    summary: {
      en: 'Sirius has left everything to Harry, Kreacher too. Harry does not want him near, and sends him to work in the kitchens at Hogwarts.',
      it: 'Sirius ha lasciato tutto a Harry, anche Kreacher. Harry non lo vuole vicino, e lo manda a lavorare nelle cucine di Hogwarts.',
    },
  },
  harrySlughornReturn6: {
    character: 'horace-slughorn',
    type: {
      en: 'Old teacher he helps to win over',
      it: 'Vecchio insegnante che aiuta a convincere',
    },
    summary: {
      en: 'Dumbledore takes Harry to see Slughorn, who has stopped teaching. Talking to Harry helps him to decide to come back to Hogwarts.',
      it: 'Silente porta Harry da Lumacorno, che non insegna più. Parlare con Harry lo aiuta a decidere di tornare a Hogwarts.',
    },
  },
  harryDracoNose6: {
    character: 'draco-malfoy',
    type: {
      en: 'Rival who breaks his nose',
      it: 'Rivale che gli rompe il naso',
    },
    summary: {
      en: 'Harry hides on the train to listen to Draco. Draco finds him, freezes him with a spell and breaks his nose.',
      it: 'Harry si nasconde sul treno per ascoltare Draco. Draco lo scopre, lo blocca con un incantesimo e gli rompe il naso.',
    },
  },
  harryLunaCool6: {
    character: 'luna-lovegood',
    type: { en: 'Friend he stands up for', it: 'Amica che difende' },
    summary: {
      en: 'On the train a girl says that Harry need not sit with Luna and Neville. He answers coldly that they are his friends.',
      it: 'Sul treno una ragazza dice a Harry che non è costretto a stare con Luna e Neville. Lui risponde freddo che sono suoi amici.',
    },
  },
  harrySnapeDefence6: {
    character: 'severus-snape',
    type: { en: 'Teacher he cannot stand', it: 'Insegnante che non sopporta' },
    summary: {
      en: 'Snape now teaches Defence Against the Dark Arts. In the first lesson Harry answers him back, and gets a detention.',
      it: 'Ora Piton insegna Difesa contro le Arti Oscure. Alla prima lezione Harry gli risponde male, e finisce in punizione.',
    },
  },
  harrySlughornPrize6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who gives him a prize',
      it: 'Insegnante che gli dà un premio',
    },
    summary: {
      en: 'With the notes in an old book Harry makes the best potion of the class. Slughorn rewards him with a little bottle of liquid luck.',
      it: 'Con gli appunti di un vecchio libro Harry prepara la pozione migliore della classe. Lumacorno lo premia con una boccetta di fortuna liquida.',
    },
  },
  harryDumbledoreLessons6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who gives him lessons',
      it: 'Preside che gli dà lezioni',
    },
    summary: {
      en: 'Dumbledore gives Harry private lessons. He shows him memories of Voldemort’s past, so that he can understand his enemy.',
      it: 'Silente dà a Harry lezioni private. Gli mostra ricordi del passato di Voldemort, perché possa capire il suo nemico.',
    },
  },
  harryDracoSuspect6: {
    character: 'draco-malfoy',
    type: { en: 'Rival he suspects', it: 'Rivale che sospetta' },
    summary: {
      en: 'Harry is sure that Draco serves Voldemort, and that he gave Katie the cursed necklace. Ron and Hermione do not believe it.',
      it: 'Harry è sicuro che Draco serva Voldemort, e che abbia dato lui a Katie la collana maledetta. Ron e Hermione non ci credono.',
    },
  },
  harryGinnyJealous6: {
    character: 'ginny-weasley',
    type: {
      en: 'Friend’s sister he falls for',
      it: 'Sorella dell’amico di cui si innamora',
    },
    summary: {
      en: 'Harry finds Ginny kissing Dean, and is wild with jealousy. He understands that he is in love with his best friend’s sister.',
      it: 'Harry sorprende Ginny che bacia Dean, ed è pazzo di gelosia. Capisce di essere innamorato della sorella del suo migliore amico.',
    },
  },
  harryRonLuck6: {
    character: 'ron-weasley',
    type: {
      en: 'Friend he tricks for his own good',
      it: 'Amico che inganna a fin di bene',
    },
    summary: {
      en: 'Harry pretends to put liquid luck in Ron’s drink before the match. Ron believes it, and plays better than ever.',
      it: 'Prima della partita Harry finge di versare fortuna liquida nel bicchiere di Ron. Lui ci crede, e gioca come non mai.',
    },
  },
  harrySnapeVow6: {
    character: 'severus-snape',
    type: {
      en: 'Teacher he overhears',
      it: 'Insegnante che sente parlare di nascosto',
    },
    summary: {
      en: 'Harry hears Snape tell Draco that he has made an Unbreakable Vow to protect him. He trusts Snape less than ever.',
      it: 'Harry sente Piton dire a Draco che ha fatto un Voto Infrangibile per proteggerlo. Si fida di Piton meno che mai.',
    },
  },
  harryLunaParty6: {
    character: 'luna-lovegood',
    type: {
      en: 'Friend he takes to a party',
      it: 'Amica che porta a una festa',
    },
    summary: {
      en: 'Harry may bring a guest to Slughorn’s Christmas party. He asks Luna to come with him as a friend.',
      it: 'Harry può portare un’ospite alla festa di Natale di Lumacorno. Chiede a Luna di andarci con lui, da amica.',
    },
  },
  harryRonBezoar6: {
    character: 'ron-weasley',
    type: {
      en: 'Friend he saves from poison',
      it: 'Amico che salva dal veleno',
    },
    summary: {
      en: 'Ron drinks poisoned mead in Slughorn’s office. Harry pushes a bezoar into his mouth, a stone that works against poison, and saves him.',
      it: 'Ron beve idromele avvelenato nell’ufficio di Lumacorno. Harry gli mette in bocca un bezoar, una pietra contro i veleni, e lo salva.',
    },
  },
  harrySlughornMemory6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who hides a memory',
      it: 'Insegnante che nasconde un ricordo',
    },
    summary: {
      en: 'Slughorn has altered a memory about the young Voldemort. Dumbledore asks Harry to get the true one, but Slughorn avoids him.',
      it: 'Lumacorno ha alterato un ricordo sul giovane Voldemort. Silente chiede a Harry di ottenere quello vero, ma Lumacorno lo evita.',
    },
  },
  harrySlughornGives6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who tells him the truth',
      it: 'Insegnante che gli dice la verità',
    },
    summary: {
      en: 'Harry drinks his liquid luck, and talks to Slughorn about his mother’s courage. Slughorn gives him the true memory at last.',
      it: 'Harry beve la fortuna liquida, e parla a Lumacorno del coraggio di sua madre. Alla fine Lumacorno gli consegna il ricordo vero.',
    },
  },
  harryDumbledoreHorcruxes6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who explains the Horcruxes',
      it: 'Preside che gli spiega gli Horcrux',
    },
    summary: {
      en: 'Voldemort has hidden parts of his soul in objects called Horcruxes. Dumbledore tells Harry, and promises to take him along to find the next one.',
      it: 'Voldemort ha nascosto parti della sua anima in oggetti detti Horcrux. Silente lo spiega a Harry, e promette di portarlo a cercare il prossimo.',
    },
  },
  harryDracoDuel6: {
    character: 'draco-malfoy',
    type: { en: 'Rival he nearly kills', it: 'Rivale che quasi uccide' },
    summary: {
      en: 'Harry and Draco fight in a bathroom. Harry tries a spell from his old book without knowing what it does, and Draco falls covered in blood.',
      it: 'Harry e Draco si battono in un bagno. Harry prova un incantesimo del vecchio libro senza conoscerne l’effetto, e Draco cade coperto di sangue.',
    },
  },
  harryGinnyKiss6: {
    character: 'ginny-weasley',
    type: { en: 'Girl he kisses at last', it: 'Ragazza che finalmente bacia' },
    summary: {
      en: 'For months Harry is in love with Ginny, who goes out with Dean. In spring the two of them kiss at last.',
      it: 'Per mesi Harry è innamorato di Ginny, che sta con Dean. In primavera i due finalmente si baciano.',
    },
  },
  harrySnapeProphecy6: {
    character: 'severus-snape',
    type: {
      en: 'Man who told Voldemort the prophecy',
      it: 'Uomo che riferì la profezia a Voldemort',
    },
    summary: {
      en: 'Harry learns that it was Snape who told Voldemort about the prophecy. Because of it Voldemort killed his parents.',
      it: 'Harry scopre che fu Piton a riferire la profezia a Voldemort. Per questo Voldemort uccise i suoi genitori.',
    },
  },
  harryDumbledoreDeath6: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster he sees die', it: 'Preside che vede morire' },
    summary: {
      en: 'Harry goes to a cave with Dumbledore, to look for a Horcrux. When they are back at Hogwarts, he sees him killed before his eyes.',
      it: 'Harry va con Silente in una caverna, a cercare un Horcrux. Tornati a Hogwarts, lo vede uccidere davanti ai suoi occhi.',
    },
  },
  harrySnapeKills6: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who kills Dumbledore',
      it: 'Insegnante che uccide Silente',
    },
    summary: {
      en: 'Dumbledore has always told Harry that he trusts Snape. At the top of the tower Harry sees Snape kill him.',
      it: 'Silente ha sempre detto a Harry di fidarsi di Piton. In cima alla torre Harry vede Piton ucciderlo.',
    },
  },
  harryDracoTower6: {
    character: 'draco-malfoy',
    type: {
      en: 'Rival who cannot kill',
      it: 'Rivale che non riesce a uccidere',
    },
    summary: {
      en: 'From his hiding place Harry hears Draco say that he has to kill Dumbledore. He also sees that Draco cannot do it.',
      it: 'Dal suo nascondiglio Harry sente Draco dire che deve uccidere Silente. Vede anche che Draco non ci riesce.',
    },
  },
  harrySnapePrince6: {
    character: 'severus-snape',
    type: {
      en: 'Man he runs after in a rage',
      it: 'Uomo che insegue pieno di rabbia',
    },
    summary: {
      en: 'Snape kills Dumbledore, and Harry runs after him. Snape tells him that he is the Half-Blood Prince, whose book Harry has used.',
      it: 'Piton uccide Silente, e Harry lo insegue. Piton gli dice di essere il Principe Mezzosangue, di cui Harry ha usato il libro.',
    },
  },
  harryGinnyEnds6: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl he leaves to protect her',
      it: 'Ragazza che lascia per proteggerla',
    },
    summary: {
      en: 'Harry and Ginny have a few happy weeks together. At Dumbledore’s funeral he ends it, so that Voldemort will not use her against him.',
      it: 'Harry e Ginny passano insieme qualche settimana felice. Al funerale di Silente lui la lascia, perché Voldemort non la usi contro di lui.',
    },
  },
  harryRonSearch6: {
    character: 'ron-weasley',
    type: { en: 'Friend who will go with him', it: 'Amico che andrà con lui' },
    summary: {
      en: 'Harry does not want to come back to Hogwarts. He is going to look for the Horcruxes, and Ron will go with him.',
      it: 'Harry non vuole tornare a Hogwarts. Andrà a cercare gli Horcrux, e Ron andrà con lui.',
    },
  },
  harryHermioneSearch6: {
    character: 'hermione-granger',
    type: {
      en: 'Friend who will not let him go alone',
      it: 'Amica che non lo lascia andare da solo',
    },
    summary: {
      en: 'Harry wants to look for the Horcruxes by himself. Hermione tells him that she and Ron are coming too.',
      it: 'Harry vuole cercare gli Horcrux da solo. Hermione gli dice che verranno anche lei e Ron.',
    },
  },
  // ron-weasley
  ronMcLaggenTrial6: {
    character: 'cormac-mclaggen',
    type: {
      en: 'Rival for the place of Keeper',
      it: 'Rivale per il posto di Portiere',
    },
    summary: {
      en: 'Cormac and Ron both want to be Gryffindor’s Keeper. Ron does better at the trials, and gets the place.',
      it: 'Cormac e Ron vogliono tutti e due fare il Portiere di Grifondoro. Ai provini Ron fa meglio, e il posto è suo.',
    },
  },
  ronLavenderStart6: {
    character: 'lavender-brown',
    type: { en: 'Girl he goes out with', it: 'Ragazza con cui si mette' },
    summary: {
      en: 'After the match against Slytherin Ron kisses Lavender in front of everyone. From then on they are always together.',
      it: 'Dopo la partita contro Serpeverde Ron bacia Lavanda davanti a tutti. Da allora sono sempre insieme.',
    },
  },
  ronHermioneBirds6: {
    character: 'hermione-granger',
    type: {
      en: 'Friend who sends birds at him',
      it: 'Amica che gli lancia contro degli uccelli',
    },
    summary: {
      en: 'When Ron goes off with Lavender, Hermione sends a flock of birds to attack him. The two stop speaking to each other.',
      it: 'Quando Ron si mette con Lavanda, Hermione gli scaglia contro uno stormo di uccelli. I due smettono di parlarsi.',
    },
  },
  ronGinnyRow6: {
    character: 'ginny-weasley',
    type: { en: 'Sister he has a row with', it: 'Sorella con cui litiga' },
    summary: {
      en: 'Ron finds Ginny kissing Dean, and loses his temper. She says he is only cross because he has never kissed anyone.',
      it: 'Ron trova Ginny che bacia Dean, e perde la testa. Lei gli dice che se la prende solo perché non ha mai baciato nessuno.',
    },
  },
  ronHarryLuck6: {
    character: 'harry-potter',
    type: {
      en: 'Captain who gives him confidence',
      it: 'Capitano che gli dà fiducia',
    },
    summary: {
      en: 'Ron thinks that Harry has put liquid luck in his drink, and saves every ball. Harry had only pretended.',
      it: 'Ron crede che Harry gli abbia messo fortuna liquida nel bicchiere, e para ogni tiro. Harry aveva solo fatto finta.',
    },
  },
  ronHarryBezoar6: {
    character: 'harry-potter',
    type: {
      en: 'Friend who saves his life',
      it: 'Amico che gli salva la vita',
    },
    summary: {
      en: 'Ron drinks poisoned mead, and falls to the floor. Harry thinks fast, and saves him with a bezoar, a stone that works against poison.',
      it: 'Ron beve idromele avvelenato, e crolla a terra. Harry ha la prontezza di salvarlo con un bezoar, una pietra contro i veleni.',
    },
  },
  ronRomildaPotion6: {
    character: 'romilda-vane',
    type: {
      en: 'Girl he loves by mistake',
      it: 'Ragazza di cui si innamora per sbaglio',
    },
    summary: {
      en: 'Ron eats chocolates that Romilda had meant for Harry. There is a love potion in them, and he can think of nobody but her.',
      it: 'Ron mangia dei cioccolatini che Romilda aveva destinato a Harry. Contengono un filtro d’amore, e lui non pensa che a lei.',
    },
  },
  ronHermioneMakeUp6: {
    character: 'hermione-granger',
    type: { en: 'Friend he makes up with', it: 'Amica con cui fa pace' },
    summary: {
      en: 'Ron and Hermione do not speak for weeks. When he is poisoned she comes to his bedside, and they are friends again.',
      it: 'Ron e Hermione non si parlano per settimane. Quando lui viene avvelenato lei corre al suo letto, e tornano amici.',
    },
  },
  ronLavenderEnd6: {
    character: 'lavender-brown',
    type: {
      en: 'Girlfriend he grows tired of',
      it: 'Fidanzata di cui si stanca',
    },
    summary: {
      en: 'Ron goes out with Lavender for a few months. Her attentions become too much for him, and then it is over.',
      it: 'Ron sta con Lavanda per qualche mese. Le sue attenzioni diventano troppe per lui, e poi tra loro finisce.',
    },
  },
  ronBillHurt6: {
    character: 'bill-weasley',
    type: { en: 'Brother who is badly hurt', it: 'Fratello ferito gravemente' },
    summary: {
      en: 'Death Eaters come into Hogwarts, and Bill Weasley fights them. Greyback attacks him, and his face will be scarred for ever.',
      it: 'I Mangiamorte entrano a Hogwarts, e Bill Weasley li combatte. Greyback lo attacca, e il suo viso resterà sfregiato per sempre.',
    },
  },
  ronDracoDark6: {
    character: 'draco-malfoy',
    type: { en: 'Student who gets past him', it: 'Studente che gli sfugge' },
    summary: {
      en: 'Ron keeps watch outside the Room of Requirement. Draco fills the corridor with magic darkness, and leads the Death Eaters past him.',
      it: 'Ron sorveglia la Stanza delle Necessità. Draco riempie il corridoio di un buio magico, e fa passare i Mangiamorte.',
    },
  },
  ronHarrySearch6: {
    character: 'harry-potter',
    type: { en: 'Friend he will go with', it: 'Amico che seguirà' },
    summary: {
      en: 'Harry has to find the Horcruxes, and will not go back to Hogwarts. Ron will go with him.',
      it: 'Harry deve trovare gli Horcrux, e non tornerà a Hogwarts. Ron andrà con lui.',
    },
  },
  // hermione-granger
  hermioneHarryBook6: {
    character: 'harry-potter',
    type: {
      en: 'Friend whose book she distrusts',
      it: 'Amico del cui libro non si fida',
    },
    summary: {
      en: 'Harry becomes the best at Potions, thanks to notes written in an old book. Hermione does not trust the book or its unknown owner.',
      it: 'Harry diventa il migliore in Pozioni grazie agli appunti di un vecchio libro. Hermione non si fida del libro né del suo ignoto proprietario.',
    },
  },
  hermioneSlughorn6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who takes her into his club',
      it: 'Insegnante che la accoglie nel suo club',
    },
    summary: {
      en: 'Slughorn has a club for the students he likes best. He invites Hermione, who is clever and has Muggle parents.',
      it: 'Lumacorno ha un club per gli studenti che preferisce. Invita anche Hermione, che è bravissima e ha genitori Babbani.',
    },
  },
  hermioneMcLaggenSpell6: {
    character: 'cormac-mclaggen',
    type: {
      en: 'Player she confuses with a spell',
      it: 'Giocatore che confonde con un incantesimo',
    },
    summary: {
      en: 'Cormac is trying out for Keeper against Ron. Hermione secretly puts a spell on him, and he misses a ball.',
      it: 'Cormac si gioca con Ron il posto di Portiere. Hermione gli fa di nascosto un incantesimo, e lui manca un tiro.',
    },
  },
  hermioneRonBirds6: {
    character: 'ron-weasley',
    type: {
      en: 'Friend who breaks her heart',
      it: 'Amico che le spezza il cuore',
    },
    summary: {
      en: 'Hermione had asked Ron to Slughorn’s party. Then she sees him kiss Lavender, and sends a flock of birds to attack him.',
      it: 'Hermione aveva invitato Ron alla festa di Lumacorno. Poi lo vede baciare Lavanda, e gli scaglia contro uno stormo di uccelli.',
    },
  },
  hermioneLavenderJealous6: {
    character: 'lavender-brown',
    type: {
      en: 'Girl who goes out with Ron',
      it: 'Ragazza che si mette con Ron',
    },
    summary: {
      en: 'Lavender and Ron kiss in front of everyone. Hermione cannot bear to look at them.',
      it: 'Lavanda e Ron si baciano davanti a tutti. Hermione non sopporta di guardarli.',
    },
  },
  hermioneMcLaggenParty6: {
    character: 'cormac-mclaggen',
    type: { en: 'Guest she runs away from', it: 'Invitato da cui scappa' },
    summary: {
      en: 'To annoy Ron, Hermione goes to Slughorn’s Christmas party with Cormac. She spends the evening hiding from him.',
      it: 'Per far dispetto a Ron, Hermione va alla festa di Natale di Lumacorno con Cormac. Passa la serata a nascondersi da lui.',
    },
  },
  hermioneLunaComfort6: {
    character: 'luna-lovegood',
    type: { en: 'Girl who comforts her', it: 'Ragazza che la consola' },
    summary: {
      en: 'Ron makes fun of Hermione in class, and she runs away in tears. Luna finds her and comforts her.',
      it: 'Ron prende in giro Hermione in classe, e lei scappa in lacrime. Luna la trova e la consola.',
    },
  },
  hermioneRonMakeUp6: {
    character: 'ron-weasley',
    type: { en: 'Friend she forgives', it: 'Amico che perdona' },
    summary: {
      en: 'Hermione is not speaking to Ron because of Lavender. When he is poisoned she comes to his bedside, and they make up.',
      it: 'Hermione non parla più con Ron per colpa di Lavanda. Quando lui viene avvelenato corre al suo letto, e fanno pace.',
    },
  },
  hermioneLavenderEnd6: {
    character: 'lavender-brown',
    type: { en: 'Girl who is jealous of her', it: 'Ragazza gelosa di lei' },
    summary: {
      en: 'Lavender goes out with Ron, and does not like to see Hermione near him. In the end she loses him.',
      it: 'Lavanda sta con Ron, e non sopporta di vedergli vicino Hermione. Alla fine lo perde.',
    },
  },
  hermioneSnapeTricked6: {
    character: 'severus-snape',
    type: { en: 'Teacher who deceives her', it: 'Insegnante che la inganna' },
    summary: {
      en: 'Hermione keeps watch outside Snape’s office. He sends her in to help Flitwick, and runs to the tower where he kills Dumbledore.',
      it: 'Hermione sorveglia l’ufficio di Piton. Lui la manda a soccorrere Vitious, e corre alla torre dove uccide Silente.',
    },
  },
  hermioneLunaWatch6: {
    character: 'luna-lovegood',
    type: {
      en: 'Friend who keeps watch with her',
      it: 'Amica che fa la guardia con lei',
    },
    summary: {
      en: 'On the night of the Death Eaters’ attack Hermione and Luna watch Snape’s office together. Luna is one of the few who answered the call to help.',
      it: 'La notte dell’attacco dei Mangiamorte Hermione e Luna sorvegliano insieme l’ufficio di Piton. Luna è tra i pochi che hanno risposto alla chiamata.',
    },
  },
  hermioneHarrySearch6: {
    character: 'harry-potter',
    type: {
      en: 'Friend she will not leave alone',
      it: 'Amico che non lascia solo',
    },
    summary: {
      en: 'Harry means to look for the Horcruxes by himself. Hermione tells him that she and Ron will go with him.',
      it: 'Harry pensa di cercare gli Horcrux da solo. Hermione gli dice che lei e Ron andranno con lui.',
    },
  },
  // ginny-weasley
  ginnyFleurPhlegm6: {
    character: 'fleur-delacour',
    type: {
      en: 'Brother’s fiancée she cannot stand',
      it: 'Futura cognata che non sopporta',
    },
    summary: {
      en: 'Fleur is going to marry Bill Weasley, and spends the summer at the Burrow. Ginny cannot stand her, and gives her a rude nickname.',
      it: 'Fleur sposerà Bill Weasley, e passa l’estate alla Tana. Ginny non la sopporta, e le affibbia un brutto soprannome.',
    },
  },
  ginnySlughornHex6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher impressed by her hex',
      it: 'Insegnante colpito dalla sua fattura',
    },
    summary: {
      en: 'Ginny puts a hex on a boy on the train, and Slughorn sees it. Instead of punishing her, he invites her to lunch.',
      it: 'Sul treno Ginny fa una fattura a un ragazzo, e Lumacorno la vede. Invece di punirla, la invita a pranzo.',
    },
  },
  ginnyZachariasHex6: {
    character: 'zacharias-smith',
    type: { en: 'Boy she puts a hex on', it: 'Ragazzo a cui fa una fattura' },
    summary: {
      en: 'Zacharias keeps asking Ginny what happened at the Ministry. She loses patience, and uses her Bat-Bogey Hex on him.',
      it: 'Zacharias continua a chiedere a Ginny che cosa è successo al Ministero. Lei perde la pazienza, e gli fa la Fattura Orcovolante.',
    },
  },
  ginnyDeanTogether6: {
    character: 'dean-thomas',
    type: { en: 'Boyfriend', it: 'Fidanzato' },
    summary: {
      en: 'Ginny and Dean are going out together. On the train to Hogwarts she goes to sit with him.',
      it: 'Ginny e Dean stanno insieme. Sul treno per Hogwarts lei va a sedersi con lui.',
    },
  },
  ginnyArnold6: {
    character: 'arnold',
    type: { en: 'Her new pet', it: 'Il suo nuovo animaletto' },
    summary: {
      en: 'Ginny buys Arnold, a little purple ball of fur, in her brothers’ joke shop. He travels to Hogwarts with her.',
      it: 'Ginny compra Arnold, una pallina di pelo viola, nel negozio di scherzi dei fratelli. Lui va a Hogwarts con lei.',
    },
  },
  ginnyRonRow6: {
    character: 'ron-weasley',
    type: {
      en: 'Brother who spies on her kisses',
      it: 'Fratello che si impiccia dei suoi baci',
    },
    summary: {
      en: 'Ron finds Ginny kissing Dean, and shouts at her. She answers that he only minds because he has never kissed anyone himself.',
      it: 'Ron trova Ginny che bacia Dean, e le fa una scenata. Lei risponde che se la prende solo perché non ha mai baciato nessuno.',
    },
  },
  ginnyZachariasCrash6: {
    character: 'zacharias-smith',
    type: {
      en: 'Commentator she crashes into',
      it: 'Commentatore che travolge',
    },
    summary: {
      en: 'Zacharias speaks badly of her team all through the match. At the end Ginny flies straight into him, and says that she forgot to brake.',
      it: 'Zacharias parla male della sua squadra per tutta la partita. Alla fine Ginny gli vola addosso, e dice che si è scordata di frenare.',
    },
  },
  ginnyHarryKiss6: {
    character: 'harry-potter',
    type: { en: 'Boy she kisses at last', it: 'Ragazzo che finalmente bacia' },
    summary: {
      en: 'Ginny has liked Harry since she was a little girl. In her fifth year they kiss at last.',
      it: 'A Ginny Harry piace da quando era bambina. Al quinto anno finalmente si baciano.',
    },
  },
  ginnyDeanBefore6: {
    character: 'dean-thomas',
    type: {
      en: 'Boy she goes out with before Harry',
      it: 'Ragazzo con cui sta prima di Harry',
    },
    summary: {
      en: 'At the start of the year Ginny goes out with Dean. By the spring it is Harry that she kisses.',
      it: 'All’inizio dell’anno Ginny sta con Dean. In primavera è Harry che bacia.',
    },
  },
  ginnySlughornClub6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who takes her into his club',
      it: 'Insegnante che la accoglie nel suo club',
    },
    summary: {
      en: 'Slughorn collects students who stand out, and invites them to his dinners. Ginny is one of them.',
      it: 'Lumacorno colleziona studenti che si distinguono, e li invita alle sue cene. Ginny è una di loro.',
    },
  },
  ginnyHarryEnds6: {
    character: 'harry-potter',
    type: {
      en: 'Boy who leaves her to protect her',
      it: 'Ragazzo che la lascia per proteggerla',
    },
    summary: {
      en: 'At Dumbledore’s funeral Harry tells Ginny that they must part, because Voldemort would use her. She says she never gave up on him.',
      it: 'Al funerale di Silente Harry dice a Ginny che devono lasciarsi, perché Voldemort la userebbe. Lei gli dice di non aver mai smesso di sperare in lui.',
    },
  },
  ginnyDeanEnd6: {
    character: 'dean-thomas',
    type: { en: 'Boyfriend she leaves', it: 'Fidanzato che lascia' },
    summary: {
      en: 'Dean keeps helping Ginny when she does not need it. In spring they quarrel once too often, and she breaks up with him.',
      it: 'Dean continua ad aiutare Ginny quando non ce n’è bisogno. In primavera litigano una volta di troppo, e lei lo lascia.',
    },
  },
  ginnyHermioneAdvice6: {
    character: 'hermione-granger',
    type: {
      en: 'Friend whose advice works',
      it: 'Amica che le dà il consiglio giusto',
    },
    summary: {
      en: 'Hermione had told Ginny to go out with other boys and be herself. That is how Harry came to notice her.',
      it: 'Hermione aveva consigliato a Ginny di uscire con altri ragazzi e di essere sé stessa. È così che Harry si è accorto di lei.',
    },
  },
  // neville-longbottom
  nevilleSlughornOut6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who does not pick him',
      it: 'Insegnante che non lo sceglie',
    },
    summary: {
      en: 'Slughorn looks for students with talent or famous families, and wants them in his club. He does not choose Neville.',
      it: 'Lumacorno cerca studenti di talento o di famiglia famosa, e li vuole nel suo club. Neville non viene scelto.',
    },
  },
  nevilleMcgonagall6: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who believes in him',
      it: 'Insegnante che crede in lui',
    },
    summary: {
      en: 'Neville cannot go on with Transfiguration. McGonagall tells him to take Charms, and that his grandmother should be proud of him as he is.',
      it: 'Neville non può continuare Trasfigurazione. La McGranitt gli consiglia Incantesimi, e dice che sua nonna deve essere fiera di lui così com’è.',
    },
  },
  nevilleGrandmother6: {
    character: 'nevilles-grandmother',
    type: {
      en: 'Grandmother he wants to please',
      it: 'Nonna che vuole accontentare',
    },
    summary: {
      en: 'Neville asks to go on with Transfiguration only because his grandmother wants it. Herbology is what he is really good at.',
      it: 'Neville chiede di continuare Trasfigurazione solo perché lo vuole sua nonna. La materia in cui è davvero bravo è Erbologia.',
    },
  },
  nevilleDracoDark6: {
    character: 'draco-malfoy',
    type: {
      en: 'Student he is waiting for',
      it: 'Studente che aspetta al varco',
    },
    summary: {
      en: 'Neville guards the Room of Requirement with Ron and Ginny. Draco slips past them in the dark, and Neville is hurt in the fight that follows.',
      it: 'Neville sorveglia la Stanza delle Necessità con Ron e Ginny. Draco sfugge loro nel buio, e Neville resta ferito nella battaglia.',
    },
  },
  nevilleLunaCoins6: {
    character: 'luna-lovegood',
    type: {
      en: 'Friend who answers the call too',
      it: 'Amica che risponde alla chiamata',
    },
    summary: {
      en: 'Harry’s old group is called with its magic coins. Apart from Harry’s closest friends, only Neville and Luna come to fight.',
      it: 'Il vecchio gruppo di Harry viene chiamato con le monete magiche. Oltre agli amici più stretti di Harry, vengono a combattere solo Neville e Luna.',
    },
  },
  // draco-malfoy
  dracoNarcissaFear6: {
    character: 'narcissa-malfoy',
    type: {
      en: 'Mother who is afraid for him',
      it: 'Madre che ha paura per lui',
    },
    summary: {
      en: 'Narcissa is sure that Draco is in danger. She goes to Snape in tears, and begs him to help her son.',
      it: 'Narcissa è sicura che Draco sia in pericolo. Va da Piton in lacrime, e lo supplica di aiutare suo figlio.',
    },
  },
  dracoSnapeVow6: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who swears to protect him',
      it: 'Insegnante che giura di proteggerlo',
    },
    summary: {
      en: 'Snape makes an Unbreakable Vow to Narcissa. He promises to watch over Draco and keep him from harm.',
      it: 'Piton fa a Narcissa un Voto Infrangibile. Promette di vegliare su Draco e di proteggerlo da ogni male.',
    },
  },
  dracoVoldemortTask6: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who gives him a task',
      it: 'Padrone che gli affida un compito',
    },
    summary: {
      en: 'Voldemort is angry with Lucius, and has given a secret task to his son. Draco is only sixteen.',
      it: 'Voldemort è in collera con Lucius, e ha affidato a suo figlio un compito segreto. Draco ha solo sedici anni.',
    },
  },
  dracoBorgin6: {
    character: 'mr-borgin',
    type: { en: 'Shopkeeper he threatens', it: 'Negoziante che minaccia' },
    summary: {
      en: 'Draco goes to Borgin’s shop without his mother. He wants to know how to mend something, and threatens him to make him help.',
      it: 'Draco va nel negozio di Sinister senza sua madre. Vuole sapere come riparare un oggetto, e lo minaccia per farsi aiutare.',
    },
  },
  dracoHarryNose6: {
    character: 'harry-potter',
    type: {
      en: 'Rival he catches listening',
      it: 'Rivale che sorprende ad ascoltare',
    },
    summary: {
      en: 'Harry hides in Draco’s carriage to listen to him. Draco freezes him with a spell, and breaks his nose to avenge his father.',
      it: 'Harry si nasconde nella carrozza di Draco per ascoltarlo. Draco lo blocca con un incantesimo, e gli rompe il naso per vendicare suo padre.',
    },
  },
  dracoPansyTrain6: {
    character: 'pansy-parkinson',
    type: { en: 'Girl who admires him', it: 'Ragazza che lo ammira' },
    summary: {
      en: 'On the train Draco lies with his head in Pansy’s lap. He boasts that he may have more important things to do than school.',
      it: 'Sul treno Draco sta con la testa in grembo a Pansy. Si vanta di avere forse cose più importanti da fare della scuola.',
    },
  },
  dracoSnapeRefuses6: {
    character: 'severus-snape',
    type: {
      en: 'Teacher whose help he refuses',
      it: 'Insegnante di cui rifiuta l’aiuto',
    },
    summary: {
      en: 'Snape tells Draco about the Unbreakable Vow, and offers to help him. Draco wants to do his task alone.',
      it: 'Piton dice a Draco del Voto Infrangibile, e si offre di aiutarlo. Draco vuole portare a termine il suo compito da solo.',
    },
  },
  dracoCrabbeGuard6: {
    character: 'crabbe',
    type: { en: 'Friend he puts on guard', it: 'Amico che mette di guardia' },
    summary: {
      en: 'Draco spends hours in a secret room. He makes Crabbe and Goyle stand guard outside, disguised as girls, and will not tell them why.',
      it: 'Draco passa ore in una stanza segreta. Mette di guardia Tiger e Goyle, trasformati in ragazze, e non dice loro perché.',
    },
  },
  dracoHarryDuel6: {
    character: 'harry-potter',
    type: {
      en: 'Rival who wounds him badly',
      it: 'Rivale che lo ferisce gravemente',
    },
    summary: {
      en: 'Harry follows Draco into a bathroom, and the two fight. Harry uses a spell that he does not know, and Draco nearly dies.',
      it: 'Harry segue Draco in un bagno, e i due si battono. Harry usa un incantesimo che non conosce, e Draco rischia di morire.',
    },
  },
  dracoMyrtle6: {
    character: 'moaning-myrtle',
    type: { en: 'Ghost he cries with', it: 'Fantasma con cui si sfoga' },
    summary: {
      en: 'Draco is afraid of failing, and has nobody to talk to. He goes to a bathroom to cry, and Myrtle listens to him.',
      it: 'Draco ha paura di fallire, e non ha nessuno con cui parlare. Va a piangere in un bagno, e Mirtilla lo ascolta.',
    },
  },
  dracoSnapeHeals6: {
    character: 'severus-snape',
    type: { en: 'Teacher who heals him', it: 'Insegnante che lo guarisce' },
    summary: {
      en: 'Draco is lying in his own blood after the fight with Harry. Snape comes in and closes his wounds.',
      it: 'Dopo la lotta con Harry Draco è a terra nel suo sangue. Arriva Piton, e gli richiude le ferite.',
    },
  },
  dracoDumbledoreCannot6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he cannot kill',
      it: 'Preside che non riesce a uccidere',
    },
    summary: {
      en: 'Draco lets the Death Eaters into Hogwarts, and disarms Dumbledore. He is supposed to kill him, but he lowers his wand.',
      it: 'Draco fa entrare i Mangiamorte a Hogwarts, e disarma Silente. Dovrebbe ucciderlo, ma abbassa la bacchetta.',
    },
  },
  dracoVoldemortKill6: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who orders him to kill',
      it: 'Padrone che gli ordina di uccidere',
    },
    summary: {
      en: 'Voldemort has ordered Draco to kill Dumbledore, and threatens him with death if he fails. Draco lives in fear all year.',
      it: 'Voldemort ha ordinato a Draco di uccidere Silente, e lo minaccia di morte se fallisce. Draco vive nella paura per tutto l’anno.',
    },
  },
  dracoKatieNecklace6: {
    character: 'katie-bell',
    type: {
      en: 'Girl he nearly kills by mistake',
      it: 'Ragazza che quasi uccide per errore',
    },
    summary: {
      en: 'Draco sends Dumbledore a cursed necklace, and Katie is made to carry it. She touches it, and nearly dies.',
      it: 'Draco manda a Silente una collana maledetta, e Katie è costretta a portarla. Lei la tocca, e rischia di morire.',
    },
  },
  dracoRosmerta6: {
    character: 'madam-rosmerta',
    type: {
      en: 'Woman he forces to obey him',
      it: 'Donna che costringe a ubbidirgli',
    },
    summary: {
      en: 'Draco puts Rosmerta under the Imperius Curse. She gives Katie the necklace for him, and sends the poisoned mead.',
      it: 'Draco sottopone Rosmerta alla Maledizione Imperius. Lei dà per lui la collana a Katie, e manda l’idromele avvelenato.',
    },
  },
  dracoSnapeAway6: {
    character: 'severus-snape',
    type: { en: 'Man who takes him away', it: 'Uomo che lo porta via' },
    summary: {
      en: 'Draco cannot kill Dumbledore, and Snape does it in his place. Then Snape leads him away from Hogwarts.',
      it: 'Draco non riesce a uccidere Silente, e Piton lo fa al posto suo. Poi Piton lo porta via da Hogwarts.',
    },
  },
  // crabbe
  crabbeDracoGuard6: {
    character: 'draco-malfoy',
    type: {
      en: 'Friend whose orders he is tired of',
      it: 'Amico dei cui ordini è stufo',
    },
    summary: {
      en: 'Draco makes Crabbe stand guard outside a secret room, disguised as a girl. He will not say what it is for, and Crabbe argues with him.',
      it: 'Draco mette Tiger di guardia davanti a una stanza segreta, trasformato in ragazza. Non gli dice a che cosa serve, e Tiger protesta.',
    },
  },
  crabbeGoyleGuard6: {
    character: 'goyle',
    type: {
      en: 'Companion on guard with him',
      it: 'Compagno che fa la guardia con lui',
    },
    summary: {
      en: 'Crabbe and Goyle take Polyjuice Potion to look like girls. In that shape they keep watch for Draco.',
      it: 'Tiger e Goyle prendono la Pozione Polisucco per sembrare due ragazze. Con quell’aspetto fanno la guardia per Draco.',
    },
  },
  crabbeSnapeExam6: {
    character: 'severus-snape',
    type: { en: 'Teacher who punishes him', it: 'Insegnante che lo punisce' },
    summary: {
      en: 'Crabbe has failed his exam in Defence Against the Dark Arts, and has to take it again. Snape gives him detention for his poor work.',
      it: 'Tiger è stato bocciato all’esame di Difesa contro le Arti Oscure, e deve ripeterlo. Piton lo mette in punizione perché lavora male.',
    },
  },
  crabbeDracoGone6: {
    character: 'draco-malfoy',
    type: {
      en: 'Friend who leaves without him',
      it: 'Amico che se ne va senza di lui',
    },
    summary: {
      en: 'Draco runs away from Hogwarts with Snape. Crabbe stays behind with Goyle, and looks lonely without him.',
      it: 'Draco fugge da Hogwarts con Piton. Tiger resta lì con Goyle, e senza di lui ha l’aria sperduta.',
    },
  },
  crabbeDracoFlees6: {
    character: 'draco-malfoy',
    type: { en: 'Friend who runs away', it: 'Amico che fugge' },
    summary: {
      en: 'For years Crabbe has followed Draco everywhere. Now Draco has run away from Hogwarts with Snape.',
      it: 'Per anni Tiger ha seguito Draco dappertutto. Ora Draco è fuggito da Hogwarts con Piton.',
    },
  },
  crabbeGoyleSide6: {
    character: 'goyle',
    type: { en: 'Companion through the years', it: 'Compagno di tanti anni' },
    summary: {
      en: 'Crabbe and Goyle have always gone around with Draco. Now he has fled without them.',
      it: 'Tiger e Goyle sono sempre andati in giro con Draco. Ora lui è fuggito senza di loro.',
    },
  },
  // goyle
  goyleDracoGuard6: {
    character: 'draco-malfoy',
    type: {
      en: 'Friend he stands guard for',
      it: 'Amico per cui fa la guardia',
    },
    summary: {
      en: 'Draco has Goyle keep watch outside a secret room, disguised as a little girl. Goyle must drop something if anybody comes.',
      it: 'Draco fa sorvegliare a Goyle una stanza segreta, trasformato in una bambina. Se arriva qualcuno, Goyle deve far cadere qualcosa.',
    },
  },
  goyleHarryScales6: {
    character: 'harry-potter',
    type: { en: 'Boy who scares him away', it: 'Ragazzo che lo fa scappare' },
    summary: {
      en: 'Goyle is on guard, disguised as a girl with a pair of scales. Harry frightens him, and Goyle drops them and runs.',
      it: 'Goyle è di guardia, trasformato in una bambina con una bilancia. Harry lo spaventa, e lui la lascia cadere e scappa.',
    },
  },
  goyleCrabbeGuard6: {
    character: 'crabbe',
    type: {
      en: 'Companion on guard with him',
      it: 'Compagno che fa la guardia con lui',
    },
    summary: {
      en: 'Goyle and Crabbe keep watch for Draco. Polyjuice Potion gives them the look of two girls.',
      it: 'Goyle e Tiger fanno la guardia per Draco. La Pozione Polisucco dà loro l’aspetto di due ragazze.',
    },
  },
  goyleSnapeExam6: {
    character: 'severus-snape',
    type: { en: 'Teacher who punishes him', it: 'Insegnante che lo punisce' },
    summary: {
      en: 'Goyle must take his exam in Defence Against the Dark Arts again. His work is still poor, and Snape puts him in detention.',
      it: 'Goyle deve ripetere l’esame di Difesa contro le Arti Oscure. Lavora ancora male, e Piton lo mette in punizione.',
    },
  },
  goyleDracoGone6: {
    character: 'draco-malfoy',
    type: {
      en: 'Friend who leaves without him',
      it: 'Amico che se ne va senza di lui',
    },
    summary: {
      en: 'Goyle has always followed Draco. Now Draco has fled from Hogwarts, and Goyle looks lonely next to Crabbe.',
      it: 'Goyle ha sempre seguito Draco. Ora Draco è fuggito da Hogwarts, e Goyle ha l’aria sperduta accanto a Tiger.',
    },
  },
  goyleDracoFlees6: {
    character: 'draco-malfoy',
    type: { en: 'Friend who runs away', it: 'Amico che fugge' },
    summary: {
      en: 'For years Goyle has followed Draco everywhere. Now Draco has run away from Hogwarts with Snape.',
      it: 'Per anni Goyle ha seguito Draco dappertutto. Ora Draco è fuggito da Hogwarts con Piton.',
    },
  },
  goyleCrabbeSide6: {
    character: 'crabbe',
    type: { en: 'Companion through the years', it: 'Compagno di tanti anni' },
    summary: {
      en: 'Goyle and Crabbe have always gone around with Draco. Now he has fled without them.',
      it: 'Goyle e Tiger sono sempre andati in giro con Draco. Ora lui è fuggito senza di loro.',
    },
  },
  // peeves
  peevesHarryLuna6: {
    character: 'harry-potter',
    type: { en: 'Student he sings about', it: 'Studente su cui canta' },
    summary: {
      en: 'Peeves hears Harry ask Luna to a party. He flies off through the school, singing that Harry is in love.',
      it: 'Pix sente Harry invitare Luna a una festa. Vola via per la scuola, cantando che Harry è innamorato.',
    },
  },
  peevesLunaParty6: {
    character: 'luna-lovegood',
    type: {
      en: 'Student he makes fun of',
      it: 'Studentessa che prende in giro',
    },
    summary: {
      en: 'Harry invites Luna to a party as a friend. Peeves makes a rude song of it at once.',
      it: 'Harry invita Luna a una festa, da amica. Pix ne fa subito una canzoncina dispettosa.',
    },
  },
  peevesHarryTongue6: {
    character: 'harry-potter',
    type: { en: 'Student who shuts him up', it: 'Studente che lo fa tacere' },
    summary: {
      en: 'Two house-elves fight in the hospital wing, and Peeves eggs them on. Harry uses a spell from his old book, which sticks Peeves’s tongue to the roof of his mouth.',
      it: 'Due elfi domestici si picchiano in infermeria, e Pix li aizza. Harry usa un incantesimo del suo vecchio libro, che gli incolla la lingua al palato.',
    },
  },
  peevesKreacherFight6: {
    character: 'kreacher',
    type: { en: 'House-elf he eggs on', it: 'Elfo domestico che aizza' },
    summary: {
      en: 'Kreacher and Dobby fight because Kreacher has insulted Harry. Peeves throws chalk at them, and begs them to go on.',
      it: 'Kreacher e Dobby si picchiano perché Kreacher ha insultato Harry. Pix lancia loro dei gessetti, e li incita a continuare.',
    },
  },
} satisfies Record<string, Relationship>

export const princeReturningRelationships = {
  'albus-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        links.dumbledoreVernonVisit6,
        phoenixReturning.dumbledoreHarryTruth5,
        phoenixReturning.dumbledoreVoldemortDuel5,
        phoenixReturning.dumbledoreTrelawneyProphecy5,
        phoenixReturning.dumbledoreFirenzePost5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [
        links.dumbledoreSlughornReturn6,
        links.dumbledoreVernonVisit6,
        phoenixReturning.dumbledoreHarryTruth5,
        phoenixReturning.dumbledoreVoldemortDuel5,
        phoenixReturning.dumbledoreTrelawneyProphecy5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.dumbledoreHarryMemories6,
        links.dumbledoreRiddleOrphan6,
        links.dumbledoreSlughornReturn6,
        links.dumbledoreVernonVisit6,
        phoenixReturning.dumbledoreVoldemortDuel5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.dumbledoreHarryMemories6,
        links.dumbledoreRiddleOrphan6,
        links.dumbledoreMorfinFree6,
        links.dumbledoreSlughornReturn6,
        phoenixReturning.dumbledoreVoldemortDuel5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.dumbledoreSnapeKills6,
        links.dumbledoreHarryCave6,
        links.dumbledoreDracoTower6,
        links.dumbledoreRiddleOrphan6,
        links.dumbledoreSlughornReturn6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.dumbledoreSnapeKills6,
        links.dumbledoreHarryCave6,
        links.dumbledoreDracoTower6,
        links.dumbledoreHagridCarries6,
        links.dumbledoreRiddleOrphan6,
      ],
    },
  ],
  'severus-snape': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      value: [
        links.snapeNarcissaVow6,
        links.snapeBellatrixDoubts6,
        links.snapePeterHouse6,
        phoenixReturning.snapeHarryMemory5,
        gobletReturning.snapeDumbledoreSpy4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.snapeHarryDefence6,
        links.snapeNarcissaVow6,
        links.snapeBellatrixDoubts6,
        links.snapePeterHouse6,
        gobletReturning.snapeDumbledoreSpy4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.snapeDracoHelp6,
        links.snapeNarcissaVow6,
        links.snapeHarryDefence6,
        links.snapeBellatrixDoubts6,
        gobletReturning.snapeDumbledoreSpy4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 157,
      value: [
        links.snapeVoldemortProphecy6,
        links.snapeDracoHelp6,
        links.snapeNarcissaVow6,
        links.snapeHarryDefence6,
        gobletReturning.snapeDumbledoreSpy4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.snapeDumbledoreKills6,
        links.snapeDracoHelp6,
        links.snapeNarcissaVow6,
        links.snapeVoldemortProphecy6,
        links.snapeBellatrixDoubts6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      film: 6,
      value: [
        links.snapeDumbledoreKills6,
        links.snapeHarryPrince6,
        links.snapeDracoTower6,
        links.snapeNarcissaVow6,
        links.snapeBellatrixDoubts6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.snapeDumbledoreKills6,
        links.snapeHarryPrince6,
        links.snapeEileen6,
        links.snapeVoldemortProphecy6,
        links.snapeNarcissaVow6,
      ],
    },
  ],
  'lord-voldemort': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      value: [
        links.voldemortDracoTask6,
        phoenixReturning.voldemortHarryProphecy5,
        phoenixReturning.voldemortDumbledoreDuel5,
        phoenixReturning.voldemortBellatrixFree5,
        phoenixReturning.voldemortLuciusFails5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.voldemortMerope6,
        links.voldemortDracoTask6,
        phoenixReturning.voldemortHarryProphecy5,
        phoenixReturning.voldemortDumbledoreDuel5,
        phoenixReturning.voldemortBellatrixFree5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 155,
      value: [
        links.voldemortHarrySecret6,
        links.voldemortSlughornTeacher6,
        links.voldemortMerope6,
        links.voldemortNaginiSoul6,
        links.voldemortDracoTask6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 157,
      value: [
        links.voldemortHarrySecret6,
        links.voldemortSnapeProphecy6,
        links.voldemortSlughornTeacher6,
        links.voldemortMerope6,
        links.voldemortDracoTask6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.voldemortDumbledoreDead6,
        links.voldemortDracoOrder6,
        links.voldemortHarrySecret6,
        links.voldemortSlughornTeacher6,
        phoenixReturning.voldemortBellatrixFree5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.voldemortDumbledoreDead6,
        links.voldemortHarrySecret6,
        links.voldemortDracoOrder6,
        links.voldemortMerope6,
        links.voldemortSnapeProphecy6,
      ],
    },
  ],
  'ollivander': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      film: 6,
      value: [links.ollivanderHarryEmpty6],
    },
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.ollivanderHarryEmpty6,
        links.ollivanderNevilleWand6,
        gobletReturning.ollivanderCedric4,
        gobletReturning.ollivanderFleur4,
        gobletReturning.ollivanderKrum4,
      ],
    },
  ],
  'percy-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 133,
      value: [
        phoenixReturning.percyArthurQuarrel5,
        phoenixReturning.percyMollyJumper5,
        phoenixReturning.percyRonLetter5,
        phoenixReturning.percyHarryHearing5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.percyScrimgeourVisit6,
        links.percyMollyHug6,
        links.percyFredParsnip6,
        phoenixReturning.percyArthurQuarrel5,
        phoenixReturning.percyRonLetter5,
      ],
    },
  ],
  'fred-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      film: 6,
      value: [
        links.fredRonPays6,
        phoenixReturning.fredGeorgeLeaves5,
        phoenixReturning.fredUmbridgeLeaves5,
        phoenixReturning.fredHarryArmy5,
        phoenixReturning.fredArthurSnake5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.fredRonPays6,
        links.fredHermioneCharm6,
        phoenixReturning.fredHarryShop5,
        phoenixReturning.fredGeorgeLeaves5,
        phoenixReturning.fredUmbridgeLeaves5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.fredPercyParsnip6,
        links.fredRonPays6,
        links.fredArthurVow6,
        phoenixReturning.fredHarryShop5,
        phoenixReturning.fredGeorgeLeaves5,
      ],
    },
  ],
  'george-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      film: 6,
      value: [
        links.georgeRonPays6,
        phoenixReturning.georgeFredLeaves5,
        phoenixReturning.georgeUmbridgeLeaves5,
        phoenixReturning.georgeHarryArmy5,
        phoenixReturning.georgeArthurSnake5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.georgeHarryFree6,
        links.georgeRonPays6,
        phoenixReturning.georgeFredLeaves5,
        phoenixReturning.georgeUmbridgeLeaves5,
        phoenixReturning.georgeDracoFight5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.georgePercyParsnip6,
        links.georgeHarryFree6,
        links.georgeRonPays6,
        phoenixReturning.georgeFredLeaves5,
        phoenixReturning.georgeUmbridgeLeaves5,
      ],
    },
  ],
  'rubeus-hagrid': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.hagridHarryDrops6,
        links.hagridAragogIll6,
        phoenixReturning.hagridGrawpHidden5,
        phoenixReturning.hagridMcgonagallHelps5,
        phoenixReturning.hagridMaximeGiants5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 144,
      value: [
        links.hagridKatieCarries6,
        links.hagridAragogIll6,
        links.hagridHarryDrops6,
        phoenixReturning.hagridGrawpHidden5,
        phoenixReturning.hagridMcgonagallHelps5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 154,
      film: 6,
      value: [
        links.hagridAragogBuries6,
        links.hagridSlughornDrink6,
        links.hagridHarryBurial6,
        links.hagridKatieCarries6,
        phoenixReturning.hagridGrawpHidden5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      value: [
        links.hagridSnapeBelieves6,
        links.hagridAragogBuries6,
        links.hagridSlughornDrink6,
        links.hagridHarryBurial6,
        phoenixReturning.hagridGrawpHidden5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.hagridDumbledoreCarries6,
        links.hagridSnapeBelieves6,
        links.hagridGrawpFuneral6,
        links.hagridMaximeFuneral6,
        links.hagridAragogBuries6,
      ],
    },
  ],
  'minerva-mcgonagall': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.mcgonagallHarryPotions6,
        links.mcgonagallNevillePride6,
        phoenixReturning.mcgonagallUmbridgeArgues5,
        phoenixReturning.mcgonagallHagridStunned5,
        phoenixReturning.mcgonagallTrelawneyComfort5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 144,
      film: 6,
      value: [
        links.mcgonagallDracoDoubt6,
        links.mcgonagallHarryPotions6,
        phoenixReturning.mcgonagallUmbridgeArgues5,
        phoenixReturning.mcgonagallTrelawneyComfort5,
        azkabanReturning.mcgonagallHermioneTurner,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      film: 6,
      value: [
        links.mcgonagallDumbledoreLoss6,
        links.mcgonagallSnapeKills6,
        links.mcgonagallHarryPotions6,
        links.mcgonagallDracoDoubt6,
        phoenixReturning.mcgonagallUmbridgeArgues5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.mcgonagallDumbledoreLoss6,
        links.mcgonagallHarrySilent6,
        links.mcgonagallSnapeKills6,
        links.mcgonagallNevillePride6,
        phoenixReturning.mcgonagallHagridStunned5,
      ],
    },
  ],
  'firenze': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.firenzeTrelawneyShares6,
        phoenixReturning.firenzeDumbledorePost5,
        phoenixReturning.firenzeHagridRescue5,
        phoenixReturning.firenzeUmbridge5,
        phoenixReturning.firenzeParvati5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.firenzeTrelawneyShares6,
        links.firenzeUmbridgeFuneral6,
        phoenixReturning.firenzeHagridRescue5,
        phoenixReturning.firenzeDumbledorePost5,
        first.firenzeHarry,
      ],
    },
  ],
  'filch': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.filchCrabbeHead6,
        phoenixReturning.filchUmbridge5,
        phoenixReturning.filchFredEscapes5,
        phoenixReturning.filchHarryOwlery5,
        second.filchNorrisPetrified,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      film: 6,
      value: [
        links.filchDracoParty6,
        phoenixReturning.filchUmbridge5,
        second.filchHarryBlame,
        second.filchNorrisPetrified,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.filchPinceFuneral6,
        links.filchDracoParty6,
        links.filchCrabbeHead6,
        phoenixReturning.filchUmbridge5,
        second.filchNorrisPetrified,
      ],
    },
  ],
  'flitwick': [
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.flitwickSnapeStuns6,
        links.flitwickMcgonagallSends6,
        links.flitwickHermioneHelps6,
        phoenixReturning.flitwickHarryMice5,
        phoenixReturning.flitwickUmbridgeMeasure5,
      ],
    },
  ],
  'petunia-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        links.petuniaDumbledoreScolds6,
        links.petuniaHarryOnceMore6,
        phoenixReturning.petuniaDudleyIll5,
        phoenixReturning.petuniaDementorsKnows5,
        first.petuniaVernon,
      ],
    },
  ],
  'vernon-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        links.vernonDumbledoreVisit6,
        links.vernonHarryHouse6,
        links.vernonKreacherCarpet6,
        phoenixReturning.vernonPetuniaStops5,
        phoenixReturning.vernonMoodyWarns5,
      ],
    },
  ],
  'dudley-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        phoenixReturning.dudleyHarrySaved5,
        links.dudleyDumbledorePity6,
        phoenixReturning.dudleyDementors5,
        first.dudleyPetunia,
        first.dudleyVernon,
      ],
    },
  ],
  'harry-potter': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        links.harryKreacher6,
        phoenixReturning.harrySiriusLoss5,
        phoenixReturning.harryVoldemortProphecy5,
        phoenixReturning.harryDumbledoreTruth5,
        phoenixReturning.harryNevilleMinistry5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [
        links.harrySlughornReturn6,
        links.harryKreacher6,
        phoenixReturning.harrySiriusLoss5,
        phoenixReturning.harryVoldemortProphecy5,
        phoenixReturning.harryDumbledoreTruth5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.harryDracoNose6,
        links.harryLunaCool6,
        links.harrySlughornReturn6,
        phoenixReturning.harryVoldemortProphecy5,
        phoenixReturning.harryDumbledoreTruth5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.harrySlughornPrize6,
        links.harrySnapeDefence6,
        links.harryDracoNose6,
        links.harryLunaCool6,
        phoenixReturning.harryVoldemortProphecy5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.harryDumbledoreLessons6,
        links.harrySlughornPrize6,
        links.harrySnapeDefence6,
        links.harryDracoNose6,
        phoenixReturning.harryVoldemortProphecy5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.harryGinnyJealous6,
        links.harryDumbledoreLessons6,
        links.harryDracoSuspect6,
        links.harryRonLuck6,
        links.harrySlughornPrize6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.harrySnapeVow6,
        links.harryGinnyJealous6,
        links.harryDracoSuspect6,
        links.harryLunaParty6,
        links.harryDumbledoreLessons6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 150,
      value: [
        links.harryRonBezoar6,
        links.harrySlughornMemory6,
        links.harrySnapeVow6,
        links.harryGinnyJealous6,
        links.harryDracoSuspect6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 155,
      value: [
        links.harryDumbledoreHorcruxes6,
        links.harrySlughornGives6,
        links.harryGinnyJealous6,
        links.harryRonBezoar6,
        links.harryDracoSuspect6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.harryGinnyKiss6,
        links.harryDracoDuel6,
        links.harryDumbledoreHorcruxes6,
        links.harrySlughornGives6,
        links.harryRonBezoar6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 157,
      value: [
        links.harrySnapeProphecy6,
        links.harryGinnyKiss6,
        links.harryDumbledoreHorcruxes6,
        links.harryDracoDuel6,
        links.harryRonBezoar6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.harryDumbledoreDeath6,
        links.harrySnapeKills6,
        links.harryDracoTower6,
        links.harryGinnyKiss6,
        links.harryRonBezoar6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      film: 6,
      value: [
        links.harryDumbledoreDeath6,
        links.harrySnapePrince6,
        links.harryGinnyKiss6,
        links.harryDracoTower6,
        links.harryRonBezoar6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.harryDumbledoreDeath6,
        links.harrySnapePrince6,
        links.harryGinnyEnds6,
        links.harryRonSearch6,
        links.harryHermioneSearch6,
      ],
    },
  ],
  'ron-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.ronMcLaggenTrial6,
        phoenixReturning.ronHarryMinistry5,
        phoenixReturning.ronHermionePrefect5,
        phoenixReturning.ronDracoSongEnd5,
        phoenixReturning.ronPercyLetter5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.ronLavenderStart6,
        links.ronHermioneBirds6,
        links.ronGinnyRow6,
        links.ronHarryLuck6,
        links.ronMcLaggenTrial6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 150,
      value: [
        links.ronHarryBezoar6,
        links.ronRomildaPotion6,
        links.ronLavenderStart6,
        links.ronHermioneBirds6,
        links.ronGinnyRow6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.ronHarryBezoar6,
        links.ronHermioneMakeUp6,
        links.ronRomildaPotion6,
        links.ronLavenderStart6,
        links.ronMcLaggenTrial6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.ronHermioneMakeUp6,
        links.ronLavenderEnd6,
        links.ronHarryBezoar6,
        links.ronRomildaPotion6,
        links.ronMcLaggenTrial6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.ronBillHurt6,
        links.ronDracoDark6,
        links.ronHarryBezoar6,
        links.ronHermioneMakeUp6,
        links.ronLavenderEnd6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      film: 6,
      value: [
        links.ronHarrySearch6,
        links.ronHermioneMakeUp6,
        links.ronLavenderEnd6,
        links.ronRomildaPotion6,
        links.ronMcLaggenTrial6,
      ],
    },
  ],
  'hermione-granger': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.hermioneHarryBook6,
        phoenixReturning.hermioneRonPrefect5,
        phoenixReturning.hermioneDolohov5,
        phoenixReturning.hermioneMariettaJinx5,
        phoenixReturning.hermioneRitaForced5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.hermioneHarryBook6,
        links.hermioneMcLaggenSpell6,
        links.hermioneSlughorn6,
        phoenixReturning.hermioneRonPrefect5,
        phoenixReturning.hermioneMariettaJinx5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.hermioneRonBirds6,
        links.hermioneLavenderJealous6,
        links.hermioneHarryBook6,
        links.hermioneMcLaggenSpell6,
        links.hermioneSlughorn6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.hermioneRonBirds6,
        links.hermioneMcLaggenParty6,
        links.hermioneLunaComfort6,
        links.hermioneLavenderJealous6,
        links.hermioneHarryBook6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.hermioneRonMakeUp6,
        links.hermioneLavenderJealous6,
        links.hermioneMcLaggenParty6,
        links.hermioneLunaComfort6,
        links.hermioneHarryBook6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.hermioneRonMakeUp6,
        links.hermioneLavenderEnd6,
        links.hermioneHarryBook6,
        links.hermioneMcLaggenParty6,
        links.hermioneLunaComfort6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.hermioneSnapeTricked6,
        links.hermioneLunaWatch6,
        links.hermioneRonMakeUp6,
        links.hermioneLavenderEnd6,
        links.hermioneMcLaggenParty6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      film: 6,
      value: [
        links.hermioneHarrySearch6,
        links.hermioneRonMakeUp6,
        links.hermioneLavenderEnd6,
        links.hermioneMcLaggenParty6,
        links.hermioneSlughorn6,
      ],
    },
  ],
  'ginny-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 137,
      value: [
        links.ginnyFleurPhlegm6,
        phoenixReturning.ginnyHarryArmy5,
        phoenixReturning.ginnyDean5,
        phoenixReturning.ginnyMichaelEnd5,
        phoenixReturning.ginnyArthurSnake5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.ginnySlughornHex6,
        links.ginnyZachariasHex6,
        links.ginnyDeanTogether6,
        links.ginnyArnold6,
        links.ginnyFleurPhlegm6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.ginnyRonRow6,
        links.ginnyDeanTogether6,
        links.ginnyZachariasCrash6,
        links.ginnySlughornHex6,
        links.ginnyArnold6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      film: 6,
      value: [
        links.ginnyHarryKiss6,
        links.ginnyDeanBefore6,
        links.ginnySlughornClub6,
        second.ginnyRiddle,
        second.ginnyMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.ginnyHarryEnds6,
        links.ginnyHermioneAdvice6,
        links.ginnyDeanEnd6,
        links.ginnyRonRow6,
        links.ginnyZachariasCrash6,
      ],
    },
  ],
  'neville-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      film: 6,
      value: [
        links.nevilleSlughornOut6,
        phoenixReturning.nevilleBellatrixMeets5,
        phoenixReturning.nevilleHarryLessons5,
        phoenixReturning.nevilleFrankOrder5,
        phoenixReturning.nevilleGinnyMinistry5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.nevilleMcgonagall6,
        links.nevilleGrandmother6,
        links.nevilleSlughornOut6,
        phoenixReturning.nevilleHarryEnd5,
        phoenixReturning.nevilleBellatrixCurse5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.nevilleDracoDark6,
        links.nevilleLunaCoins6,
        phoenixReturning.nevilleHarryEnd5,
        phoenixReturning.nevilleBellatrixCurse5,
        links.nevilleMcgonagall6,
      ],
    },
  ],
  'draco-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      value: [
        links.dracoNarcissaFear6,
        links.dracoSnapeVow6,
        links.dracoVoldemortTask6,
        phoenixReturning.dracoLuciusCaught5,
        phoenixReturning.dracoHarryRevenge5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [
        links.dracoBorgin6,
        links.dracoVoldemortTask6,
        links.dracoNarcissaFear6,
        links.dracoSnapeVow6,
        phoenixReturning.dracoLuciusCaught5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.dracoHarryNose6,
        links.dracoPansyTrain6,
        links.dracoVoldemortTask6,
        links.dracoSnapeVow6,
        links.dracoBorgin6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.dracoSnapeRefuses6,
        links.dracoHarryNose6,
        links.dracoVoldemortTask6,
        links.dracoNarcissaFear6,
        links.dracoPansyTrain6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [
        links.dracoCrabbeGuard6,
        links.dracoSnapeRefuses6,
        links.dracoVoldemortTask6,
        links.dracoHarryNose6,
        links.dracoPansyTrain6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.dracoHarryDuel6,
        links.dracoSnapeHeals6,
        links.dracoMyrtle6,
        links.dracoCrabbeGuard6,
        links.dracoVoldemortTask6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.dracoDumbledoreCannot6,
        links.dracoVoldemortKill6,
        links.dracoRosmerta6,
        links.dracoKatieNecklace6,
        links.dracoHarryDuel6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      film: 6,
      value: [
        links.dracoDumbledoreCannot6,
        links.dracoSnapeAway6,
        links.dracoVoldemortKill6,
        links.dracoKatieNecklace6,
        links.dracoHarryDuel6,
      ],
    },
  ],
  'crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [
        links.crabbeDracoGuard6,
        links.crabbeGoyleGuard6,
        links.crabbeSnapeExam6,
        phoenixReturning.crabbeFatherCaught5,
        phoenixReturning.crabbeHarryAmbush5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      film: 6,
      value: [
        links.crabbeDracoFlees6,
        links.crabbeGoyleSide6,
        phoenixReturning.crabbeUmbridge5,
        gobletReturning.crabbeFather4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.crabbeDracoGone6,
        links.crabbeGoyleGuard6,
        links.crabbeSnapeExam6,
        phoenixReturning.crabbeFatherCaught5,
        phoenixReturning.crabbeHarryAmbush5,
      ],
    },
  ],
  'goyle': [
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [
        links.goyleDracoGuard6,
        links.goyleHarryScales6,
        links.goyleCrabbeGuard6,
        links.goyleSnapeExam6,
        gobletReturning.goyleFather4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      film: 6,
      value: [
        links.goyleDracoFlees6,
        links.goyleCrabbeSide6,
        phoenixReturning.goyleUmbridge5,
        gobletReturning.goyleFather4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.goyleDracoGone6,
        links.goyleHarryScales6,
        links.goyleCrabbeGuard6,
        links.goyleSnapeExam6,
        gobletReturning.goyleFather4,
      ],
    },
  ],
  'peeves': [
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.peevesHarryLuna6,
        links.peevesLunaParty6,
        phoenixReturning.peevesUmbridgeChase5,
        phoenixReturning.peevesFredSalute5,
        first.peevesFilch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.peevesHarryTongue6,
        links.peevesKreacherFight6,
        links.peevesLunaParty6,
        phoenixReturning.peevesUmbridgeChase5,
        phoenixReturning.peevesFredSalute5,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
