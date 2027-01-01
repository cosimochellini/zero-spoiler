import type { Relationship, Timeline } from '~/data/types'

import { creatureLinks as creatures } from './chamber-of-secrets-creatures.relationships'
import { hogwartsLinks as hogwarts } from './chamber-of-secrets-hogwarts.relationships'
import { studentLinks as students } from './chamber-of-secrets-students.relationships'
import { wizardingWorldLinks as wizarding } from './chamber-of-secrets-wizarding-world.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the third story adds to the cards of the characters the second one files.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const azkabanSecondLinks = {
  // scabbers
  scabbersCrookshanks: {
    character: 'crookshanks',
    type: { en: 'Cat who goes after him', it: 'Gatto che gli dà la caccia' },
    summary: {
      en: 'Crookshanks jumps on Scabbers the first time he sees him, and does not leave him alone.',
      it: 'Grattastinchi salta addosso a Crosta appena lo vede, e non lo lascia in pace.',
    },
  },
  scabbersPettigrew: {
    character: 'peter-pettigrew',
    type: { en: 'Who he really is', it: 'Chi è davvero' },
    summary: {
      en: 'Scabbers is the wizard Peter Pettigrew, who hid for twelve years in the shape of a rat.',
      it: 'Crosta è il mago Peter Minus, rimasto nascosto per dodici anni in forma di topo.',
    },
  },
  scabbersRonFooled: {
    character: 'ron-weasley',
    type: {
      en: 'Boy he deceived for years',
      it: 'Ragazzo che ha ingannato per anni',
    },
    summary: {
      en: 'Ron looked after Scabbers for years, and did not know that he was a wizard.',
      it: 'Ron si è preso cura di Crosta per anni, senza sapere che era un mago.',
    },
  },
  scabbersVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master', it: 'Padrone' },
    summary: {
      en: 'Before he hid as a rat, he betrayed Harry’s parents to Voldemort.',
      it: 'Prima di nascondersi in forma di topo, ha tradito i genitori di Harry e li ha consegnati a Voldemort.',
    },
  },
  scabbersSirius: {
    character: 'sirius-black',
    type: {
      en: 'Friend he sends to prison',
      it: 'Amico che fa finire in prigione',
    },
    summary: {
      en: 'He makes everyone believe that Sirius has killed him. Sirius spends twelve years in Azkaban for it.',
      it: 'Fa credere a tutti che Sirius lo abbia ucciso. Per questo Sirius passa dodici anni ad Azkaban.',
    },
  },
  scabbersHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who spares his life',
      it: 'Ragazzo che gli risparmia la vita',
    },
    summary: {
      en: 'Sirius and Lupin want to kill him, but Harry stops them.',
      it: 'Sirius e Lupin vogliono ucciderlo, ma Harry li ferma.',
    },
  },
  // james-potter
  jamesSirius: {
    character: 'sirius-black',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'James and Sirius are best friends at Hogwarts. James makes him Harry’s godfather.',
      it: 'James e Sirius sono migliori amici a Hogwarts. James lo sceglie come padrino di Harry.',
    },
  },
  jamesPettigrew: {
    character: 'peter-pettigrew',
    type: { en: 'School friend', it: 'Amico di scuola' },
    summary: {
      en: 'Peter Pettigrew is at school with James and Sirius, and always follows them around.',
      it: 'Peter Minus va a scuola con James e Sirius, e sta sempre dietro a loro.',
    },
  },
  jamesPettigrewTraitor: {
    character: 'peter-pettigrew',
    type: { en: 'Friend who betrays him', it: 'Amico che lo tradisce' },
    summary: {
      en: 'James trusts Peter, his friend from school. Peter tells Voldemort where the Potters are hiding.',
      it: 'James si fida di Peter, suo amico di scuola. Peter rivela a Voldemort dove si nascondono i Potter.',
    },
  },
  jamesLupin: {
    character: 'remus-lupin',
    type: { en: 'School friend', it: 'Amico di scuola' },
    summary: {
      en: 'James, Sirius and Lupin are friends at Hogwarts.',
      it: 'James, Sirius e Lupin sono amici a Hogwarts.',
    },
  },
  jamesHarryStag: {
    character: 'harry-potter',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'James could turn into a stag. Harry’s Patronus takes the same shape.',
      it: 'James sapeva trasformarsi in cervo. Il Patronus di Harry prende la stessa forma.',
    },
  },
  // lily-potter
  lilyPettigrew: {
    character: 'peter-pettigrew',
    type: { en: 'Friend who betrays her', it: 'Amico che la tradisce' },
    summary: {
      en: 'Peter Pettigrew tells Voldemort where Lily and James are hiding.',
      it: 'Peter Minus rivela a Voldemort dove si nascondono Lily e James.',
    },
  },
  // cornelius-fudge
  fudgeHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he does not punish', it: 'Ragazzo che non punisce' },
    summary: {
      en: 'Harry inflates Aunt Marge and runs away. Fudge meets him at the Leaky Cauldron and lets him off.',
      it: 'Harry gonfia zia Marge e scappa. Caramell lo incontra al Paiolo Magico e lascia correre.',
    },
  },
  fudgeSirius: {
    character: 'sirius-black',
    type: {
      en: 'Prisoner he is looking for',
      it: 'Prigioniero che sta cercando',
    },
    summary: {
      en: 'Fudge tells Madam Rosmerta that Sirius betrayed the Potters and killed Peter Pettigrew.',
      it: 'Caramell racconta a Madama Rosmerta che Sirius ha tradito i Potter e ucciso Peter Minus.',
    },
  },
  fudgeSiriusWrong: {
    character: 'sirius-black',
    type: { en: 'Innocent man he hunts', it: 'Innocente a cui dà la caccia' },
    summary: {
      en: 'Fudge is sure that Sirius killed Peter Pettigrew. Pettigrew is alive, but Fudge does not know it.',
      it: 'Caramell è sicuro che Sirius abbia ucciso Peter Minus. Minus è vivo, ma Caramell non lo sa.',
    },
  },
  fudgeBuckbeak: {
    character: 'buckbeak',
    type: {
      en: 'Hippogriff who slips away from him',
      it: 'Ippogrifo che gli sfugge',
    },
    summary: {
      en: 'Fudge goes to Hagrid’s hut for Buckbeak’s execution, but Buckbeak is gone.',
      it: 'Caramell va alla capanna di Hagrid per l’esecuzione di Fierobecco, ma Fierobecco non c’è più.',
    },
  },
  fudgeDementors: {
    character: 'dementors',
    type: {
      en: 'Guards his Ministry sends to Hogwarts',
      it: 'Guardie che il suo Ministero manda a Hogwarts',
    },
    summary: {
      en: 'The Ministry of Magic puts the Dementors around Hogwarts to catch Sirius Black.',
      it: 'Il Ministero della Magia mette i Dissennatori intorno a Hogwarts per catturare Sirius Black.',
    },
  },
  // arthur-weasley
  arthurBill: {
    character: 'bill-weasley',
    type: { en: 'Eldest son', it: 'Figlio maggiore' },
    summary: {
      en: 'Arthur wins a prize draw and takes the family to Egypt to visit Bill.',
      it: 'Arthur vince una lotteria e porta la famiglia in Egitto a trovare Bill.',
    },
  },
  arthurMollyArgue: {
    character: 'molly-weasley',
    type: {
      en: 'Wife he disagrees with',
      it: 'Moglie con cui non è d’accordo',
    },
    summary: {
      en: 'Arthur wants to warn Harry about Sirius Black. Molly would rather not frighten him.',
      it: 'Arthur vuole mettere in guardia Harry su Sirius Black. Molly preferisce non spaventarlo.',
    },
  },
  arthurHarryWarned: {
    character: 'harry-potter',
    type: { en: 'Boy he warns', it: 'Ragazzo che mette in guardia' },
    summary: {
      en: 'Before Harry’s third year at Hogwarts, Arthur fears that Sirius Black is after him. He asks Harry not to go looking for Black.',
      it: 'Prima del terzo anno di Harry a Hogwarts, Arthur teme che Sirius Black voglia trovarlo. Chiede a Harry di non andare a cercarlo.',
    },
  },
  // molly-weasley
  mollyArthurArgue: {
    character: 'arthur-weasley',
    type: {
      en: 'Husband she disagrees with',
      it: 'Marito con cui non è d’accordo',
    },
    summary: {
      en: 'Before Harry’s third year at Hogwarts, Arthur wants to warn him about Sirius Black. Molly would rather not frighten him.',
      it: 'Prima del terzo anno di Harry a Hogwarts, Arthur vuole metterlo in guardia su Sirius Black. Molly preferisce non spaventarlo.',
    },
  },
  mollyPercy: {
    character: 'percy-weasley',
    type: {
      en: 'Son who becomes Head Boy',
      it: 'Figlio che diventa Caposcuola',
    },
    summary: {
      en: 'Percy is made Head Boy. In Egypt Molly stops Fred and George from shutting him in a pyramid.',
      it: 'Percy diventa Caposcuola. In Egitto Molly impedisce a Fred e George di chiuderlo in una piramide.',
    },
  },
  // oliver-wood
  woodCedric: {
    character: 'cedric-diggory',
    type: {
      en: 'Captain who offers a rematch',
      it: 'Capitano che gli offre la rivincita',
    },
    summary: {
      en: 'Cedric wins when Harry falls, and offers to play again. Wood says that the win was fair.',
      it: 'Cedric vince quando Harry cade, e propone di rigiocare. Baston dice che la vittoria è giusta.',
    },
  },
  woodHarryCup: {
    character: 'harry-potter',
    type: {
      en: 'Seeker who wins him the Cup',
      it: 'Cercatore che gli fa vincere la Coppa',
    },
    summary: {
      en: 'In Wood’s last year at Hogwarts, Harry catches the Snitch in the final, and Gryffindor wins the Quidditch Cup.',
      it: 'Nell’ultimo anno di Baston a Hogwarts, Harry prende il Boccino in finale, e Grifondoro vince la Coppa del Quidditch.',
    },
  },
  woodMcgonagallBroom: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who tells him off',
      it: 'Insegnante che lo rimprovera',
    },
    summary: {
      en: 'Wood asks McGonagall to give Harry’s new broom back. She tells him that he cares more about the Cup than about Harry’s life.',
      it: 'Baston chiede alla McGranitt di ridare a Harry la scopa nuova. Lei gli dice che tiene più alla Coppa che alla vita di Harry.',
    },
  },
  woodFlintCup: {
    character: 'marcus-flint',
    type: { en: 'Rival captain he beats', it: 'Capitano rivale che batte' },
    summary: {
      en: 'In the final Wood’s Gryffindor beats Flint’s Slytherin.',
      it: 'In finale il Grifondoro di Baston batte il Serpeverde di Flitt.',
    },
  },
  // fat-lady
  fatLadySirius: {
    character: 'sirius-black',
    type: {
      en: 'Man who slashes her picture',
      it: 'Uomo che le squarcia il quadro',
    },
    summary: {
      en: 'The Fat Lady does not let Sirius into Gryffindor Tower, and he slashes her picture.',
      it: 'La Signora Grassa non fa entrare Sirius nella Torre di Grifondoro, e lui le squarcia il quadro.',
    },
  },
  fatLadyDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who has her looked for',
      it: 'Preside che la fa cercare',
    },
    summary: {
      en: 'After the attack the Fat Lady hides in another picture, and Dumbledore has her looked for.',
      it: 'Dopo l’aggressione la Signora Grassa si nasconde in un altro quadro, e Silente la fa cercare.',
    },
  },
  fatLadyCadogan: {
    character: 'sir-cadogan',
    type: {
      en: 'Knight who takes her place',
      it: 'Cavaliere che prende il suo posto',
    },
    summary: {
      en: 'While the Fat Lady is too frightened to come back, Sir Cadogan guards the entrance.',
      it: 'Mentre la Signora Grassa è troppo spaventata per tornare, all’ingresso c’è Sir Cadogan.',
    },
  },
  fatLadyFilch: {
    character: 'filch',
    type: {
      en: 'Caretaker who repairs her picture',
      it: 'Custode che le ripara il quadro',
    },
    summary: {
      en: 'Filch restores the Fat Lady’s picture. She goes back to her place, with trolls to protect her.',
      it: 'Gazza restaura il quadro della Signora Grassa. Lei torna al suo posto, con dei troll a proteggerla.',
    },
  },
  // parvati-patil
  parvatiTrelawney: {
    character: 'sybill-trelawney',
    type: { en: 'Favourite teacher', it: 'Insegnante preferita' },
    summary: {
      en: 'Parvati takes Divination with Trelawney, and it becomes her favourite subject.',
      it: 'Calì segue Divinazione con la Cooman, e diventa la sua materia preferita.',
    },
  },
  parvatiRon: {
    character: 'ron-weasley',
    type: { en: 'Boy with red hair', it: 'Ragazzo dai capelli rossi' },
    summary: {
      en: 'Trelawney tells Parvati to beware of a man with red hair. Parvati starts to be wary of Ron.',
      it: 'La Cooman dice a Calì di guardarsi da un uomo dai capelli rossi. Calì comincia a diffidare di Ron.',
    },
  },
  parvatiLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher of the Boggart lesson',
      it: 'Insegnante della lezione sul Molliccio',
    },
    summary: {
      en: 'In Lupin’s lesson Parvati faces a Boggart, which takes the shape of what she fears.',
      it: 'Alla lezione di Lupin Calì affronta un Molliccio, che prende la forma di ciò che le fa paura.',
    },
  },
  parvatiTrelawneyClass: {
    character: 'sybill-trelawney',
    type: { en: 'Divination teacher', it: 'Insegnante di Divinazione' },
    summary: {
      en: 'Parvati is in Trelawney’s Divination class.',
      it: 'Calì segue le lezioni di Divinazione della Cooman.',
    },
  },
  parvatiLavenderClass: {
    character: 'lavender-brown',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'Parvati and Lavender take Divination together.',
      it: 'Calì e Lavanda seguono Divinazione insieme.',
    },
  },
  // lavender-brown
  lavenderBinky: {
    character: 'binky',
    type: { en: 'Her rabbit', it: 'Il suo coniglio' },
    summary: {
      en: 'A letter from home tells Lavender that a fox has killed Binky.',
      it: 'Una lettera da casa dice a Lavanda che una volpe ha ucciso Binky.',
    },
  },
  lavenderTrelawney: {
    character: 'sybill-trelawney',
    type: { en: 'Teacher she believes', it: 'Insegnante a cui crede' },
    summary: {
      en: 'Trelawney had told Lavender that what she dreaded would happen that day. When Binky dies, Lavender thinks she was right.',
      it: 'La Cooman aveva detto a Lavanda che quel giorno sarebbe successo ciò che temeva. Quando Binky muore, Lavanda pensa che avesse ragione.',
    },
  },
  lavenderHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who doubts the prediction',
      it: 'Ragazza che dubita della predizione',
    },
    summary: {
      en: 'Hermione says that the prediction does not fit Binky’s death, and Lavender is hurt.',
      it: 'Hermione dice che la predizione non corrisponde alla morte di Binky, e Lavanda ci resta male.',
    },
  },
  lavenderParvatiClass: {
    character: 'parvati-patil',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'Lavender and Parvati take Divination together.',
      it: 'Lavanda e Calì seguono Divinazione insieme.',
    },
  },
  // lucius-malfoy
  luciusBuckbeak: {
    character: 'buckbeak',
    type: {
      en: 'Hippogriff he has sentenced',
      it: 'Ippogrifo che fa condannare',
    },
    summary: {
      en: 'After Buckbeak hurts Draco, Lucius has him sentenced to death.',
      it: 'Dopo che Fierobecco ha ferito Draco, Lucius lo fa condannare a morte.',
    },
  },
  luciusHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher he complains about',
      it: 'Insegnante di cui si lamenta',
    },
    summary: {
      en: 'Draco gets hurt at Hagrid’s lesson. Lucius is furious and complains about it.',
      it: 'Draco si fa male alla lezione di Hagrid. Lucius è furioso e protesta.',
    },
  },
  // seamus-finnigan
  seamusSirius: {
    character: 'sirius-black',
    type: {
      en: 'Prisoner in the news',
      it: 'Prigioniero di cui parlano i giornali',
    },
    summary: {
      en: 'Seamus tells his friends that Sirius Black has been seen not far from Hogwarts.',
      it: 'Seamus racconta agli amici che Sirius Black è stato visto non lontano da Hogwarts.',
    },
  },
  seamusHarryBroom: {
    character: 'harry-potter',
    type: {
      en: 'Classmate with a new broom',
      it: 'Compagno con una scopa nuova',
    },
    summary: {
      en: 'Seamus admires the Firebolt that Harry is given, the fastest broom in the world.',
      it: 'Seamus ammira la Firebolt regalata a Harry, la scopa più veloce del mondo.',
    },
  },
  seamusLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher he is sorry to lose',
      it: 'Insegnante che gli dispiace perdere',
    },
    summary: {
      en: 'In Lupin’s lesson Seamus takes away a Boggart’s voice. He is sorry when Lupin leaves.',
      it: 'Alla lezione di Lupin Seamus toglie la voce a un Molliccio. Gli dispiace quando Lupin se ne va.',
    },
  },
  // dean-thomas
  deanHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Teacher he likes', it: 'Insegnante che gli piace' },
    summary: {
      en: 'Dean is glad that Hagrid becomes a teacher, but steps back when he sees the hippogriffs.',
      it: 'Dean è contento che Hagrid diventi insegnante, ma si tira indietro quando vede gli ippogrifi.',
    },
  },
  deanLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Best teacher of the subject',
      it: 'Miglior insegnante della materia',
    },
    summary: {
      en: 'Dean tells Snape that Lupin is the best Defence Against the Dark Arts teacher they have had.',
      it: 'Dean dice a Piton che Lupin è il miglior insegnante di Difesa contro le Arti Oscure che abbiano avuto.',
    },
  },
  // madam-pomfrey
  pomfreyHarryDementor: {
    character: 'harry-potter',
    type: { en: 'Patient who faints', it: 'Paziente che sviene' },
    summary: {
      en: 'Harry faints in front of a Dementor on the train. Madam Pomfrey makes sure that he is well.',
      it: 'Harry sviene davanti a un Dissennatore sul treno. Madama Chips controlla che stia bene.',
    },
  },
  pomfreyLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher who gives the right cure',
      it: 'Insegnante che dà il rimedio giusto',
    },
    summary: {
      en: 'Lupin has already given Harry chocolate after the Dementor, and Madam Pomfrey is pleased.',
      it: 'Lupin ha già dato a Harry del cioccolato dopo il Dissennatore, e Madama Chips ne è contenta.',
    },
  },
  pomfreyDementors: {
    character: 'dementors',
    type: {
      en: 'Guards she does not want there',
      it: 'Guardie che non vorrebbe lì',
    },
    summary: {
      en: 'Madam Pomfrey does not like having Dementors around the school.',
      it: 'A Madama Chips non piace che ci siano i Dissennatori intorno alla scuola.',
    },
  },
  pomfreyDraco: {
    character: 'draco-malfoy',
    type: { en: 'Patient who complains', it: 'Paziente che si lamenta' },
    summary: {
      en: 'Madam Pomfrey treats the arm that Buckbeak has hurt. Draco goes on complaining.',
      it: 'Madama Chips cura il braccio ferito da Fierobecco. Draco continua a lamentarsi.',
    },
  },
  pomfreyHarryFall: {
    character: 'harry-potter',
    type: {
      en: 'Patient who keeps coming back',
      it: 'Paziente che torna sempre',
    },
    summary: {
      en: 'Harry falls off his broom because of the Dementors. Madam Pomfrey keeps him in the hospital wing for the weekend.',
      it: 'Harry cade dalla scopa a causa dei Dissennatori. Madama Chips lo tiene in infermeria per il fine settimana.',
    },
  },
  pomfreyRon: {
    character: 'ron-weasley',
    type: {
      en: 'Patient with a broken leg',
      it: 'Paziente con una gamba rotta',
    },
    summary: {
      en: 'Ron breaks his leg under the Whomping Willow, and ends up in Madam Pomfrey’s care.',
      it: 'Ron si rompe una gamba sotto il Platano Picchiatore e finisce nelle mani di Madama Chips.',
    },
  },
  // fang
  fangBuckbeak: {
    character: 'buckbeak',
    type: {
      en: 'Hippogriff he shares the hut with',
      it: 'Ippogrifo con cui divide la capanna',
    },
    summary: {
      en: 'While Buckbeak waits for his trial, Hagrid keeps him in the hut with Fang.',
      it: 'Mentre Fierobecco aspetta il processo, Hagrid lo tiene nella capanna con Thor.',
    },
  },
  // penelope-clearwater
  penelopePercyBadge: {
    character: 'percy-weasley',
    type: { en: 'Boyfriend, now Head Boy', it: 'Ragazzo, ora Caposcuola' },
    summary: {
      en: 'On the platform Percy comes over to show Penelope his Head Boy badge.',
      it: 'Sul binario Percy va da Penelope per mostrarle la sua spilla da Caposcuola.',
    },
  },
  penelopePercyBet: {
    character: 'percy-weasley',
    type: { en: 'Boyfriend she bets with', it: 'Ragazzo con cui scommette' },
    summary: {
      en: 'Penelope bets Percy ten Galleons on the match between Ravenclaw and Gryffindor, and loses.',
      it: 'Penelope scommette dieci galeoni con Percy sulla partita tra Corvonero e Grifondoro, e perde.',
    },
  },
  penelopeHarry: {
    character: 'harry-potter',
    type: { en: 'Boy with a Firebolt', it: 'Ragazzo con la Firebolt' },
    summary: {
      en: 'Penelope asks Harry if she can hold his new broom.',
      it: 'Penelope chiede a Harry se può tenere in mano la sua scopa nuova.',
    },
  },
  // pansy-parkinson
  pansyDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy she worries about', it: 'Ragazzo per cui si preoccupa' },
    summary: {
      en: 'Pansy is in tears when Buckbeak hurts Draco, and goes after him to the hospital wing.',
      it: 'Pansy è in lacrime quando Fierobecco ferisce Draco, e lo segue in infermeria.',
    },
  },
  // marcus-flint
  flintWoodCup: {
    character: 'oliver-wood',
    type: {
      en: 'Rival captain who beats him',
      it: 'Capitano rivale che lo batte',
    },
    summary: {
      en: 'In the final Wood’s Gryffindor beats Flint’s Slytherin and wins the Quidditch Cup.',
      it: 'In finale il Grifondoro di Baston batte il Serpeverde di Flitt e vince la Coppa del Quidditch.',
    },
  },
  flintHarry: {
    character: 'harry-potter',
    type: {
      en: 'Seeker he tries to scare',
      it: 'Cercatore che cerca di spaventare',
    },
    summary: {
      en: 'Flint, Draco, Crabbe and Goyle dress up as Dementors during Harry’s match. McGonagall punishes them all.',
      it: 'Flitt, Draco, Tiger e Goyle si travestono da Dissennatori durante la partita di Harry. La McGranitt li punisce tutti.',
    },
  },
  flintFred: {
    character: 'fred-weasley',
    type: {
      en: 'Beater who pays him back',
      it: 'Battitore che gliela fa pagare',
    },
    summary: {
      en: 'In the final Flint crashes into Angelina. Fred throws his bat at his head.',
      it: 'In finale Flitt si scontra con Angelina. Fred gli tira la mazza in testa.',
    },
  },
  // angelina-johnson
  angelinaWoodCup: {
    character: 'oliver-wood',
    type: {
      en: 'Captain she wins the Cup with',
      it: 'Capitano con cui vince la Coppa',
    },
    summary: {
      en: 'In Wood’s last year at Hogwarts, Angelina wins the Quidditch Cup with him.',
      it: 'Nell’ultimo anno di Baston a Hogwarts, Angelina vince con lui la Coppa del Quidditch.',
    },
  },
  angelinaFlint: {
    character: 'marcus-flint',
    type: {
      en: 'Opponent who crashes into her',
      it: 'Avversario che la travolge',
    },
    summary: {
      en: 'In the final Flint crashes into Angelina with his broom.',
      it: 'In finale Flitt travolge Angelina con la scopa.',
    },
  },
  // alicia-spinnet
  aliciaWoodCup: {
    character: 'oliver-wood',
    type: {
      en: 'Captain she wins the Cup with',
      it: 'Capitano con cui vince la Coppa',
    },
    summary: {
      en: 'In Wood’s last year at Hogwarts, Alicia wins the Quidditch Cup with him.',
      it: 'Nell’ultimo anno di Baston a Hogwarts, Alicia vince con lui la Coppa del Quidditch.',
    },
  },
  aliciaBole: {
    character: 'bole',
    type: { en: 'Opponent who hits her', it: 'Avversario che la colpisce' },
    summary: {
      en: 'In the final Bole hits Alicia with his club, and says that he took her for a Bludger.',
      it: 'In finale Bole colpisce Alicia con la mazza, e dice di averla scambiata per un Bolide.',
    },
  },
  // katie-bell
  katieWoodCup: {
    character: 'oliver-wood',
    type: {
      en: 'Captain she wins the Cup with',
      it: 'Capitano con cui vince la Coppa',
    },
    summary: {
      en: 'In Wood’s last year at Hogwarts, Katie wins the Quidditch Cup with him.',
      it: 'Nell’ultimo anno di Baston a Hogwarts, Katie vince con lui la Coppa del Quidditch.',
    },
  },
  katieMontague: {
    character: 'montague',
    type: { en: 'Opponent who grabs her', it: 'Avversario che la afferra' },
    summary: {
      en: 'In the final Montague grabs Katie by the head instead of taking the ball.',
      it: 'In finale Montague afferra Katie per la testa invece di prendere la palla.',
    },
  },
  // madam-hooch
  hoochHarryGuard: {
    character: 'harry-potter',
    type: {
      en: 'Player she has to watch over',
      it: 'Giocatore che deve sorvegliare',
    },
    summary: {
      en: 'In Harry’s third year Sirius Black is on the run. McGonagall asks Madam Hooch to be there when Harry trains in the evening.',
      it: 'Al terzo anno di Harry, Sirius Black è in fuga. La McGranitt chiede a Madama Bumb di essere presente quando Harry si allena la sera.',
    },
  },
} satisfies Record<string, Relationship>

