import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The relationship cards of the first story. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 *
 * A film opens everything it tells once it is finished, so each owner a film
 * tells has one entry with a `film`: the last state the book and the film
 * share. What only one of them tells waits for an entry with no `film`.
 */
export const philosophersStoneLinks = {
  // Albus Dumbledore
  dumbledoreHarry: {
    character: 'harry-potter',
    type: {
      en: 'Baby he leaves with his aunt',
      it: 'Bambino che affida alla zia',
    },
    summary: {
      en: 'Dumbledore leaves the baby Harry on the Dursleys’ doorstep, to grow up with his mother’s sister.',
      it: 'Silente lascia il piccolo Harry davanti alla porta dei Dursley, perché cresca con la sorella di sua madre.',
    },
  },
  dumbledoreHarryMirror: {
    character: 'harry-potter',
    type: {
      en: 'Pupil he finds at the mirror',
      it: 'Allievo che trova davanti allo specchio',
    },
    summary: {
      en: 'Dumbledore finds Harry in front of the Mirror of Erised and asks him not to look for it again.',
      it: 'Silente trova Harry davanti allo Specchio delle Brame e gli chiede di non cercarlo più.',
    },
  },
  dumbledoreHarryPupil: {
    character: 'harry-potter',
    type: { en: 'Pupil he watches over', it: 'Allievo su cui veglia' },
    summary: {
      en: 'Dumbledore finds Harry in front of the Mirror of Erised and asks him not to look for it again. At the end of Harry’s first year he explains to him why Quirrell could not touch him.',
      it: 'Silente trova Harry davanti allo Specchio delle Brame e gli chiede di non cercarlo più. Alla fine del primo anno gli spiega perché Raptor non poteva toccarlo.',
    },
  },
  dumbledoreMcgonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Witch who waits for him', it: 'Strega che lo aspetta' },
    summary: {
      en: 'McGonagall waits for Dumbledore outside the Dursleys’ house in the form of a cat.',
      it: 'La McGranitt aspetta Silente davanti alla casa dei Dursley in forma di gatto.',
    },
  },
  dumbledoreMcgonagallDeputy: {
    character: 'minerva-mcgonagall',
    type: { en: 'His deputy', it: 'La sua vice' },
    summary: {
      en: 'McGonagall is Dumbledore’s deputy at Hogwarts.',
      it: 'La McGranitt è la vice di Silente a Hogwarts.',
    },
  },
  dumbledoreHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man he trusts', it: 'Uomo di cui si fida' },
    summary: {
      en: 'Dumbledore has Hagrid bring him the baby Harry, on a flying motorbike.',
      it: 'Silente si fa portare da Hagrid il piccolo Harry, su una moto volante.',
    },
  },
  dumbledoreNeville: {
    character: 'neville-longbottom',
    type: { en: 'Pupil he rewards', it: 'Allievo che premia' },
    summary: {
      en: 'At the last feast of Harry’s first year, Dumbledore gives Neville ten points for standing up to his friends.',
      it: 'Al banchetto finale del primo anno di Harry, Silente assegna a Neville dieci punti per aver affrontato i suoi amici.',
    },
  },
  // Minerva McGonagall
  mcgonagallDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard she waits for', it: 'Mago che aspetta' },
    summary: {
      en: 'McGonagall waits for Dumbledore in the Dursleys’ street, and they talk about the defeat of Lord Voldemort.',
      it: 'La McGranitt aspetta Silente nella strada dei Dursley, e i due parlano della sconfitta di Lord Voldemort.',
    },
  },
  mcgonagallDumbledoreHead: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster she works for', it: 'Preside per cui lavora' },
    summary: {
      en: 'McGonagall is Dumbledore’s deputy at Hogwarts.',
      it: 'La McGranitt è la vice di Silente a Hogwarts.',
    },
  },
  mcgonagallHarry: {
    character: 'harry-potter',
    type: {
      en: 'Baby left with his relatives',
      it: 'Bambino affidato ai parenti',
    },
    summary: {
      en: 'McGonagall is there on the night Dumbledore leaves Harry with the Dursleys.',
      it: 'La McGranitt è presente la notte in cui Silente lascia Harry ai Dursley.',
    },
  },
  mcgonagallHarrySorting: {
    character: 'harry-potter',
    type: {
      en: 'First-year she welcomes',
      it: 'Studente del primo anno che accoglie',
    },
    summary: {
      en: 'McGonagall welcomes the first-years to the castle and leads them to the Sorting. Harry is one of them.',
      it: 'La McGranitt accoglie al castello gli studenti del primo anno e li guida allo Smistamento. Harry è uno di loro.',
    },
  },
  mcgonagallHarrySeeker: {
    character: 'harry-potter',
    type: { en: 'Seeker she chooses', it: 'Cercatore che sceglie' },
    summary: {
      en: 'McGonagall sees Harry fly in his first lesson. Instead of punishing him, she makes him Gryffindor’s Seeker.',
      it: 'La McGranitt vede Harry volare alla prima lezione. Invece di punirlo, lo fa diventare Cercatore di Grifondoro.',
    },
  },
  mcgonagallHarryDetention: {
    character: 'harry-potter',
    type: {
      en: 'Pupil she chooses and punishes',
      it: 'Allievo che sceglie e punisce',
    },
    summary: {
      en: 'McGonagall makes Harry Gryffindor’s Seeker. Later she takes fifty points from him for being out of bed at night, and gives him a detention.',
      it: 'La McGranitt fa diventare Harry Cercatore di Grifondoro. Più tardi gli toglie cinquanta punti perché era in giro di notte e lo mette in punizione.',
    },
  },
  mcgonagallHermioneParents: {
    character: 'hermione-granger',
    type: { en: 'Pupil she invites', it: 'Allieva che invita' },
    summary: {
      en: 'McGonagall visits Hermione’s parents to tell them that their daughter has a place at Hogwarts.',
      it: 'La McGranitt va dai genitori di Hermione per dire loro che la figlia è ammessa a Hogwarts.',
    },
  },
  mcgonagallHermioneDetention: {
    character: 'hermione-granger',
    type: { en: 'Pupil she punishes', it: 'Allieva che punisce' },
    summary: {
      en: 'McGonagall takes fifty points from Hermione for being out of bed at night, and gives her a detention.',
      it: 'La McGranitt toglie cinquanta punti a Hermione perché era in giro di notte e la mette in punizione.',
    },
  },
  mcgonagallDraco: {
    character: 'draco-malfoy',
    type: { en: 'Pupil she punishes', it: 'Allievo che punisce' },
    summary: {
      en: 'McGonagall finds Draco out of bed at night too, and gives him the same detention.',
      it: 'La McGranitt trova in giro di notte anche Draco e gli dà la stessa punizione.',
    },
  },
  // Rubeus Hagrid
  hagridDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard who trusts him', it: 'Mago che si fida di lui' },
    summary: {
      en: 'Dumbledore has Hagrid bring the baby Harry to the Dursleys’ street.',
      it: 'Silente affida a Hagrid il compito di portare il piccolo Harry nella strada dei Dursley.',
    },
  },
  hagridHarryBaby: {
    character: 'harry-potter',
    type: { en: 'Baby he brings', it: 'Bambino che porta' },
    summary: {
      en: 'Hagrid lands in the Dursleys’ street on a flying motorbike, with Harry asleep in his arms.',
      it: 'Hagrid atterra nella strada dei Dursley su una moto volante, con Harry addormentato in braccio.',
    },
  },
  hagridHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he comes to fetch', it: 'Ragazzo che va a prendere' },
    summary: {
      en: 'Hagrid finds Harry on his eleventh birthday, gives him his letter and tells him that he is a wizard.',
      it: 'Hagrid trova Harry il giorno del suo undicesimo compleanno, gli dà la lettera e gli dice che è un mago.',
    },
  },
  hagridHarryFriend: {
    character: 'harry-potter',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Hagrid is the one who told Harry that he is a wizard. At Hogwarts, Harry and his friends are with him when his dragon hatches.',
      it: 'È stato Hagrid a dire a Harry che è un mago. A Hogwarts, Harry e i suoi amici sono con lui quando il suo drago esce dall’uovo.',
    },
  },
  hagridVernon: {
    character: 'vernon-dursley',
    type: {
      en: 'Uncle who hid the letters',
      it: 'Zio che nascondeva le lettere',
    },
    summary: {
      en: 'Vernon keeps Harry’s letters from him, so Hagrid delivers one by hand.',
      it: 'Vernon non fa avere a Harry le sue lettere, così Hagrid ne consegna una di persona.',
    },
  },
  hagridDudley: {
    character: 'dudley-dursley',
    type: {
      en: 'Boy he gives a tail',
      it: 'Ragazzo a cui fa spuntare la coda',
    },
    summary: {
      en: 'A spell of Hagrid’s leaves Dudley with a pig’s tail.',
      it: 'Un incantesimo di Hagrid fa spuntare a Dudley una coda da maiale.',
    },
  },
  hagridRon: {
    character: 'ron-weasley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Ron and his friends learn from Hagrid that the three-headed dog is his. They are also there when his dragon hatches.',
      it: 'Ron e i suoi amici scoprono da Hagrid che il cane a tre teste è suo. Sono con lui anche quando il suo drago esce dall’uovo.',
    },
  },
  hagridHermione: {
    character: 'hermione-granger',
    type: { en: 'Friend who gets him to talk', it: 'Amica che lo fa parlare' },
    summary: {
      en: 'Hermione gets Hagrid to talk about what protects the Philosopher’s Stone.',
      it: 'Hermione riesce a far parlare Hagrid delle protezioni della Pietra Filosofale.',
    },
  },
  hagridHermioneDragon: {
    character: 'hermione-granger',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'Hermione is there when Hagrid’s dragon hatches in his hut.',
      it: 'Hermione è presente quando il drago di Hagrid esce dall’uovo, nella sua capanna.',
    },
  },
  hagridQuirrell: {
    character: 'quirrell',
    type: { en: 'Stranger who tricks him', it: 'Sconosciuto che lo inganna' },
    summary: {
      en: 'A hooded stranger gets Hagrid to say how to calm the three-headed dog. The stranger was Quirrell.',
      it: 'Uno sconosciuto incappucciato fa dire a Hagrid come si calma il cane a tre teste. Era Raptor.',
    },
  },
  // Harry Potter
  harryVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard who killed his parents',
      it: 'Mago che ha ucciso i suoi genitori',
    },
    summary: {
      en: 'Lord Voldemort kills Harry’s parents and tries to kill him too, but the curse fails.',
      it: 'Lord Voldemort uccide i genitori di Harry e cerca di uccidere anche lui, ma la maledizione fallisce.',
    },
  },
  harryVoldemortStone: {
    character: 'lord-voldemort',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Voldemort killed Harry’s parents. Hidden under Quirrell’s turban, he tries to make Harry hand over the Philosopher’s Stone, and Harry refuses.',
      it: 'Voldemort ha ucciso i genitori di Harry. Nascosto sotto il turbante di Raptor, cerca di farsi dare da Harry la Pietra Filosofale, e Harry rifiuta.',
    },
  },
  harryPetunia: {
    character: 'petunia-dursley',
    type: { en: 'Aunt', it: 'Zia' },
    summary: {
      en: 'Petunia is the sister of Harry’s mother. Dumbledore leaves him at her door.',
      it: 'Petunia è la sorella della madre di Harry. Silente lo lascia davanti alla sua porta.',
    },
  },
  harryPetuniaKnew: {
    character: 'petunia-dursley',
    type: {
      en: 'Aunt who hid the truth',
      it: 'Zia che gli nascondeva la verità',
    },
    summary: {
      en: 'Petunia always knew that Harry was a wizard, as her sister was a witch, and never told him.',
      it: 'Petunia ha sempre saputo che Harry era un mago, perché sua sorella era una strega, e non glielo ha mai detto.',
    },
  },
  harryVernon: {
    character: 'vernon-dursley',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Vernon locks Harry in the cupboard under the stairs, and keeps his letters from Hogwarts from him.',
      it: 'Vernon chiude Harry nel ripostiglio del sottoscala e non gli fa avere le lettere di Hogwarts.',
    },
  },
  harryDudleyBaby: {
    character: 'dudley-dursley',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'Dudley is the son of Harry’s aunt and uncle, and about the same age as him.',
      it: 'Dudley è il figlio degli zii di Harry e ha più o meno la sua età.',
    },
  },
  harryDudley: {
    character: 'dudley-dursley',
    type: { en: 'Cousin who bullies him', it: 'Cugino che lo tormenta' },
    summary: {
      en: 'Harry grows up in the same house as Dudley, who bullies him.',
      it: 'Harry cresce nella stessa casa di Dudley, che lo tormenta.',
    },
  },
  harryDumbledoreBaby: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard who leaves him there',
      it: 'Mago che lo affida agli zii',
    },
    summary: {
      en: 'Dumbledore leaves Harry at his aunt and uncle’s door, with a letter.',
      it: 'Silente lascia Harry davanti alla porta degli zii, con una lettera.',
    },
  },
  harryDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who explains', it: 'Preside che gli spiega' },
    summary: {
      en: 'Dumbledore tells Harry that his mother died to save him, and that her love protects him.',
      it: 'Silente dice a Harry che sua madre è morta per salvarlo e che il suo amore lo protegge.',
    },
  },
  harryHagridBaby: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who brings him', it: 'Uomo che lo porta' },
    summary: {
      en: 'Hagrid brings Harry to the Dursleys’ street, asleep, on a flying motorbike.',
      it: 'Hagrid porta Harry nella strada dei Dursley, addormentato, su una moto volante.',
    },
  },
  harryHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who tells him he is a wizard',
      it: 'Uomo che gli rivela che è un mago',
    },
    summary: {
      en: 'Hagrid gives Harry his letter from Hogwarts on his eleventh birthday, and tells him how his parents really died.',
      it: 'Hagrid dà a Harry la lettera di Hogwarts il giorno del suo undicesimo compleanno e gli dice come sono morti davvero i suoi genitori.',
    },
  },
  harryRon: {
    character: 'ron-weasley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Harry and Ron meet on the Hogwarts Express, and both end up in Gryffindor.',
      it: 'Harry e Ron si conoscono sull’Espresso per Hogwarts, e finiscono entrambi a Grifondoro.',
    },
  },
  harryRonChess: {
    character: 'ron-weasley',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'Ron goes with Harry to look for the Philosopher’s Stone, and lets himself be taken in a game of chess so that Harry can go on.',
      it: 'Ron va con Harry a cercare la Pietra Filosofale, e in una partita a scacchi si fa mangiare perché Harry possa proseguire.',
    },
  },
  harryHermione: {
    character: 'hermione-granger',
    type: { en: 'Student in his house', it: 'Studentessa della sua casa' },
    summary: {
      en: 'Hermione starts at Hogwarts with Harry, and is sorted into Gryffindor too.',
      it: 'Hermione comincia Hogwarts insieme a Harry e viene assegnata anche lei a Grifondoro.',
    },
  },
  harryHermioneTroll: {
    character: 'hermione-granger',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'Harry and Ron save Hermione from a troll at Hallowe’en. From then on the three are friends.',
      it: 'Harry e Ron salvano Hermione da un troll la sera di Halloween. Da allora i tre sono amici.',
    },
  },
  harryDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy whose friendship he refuses',
      it: 'Ragazzo di cui rifiuta l’amicizia',
    },
    summary: {
      en: 'Draco offers Harry his friendship and speaks badly of Ron. Harry turns him down.',
      it: 'Draco offre a Harry la sua amicizia e parla male di Ron. Harry rifiuta.',
    },
  },
  harrySnape: {
    character: 'severus-snape',
    type: { en: 'Teacher who stares at him', it: 'Insegnante che lo fissa' },
    summary: {
      en: 'At his first feast at Hogwarts Harry sees Snape looking at him, and his scar hurts.',
      it: 'Al suo primo banchetto a Hogwarts Harry si accorge che Piton lo guarda, e la cicatrice gli fa male.',
    },
  },
  harrySnapeClass: {
    character: 'severus-snape',
    type: { en: 'Teacher who humiliates him', it: 'Insegnante che lo umilia' },
    summary: {
      en: 'In the first Potions lesson Snape asks Harry questions he cannot answer. Harry is sure that Snape hates him.',
      it: 'Alla prima lezione di Pozioni Piton fa a Harry domande a cui non sa rispondere. Harry è sicuro che Piton lo odi.',
    },
  },
  harrySnapeSuspect: {
    character: 'severus-snape',
    type: { en: 'Teacher he suspects', it: 'Insegnante di cui sospetta' },
    summary: {
      en: 'Harry believes that Snape wants to steal the Philosopher’s Stone.',
      it: 'Harry crede che Piton voglia rubare la Pietra Filosofale.',
    },
  },
  harrySnapeTruth: {
    character: 'severus-snape',
    type: {
      en: 'Teacher he suspects wrongly',
      it: 'Insegnante di cui sospetta a torto',
    },
    summary: {
      en: 'Harry believes that Snape wants to steal the Philosopher’s Stone. Then he learns from Quirrell that Snape was protecting him.',
      it: 'Harry crede che Piton voglia rubare la Pietra Filosofale. Poi scopre da Raptor che Piton lo stava proteggendo.',
    },
  },
  // Lord Voldemort
  voldemortHarry: {
    character: 'harry-potter',
    type: {
      en: 'Child he could not kill',
      it: 'Bambino che non è riuscito a uccidere',
    },
    summary: {
      en: 'Lord Voldemort kills Harry’s parents, then tries to kill Harry. The curse fails, and he disappears.',
      it: 'Lord Voldemort uccide i genitori di Harry, poi cerca di uccidere Harry. La maledizione fallisce e lui scompare.',
    },
  },
  voldemortHarryStone: {
    character: 'harry-potter',
    type: { en: 'Boy who stands in his way', it: 'Ragazzo che lo ostacola' },
    summary: {
      en: 'Voldemort could not kill Harry as a baby. Ten years later he tries to get the Philosopher’s Stone from him, and fails again.',
      it: 'Voldemort non era riuscito a uccidere Harry da piccolo. Dieci anni dopo cerca di farsi dare da lui la Pietra Filosofale, e fallisce di nuovo.',
    },
  },
  voldemortQuirrell: {
    character: 'quirrell',
    type: {
      en: 'Servant whose body he shared',
      it: 'Servo di cui condivideva il corpo',
    },
    summary: {
      en: 'Quirrell served Voldemort and carried his face on the back of his own head.',
      it: 'Raptor serviva Voldemort e ne portava il volto sulla nuca.',
    },
  },
  voldemortFirenze: {
    character: 'firenze',
    type: {
      en: 'Centaur who drives him away',
      it: 'Centauro che lo mette in fuga',
    },
    summary: {
      en: 'Voldemort drinks the blood of a unicorn in the Forbidden Forest, then comes towards Harry. Firenze arrives and drives him away.',
      it: 'Voldemort beve il sangue di un unicorno nella Foresta Proibita, poi si avvicina a Harry. Fiorenzo arriva e lo mette in fuga.',
    },
  },
  // Petunia Dursley
  petuniaDudley: {
    character: 'dudley-dursley',
    type: { en: 'Son', it: 'Figlio' },
    summary: { en: 'Petunia spoils Dudley.', it: 'Petunia vizia Dudley.' },
  },
  petuniaHarry: {
    character: 'harry-potter',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Harry is the son of the sister Petunia does not like to talk about.',
      it: 'Harry è il figlio della sorella di cui Petunia non ama parlare.',
    },
  },
  petuniaHarryKnew: {
    character: 'harry-potter',
    type: {
      en: 'Nephew she hid the truth from',
      it: 'Nipote a cui ha nascosto la verità',
    },
    summary: {
      en: 'Petunia always knew that Harry was a wizard, as his mother was a witch. She hid it from him until Hagrid arrived.',
      it: 'Petunia ha sempre saputo che Harry era un mago, perché sua madre era una strega. Glielo ha nascosto finché non è arrivato Hagrid.',
    },
  },
  petuniaVernon: {
    character: 'vernon-dursley',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Petunia and Vernon want nothing to do with anything strange.',
      it: 'Petunia e Vernon non vogliono avere a che fare con niente di strano.',
    },
  },
  petuniaHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Visitor who frightens her', it: 'Visitatore che la spaventa' },
    summary: {
      en: 'Hagrid breaks down the door to bring Harry the letter that Petunia and Vernon were hiding.',
      it: 'Hagrid butta giù la porta per portare a Harry la lettera che Petunia e Vernon gli nascondevano.',
    },
  },
  // Dudley Dursley
  dudleyPetunia: {
    character: 'petunia-dursley',
    type: { en: 'Mother', it: 'Madre' },
    summary: { en: 'Petunia spoils Dudley.', it: 'Petunia vizia Dudley.' },
  },
  dudleyVernon: {
    character: 'vernon-dursley',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Vernon gives Dudley a pile of presents for his birthday.',
      it: 'Vernon riempie Dudley di regali per il suo compleanno.',
    },
  },
  dudleyHarryBaby: {
    character: 'harry-potter',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'Harry is left at the door of Dudley’s house when both are very young.',
      it: 'Harry viene lasciato davanti alla porta di casa di Dudley quando sono tutti e due molto piccoli.',
    },
  },
  dudleyHarry: {
    character: 'harry-potter',
    type: { en: 'Cousin he bullies', it: 'Cugino che tormenta' },
    summary: {
      en: 'Dudley bullies Harry, who lives in the same house.',
      it: 'Dudley tormenta Harry, che vive nella stessa casa.',
    },
  },
  dudleyHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who gives him a tail',
      it: 'Uomo che gli fa spuntare la coda',
    },
    summary: {
      en: 'A spell of Hagrid’s leaves Dudley with a pig’s tail.',
      it: 'Un incantesimo di Hagrid fa spuntare a Dudley una coda da maiale.',
    },
  },
  // Vernon Dursley
  vernonPetunia: {
    character: 'petunia-dursley',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Vernon and Petunia want nothing to do with anything strange.',
      it: 'Vernon e Petunia non vogliono avere a che fare con niente di strano.',
    },
  },
  vernonDudley: {
    character: 'dudley-dursley',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Vernon gives Dudley a pile of presents for his birthday.',
      it: 'Vernon riempie Dudley di regali per il suo compleanno.',
    },
  },
  vernonHarry: {
    character: 'harry-potter',
    type: { en: 'Nephew he punishes', it: 'Nipote che punisce' },
    summary: {
      en: 'After the trip to the zoo Vernon locks Harry in the cupboard under the stairs.',
      it: 'Dopo la gita allo zoo Vernon chiude Harry nel ripostiglio del sottoscala.',
    },
  },
  vernonHarryLetters: {
    character: 'harry-potter',
    type: {
      en: 'Nephew he keeps from magic',
      it: 'Nipote che tiene lontano dalla magia',
    },
    summary: {
      en: 'Vernon destroys a letter addressed to Harry, and takes the whole family to a remote house so that no more can reach him.',
      it: 'Vernon distrugge una lettera indirizzata a Harry e porta tutta la famiglia in una casa isolata, perché non ne arrivino altre.',
    },
  },
  vernonHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Visitor he cannot stop',
      it: 'Visitatore che non riesce a fermare',
    },
    summary: {
      en: 'Hagrid breaks down the door, gives Harry his letter and tells him that he is a wizard.',
      it: 'Hagrid butta giù la porta, dà a Harry la lettera e gli dice che è un mago.',
    },
  },
  // Ollivander
  ollivanderHarry: {
    character: 'harry-potter',
    type: { en: 'Customer', it: 'Cliente' },
    summary: {
      en: 'Ollivander sells Harry a wand of holly and phoenix feather, whose twin is Lord Voldemort’s.',
      it: 'Olivander vende a Harry una bacchetta di agrifoglio e piuma di fenice, gemella di quella di Lord Voldemort.',
    },
  },
  // Quirrell
  quirrellHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he meets in London', it: 'Ragazzo che incontra a Londra' },
    summary: {
      en: 'Quirrell meets Harry while Hagrid is taking him to buy his school things.',
      it: 'Raptor incontra Harry mentre Hagrid lo accompagna a comprare il materiale per la scuola.',
    },
  },
  quirrellHarryKill: {
    character: 'harry-potter',
    type: { en: 'Boy he tries to kill', it: 'Ragazzo che cerca di uccidere' },
    summary: {
      en: 'Quirrell jinxes Harry’s broom during a match. In front of the Mirror of Erised he attacks him, and is burned by his touch.',
      it: 'Raptor strega la scopa di Harry durante una partita. Davanti allo Specchio delle Brame lo aggredisce, e il contatto con lui lo brucia.',
    },
  },
  quirrellSnape: {
    character: 'severus-snape',
    type: { en: 'Colleague who questions him', it: 'Collega che lo interroga' },
    summary: {
      en: 'Harry hears Snape question Quirrell in secret, and Quirrell seems afraid of him.',
      it: 'Harry sente Piton interrogare Raptor di nascosto, e Raptor sembra averne paura.',
    },
  },
  quirrellSnapeTruth: {
    character: 'severus-snape',
    type: {
      en: 'Colleague who suspected him',
      it: 'Collega che sospettava di lui',
    },
    summary: {
      en: 'Snape suspected Quirrell and tried to stop him from reaching the Philosopher’s Stone.',
      it: 'Piton sospettava di Raptor e ha cercato di impedirgli di arrivare alla Pietra Filosofale.',
    },
  },
  quirrellVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master', it: 'Padrone' },
    summary: {
      en: 'Quirrell served Voldemort and hid his face under the turban.',
      it: 'Raptor serviva Voldemort e ne nascondeva il volto sotto il turbante.',
    },
  },
  // Ron Weasley
  ronHarry: {
    character: 'harry-potter',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Ron shares a compartment with Harry on the Hogwarts Express.',
      it: 'Ron divide con Harry uno scompartimento dell’Espresso per Hogwarts.',
    },
  },
  ronHarryStone: {
    character: 'harry-potter',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'Ron goes with Harry to look for the Philosopher’s Stone. In a game of chess he lets himself be taken so that Harry can go on.',
      it: 'Ron va con Harry a cercare la Pietra Filosofale. In una partita a scacchi si fa mangiare perché Harry possa proseguire.',
    },
  },
  ronHermione: {
    character: 'hermione-granger',
    type: { en: 'Friend he first offends', it: 'Amica che prima offende' },
    summary: {
      en: 'Ron hurts Hermione with a remark, then helps Harry to save her from a troll. From then on they are friends.',
      it: 'Ron ferisce Hermione con una battuta, poi aiuta Harry a salvarla da un troll. Da allora sono amici.',
    },
  },
  ronDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy who insults him', it: 'Ragazzo che lo insulta' },
    summary: {
      en: 'Draco insults Ron in front of Harry.',
      it: 'Draco insulta Ron davanti a Harry.',
    },
  },
  ronPercy: {
    character: 'percy-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Percy is a prefect when Ron starts at Hogwarts.',
      it: 'Percy è prefetto quando Ron comincia la scuola a Hogwarts.',
    },
  },
  ronFred: {
    character: 'fred-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Fred is one of the twins, and is already at Hogwarts when Ron starts.',
      it: 'Fred è uno dei gemelli ed è già a Hogwarts quando Ron inizia.',
    },
  },
  ronGeorge: {
    character: 'george-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'George is one of the twins, and is already at Hogwarts when Ron starts.',
      it: 'George è uno dei gemelli ed è già a Hogwarts quando Ron inizia.',
    },
  },
  ronGinny: {
    character: 'ginny-weasley',
    type: { en: 'Younger sister', it: 'Sorella minore' },
    summary: {
      en: 'Ginny is not at Hogwarts yet when Ron leaves for his first year.',
      it: 'Ginny non va ancora a Hogwarts quando Ron parte per il primo anno.',
    },
  },
  // Hermione Granger
  hermioneNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy she helps', it: 'Ragazzo che aiuta' },
    summary: {
      en: 'On the Hogwarts Express Hermione helps Neville to look for his toad.',
      it: 'Sull’Espresso per Hogwarts Hermione aiuta Neville a cercare il suo rospo.',
    },
  },
  hermioneNevilleSpell: {
    character: 'neville-longbottom',
    type: { en: 'Friend she has to stop', it: 'Amico che deve fermare' },
    summary: {
      en: 'Neville tries to keep Hermione, Harry and Ron from going out at night. She stops him with a spell.',
      it: 'Neville cerca di impedire a Hermione, Harry e Ron di uscire di notte. Lei lo blocca con un incantesimo.',
    },
  },
  hermioneHarry: {
    character: 'harry-potter',
    type: { en: 'Student in her house', it: 'Studente della sua casa' },
    summary: {
      en: 'Harry starts at Hogwarts with Hermione, and is sorted into Gryffindor too.',
      it: 'Harry comincia Hogwarts insieme a Hermione e viene assegnato anche lui a Grifondoro.',
    },
  },
  hermioneHarryFriend: {
    character: 'harry-potter',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Harry and Ron save Hermione from a troll at Hallowe’en. From then on the three are friends.',
      it: 'Harry e Ron salvano Hermione da un troll la sera di Halloween. Da allora i tre sono amici.',
    },
  },
  hermioneRon: {
    character: 'ron-weasley',
    type: { en: 'Student in her house', it: 'Studente della sua casa' },
    summary: {
      en: 'Ron starts at Hogwarts with Hermione, and is sorted into Gryffindor too.',
      it: 'Ron comincia Hogwarts insieme a Hermione e viene assegnato anche lui a Grifondoro.',
    },
  },
  hermioneRonFriend: {
    character: 'ron-weasley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Ron offends Hermione, then comes with Harry to save her from a troll. From then on they are friends.',
      it: 'Ron offende Hermione, poi va con Harry a salvarla da un troll. Da allora sono amici.',
    },
  },
  hermioneSnape: {
    character: 'severus-snape',
    type: { en: 'Teacher she suspects', it: 'Insegnante di cui sospetta' },
    summary: {
      en: 'Hermione thinks that Snape is cursing Harry’s broom during a match, and sets fire to his robes.',
      it: 'Hermione crede che Piton stia stregando la scopa di Harry durante una partita, e dà fuoco alla veste di Piton.',
    },
  },
  hermioneSnapeTruth: {
    character: 'severus-snape',
    type: {
      en: 'Teacher she suspects wrongly',
      it: 'Insegnante di cui sospetta a torto',
    },
    summary: {
      en: 'Hermione thinks that Snape is cursing Harry’s broom, and sets fire to his robes. The culprit was Quirrell.',
      it: 'Hermione crede che Piton stia stregando la scopa di Harry e dà fuoco alla veste di Piton. Il colpevole era Raptor.',
    },
  },
  hermioneHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Hermione is there when Hagrid’s dragon hatches in his hut.',
      it: 'Hermione è presente quando il drago di Hagrid esce dall’uovo, nella sua capanna.',
    },
  },
  // Neville Longbottom
  nevilleHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who helps him', it: 'Ragazza che lo aiuta' },
    summary: {
      en: 'On the Hogwarts Express Hermione helps Neville to look for his toad.',
      it: 'Sull’Espresso per Hogwarts Hermione aiuta Neville a cercare il suo rospo.',
    },
  },
  nevilleHermioneSpell: {
    character: 'hermione-granger',
    type: { en: 'Friend who stops him', it: 'Amica che lo ferma' },
    summary: {
      en: 'Neville tries to keep Hermione, Harry and Ron from going out at night, and Hermione stops him with a spell.',
      it: 'Neville cerca di impedire a Hermione, Harry e Ron di uscire di notte, e Hermione lo blocca con un incantesimo.',
    },
  },
  nevilleHarry: {
    character: 'harry-potter',
    type: { en: 'Student in his house', it: 'Studente della sua casa' },
    summary: {
      en: 'Harry starts at Hogwarts with Neville, and is sorted into Gryffindor too.',
      it: 'Harry comincia Hogwarts insieme a Neville e viene assegnato anche lui a Grifondoro.',
    },
  },
  nevilleHarryBall: {
    character: 'harry-potter',
    type: { en: 'Boy who defends him', it: 'Ragazzo che lo difende' },
    summary: {
      en: 'Draco takes the Remembrall that Neville has dropped, and Harry flies after him to get it back.',
      it: 'Draco prende la Ricordella che Neville ha perso, e Harry lo insegue in volo per riaverla.',
    },
  },
  nevilleDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy who torments him', it: 'Ragazzo che lo tormenta' },
    summary: {
      en: 'Draco takes the Remembrall that Neville drops in the first flying lesson.',
      it: 'Draco prende la Ricordella che Neville perde alla prima lezione di volo.',
    },
  },
  nevilleCrabbe: {
    character: 'crabbe',
    type: { en: 'Boy he fights', it: 'Ragazzo con cui si batte' },
    summary: {
      en: 'Neville takes on Crabbe and Goyle in the stands during a match, and ends up in the hospital wing.',
      it: 'Neville affronta Tiger e Goyle sugli spalti durante una partita e finisce in infermeria.',
    },
  },
  nevilleGoyle: {
    character: 'goyle',
    type: { en: 'Boy he fights', it: 'Ragazzo con cui si batte' },
    summary: {
      en: 'Neville takes on Goyle and Crabbe in the stands during a match, and ends up in the hospital wing.',
      it: 'Neville affronta Goyle e Tiger sugli spalti durante una partita e finisce in infermeria.',
    },
  },
  nevilleDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who rewards him', it: 'Preside che lo premia' },
    summary: {
      en: 'Dumbledore gives Neville ten points for standing up to his friends, and Gryffindor wins the House Cup.',
      it: 'Silente assegna a Neville dieci punti per aver affrontato i suoi amici, e Grifondoro vince la Coppa delle Case.',
    },
  },
  // Draco Malfoy
  dracoHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who turns him down', it: 'Ragazzo che lo respinge' },
    summary: {
      en: 'Draco offers Harry his friendship, and Harry refuses it.',
      it: 'Draco offre a Harry la sua amicizia, e Harry la rifiuta.',
    },
  },
  dracoHarryForest: {
    character: 'harry-potter',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Harry refused Draco’s friendship. In detention in the Forbidden Forest the two see a hooded figure, and Draco runs away.',
      it: 'Harry ha rifiutato l’amicizia di Draco. In punizione nella Foresta Proibita i due vedono una figura incappucciata, e Draco scappa.',
    },
  },
  dracoRon: {
    character: 'ron-weasley',
    type: { en: 'Boy he insults', it: 'Ragazzo che insulta' },
    summary: {
      en: 'Draco insults Ron in front of Harry.',
      it: 'Draco insulta Ron davanti a Harry.',
    },
  },
  dracoCrabbe: {
    character: 'crabbe',
    type: { en: 'Boy who follows him', it: 'Ragazzo che lo segue' },
    summary: {
      en: 'Crabbe is at Draco’s side when Harry refuses his friendship.',
      it: 'Tiger è al fianco di Draco quando Harry rifiuta la sua amicizia.',
    },
  },
  dracoGoyle: {
    character: 'goyle',
    type: { en: 'Boy who follows him', it: 'Ragazzo che lo segue' },
    summary: {
      en: 'Goyle is at Draco’s side when Harry refuses his friendship.',
      it: 'Goyle è al fianco di Draco quando Harry rifiuta la sua amicizia.',
    },
  },
  dracoNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy he torments', it: 'Ragazzo che tormenta' },
    summary: {
      en: 'Draco takes the Remembrall that Neville drops in the first flying lesson.',
      it: 'Draco prende la Ricordella che Neville perde alla prima lezione di volo.',
    },
  },
  // Crabbe
  crabbeDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy he follows', it: 'Ragazzo che segue' },
    summary: {
      en: 'Crabbe is at Draco’s side when Harry refuses his friendship.',
      it: 'Tiger è al fianco di Draco quando Harry rifiuta la sua amicizia.',
    },
  },
  crabbeGoyle: {
    character: 'goyle',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'Crabbe and Goyle go around with Draco.',
      it: 'Tiger e Goyle vanno in giro con Draco.',
    },
  },
  crabbeNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy he fights', it: 'Ragazzo con cui si batte' },
    summary: {
      en: 'Crabbe and Goyle fight Neville in the stands during a match.',
      it: 'Tiger e Goyle si battono con Neville sugli spalti durante una partita.',
    },
  },
  // Goyle
  goyleDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy he follows', it: 'Ragazzo che segue' },
    summary: {
      en: 'Goyle is at Draco’s side when Harry refuses his friendship.',
      it: 'Goyle è al fianco di Draco quando Harry rifiuta la sua amicizia.',
    },
  },
  goyleCrabbe: {
    character: 'crabbe',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'Goyle and Crabbe go around with Draco.',
      it: 'Goyle e Tiger vanno in giro con Draco.',
    },
  },
  goyleRon: {
    character: 'ron-weasley',
    type: { en: 'Boy whose rat bites him', it: 'Ragazzo il cui topo lo morde' },
    summary: {
      en: 'On the train Ron’s rat bites Goyle’s finger, and Goyle runs off with Draco and Crabbe.',
      it: 'Sul treno il topo di Ron morde un dito a Goyle, che scappa con Draco e Tiger.',
    },
  },
  goyleNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy he fights', it: 'Ragazzo con cui si batte' },
    summary: {
      en: 'Goyle and Crabbe fight Neville in the stands during a match.',
      it: 'Goyle e Tiger si battono con Neville sugli spalti durante una partita.',
    },
  },
  // Percy Weasley
  percyRon: {
    character: 'ron-weasley',
    type: { en: 'Younger brother', it: 'Fratello minore' },
    summary: {
      en: 'Percy is a prefect when Ron starts at Hogwarts.',
      it: 'Percy è prefetto quando Ron comincia la scuola a Hogwarts.',
    },
  },
  percyFred: {
    character: 'fred-weasley',
    type: { en: 'Younger brother', it: 'Fratello minore' },
    summary: {
      en: 'Fred is one of the twins, and is at Hogwarts with Percy.',
      it: 'Fred è uno dei gemelli e studia a Hogwarts con Percy.',
    },
  },
  percyGeorge: {
    character: 'george-weasley',
    type: { en: 'Younger brother', it: 'Fratello minore' },
    summary: {
      en: 'George is one of the twins, and is at Hogwarts with Percy.',
      it: 'George è uno dei gemelli e studia a Hogwarts con Percy.',
    },
  },
  percyGinny: {
    character: 'ginny-weasley',
    type: { en: 'Younger sister', it: 'Sorella minore' },
    summary: {
      en: 'Ginny is not at Hogwarts yet when Percy is a prefect in Ron’s first year.',
      it: 'Ginny non va ancora a Hogwarts quando Percy è prefetto, al primo anno di Ron.',
    },
  },
  percyHarry: {
    character: 'harry-potter',
    type: { en: 'Student in his house', it: 'Studente della sua casa' },
    summary: {
      en: 'Percy is the prefect who leads Harry and the other new students to the Gryffindor common room.',
      it: 'Percy è il prefetto che guida Harry e gli altri nuovi studenti alla sala comune di Grifondoro.',
    },
  },
  // Fred Weasley
  fredGeorge: {
    character: 'george-weasley',
    type: { en: 'Twin brother', it: 'Gemello' },
    summary: {
      en: 'Fred and George are at Hogwarts together.',
      it: 'Fred e George vanno a Hogwarts insieme.',
    },
  },
  fredRon: {
    character: 'ron-weasley',
    type: { en: 'Younger brother', it: 'Fratello minore' },
    summary: {
      en: 'Ron starts at Hogwarts when Fred is already there.',
      it: 'Ron comincia la scuola a Hogwarts quando Fred ci va già.',
    },
  },
  fredPercy: {
    character: 'percy-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Percy is a prefect while Fred is at Hogwarts.',
      it: 'Percy è prefetto mentre Fred è a Hogwarts.',
    },
  },
  fredGinny: {
    character: 'ginny-weasley',
    type: { en: 'Younger sister', it: 'Sorella minore' },
    summary: {
      en: 'Ginny is not at Hogwarts yet when Fred and the others leave for Ron’s first year.',
      it: 'Ginny non va ancora a Hogwarts quando Fred e gli altri partono per il primo anno di Ron.',
    },
  },
  fredHarry: {
    character: 'harry-potter',
    type: { en: 'Teammate', it: 'Compagno di squadra' },
    summary: {
      en: 'Fred and Harry play Quidditch for Gryffindor.',
      it: 'Fred e Harry giocano a Quidditch per Grifondoro.',
    },
  },
  // George Weasley
  georgeFred: {
    character: 'fred-weasley',
    type: { en: 'Twin brother', it: 'Gemello' },
    summary: {
      en: 'George and Fred are at Hogwarts together.',
      it: 'George e Fred vanno a Hogwarts insieme.',
    },
  },
  georgeRon: {
    character: 'ron-weasley',
    type: { en: 'Younger brother', it: 'Fratello minore' },
    summary: {
      en: 'Ron starts at Hogwarts when George is already there.',
      it: 'Ron comincia la scuola a Hogwarts quando George ci va già.',
    },
  },
  georgePercy: {
    character: 'percy-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Percy is a prefect while George is at Hogwarts.',
      it: 'Percy è prefetto mentre George è a Hogwarts.',
    },
  },
  georgeGinny: {
    character: 'ginny-weasley',
    type: { en: 'Younger sister', it: 'Sorella minore' },
    summary: {
      en: 'Ginny is not at Hogwarts yet when George and the others leave for Ron’s first year.',
      it: 'Ginny non va ancora a Hogwarts quando George e gli altri partono per il primo anno di Ron.',
    },
  },
  georgeHarry: {
    character: 'harry-potter',
    type: { en: 'Teammate', it: 'Compagno di squadra' },
    summary: {
      en: 'George and Harry play Quidditch for Gryffindor.',
      it: 'George e Harry giocano a Quidditch per Grifondoro.',
    },
  },
  // Ginny Weasley
  ginnyRon: {
    character: 'ron-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Ginny is at the station when Ron leaves for his first year.',
      it: 'Ginny è alla stazione quando Ron parte per il primo anno.',
    },
  },
  ginnyPercy: {
    character: 'percy-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Percy is a prefect in Ron’s first year, when Ginny is not at Hogwarts yet.',
      it: 'Percy è prefetto al primo anno di Ron, quando Ginny non va ancora a Hogwarts.',
    },
  },
  ginnyFred: {
    character: 'fred-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Fred is one of the twins, and goes to Hogwarts before Ginny.',
      it: 'Fred è uno dei gemelli e va a Hogwarts prima di Ginny.',
    },
  },
  ginnyGeorge: {
    character: 'george-weasley',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'George is one of the twins, and goes to Hogwarts before Ginny.',
      it: 'George è uno dei gemelli e va a Hogwarts prima di Ginny.',
    },
  },
  ginnyHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy she sees at the station',
      it: 'Ragazzo che vede alla stazione',
    },
    summary: {
      en: 'Ginny is with her mother at King’s Cross when Harry asks how to reach the platform.',
      it: 'Ginny è con la madre a King’s Cross quando Harry chiede come si arriva al binario.',
    },
  },
  // Severus Snape
  snapeHarry: {
    character: 'harry-potter',
    type: {
      en: 'First-year he stares at',
      it: 'Studente del primo anno che fissa',
    },
    summary: {
      en: 'At the first feast of the year Snape looks at Harry, whose scar hurts.',
      it: 'Al primo banchetto dell’anno Piton guarda Harry, a cui fa male la cicatrice.',
    },
  },
  snapeHarryClass: {
    character: 'harry-potter',
    type: { en: 'Pupil he humiliates', it: 'Allievo che umilia' },
    summary: {
      en: 'In the first Potions lesson Snape asks Harry questions he cannot answer, in front of the class.',
      it: 'Alla prima lezione di Pozioni Piton fa a Harry domande a cui non sa rispondere, davanti alla classe.',
    },
  },
  snapeHarryTruth: {
    character: 'harry-potter',
    type: { en: 'Pupil he protects', it: 'Allievo sotto la sua protezione' },
    summary: {
      en: 'Snape humiliates Harry in class, but for the whole of Harry’s first year he protects him from Quirrell.',
      it: 'Piton umilia Harry in classe, ma per tutto il primo anno lo protegge da Raptor.',
    },
  },
  snapeHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Pupil who sets fire to his robes',
      it: 'Allieva che gli dà fuoco alla veste',
    },
    summary: {
      en: 'Hermione thinks that Snape is cursing Harry’s broom, and sets fire to his robes to stop him.',
      it: 'Hermione crede che Piton stia stregando la scopa di Harry e, per fermarlo, dà fuoco alla veste di Piton.',
    },
  },
  snapeQuirrell: {
    character: 'quirrell',
    type: { en: 'Colleague he questions', it: 'Collega che interroga' },
    summary: {
      en: 'Harry hears Snape question Quirrell in secret, and Quirrell seems afraid of him.',
      it: 'Harry sente Piton interrogare Raptor di nascosto, e Raptor sembra averne paura.',
    },
  },
  snapeQuirrellTruth: {
    character: 'quirrell',
    type: { en: 'Colleague he suspected', it: 'Collega di cui sospettava' },
    summary: {
      en: 'Snape suspected Quirrell and tried to stop him from reaching the Philosopher’s Stone.',
      it: 'Piton sospettava di Raptor e ha cercato di impedirgli di arrivare alla Pietra Filosofale.',
    },
  },
  snapeFilch: {
    character: 'filch',
    type: { en: 'Caretaker who warns him', it: 'Custode che lo avverte' },
    summary: {
      en: 'Filch goes to Snape when he finds out that a student is out of bed at Christmas.',
      it: 'Gazza va da Piton quando scopre che a Natale uno studente è in giro di notte.',
    },
  },
  // Filch
  filchHarry: {
    character: 'harry-potter',
    type: {
      en: 'Pupil he hunts at night',
      it: 'Allievo a cui dà la caccia di notte',
    },
    summary: {
      en: 'Harry runs from Filch at night, and ends up in front of the three-headed dog.',
      it: 'Harry scappa da Gazza di notte e finisce davanti al cane a tre teste.',
    },
  },
  filchSnape: {
    character: 'severus-snape',
    type: { en: 'Teacher he turns to', it: 'Insegnante a cui si rivolge' },
    summary: {
      en: 'Filch goes to Snape when he finds out that a student is out of bed at Christmas.',
      it: 'Gazza va da Piton quando scopre che a Natale uno studente è in giro di notte.',
    },
  },
  filchPeeves: {
    character: 'peeves',
    type: { en: 'Poltergeist who defies him', it: 'Poltergeist che lo sfida' },
    summary: {
      en: 'Peeves calls Filch when he finds Harry out at night, then refuses to tell him anything.',
      it: 'Pix chiama Gazza quando trova Harry in giro di notte, poi si rifiuta di dirgli qualsiasi cosa.',
    },
  },
  filchHermione: {
    character: 'hermione-granger',
    type: { en: 'Pupil he catches', it: 'Allieva che sorprende' },
    summary: {
      en: 'Filch catches Hermione and Harry at the foot of the tower, at night.',
      it: 'Gazza sorprende Hermione e Harry ai piedi della torre, di notte.',
    },
  },
  // Peeves
  peevesPercy: {
    character: 'percy-weasley',
    type: { en: 'Student he ignores', it: 'Studente che ignora' },
    summary: {
      en: 'Peeves throws walking sticks at Percy and takes no notice of his threats.',
      it: 'Pix tira bastoni da passeggio a Percy e non dà peso alle sue minacce.',
    },
  },
  peevesNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy he hits', it: 'Ragazzo che colpisce' },
    summary: {
      en: 'Peeves drops a bundle of walking sticks on Neville’s head.',
      it: 'Pix lascia cadere un fascio di bastoni da passeggio in testa a Neville.',
    },
  },
  peevesFilch: {
    character: 'filch',
    type: { en: 'Caretaker he annoys', it: 'Custode che infastidisce' },
    summary: {
      en: 'Peeves calls Filch when he finds Harry out at night, then refuses to tell him anything.',
      it: 'Pix chiama Gazza quando trova Harry in giro di notte, poi si rifiuta di dirgli qualsiasi cosa.',
    },
  },
  peevesHarry: {
    character: 'harry-potter',
    type: { en: 'Pupil he gives away', it: 'Allievo che fa scoprire' },
    summary: {
      en: 'Peeves finds Harry and three other first-years out at night and shouts to give them away.',
      it: 'Pix trova Harry e altri tre studenti del primo anno in giro di notte e urla per farli scoprire.',
    },
  },
  peevesHarryBaron: {
    character: 'harry-potter',
    type: { en: 'Pupil who tricks him', it: 'Allievo che lo inganna' },
    summary: {
      en: 'Under the Invisibility Cloak Harry pretends to be the Bloody Baron, and Peeves goes away.',
      it: 'Sotto il Mantello dell’Invisibilità Harry finge di essere il Barone Sanguinario, e Pix se ne va.',
    },
  },
  // Flitwick
  flitwickHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Best pupil in the lesson',
      it: 'Migliore allieva della lezione',
    },
    summary: {
      en: 'Hermione is the first in Flitwick’s class to make a feather fly.',
      it: 'Hermione è la prima della classe di Vitious a far volare una piuma.',
    },
  },
  flitwickRon: {
    character: 'ron-weasley',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'Ron gets the spell wrong in the same lesson, and Hermione corrects him.',
      it: 'Nella stessa lezione Ron sbaglia l’incantesimo, e Hermione lo corregge.',
    },
  },
  flitwickHarry: {
    character: 'harry-potter',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'Harry is in the same lesson, with Ron and Hermione.',
      it: 'Harry è alla stessa lezione, con Ron e Hermione.',
    },
  },
  // Firenze
  firenzeHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he saves', it: 'Ragazzo che salva' },
    summary: {
      en: 'Firenze saves Harry from a hooded figure that was drinking the blood of a unicorn in the Forbidden Forest.',
      it: 'Fiorenzo salva Harry da una figura incappucciata che beveva il sangue di un unicorno nella Foresta Proibita.',
    },
  },
  firenzeVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Enemy he drives away', it: 'Nemico che mette in fuga' },
    summary: {
      en: 'The hooded figure that Firenze drives away from Harry is Lord Voldemort.',
      it: 'La figura incappucciata che Fiorenzo allontana da Harry è Lord Voldemort.',
    },
  },
} satisfies Record<string, Relationship>