const links = azkabanSecondLinks

export const azkabanReturningSecondRelationships = {
  'scabbers': [
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [creatures.scabbersRon, links.scabbersCrookshanks],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: [
        links.scabbersPettigrew,
        links.scabbersRonFooled,
        links.scabbersVoldemort,
        links.scabbersSirius,
        links.scabbersHarry,
      ],
    },
  ],
  'james-potter': [
    {
      ...NOT_SHOWN,
      chapter: 45,
      value: [
        wizarding.jamesLily,
        wizarding.jamesHarry,
        wizarding.jamesVoldemort,
        links.jamesSirius,
        links.jamesPettigrew,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: [
        wizarding.jamesLily,
        wizarding.jamesHarry,
        links.jamesSirius,
        links.jamesLupin,
        links.jamesPettigrewTraitor,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      value: [
        wizarding.jamesLily,
        links.jamesHarryStag,
        links.jamesSirius,
        links.jamesLupin,
        links.jamesPettigrewTraitor,
      ],
    },
  ],
  'lily-potter': [
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: [
        wizarding.lilyJames,
        wizarding.lilyHarrySaved,
        links.lilyPettigrew,
        wizarding.lilyVoldemort,
        wizarding.lilyPetunia,
      ],
    },
  ],
  'cornelius-fudge': [
    {
      ...NOT_SHOWN,
      chapter: 38,
      value: [
        links.fudgeHarry,
        wizarding.fudgeHagridFreed,
        wizarding.fudgeDumbledoreHagrid,
        wizarding.fudgeLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 45,
      value: [
        links.fudgeHarry,
        links.fudgeSirius,
        links.fudgeDementors,
        wizarding.fudgeHagridFreed,
        wizarding.fudgeDumbledoreHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        links.fudgeSiriusWrong,
        links.fudgeHarry,
        links.fudgeBuckbeak,
        links.fudgeDementors,
        wizarding.fudgeHagridFreed,
      ],
    },
  ],
  'arthur-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 36,
      value: [
        wizarding.arthurMolly,
        links.arthurBill,
        wizarding.arthurRon,
        wizarding.arthurHarry,
        wizarding.arthurLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [
        links.arthurMollyArgue,
        links.arthurBill,
        wizarding.arthurRon,
        wizarding.arthurHarry,
        wizarding.arthurLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 40,
      film: 3,
      value: [
        links.arthurHarryWarned,
        wizarding.arthurMolly,
        wizarding.arthurRon,
        wizarding.arthurGinny,
        wizarding.arthurLucius,
      ],
    },
  ],
  'molly-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [
        links.mollyArthurArgue,
        links.mollyPercy,
        wizarding.mollyRonHowler,
        wizarding.mollyGinny,
        wizarding.mollyHarry,
      ],
    },
  ],
  'oliver-wood': [
    {
      ...NOT_SHOWN,
      chapter: 44,
      value: [
        students.woodHarryTeach,
        links.woodCedric,
        students.woodMcgonagall,
        students.woodFlint,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [
        students.woodHarryTeach,
        links.woodMcgonagallBroom,
        links.woodCedric,
        students.woodFlint,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        links.woodHarryCup,
        links.woodFlintCup,
        links.woodMcgonagallBroom,
        links.woodCedric,
      ],
    },
  ],
  'fat-lady': [
    {
      ...NOT_SHOWN,
      chapter: 43,
      film: 3,
      value: [
        links.fatLadySirius,
        links.fatLadyDumbledore,
        hogwarts.fatLadyPercy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 44,
      value: [
        links.fatLadySirius,
        links.fatLadyCadogan,
        links.fatLadyDumbledore,
        hogwarts.fatLadyNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        links.fatLadySirius,
        links.fatLadyFilch,
        links.fatLadyCadogan,
        links.fatLadyDumbledore,
        hogwarts.fatLadyNeville,
      ],
    },
  ],
  'parvati-patil': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [
        links.parvatiTrelawneyClass,
        links.parvatiRon,
        links.parvatiLavenderClass,
        students.parvatiNeville,
        students.parvatiPansy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 42,
      film: 3,
      value: [links.parvatiLupin, links.parvatiTrelawneyClass],
    },
    {
      ...NOT_SHOWN,
      chapter: 43,
      value: [
        links.parvatiTrelawney,
        links.parvatiLavenderClass,
        links.parvatiRon,
        links.parvatiLupin,
        students.parvatiNeville,
      ],
    },
  ],
  'lavender-brown': [
    {
      ...NOT_SHOWN,
      chapter: 43,
      value: [
        links.lavenderBinky,
        links.lavenderTrelawney,
        links.lavenderParvatiClass,
        links.lavenderHermione,
        students.lavenderLockhart,
      ],
    },
  ],
  'lucius-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 49,
      film: 3,
      value: [
        wizarding.luciusDraco,
        links.luciusBuckbeak,
        links.luciusHagrid,
        wizarding.luciusArthur,
        wizarding.luciusDobby,
      ],
    },
  ],
  'seamus-finnigan': [
    {
      ...NOT_SHOWN,
      chapter: 42,
      value: [students.seamusDean, links.seamusSirius, students.seamusNick],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      film: 3,
      value: [students.seamusDean, links.seamusSirius, links.seamusHarryBroom],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        students.seamusDean,
        links.seamusLupin,
        links.seamusSirius,
        links.seamusHarryBroom,
        students.seamusNick,
      ],
    },
  ],
  'dean-thomas': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [
        students.deanSeamus,
        links.deanHagrid,
        students.deanRon,
        students.deanHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 44,
      value: [
        students.deanSeamus,
        links.deanLupin,
        links.deanHagrid,
        students.deanRon,
        students.deanHarry,
      ],
    },
  ],
  'madam-pomfrey': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      value: [
        links.pomfreyHarryDementor,
        links.pomfreyLupin,
        links.pomfreyDementors,
        hogwarts.pomfreyHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [
        links.pomfreyHarryDementor,
        links.pomfreyDraco,
        links.pomfreyLupin,
        links.pomfreyDementors,
        hogwarts.pomfreyHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 45,
      value: [
        links.pomfreyHarryFall,
        links.pomfreyDraco,
        links.pomfreyLupin,
        links.pomfreyDementors,
        hogwarts.pomfreyHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      value: [
        links.pomfreyHarryFall,
        links.pomfreyRon,
        links.pomfreyDraco,
        links.pomfreyLupin,
        hogwarts.pomfreyHermione,
      ],
    },
  ],
  'fang': [
    {
      ...NOT_SHOWN,
      chapter: 46,
      value: [
        creatures.fangHagrid,
        links.fangBuckbeak,
        creatures.fangHarrySpiders,
        creatures.fangRon,
      ],
    },
  ],
  'penelope-clearwater': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      value: [links.penelopePercyBadge, students.penelopeHermione],
    },
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [
        links.penelopePercyBet,
        links.penelopeHarry,
        students.penelopeHermione,
      ],
    },
  ],
  'pansy-parkinson': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [links.pansyDraco, students.pansyParvati, students.pansyNeville],
    },
  ],
  'marcus-flint': [
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [
        students.flintWood,
        links.flintHarry,
        students.flintDraco,
        students.flintLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        links.flintWoodCup,
        links.flintHarry,
        links.flintFred,
        students.flintDraco,
        students.flintLucius,
      ],
    },
  ],
  'angelina-johnson': [
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        links.angelinaWoodCup,
        links.angelinaFlint,
        students.angelinaAlicia,
        students.angelinaKatie,
      ],
    },
  ],
  'alicia-spinnet': [
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        links.aliciaWoodCup,
        links.aliciaBole,
        students.aliciaAngelina,
        students.aliciaKatie,
        students.aliciaDraco,
      ],
    },
  ],
  'katie-bell': [
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        links.katieWoodCup,
        links.katieMontague,
        students.katieAngelina,
        students.katieAlicia,
      ],
    },
  ],
  'madam-hooch': [
    {
      ...NOT_SHOWN,
      chapter: 44,
      value: [links.hoochHarryGuard, hogwarts.hoochNeville],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