const links = philosophersStoneLinks

export const philosophersStoneRelationships = {
  'albus-dumbledore': [
    {
      episode: 1,
      chapter: 1,
      value: [
        links.dumbledoreHarry,
        links.dumbledoreMcgonagall,
        links.dumbledoreHagrid,
      ],
    },
    {
      episode: 2,
      chapter: 4,
      value: [
        links.dumbledoreHarry,
        links.dumbledoreMcgonagallDeputy,
        links.dumbledoreHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 12,
      value: [
        links.dumbledoreHarryMirror,
        links.dumbledoreMcgonagallDeputy,
        links.dumbledoreHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: [
        links.dumbledoreHarryPupil,
        links.dumbledoreMcgonagallDeputy,
        links.dumbledoreHagrid,
        links.dumbledoreNeville,
      ],
    },
  ],
  // Her visit to Hermione's parents is the show's alone; Hermione's record
  // opens there at episode 2.
  'minerva-mcgonagall': [
    {
      episode: 1,
      chapter: 1,
      value: [links.mcgonagallDumbledore, links.mcgonagallHarry],
    },
    {
      episode: 2,
      chapter: 4,
      source: 'chapter',
      value: [links.mcgonagallDumbledoreHead, links.mcgonagallHarry],
    },
    {
      episode: 2,
      chapter: 7,
      source: 'chapter',
      value: [links.mcgonagallDumbledoreHead, links.mcgonagallHarrySorting],
    },
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: [
        links.mcgonagallDumbledoreHead,
        links.mcgonagallHarrySorting,
        links.mcgonagallHermioneParents,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [links.mcgonagallDumbledoreHead, links.mcgonagallHarrySeeker],
    },
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: [
        links.mcgonagallDumbledoreHead,
        links.mcgonagallHarryDetention,
        links.mcgonagallHermioneDetention,
        links.mcgonagallDraco,
      ],
    },
  ],
  'rubeus-hagrid': [
    {
      episode: 1,
      chapter: 1,
      source: 'chapter',
      value: [links.hagridDumbledore, links.hagridHarryBaby],
    },
    {
      episode: 1,
      chapter: 4,
      value: [
        links.hagridHarry,
        links.hagridDumbledore,
        links.hagridVernon,
        links.hagridDudley,
      ],
    },
    // The wiki names the stranger of chapter 17 for the book alone, so the film's
    // entry is this one.
    {
      ...NOT_SHOWN,
      chapter: 14,
      film: 1,
      value: [
        links.hagridHarryFriend,
        links.hagridRon,
        links.hagridHermioneDragon,
        links.hagridDumbledore,
        links.hagridDudley,
      ],
    },
    // Hermione gets him to talk in chapter 14, where the film's shared entry
    // already sits, so the book's own card waits for 15.
    {
      ...NOT_SHOWN,
      chapter: 15,
      value: [
        links.hagridHarryFriend,
        links.hagridRon,
        links.hagridHermione,
        links.hagridDumbledore,
        links.hagridDudley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      value: [
        links.hagridHarryFriend,
        links.hagridRon,
        links.hagridHermione,
        links.hagridDumbledore,
        links.hagridQuirrell,
      ],
    },
  ],
  'harry-potter': [
    {
      episode: 1,
      chapter: 1,
      source: 'chapter',
      value: [
        links.harryVoldemort,
        links.harryDumbledoreBaby,
        links.harryHagridBaby,
        links.harryPetunia,
        links.harryDudleyBaby,
      ],
    },
    {
      episode: 1,
      chapter: 4,
      value: [
        links.harryHagrid,
        links.harryVoldemort,
        links.harryPetuniaKnew,
        links.harryVernon,
        links.harryDudley,
      ],
    },
    {
      episode: 2,
      chapter: 7,
      value: [
        links.harryRon,
        links.harryHermione,
        links.harryHagrid,
        links.harryDraco,
        links.harrySnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 8,
      value: [
        links.harryRon,
        links.harryHermione,
        links.harryHagrid,
        links.harryDraco,
        links.harrySnapeClass,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 10,
      value: [
        links.harryRon,
        links.harryHermioneTroll,
        links.harryHagrid,
        links.harryDraco,
        links.harrySnapeClass,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 13,
      value: [
        links.harryRon,
        links.harryHermioneTroll,
        links.harryHagrid,
        links.harryDraco,
        links.harrySnapeSuspect,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: [
        links.harryRonChess,
        links.harryHermioneTroll,
        links.harryDumbledore,
        links.harrySnapeTruth,
        links.harryVoldemortStone,
      ],
    },
  ],
  'lord-voldemort': [
    { episode: 1, chapter: 1, value: [links.voldemortHarry] },
    {
      ...NOT_SHOWN,
      chapter: 15,
      value: [links.voldemortHarry, links.voldemortFirenze],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: [
        links.voldemortHarryStone,
        links.voldemortQuirrell,
        links.voldemortFirenze,
      ],
    },
  ],
  'petunia-dursley': [
    {
      episode: 1,
      chapter: 1,
      source: 'chapter',
      value: [links.petuniaDudley, links.petuniaHarry],
    },
    {
      episode: 1,
      chapter: 2,
      source: 'chapter',
      value: [links.petuniaVernon, links.petuniaDudley, links.petuniaHarry],
    },
    {
      episode: 1,
      chapter: 4,
      film: 1,
      value: [
        links.petuniaVernon,
        links.petuniaDudley,
        links.petuniaHarryKnew,
        links.petuniaHagrid,
      ],
    },
  ],
  'dudley-dursley': [
    {
      episode: 1,
      chapter: 1,
      source: 'chapter',
      value: [links.dudleyPetunia, links.dudleyHarryBaby],
    },
    {
      episode: 1,
      chapter: 2,
      source: 'chapter',
      value: [links.dudleyPetunia, links.dudleyVernon, links.dudleyHarry],
    },
    {
      episode: 1,
      chapter: 4,
      film: 1,
      value: [
        links.dudleyPetunia,
        links.dudleyVernon,
        links.dudleyHarry,
        links.dudleyHagrid,
      ],
    },
  ],
  'vernon-dursley': [
    {
      episode: 1,
      chapter: 2,
      source: 'chapter',
      value: [links.vernonPetunia, links.vernonDudley, links.vernonHarry],
    },
    {
      episode: 1,
      chapter: 3,
      source: 'chapter',
      value: [
        links.vernonPetunia,
        links.vernonDudley,
        links.vernonHarryLetters,
      ],
    },
    {
      episode: 1,
      chapter: 4,
      film: 1,
      value: [
        links.vernonPetunia,
        links.vernonDudley,
        links.vernonHarryLetters,
        links.vernonHagrid,
      ],
    },
  ],
  'ollivander': [
    { episode: 2, chapter: 5, film: 1, value: [links.ollivanderHarry] },
  ],
  'quirrell': [
    { episode: 2, chapter: 5, value: [links.quirrellHarry] },
    {
      ...NOT_SHOWN,
      chapter: 13,
      value: [links.quirrellSnape, links.quirrellHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: [
        links.quirrellVoldemort,
        links.quirrellHarryKill,
        links.quirrellSnapeTruth,
      ],
    },
  ],
  'ron-weasley': [
    {
      episode: 2,
      chapter: 6,
      value: [
        links.ronHarry,
        links.ronDraco,
        links.ronPercy,
        links.ronFred,
        links.ronGeorge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 10,
      value: [
        links.ronHarry,
        links.ronHermione,
        links.ronDraco,
        links.ronPercy,
        links.ronGinny,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      film: 1,
      value: [
        links.ronHarryStone,
        links.ronHermione,
        links.ronDraco,
        links.ronPercy,
        links.ronGinny,
      ],
    },
  ],
  'hermione-granger': [
    {
      episode: 2,
      chapter: 6,
      source: 'chapter',
      value: [links.hermioneNeville],
    },
    {
      episode: 2,
      chapter: 7,
      value: [links.hermioneNeville, links.hermioneHarry, links.hermioneRon],
    },
    {
      ...NOT_SHOWN,
      chapter: 10,
      value: [
        links.hermioneHarryFriend,
        links.hermioneRonFriend,
        links.hermioneNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 11,
      value: [
        links.hermioneHarryFriend,
        links.hermioneRonFriend,
        links.hermioneNeville,
        links.hermioneSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 14,
      value: [
        links.hermioneHarryFriend,
        links.hermioneRonFriend,
        links.hermioneNeville,
        links.hermioneSnape,
        links.hermioneHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      value: [
        links.hermioneHarryFriend,
        links.hermioneRonFriend,
        links.hermioneNevilleSpell,
        links.hermioneSnape,
        links.hermioneHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: [
        links.hermioneHarryFriend,
        links.hermioneRonFriend,
        links.hermioneNevilleSpell,
        links.hermioneSnapeTruth,
        links.hermioneHagrid,
      ],
    },
  ],
  'neville-longbottom': [
    {
      episode: 2,
      chapter: 6,
      source: 'chapter',
      value: [links.nevilleHermione],
    },
    {
      episode: 2,
      chapter: 7,
      value: [links.nevilleHermione, links.nevilleHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [
        links.nevilleHermione,
        links.nevilleHarryBall,
        links.nevilleDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 13,
      value: [
        links.nevilleHermione,
        links.nevilleHarryBall,
        links.nevilleDraco,
        links.nevilleCrabbe,
        links.nevilleGoyle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      value: [
        links.nevilleHermioneSpell,
        links.nevilleHarryBall,
        links.nevilleDraco,
        links.nevilleCrabbe,
        links.nevilleGoyle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: [
        links.nevilleHermioneSpell,
        links.nevilleHarryBall,
        links.nevilleDraco,
        links.nevilleDumbledore,
      ],
    },
  ],
  'draco-malfoy': [
    {
      episode: 2,
      chapter: 6,
      value: [
        links.dracoHarry,
        links.dracoRon,
        links.dracoCrabbe,
        links.dracoGoyle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [
        links.dracoHarry,
        links.dracoRon,
        links.dracoCrabbe,
        links.dracoGoyle,
        links.dracoNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: [
        links.dracoHarryForest,
        links.dracoRon,
        links.dracoCrabbe,
        links.dracoGoyle,
        links.dracoNeville,
      ],
    },
  ],
  'crabbe': [
    {
      episode: 2,
      chapter: 6,
      film: 1,
      value: [links.crabbeDraco, links.crabbeGoyle],
    },
    {
      episode: 8,
      chapter: 13,
      source: 'chapter',
      value: [links.crabbeDraco, links.crabbeGoyle, links.crabbeNeville],
    },
  ],
  // Ron's rat bites him in the book and the show, not in the film. The film's
  // entry is the book's at chapter 6, so the book's own card waits for 7.
  'goyle': [
    {
      ...NOT_SHOWN,
      chapter: 6,
      film: 1,
      value: [links.goyleDraco, links.goyleCrabbe],
    },
    {
      episode: 2,
      chapter: 6,
      source: 'episode',
      value: [links.goyleDraco, links.goyleCrabbe, links.goyleRon],
    },
    {
      episode: 8,
      chapter: 7,
      source: 'chapter',
      value: [links.goyleDraco, links.goyleCrabbe, links.goyleRon],
    },
    {
      episode: 8,
      chapter: 13,
      source: 'chapter',
      value: [
        links.goyleDraco,
        links.goyleCrabbe,
        links.goyleRon,
        links.goyleNeville,
      ],
    },
  ],
  'percy-weasley': [
    {
      episode: 2,
      chapter: 6,
      source: 'chapter',
      value: [
        links.percyRon,
        links.percyFred,
        links.percyGeorge,
        links.percyGinny,
      ],
    },
    {
      episode: 2,
      chapter: 7,
      film: 1,
      value: [
        links.percyRon,
        links.percyFred,
        links.percyGeorge,
        links.percyGinny,
        links.percyHarry,
      ],
    },
  ],
  'fred-weasley': [
    {
      episode: 2,
      chapter: 6,
      value: [
        links.fredGeorge,
        links.fredRon,
        links.fredPercy,
        links.fredGinny,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: [
        links.fredGeorge,
        links.fredRon,
        links.fredPercy,
        links.fredGinny,
        links.fredHarry,
      ],
    },
  ],
  'george-weasley': [
    {
      episode: 2,
      chapter: 6,
      value: [
        links.georgeFred,
        links.georgeRon,
        links.georgePercy,
        links.georgeGinny,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: [
        links.georgeFred,
        links.georgeRon,
        links.georgePercy,
        links.georgeGinny,
        links.georgeHarry,
      ],
    },
  ],
  'ginny-weasley': [
    {
      episode: 2,
      chapter: 6,
      film: 1,
      value: [
        links.ginnyRon,
        links.ginnyPercy,
        links.ginnyFred,
        links.ginnyGeorge,
        links.ginnyHarry,
      ],
    },
  ],
  'severus-snape': [
    { episode: 2, chapter: 7, value: [links.snapeHarry] },
    { ...NOT_SHOWN, chapter: 8, value: [links.snapeHarryClass] },
    {
      ...NOT_SHOWN,
      chapter: 11,
      value: [links.snapeHarryClass, links.snapeHermione],
    },
    // Filch fetches him in the book; in the film he interrupts him and Quirrell.
    {
      ...NOT_SHOWN,
      chapter: 12,
      value: [links.snapeHarryClass, links.snapeHermione, links.snapeFilch],
    },
    {
      ...NOT_SHOWN,
      chapter: 13,
      value: [
        links.snapeHarryClass,
        links.snapeHermione,
        links.snapeQuirrell,
        links.snapeFilch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: [
        links.snapeHarryTruth,
        links.snapeQuirrellTruth,
        links.snapeHermione,
        links.snapeFilch,
      ],
    },
  ],
  // Peeves is in no film, so the entry a film reader gets leaves him out.
  'filch': [
    { ...NOT_SHOWN, chapter: 9, value: [links.filchHarry, links.filchPeeves] },
    {
      ...NOT_SHOWN,
      chapter: 12,
      film: 1,
      value: [links.filchHarry, links.filchSnape],
    },
    {
      episode: 8,
      chapter: 13,
      source: 'chapter',
      value: [links.filchHarry, links.filchSnape, links.filchPeeves],
    },
    {
      episode: 8,
      chapter: 14,
      source: 'chapter',
      value: [
        links.filchHarry,
        links.filchHermione,
        links.filchSnape,
        links.filchPeeves,
      ],
    },
  ],
  'peeves': [
    {
      ...NOT_SHOWN,
      chapter: 7,
      value: [links.peevesPercy, links.peevesNeville],
    },
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [
        links.peevesFilch,
        links.peevesHarry,
        links.peevesPercy,
        links.peevesNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      value: [
        links.peevesFilch,
        links.peevesHarryBaron,
        links.peevesPercy,
        links.peevesNeville,
      ],
    },
  ],
  'flitwick': [
    {
      ...NOT_SHOWN,
      chapter: 10,
      film: 1,
      value: [links.flitwickHermione, links.flitwickRon, links.flitwickHarry],
    },
  ],
  'firenze': [
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: [links.firenzeHarry, links.firenzeVoldemort],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
