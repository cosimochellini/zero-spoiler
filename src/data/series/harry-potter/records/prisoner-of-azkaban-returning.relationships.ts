import type { Relationship, Timeline } from '~/data/types'

import { returningLinks as second } from './chamber-of-secrets-returning.relationships'
import { philosophersStoneLinks as first } from './philosophers-stone.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the third story adds to the cards of the first story’s characters.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const azkabanReturningLinks = {
  // harry-potter
  harrySiriusHunter: {
    character: 'sirius-black',
    type: { en: 'Prisoner on the run', it: 'Prigioniero in fuga' },
    summary: {
      en: 'Harry overhears Arthur and Molly. Arthur fears that Sirius Black has escaped from Azkaban to kill him.',
      it: 'Harry sente per caso Arthur e Molly. Arthur teme che Sirius Black sia evaso da Azkaban per ucciderlo.',
    },
  },
  harryMarge: {
    character: 'aunt-marge',
    type: { en: 'Guest he inflates', it: 'Ospite che gonfia' },
    summary: {
      en: 'Aunt Marge insults Harry’s parents. He loses his temper, and his magic blows her up like a balloon.',
      it: 'Zia Marge insulta i genitori di Harry. Lui perde la calma, e la sua magia la gonfia come un pallone.',
    },
  },
  harryDementors: {
    character: 'dementors',
    type: {
      en: 'Guards who make him faint',
      it: 'Guardie che lo fanno svenire',
    },
    summary: {
      en: 'A Dementor comes into Harry’s compartment on the train, and Harry faints.',
      it: 'Un Dissennatore entra nello scompartimento di Harry sul treno, e Harry sviene.',
    },
  },
  harryLupin: {
    character: 'remus-lupin',
    type: { en: 'New teacher', it: 'Nuovo insegnante' },
    summary: {
      en: 'Lupin drives the Dementor away on the train and gives Harry some chocolate.',
      it: 'Lupin scaccia il Dissennatore sul treno e dà a Harry del cioccolato.',
    },
  },
  harryLupinPatronus: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher who shows him how to defend himself',
      it: 'Insegnante che gli mostra come difendersi',
    },
    summary: {
      en: 'Lupin teaches Harry the Patronus, the spell that drives Dementors away.',
      it: 'Lupin insegna a Harry il Patronus, l’incantesimo che scaccia i Dissennatori.',
    },
  },
  harrySiriusGodfather: {
    character: 'sirius-black',
    type: { en: 'Godfather', it: 'Padrino' },
    summary: {
      en: 'In the Three Broomsticks Harry hears who his godfather is. Fudge says that Sirius betrayed Harry’s parents to Voldemort.',
      it: 'Ai Tre Manici di Scopa Harry scopre chi è il suo padrino. Caramell dice che Sirius ha tradito i genitori di Harry e li ha consegnati a Voldemort.',
    },
  },
  harrySiriusInnocent: {
    character: 'sirius-black',
    type: { en: 'Innocent godfather', it: 'Padrino innocente' },
    summary: {
      en: 'Sirius did not betray Harry’s parents. He tells Harry the truth in the Shrieking Shack.',
      it: 'Sirius non ha tradito i genitori di Harry. Gli racconta la verità nella Stamberga Strillante.',
    },
  },
  harryPettigrew: {
    character: 'peter-pettigrew',
    type: {
      en: 'Wizard who betrayed his parents',
      it: 'Mago che ha tradito i suoi genitori',
    },
    summary: {
      en: 'Peter Pettigrew betrayed the Potters to Voldemort. Harry stops Sirius and Lupin from killing him.',
      it: 'Peter Minus ha tradito i Potter e li ha consegnati a Voldemort. Harry impedisce a Sirius e Lupin di ucciderlo.',
    },
  },
  harryHermioneTime: {
    character: 'hermione-granger',
    type: {
      en: 'Friend who takes him back in time',
      it: 'Amica che lo porta indietro nel tempo',
    },
    summary: {
      en: 'With Hermione’s Time-Turner, she and Harry go back three hours and save Buckbeak and Sirius.',
      it: 'Con la Giratempo di Hermione, lei e Harry tornano indietro di tre ore e salvano Fierobecco e Sirius.',
    },
  },
  harryRonShack: {
    character: 'ron-weasley',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'Sirius, in the shape of a dog, drags Ron under the Whomping Willow. Harry and Hermione go in after him.',
      it: 'Sirius, in forma di cane, trascina Ron sotto il Platano Picchiatore. Harry e Hermione lo seguono.',
    },
  },
  harrySiriusFree: {
    character: 'sirius-black',
    type: { en: 'Godfather he saves', it: 'Padrino che salva' },
    summary: {
      en: 'Sirius is innocent. Harry and Hermione free him before the Dementors can take his soul, and he flies away on Buckbeak.',
      it: 'Sirius è innocente. Harry e Hermione lo liberano prima che i Dissennatori gli prendano l’anima, e lui vola via su Fierobecco.',
    },
  },
  harryLupinGoodbye: {
    character: 'remus-lupin',
    type: { en: 'Teacher who leaves', it: 'Insegnante che se ne va' },
    summary: {
      en: 'Lupin teaches Harry to drive Dementors away with a Patronus. He leaves Hogwarts when people learn that he is a werewolf.',
      it: 'Lupin insegna a Harry a scacciare i Dissennatori con un Patronus. Lascia Hogwarts quando si viene a sapere che è un lupo mannaro.',
    },
  },
  // ron-weasley
  ronHermioneCat: {
    character: 'hermione-granger',
    type: { en: 'Friend he quarrels with', it: 'Amica con cui litiga' },
    summary: {
      en: 'Ron is angry with Hermione because her new cat goes after Scabbers.',
      it: 'Ron è arrabbiato con Hermione perché il suo nuovo gatto dà la caccia a Crosta.',
    },
  },
  ronScabbers: {
    character: 'scabbers',
    type: { en: 'His rat', it: 'Il suo topo' },
    summary: {
      en: 'Scabbers is not well, and Ron is worried about him.',
      it: 'Crosta non sta bene, e Ron è preoccupato per lui.',
    },
  },
  ronCrookshanks: {
    character: 'crookshanks',
    type: { en: 'Hermione’s cat', it: 'Gatto di Hermione' },
    summary: {
      en: 'Hermione’s new cat goes after Scabbers from the very first day, and Ron gets angry with him.',
      it: 'Il nuovo gatto di Hermione dà la caccia a Crosta fin dal primo giorno, e Ron si arrabbia con lui.',
    },
  },
  ronCrookshanksOwl: {
    character: 'crookshanks',
    type: { en: 'Hermione’s cat', it: 'Gatto di Hermione' },
    summary: {
      en: 'For months Ron cannot stand Crookshanks, who goes after Scabbers. In the end Ron lets the cat check his new owl.',
      it: 'Per mesi Ron non sopporta Grattastinchi, che dà la caccia a Crosta. Alla fine gli fa controllare il suo nuovo gufo.',
    },
  },
  ronHermioneFight: {
    character: 'hermione-granger',
    type: {
      en: 'Friend he stops speaking to',
      it: 'Amica a cui non parla più',
    },
    summary: {
      en: 'Scabbers disappears. Ron blames Hermione’s cat, and the two stop speaking.',
      it: 'Crosta scompare. Ron dà la colpa al gatto di Hermione, e i due smettono di parlarsi.',
    },
  },
  ronHermionePeace: {
    character: 'hermione-granger',
    type: { en: 'Friend he makes peace with', it: 'Amica con cui fa pace' },
    summary: {
      en: 'Ron and Hermione make peace, and he promises to help her defend Buckbeak.',
      it: 'Ron e Hermione fanno pace, e lui promette di aiutarla a difendere Fierobecco.',
    },
  },
  ronSiriusSlash: {
    character: 'sirius-black',
    type: { en: 'Intruder beside his bed', it: 'Intruso accanto al suo letto' },
    summary: {
      en: 'One night Ron wakes up and sees Sirius Black beside his bed with a knife.',
      it: 'Una notte Ron si sveglia e vede Sirius Black accanto al suo letto con un coltello.',
    },
  },
  ronHarryShack: {
    character: 'harry-potter',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'When a dog drags Ron under the Whomping Willow, Harry and Hermione go in to look for him.',
      it: 'Quando un cane trascina Ron sotto il Platano Picchiatore, Harry e Hermione vanno a cercarlo.',
    },
  },
  ronHermioneFriends: {
    character: 'hermione-granger',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'Ron and Hermione quarrel because her cat goes after his rat. In the end they are still friends.',
      it: 'Ron e Hermione litigano perché il gatto di lei dà la caccia al topo di lui. Alla fine restano amici.',
    },
  },
  ronPettigrew: {
    character: 'peter-pettigrew',
    type: { en: 'Wizard who was his rat', it: 'Mago che era il suo topo' },
    summary: {
      en: 'Peter Pettigrew hid for twelve years in the shape of a rat. Ron knew him as Scabbers.',
      it: 'Peter Minus è rimasto nascosto per dodici anni in forma di topo. Ron lo conosceva come Crosta.',
    },
  },
  ronSiriusDog: {
    character: 'sirius-black',
    type: { en: 'Wizard who drags him away', it: 'Mago che lo trascina via' },
    summary: {
      en: 'In the shape of a dog, Sirius drags Ron to the Shrieking Shack. He is after the rat, not the boy.',
      it: 'In forma di cane, Sirius trascina Ron nella Stamberga Strillante. Vuole il topo, non il ragazzo.',
    },
  },
  ronSiriusOwl: {
    character: 'sirius-black',
    type: {
      en: 'Wizard who gives him an owl',
      it: 'Mago che gli regala un gufo',
    },
    summary: {
      en: 'Sirius drags Ron to the Shrieking Shack because he is after the rat. Later he sends him a tiny owl, since Ron has lost his pet.',
      it: 'Sirius trascina Ron nella Stamberga Strillante perché vuole il topo. Poi gli manda un gufo minuscolo, dato che Ron ha perso il suo animale.',
    },
  },
  // hermione-granger
  hermioneRonCat: {
    character: 'ron-weasley',
    type: { en: 'Friend she quarrels with', it: 'Amico con cui litiga' },
    summary: {
      en: 'Ron complains to Hermione because Crookshanks goes after his rat.',
      it: 'Ron si lamenta con Hermione perché Grattastinchi dà la caccia al suo topo.',
    },
  },
  hermioneCrookshanks: {
    character: 'crookshanks',
    type: { en: 'Her cat', it: 'Il suo gatto' },
    summary: {
      en: 'When Crookshanks goes after Scabbers, Hermione takes her cat’s side.',
      it: 'Quando Grattastinchi dà la caccia a Crosta, Hermione prende le difese del suo gatto.',
    },
  },
  hermioneHarryBroom: {
    character: 'harry-potter',
    type: { en: 'Friend she makes angry', it: 'Amico che fa arrabbiare' },
    summary: {
      en: 'Someone sends Harry a broom without a note. Hermione fears that it is cursed and tells McGonagall.',
      it: 'Qualcuno manda a Harry una scopa senza biglietto. Hermione teme che sia stregata e lo dice alla McGranitt.',
    },
  },
  hermioneRonFight: {
    character: 'ron-weasley',
    type: {
      en: 'Friend who stops speaking to her',
      it: 'Amico che non le parla più',
    },
    summary: {
      en: 'Scabbers disappears. Ron blames Crookshanks, and he and Hermione stop speaking.',
      it: 'Crosta scompare. Ron dà la colpa a Grattastinchi, e lui e Hermione smettono di parlarsi.',
    },
  },
  hermioneRonPeace: {
    character: 'ron-weasley',
    type: { en: 'Friend she makes peace with', it: 'Amico con cui fa pace' },
    summary: {
      en: 'Ron and Hermione make peace, and he promises to help her defend Buckbeak.',
      it: 'Ron e Hermione fanno pace, e lui promette di aiutarla a difendere Fierobecco.',
    },
  },
  hermioneDracoHit: {
    character: 'draco-malfoy',
    type: { en: 'Boy she hits', it: 'Ragazzo che colpisce' },
    summary: {
      en: 'Buckbeak is sentenced to death, and Draco finds it funny. Hermione hits him in the face.',
      it: 'Fierobecco è condannato a morte, e Draco lo trova divertente. Hermione lo colpisce in faccia.',
    },
  },
  hermioneTrelawney: {
    character: 'sybill-trelawney',
    type: {
      en: 'Teacher she walks out on',
      it: 'Insegnante che pianta in asso',
    },
    summary: {
      en: 'Trelawney tells Hermione that she has no gift for Divination. Hermione leaves the class and does not go back.',
      it: 'La Cooman dice a Hermione che non è portata per Divinazione. Hermione lascia la lezione e non ci torna più.',
    },
  },
  hermioneHagridCase: {
    character: 'rubeus-hagrid',
    type: { en: 'Friend she helps', it: 'Amico che aiuta' },
    summary: {
      en: 'Hermione helps Hagrid to prepare Buckbeak’s defence.',
      it: 'Hermione aiuta Hagrid a preparare la difesa di Fierobecco.',
    },
  },
  hermioneLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher whose secret she guesses',
      it: 'Insegnante di cui intuisce il segreto',
    },
    summary: {
      en: 'After a lesson on werewolves, Hermione works out that Lupin is one.',
      it: 'Dopo una lezione sui lupi mannari, Hermione capisce che Lupin è uno di loro.',
    },
  },
  hermioneHarryTime: {
    character: 'harry-potter',
    type: {
      en: 'Friend she takes back in time',
      it: 'Amico che porta indietro nel tempo',
    },
    summary: {
      en: 'With her Time-Turner, Hermione goes back three hours with Harry. Together they save Buckbeak and Sirius.',
      it: 'Con la sua Giratempo Hermione torna indietro di tre ore insieme a Harry. I due salvano Fierobecco e Sirius.',
    },
  },
  hermioneRonFriends: {
    character: 'ron-weasley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Hermione and Ron quarrel because her cat goes after his rat. In the end they are still friends.',
      it: 'Hermione e Ron litigano perché il gatto di lei dà la caccia al topo di lui. Alla fine restano amici.',
    },
  },
  // rubeus-hagrid
  hagridDumbledorePost: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who makes him a teacher',
      it: 'Preside che lo fa insegnante',
    },
    summary: {
      en: 'Dumbledore gives Hagrid the post of Care of Magical Creatures teacher.',
      it: 'Silente affida a Hagrid la cattedra di Cura delle Creature Magiche.',
    },
  },
  hagridBuckbeak: {
    character: 'buckbeak',
    type: { en: 'Hippogriff he looks after', it: 'Ippogrifo di cui si occupa' },
    summary: {
      en: 'Hagrid shows Buckbeak to the class at his first lesson. Draco insults him and gets hurt.',
      it: 'Hagrid presenta Fierobecco alla classe nella sua prima lezione. Draco lo insulta e resta ferito.',
    },
  },
  hagridDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Pupil hurt at his lesson',
      it: 'Allievo ferito alla sua lezione',
    },
    summary: {
      en: 'Draco does not listen to Hagrid’s warnings. Buckbeak hurts him, and Hagrid fears that he will get the blame.',
      it: 'Draco non ascolta gli avvertimenti di Hagrid. Fierobecco lo ferisce, e Hagrid teme che daranno la colpa a lui.',
    },
  },
  hagridHermioneCase: {
    character: 'hermione-granger',
    type: { en: 'Friend who helps him', it: 'Amica che lo aiuta' },
    summary: {
      en: 'Hermione helps Hagrid to prepare Buckbeak’s defence.',
      it: 'Hermione aiuta Hagrid a preparare la difesa di Fierobecco.',
    },
  },
  hagridBuckbeakTrial: {
    character: 'buckbeak',
    type: {
      en: 'Hippogriff he cannot defend',
      it: 'Ippogrifo che non riesce a difendere',
    },
    summary: {
      en: 'Buckbeak is sentenced to death for hurting Draco, and Hagrid is in despair.',
      it: 'Fierobecco è condannato a morte per aver ferito Draco, e Hagrid è disperato.',
    },
  },
  hagridLucius: {
    character: 'lucius-malfoy',
    type: {
      en: 'Man who goes after Buckbeak',
      it: 'Uomo che se la prende con Fierobecco',
    },
    summary: {
      en: 'Buckbeak hurts Lucius’s son at Hagrid’s lesson. Lucius has the hippogriff sentenced to death.',
      it: 'Fierobecco ferisce il figlio di Lucius alla lezione di Hagrid. Lucius fa condannare a morte l’ippogrifo.',
    },
  },
  hagridBuckbeakFree: {
    character: 'buckbeak',
    type: { en: 'Hippogriff who gets away', it: 'Ippogrifo che si salva' },
    summary: {
      en: 'Buckbeak is sentenced to death for hurting Draco. Just before the execution Harry and Hermione set him free.',
      it: 'Fierobecco è condannato a morte per aver ferito Draco. Subito prima dell’esecuzione Harry e Hermione lo liberano.',
    },
  },
  hagridMacnair: {
    character: 'macnair',
    type: {
      en: 'Executioner who comes to his hut',
      it: 'Boia che arriva alla sua capanna',
    },
    summary: {
      en: 'Macnair comes to Hagrid’s hut with an axe to execute Buckbeak, but does not find him.',
      it: 'Macnair arriva alla capanna di Hagrid con un’ascia per giustiziare Fierobecco, ma non lo trova.',
    },
  },
  // severus-snape
  snapeNeville: {
    character: 'neville-longbottom',
    type: { en: 'Pupil who fears him most', it: 'Allievo che lo teme di più' },
    summary: {
      en: 'Snape is what Neville fears most. In Lupin’s lesson a Boggart takes Snape’s shape, and Neville dresses it in his grandmother’s clothes.',
      it: 'Piton è la più grande paura di Neville. Alla lezione di Lupin un Molliccio prende l’aspetto di Piton, e Neville gli mette addosso i vestiti di sua nonna.',
    },
  },
  snapeLupinPotion: {
    character: 'remus-lupin',
    type: {
      en: 'Colleague he brews for',
      it: 'Collega per cui prepara una pozione',
    },
    summary: {
      en: 'Snape takes Lupin a potion that he has made for him.',
      it: 'Piton porta a Lupin una pozione che ha preparato per lui.',
    },
  },
  snapeHermioneClass: {
    character: 'hermione-granger',
    type: { en: 'Pupil he humiliates', it: 'Allieva che umilia' },
    summary: {
      en: 'Snape takes Lupin’s class for one lesson. When Hermione answers, he calls her a know-it-all and takes points from Gryffindor.',
      it: 'Piton sostituisce Lupin per una lezione. Quando Hermione risponde, le dà della saccente e toglie punti a Grifondoro.',
    },
  },
  snapeJames: {
    character: 'james-potter',
    type: {
      en: 'Schoolmate who saved his life',
      it: 'Compagno di scuola che gli ha salvato la vita',
    },
    summary: {
      en: 'As a boy, Snape followed Lupin into the tunnel under the Whomping Willow on a full moon. James pulled him back in time.',
      it: 'Da ragazzo Piton seguì Lupin nel passaggio sotto il Platano Picchiatore in una notte di luna piena. James lo tirò indietro in tempo.',
    },
  },
  snapeHarryShack: {
    character: 'harry-potter',
    type: { en: 'Pupil who attacks him', it: 'Allievo che lo attacca' },
    summary: {
      en: 'In the Shrieking Shack Harry wants to hear the whole story. He casts a spell at Snape, who is knocked out.',
      it: 'Nella Stamberga Strillante Harry vuole sentire tutta la storia. Lancia un incantesimo contro Piton, che perde i sensi.',
    },
  },
  snapeSirius: {
    character: 'sirius-black',
    type: { en: 'Man he wants to hand over', it: 'Uomo che vuole consegnare' },
    summary: {
      en: 'Snape finds Sirius in the Shrieking Shack and wants to give him to the Dementors. He will not listen to the truth.',
      it: 'Piton trova Sirius nella Stamberga Strillante e vuole darlo ai Dissennatori. Non vuole ascoltare la verità.',
    },
  },
  snapeLupinSuspect: {
    character: 'remus-lupin',
    type: {
      en: 'Colleague he does not trust',
      it: 'Collega di cui non si fida',
    },
    summary: {
      en: 'Snape believes that Lupin is helping Sirius to get into Hogwarts. He is wrong.',
      it: 'Piton crede che Lupin aiuti Sirius a entrare a Hogwarts. Si sbaglia.',
    },
  },
  snapeLupinSecret: {
    character: 'remus-lupin',
    type: {
      en: 'Colleague whose secret he gives away',
      it: 'Collega di cui svela il segreto',
    },
    summary: {
      en: 'Snape tells the students of Slytherin that Lupin is a werewolf, and Lupin leaves his post.',
      it: 'Piton dice agli studenti di Serpeverde che Lupin è un lupo mannaro, e Lupin lascia il posto.',
    },
  },
  // albus-dumbledore
  dumbledoreHagridPost: {
    character: 'rubeus-hagrid',
    type: { en: 'Man he makes a teacher', it: 'Uomo che fa insegnante' },
    summary: {
      en: 'Dumbledore gives Hagrid the post of Care of Magical Creatures teacher.',
      it: 'Silente affida a Hagrid la cattedra di Cura delle Creature Magiche.',
    },
  },
  dumbledoreDementors: {
    character: 'dementors',
    type: {
      en: 'Guards he warns the school about',
      it: 'Guardie da cui mette in guardia la scuola',
    },
    summary: {
      en: 'The Dementors watch over Hogwarts because of Sirius Black. Dumbledore warns the students not to give them a reason to attack.',
      it: 'I Dissennatori sorvegliano Hogwarts a causa di Sirius Black. Silente avverte gli studenti di non dare loro motivo di attaccare.',
    },
  },
  dumbledoreHarryBelieved: {
    character: 'harry-potter',
    type: { en: 'Pupil he believes', it: 'Allievo a cui crede' },
    summary: {
      en: 'Harry and Hermione tell Dumbledore that Sirius is innocent. He believes them, and lets them know how to save him.',
      it: 'Harry e Hermione dicono a Silente che Sirius è innocente. Lui gli crede, e fa capire loro come salvarlo.',
    },
  },
  dumbledoreHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Pupil he sends back in time',
      it: 'Allieva che manda indietro nel tempo',
    },
    summary: {
      en: 'Dumbledore tells Hermione that she can save more than one innocent life, but that nobody must see her.',
      it: 'Silente dice a Hermione che può salvare più di una vita innocente, ma che nessuno deve vederla.',
    },
  },
  dumbledoreLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher he gives a chance',
      it: 'Insegnante a cui dà una possibilità',
    },
    summary: {
      en: 'Dumbledore takes Lupin on, knowing that he is a werewolf. Lupin leaves when other people find out.',
      it: 'Silente assume Lupin sapendo che è un lupo mannaro. Lupin se ne va quando lo scoprono anche gli altri.',
    },
  },
  // minerva-mcgonagall
  mcgonagallTrelawney: {
    character: 'sybill-trelawney',
    type: {
      en: 'Colleague whose omens she doubts',
      it: 'Collega di cui non crede ai presagi',
    },
    summary: {
      en: 'McGonagall tells the class that Trelawney predicts a student’s death every year, and that none has died yet.',
      it: 'La McGranitt dice alla classe che la Cooman predice ogni anno la morte di uno studente, e che finora non è morto nessuno.',
    },
  },
  mcgonagallHarryBroom: {
    character: 'harry-potter',
    type: {
      en: 'Pupil she wants to protect',
      it: 'Allievo che vuole proteggere',
    },
    summary: {
      en: 'Harry gets a broom from a stranger. McGonagall takes it away to have it checked for curses.',
      it: 'Harry riceve una scopa da uno sconosciuto. La McGranitt gliela toglie per far controllare che non sia stregata.',
    },
  },
  mcgonagallHarryBroomBack: {
    character: 'harry-potter',
    type: {
      en: 'Pupil she wants to protect',
      it: 'Allievo che vuole proteggere',
    },
    summary: {
      en: 'Harry gets a broom with no note. McGonagall takes it away to have it checked, then gives it back before the match.',
      it: 'Harry riceve una scopa senza biglietto. La McGranitt gliela toglie per farla controllare, poi gliela restituisce prima della partita.',
    },
  },
  mcgonagallDracoDementor: {
    character: 'draco-malfoy',
    type: { en: 'Pupil she punishes', it: 'Allievo che punisce' },
    summary: {
      en: 'Draco dresses up as a Dementor to scare Harry during a match. McGonagall gives him a detention.',
      it: 'Draco si traveste da Dissennatore per spaventare Harry durante una partita. La McGranitt lo mette in punizione.',
    },
  },
  mcgonagallNeville: {
    character: 'neville-longbottom',
    type: { en: 'Pupil she punishes', it: 'Allievo che punisce' },
    summary: {
      en: 'Sirius Black gets in with a list of passwords that Neville had written down. McGonagall bans Neville from Hogsmeade.',
      it: 'Sirius Black entra con una lista di parole d’ordine che Neville si era scritto. La McGranitt vieta a Neville di andare a Hogsmeade.',
    },
  },
  mcgonagallHermioneTurner: {
    character: 'hermione-granger',
    type: { en: 'Pupil she trusts', it: 'Allieva di cui si fida' },
    summary: {
      en: 'McGonagall gives Hermione a Time-Turner, so that she can go to all her lessons.',
      it: 'La McGranitt dà a Hermione una Giratempo, perché possa seguire tutte le lezioni.',
    },
  },
  mcgonagallSirius: {
    character: 'sirius-black',
    type: { en: 'Man she wrongly blames', it: 'Uomo che accusa a torto' },
    summary: {
      en: 'In the Three Broomsticks McGonagall and Fudge tell how Sirius betrayed Harry’s parents. In truth it was Peter Pettigrew.',
      it: 'Ai Tre Manici di Scopa la McGranitt e Caramell raccontano che Sirius ha tradito i genitori di Harry. In realtà è stato Peter Minus.',
    },
  },
  // draco-malfoy
  dracoBuckbeak: {
    character: 'buckbeak',
    type: { en: 'Hippogriff who hurts him', it: 'Ippogrifo che lo ferisce' },
    summary: {
      en: 'Draco insults Buckbeak at Hagrid’s first lesson, and Buckbeak hurts his arm. Draco makes a great fuss about it.',
      it: 'Draco insulta Fierobecco alla prima lezione di Hagrid, e Fierobecco lo ferisce a un braccio. Draco ne fa una tragedia.',
    },
  },
  dracoHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man he looks down on', it: 'Uomo che disprezza' },
    summary: {
      en: 'When Hagrid becomes a teacher, Draco cannot accept it, and does not listen to him in class.',
      it: 'Quando Hagrid diventa insegnante, Draco non lo accetta, e a lezione non lo ascolta.',
    },
  },
  dracoLuciusBuckbeak: {
    character: 'lucius-malfoy',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Draco tells his father that Buckbeak has hurt him. Lucius has the hippogriff sentenced to death.',
      it: 'Draco dice al padre che Fierobecco lo ha ferito. Lucius fa condannare a morte l’ippogrifo.',
    },
  },
  dracoHermioneHit: {
    character: 'hermione-granger',
    type: { en: 'Girl who hits him', it: 'Ragazza che lo colpisce' },
    summary: {
      en: 'Buckbeak is sentenced to death, and Draco finds it funny. Hermione hits him in the face.',
      it: 'Fierobecco è condannato a morte, e Draco lo trova divertente. Hermione lo colpisce in faccia.',
    },
  },
  dracoHarryDementor: {
    character: 'harry-potter',
    type: { en: 'Rival Seeker', it: 'Cercatore rivale' },
    summary: {
      en: 'Draco dresses up as a Dementor to scare Harry during a match. Harry’s Patronus knocks him over.',
      it: 'Draco si traveste da Dissennatore per spaventare Harry durante una partita. Il Patronus di Harry lo butta a terra.',
    },
  },
  // neville-longbottom
  nevilleSnape: {
    character: 'severus-snape',
    type: { en: 'Teacher he fears most', it: 'Insegnante che teme di più' },
    summary: {
      en: 'Neville’s greatest fear is Snape. In Lupin’s lesson a Boggart takes Snape’s shape, and Neville dresses it in his grandmother’s clothes.',
      it: 'La più grande paura di Neville è Piton. Alla lezione di Lupin un Molliccio prende l’aspetto di Piton, e Neville gli mette addosso i vestiti di sua nonna.',
    },
  },
  nevilleLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher who gives him courage',
      it: 'Insegnante che gli dà coraggio',
    },
    summary: {
      en: 'Lupin picks Neville to face the Boggart first, and Neville manages it.',
      it: 'Lupin sceglie Neville per affrontare il Molliccio per primo, e Neville ci riesce.',
    },
  },
  nevilleTrevor: {
    character: 'trevor',
    type: { en: 'His toad', it: 'Il suo rospo' },
    summary: {
      en: 'Snape wants to test Neville’s potion on Trevor. With Hermione’s help the potion works, and Trevor is safe.',
      it: 'Piton vuole provare la pozione di Neville su Oscar. Con l’aiuto di Hermione la pozione riesce, e Oscar è salvo.',
    },
  },
  nevilleSirius: {
    character: 'sirius-black',
    type: {
      en: 'Man who gets in with his list',
      it: 'Uomo che entra con la sua lista',
    },
    summary: {
      en: 'Neville writes down the passwords to Gryffindor Tower. Sirius Black gets hold of the list and uses it to get in.',
      it: 'Neville si scrive le parole d’ordine della Torre di Grifondoro. Sirius Black si procura la lista e la usa per entrare.',
    },
  },
  nevilleMcgonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who punishes him', it: 'Insegnante che lo punisce' },
    summary: {
      en: 'McGonagall is furious because Neville wrote the passwords down. She gives him a detention and bans him from Hogsmeade.',
      it: 'La McGranitt è furiosa perché Neville si è scritto le parole d’ordine. Lo mette in punizione e gli vieta di andare a Hogsmeade.',
    },
  },
  // lord-voldemort
  voldemortPettigrew: {
    character: 'peter-pettigrew',
    type: {
      en: 'Servant who betrays the Potters',
      it: 'Servo che tradisce i Potter',
    },
    summary: {
      en: 'Peter Pettigrew tells Voldemort where Harry’s parents are hiding.',
      it: 'Peter Minus rivela a Voldemort dove si nascondono i genitori di Harry.',
    },
  },
  // percy-weasley
  percyPenelopeBadge: {
    character: 'penelope-clearwater',
    type: { en: 'Girlfriend', it: 'Ragazza' },
    summary: {
      en: 'On the platform Percy goes over to Penelope to show her his Head Boy badge.',
      it: 'Sul binario Percy va da Penelope per mostrarle la sua spilla da Caposcuola.',
    },
  },
  percyPenelopeBet: {
    character: 'penelope-clearwater',
    type: { en: 'Girlfriend he bets with', it: 'Ragazza con cui scommette' },
    summary: {
      en: 'Percy bets Penelope ten Galleons on the match between Gryffindor and Ravenclaw, and wins.',
      it: 'Percy scommette dieci galeoni con Penelope sulla partita tra Grifondoro e Corvonero, e vince.',
    },
  },
  percyFredPyramid: {
    character: 'fred-weasley',
    type: {
      en: 'Younger brother who plays tricks on him',
      it: 'Fratello minore che gli fa scherzi',
    },
    summary: {
      en: 'In Egypt Fred and George try to shut Percy in a pyramid.',
      it: 'In Egitto Fred e George cercano di chiudere Percy in una piramide.',
    },
  },
  percyHarryGuard: {
    character: 'harry-potter',
    type: { en: 'Boy he keeps an eye on', it: 'Ragazzo che tiene d’occhio' },
    summary: {
      en: 'Molly asks Percy to look after Harry, and he follows him everywhere.',
      it: 'Molly chiede a Percy di badare a Harry, e lui lo segue dappertutto.',
    },
  },
  percyScabbers: {
    character: 'scabbers',
    type: { en: 'Rat he used to have', it: 'Topo che aveva prima' },
    summary: {
      en: 'Scabbers belonged to Percy before he was Ron’s. Nobody in the family knew that the rat was Peter Pettigrew.',
      it: 'Crosta era di Percy prima di essere di Ron. Nessuno in famiglia sapeva che quel topo era Peter Minus.',
    },
  },
  // fred-weasley
  fredHarryMap: {
    character: 'harry-potter',
    type: { en: 'Friend he gives a map', it: 'Amico a cui regala una mappa' },
    summary: {
      en: 'Fred and George give Harry the Marauder’s Map, which shows where everyone at Hogwarts is.',
      it: 'Fred e George regalano a Harry la Mappa del Malandrino, che mostra dove si trovano tutti a Hogwarts.',
    },
  },
  fredPercyPyramid: {
    character: 'percy-weasley',
    type: {
      en: 'Older brother he teases',
      it: 'Fratello maggiore che prende in giro',
    },
    summary: {
      en: 'In Egypt Fred and George try to shut Percy in a pyramid.',
      it: 'In Egitto Fred e George cercano di chiudere Percy in una piramide.',
    },
  },
  fredFlint: {
    character: 'marcus-flint',
    type: { en: 'Opponent he pays back', it: 'Avversario a cui la fa pagare' },
    summary: {
      en: 'In the final Flint crashes into Angelina. Fred throws his bat at Flint’s head.',
      it: 'In finale Flitt si scontra con Angelina. Fred gli tira la mazza in testa.',
    },
  },
  // george-weasley
  georgeHarryMap: {
    character: 'harry-potter',
    type: { en: 'Friend he gives a map', it: 'Amico a cui regala una mappa' },
    summary: {
      en: 'George and Fred give Harry the Marauder’s Map, which shows where everyone at Hogwarts is.',
      it: 'George e Fred regalano a Harry la Mappa del Malandrino, che mostra dove si trovano tutti a Hogwarts.',
    },
  },
  georgePercyPyramid: {
    character: 'percy-weasley',
    type: {
      en: 'Older brother he teases',
      it: 'Fratello maggiore che prende in giro',
    },
    summary: {
      en: 'In Egypt George and Fred try to shut Percy in a pyramid.',
      it: 'In Egitto George e Fred cercano di chiudere Percy in una piramide.',
    },
  },
  georgeBole: {
    character: 'bole',
    type: { en: 'Opponent he pays back', it: 'Avversario a cui la fa pagare' },
    summary: {
      en: 'In the final Bole hits Alicia with his club. George elbows him in the face.',
      it: 'In finale Bole colpisce Alicia con la mazza. George gli dà una gomitata in faccia.',
    },
  },
  // vernon-dursley
  vernonHarryForm: {
    character: 'harry-potter',
    type: { en: 'Nephew who runs away', it: 'Nipote che scappa' },
    summary: {
      en: 'Vernon does not sign the form that would let Harry go to Hogsmeade. Harry inflates Aunt Marge and leaves the house.',
      it: 'Vernon non firma il modulo per far andare Harry a Hogsmeade. Harry gonfia zia Marge e se ne va di casa.',
    },
  },
  vernonMarge: {
    character: 'aunt-marge',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Marge comes to stay. Vernon tells her that Harry goes to a school for difficult boys.',
      it: 'Marge viene in visita. Vernon le racconta che Harry va in una scuola per ragazzi difficili.',
    },
  },
  vernonSirius: {
    character: 'sirius-black',
    type: { en: 'Harry’s godfather', it: 'Padrino di Harry' },
    summary: {
      en: 'Harry tells Vernon that he has a godfather on the run, who wants to know if he is happy.',
      it: 'Harry dice a Vernon di avere un padrino in fuga, che vuole sapere se è felice.',
    },
  },
  // petunia-dursley
  petuniaMarge: {
    character: 'aunt-marge',
    type: { en: 'Sister-in-law', it: 'Cognata' },
    summary: {
      en: 'Marge comes to stay. At dinner she insults Lily, Petunia’s sister.',
      it: 'Marge viene in visita. A cena insulta Lily, la sorella di Petunia.',
    },
  },
  // dudley-dursley
  dudleyMarge: {
    character: 'aunt-marge',
    type: { en: 'Aunt who adores him', it: 'Zia che lo adora' },
    summary: {
      en: 'Marge comes to stay, and greets Dudley with a kiss.',
      it: 'Marge viene in visita, e saluta Dudley con un bacio.',
    },
  },
  // crabbe
  crabbeHarryDementor: {
    character: 'harry-potter',
    type: {
      en: 'Boy he tries to scare',
      it: 'Ragazzo che cerca di spaventare',
    },
    summary: {
      en: 'Crabbe dresses up as a Dementor with Draco and Goyle during Harry’s match. McGonagall punishes them.',
      it: 'Tiger si traveste da Dissennatore con Draco e Goyle durante la partita di Harry. La McGranitt li punisce.',
    },
  },
  crabbeHarryCloak: {
    character: 'harry-potter',
    type: { en: 'Boy he cannot see', it: 'Ragazzo che non vede' },
    summary: {
      en: 'Near the Shrieking Shack, Harry plays tricks on Crabbe from under his Invisibility Cloak.',
      it: 'Vicino alla Stamberga Strillante Harry fa degli scherzi a Tiger da sotto il Mantello dell’Invisibilità.',
    },
  },
  // goyle
  goyleHarryDementor: {
    character: 'harry-potter',
    type: {
      en: 'Boy he tries to scare',
      it: 'Ragazzo che cerca di spaventare',
    },
    summary: {
      en: 'Goyle dresses up as a Dementor with Draco and Crabbe during Harry’s match. McGonagall punishes them.',
      it: 'Goyle si traveste da Dissennatore con Draco e Tiger durante la partita di Harry. La McGranitt li punisce.',
    },
  },
  goyleHarryCloak: {
    character: 'harry-potter',
    type: { en: 'Boy he cannot see', it: 'Ragazzo che non vede' },
    summary: {
      en: 'Near the Shrieking Shack, Harry plays tricks on Goyle from under his Invisibility Cloak.',
      it: 'Vicino alla Stamberga Strillante Harry fa degli scherzi a Goyle da sotto il Mantello dell’Invisibilità.',
    },
  },
  // filch
  filchDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who gives him orders',
      it: 'Preside che gli dà ordini',
    },
    summary: {
      en: 'When the Fat Lady disappears, Dumbledore turns to Filch to have the pictures searched.',
      it: 'Quando la Signora Grassa scompare, Silente si rivolge a Gazza per far controllare i quadri.',
    },
  },
  filchSirius: {
    character: 'sirius-black',
    type: { en: 'Intruder', it: 'Intruso' },
    summary: {
      en: 'Sirius gets into the castle, and Filch has to help make it safe.',
      it: 'Sirius entra nel castello, e Gazza deve aiutare a metterlo in sicurezza.',
    },
  },
  filchFatLady: {
    character: 'fat-lady',
    type: { en: 'Portrait he repairs', it: 'Ritratto che ripara' },
    summary: {
      en: 'Filch restores the Fat Lady’s slashed picture.',
      it: 'Gazza restaura il quadro squarciato della Signora Grassa.',
    },
  },
  filchFred: {
    character: 'fred-weasley',
    type: { en: 'Student who steals from him', it: 'Studente che lo deruba' },
    summary: {
      en: 'In their first year Fred and George took the Marauder’s Map from Filch’s office.',
      it: 'Al primo anno Fred e George hanno preso la Mappa del Malandrino dall’ufficio di Gazza.',
    },
  },
  // peeves
  peevesLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher who gets the better of him',
      it: 'Insegnante che ha la meglio su di lui',
    },
    summary: {
      en: 'Peeves blocks a keyhole with chewing gum and makes fun of Lupin. Lupin sends the gum up his nose.',
      it: 'Pix tappa una serratura con una gomma da masticare e prende in giro Lupin. Lupin gli spedisce la gomma nel naso.',
    },
  },
  peevesFatLady: {
    character: 'fat-lady',
    type: { en: 'Portrait he talks about', it: 'Ritratto di cui parla' },
    summary: {
      en: 'Peeves has seen the Fat Lady run away, and tells Dumbledore that Sirius Black attacked her.',
      it: 'Pix ha visto scappare la Signora Grassa, e dice a Silente che l’ha aggredita Sirius Black.',
    },
  },
  // flitwick
  flitwickSirius: {
    character: 'sirius-black',
    type: { en: 'Prisoner in his office', it: 'Prigioniero nel suo ufficio' },
    summary: {
      en: 'Sirius is locked in Flitwick’s office. Harry and Hermione fly up on Buckbeak and get him out.',
      it: 'Sirius è rinchiuso nell’ufficio di Vitious. Harry e Hermione arrivano in volo su Fierobecco e lo fanno uscire.',
    },
  },
} satisfies Record<string, Relationship>

const links = azkabanReturningLinks

export const azkabanReturningRelationships = {
  'harry-potter': [
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [
        second.harryRonChamber,
        second.harryHermioneChamber,
        links.harrySiriusHunter,
        links.harryMarge,
        second.harryDumbledoreChoice,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 40,
      value: [
        second.harryRonChamber,
        second.harryHermioneChamber,
        links.harrySiriusHunter,
        links.harryDementors,
        links.harryLupin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 45,
      value: [
        second.harryRonChamber,
        second.harryHermioneChamber,
        links.harrySiriusGodfather,
        links.harryDementors,
        links.harryLupin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [
        second.harryRonChamber,
        second.harryHermioneChamber,
        links.harrySiriusGodfather,
        links.harryDementors,
        links.harryLupinPatronus,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      value: [
        links.harryRonShack,
        second.harryHermioneChamber,
        links.harrySiriusInnocent,
        links.harryPettigrew,
        links.harryLupinPatronus,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      value: [
        links.harryRonShack,
        links.harryHermioneTime,
        links.harrySiriusFree,
        links.harryPettigrew,
        links.harryLupinPatronus,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      film: 3,
      value: [
        links.harryRonShack,
        links.harryHermioneTime,
        links.harrySiriusFree,
        links.harryPettigrew,
        links.harryLupinGoodbye,
      ],
    },
  ],
  'ron-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [
        second.ronHarryChamber,
        links.ronHermioneCat,
        links.ronScabbers,
        links.ronCrookshanks,
        second.ronGinnyTaken,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [
        second.ronHarryChamber,
        links.ronHermioneFight,
        links.ronCrookshanks,
        second.ronDracoSlugs,
        second.ronGinnyTaken,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [
        second.ronHarryChamber,
        links.ronHermioneFight,
        links.ronCrookshanks,
        links.ronSiriusSlash,
        second.ronDracoSlugs,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        second.ronHarryChamber,
        links.ronHermionePeace,
        links.ronCrookshanks,
        links.ronSiriusSlash,
        second.ronDracoSlugs,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      value: [
        links.ronHarryShack,
        links.ronHermionePeace,
        links.ronPettigrew,
        links.ronSiriusDog,
        links.ronCrookshanks,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        links.ronHarryShack,
        links.ronHermioneFriends,
        links.ronPettigrew,
        links.ronSiriusDog,
        links.ronCrookshanks,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.ronHarryShack,
        links.ronHermioneFriends,
        links.ronPettigrew,
        links.ronSiriusOwl,
        links.ronCrookshanksOwl,
      ],
    },
  ],
  'hermione-granger': [
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [
        second.hermioneHarryPotion,
        links.hermioneRonCat,
        links.hermioneCrookshanks,
        second.hermioneDraco,
        first.hermioneHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 46,
      value: [
        links.hermioneHarryBroom,
        links.hermioneRonCat,
        links.hermioneCrookshanks,
        links.hermioneHagridCase,
        second.hermioneDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [
        links.hermioneHarryBroom,
        links.hermioneRonFight,
        links.hermioneCrookshanks,
        links.hermioneHagridCase,
        second.hermioneDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        links.hermioneRonPeace,
        links.hermioneDracoHit,
        links.hermioneHagridCase,
        links.hermioneTrelawney,
        links.hermioneCrookshanks,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 52,
      value: [
        links.hermioneRonPeace,
        links.hermioneLupin,
        links.hermioneDracoHit,
        links.hermioneHagridCase,
        links.hermioneCrookshanks,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        links.hermioneHarryTime,
        links.hermioneRonFriends,
        links.hermioneLupin,
        links.hermioneDracoHit,
        links.hermioneCrookshanks,
      ],
    },
  ],
  'rubeus-hagrid': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      value: [
        first.hagridHarryFriend,
        links.hagridDumbledorePost,
        second.hagridRiddleFramed,
        second.hagridFudgeFree,
        second.hagridAragog,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [
        first.hagridHarryFriend,
        links.hagridDumbledorePost,
        links.hagridBuckbeak,
        links.hagridDraco,
        second.hagridFudgeFree,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        first.hagridHarryFriend,
        links.hagridBuckbeakTrial,
        links.hagridHermioneCase,
        links.hagridLucius,
        links.hagridDumbledorePost,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        first.hagridHarryFriend,
        links.hagridBuckbeakFree,
        links.hagridLucius,
        links.hagridMacnair,
        links.hagridDumbledorePost,
      ],
    },
  ],
  'severus-snape': [
    {
      ...NOT_SHOWN,
      chapter: 43,
      value: [
        first.snapeHarryTruth,
        links.snapeNeville,
        links.snapeLupinPotion,
        first.snapeQuirrellTruth,
        first.snapeHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 44,
      value: [
        first.snapeHarryTruth,
        links.snapeNeville,
        links.snapeHermioneClass,
        links.snapeLupinPotion,
        first.snapeQuirrellTruth,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 53,
      value: [
        first.snapeHarryTruth,
        links.snapeJames,
        links.snapeNeville,
        links.snapeHermioneClass,
        links.snapeLupinPotion,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        links.snapeHarryShack,
        links.snapeSirius,
        links.snapeLupinSuspect,
        links.snapeNeville,
        links.snapeHermioneClass,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.snapeHarryShack,
        links.snapeSirius,
        links.snapeLupinSecret,
        links.snapeJames,
        links.snapeNeville,
      ],
    },
  ],
  'albus-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      value: [
        second.dumbledoreHarryChoice,
        first.dumbledoreMcgonagallDeputy,
        links.dumbledoreHagridPost,
        links.dumbledoreDementors,
        second.dumbledoreFawkes,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      value: [
        links.dumbledoreHarryBelieved,
        links.dumbledoreHermione,
        first.dumbledoreMcgonagallDeputy,
        links.dumbledoreHagridPost,
        links.dumbledoreDementors,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      film: 3,
      value: [
        links.dumbledoreHarryBelieved,
        links.dumbledoreHermione,
        first.dumbledoreMcgonagallDeputy,
        links.dumbledoreHagridPost,
        links.dumbledoreLupin,
      ],
    },
  ],
  'minerva-mcgonagall': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [
        first.mcgonagallDumbledoreHead,
        second.mcgonagallHarryCar,
        second.mcgonagallRon,
        second.mcgonagallHermionePetrified,
        links.mcgonagallTrelawney,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 46,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHarryBroom,
        second.mcgonagallRon,
        second.mcgonagallHermionePetrified,
        links.mcgonagallTrelawney,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHarryBroomBack,
        second.mcgonagallRon,
        second.mcgonagallHermionePetrified,
        links.mcgonagallTrelawney,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHarryBroomBack,
        links.mcgonagallNeville,
        links.mcgonagallDracoDementor,
        links.mcgonagallTrelawney,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHermioneTurner,
        second.mcgonagallHarryCar,
        second.mcgonagallRon,
        links.mcgonagallSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHermioneTurner,
        links.mcgonagallHarryBroomBack,
        links.mcgonagallNeville,
        links.mcgonagallSirius,
      ],
    },
  ],
  'draco-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [
        second.dracoHarrySeeker,
        links.dracoBuckbeak,
        links.dracoHagrid,
        second.dracoLucius,
        first.dracoCrabbe,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [
        links.dracoHarryDementor,
        links.dracoBuckbeak,
        links.dracoHagrid,
        first.dracoCrabbe,
        first.dracoGoyle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      film: 3,
      value: [
        second.dracoHarrySeeker,
        links.dracoHermioneHit,
        links.dracoBuckbeak,
        links.dracoLuciusBuckbeak,
        links.dracoHagrid,
      ],
    },
  ],
  'neville-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 42,
      film: 3,
      value: [
        links.nevilleSnape,
        links.nevilleLupin,
        first.nevilleHermioneSpell,
        first.nevilleHarryBall,
        first.nevilleDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        links.nevilleSnape,
        links.nevilleLupin,
        links.nevilleSirius,
        links.nevilleMcgonagall,
        links.nevilleTrevor,
      ],
    },
  ],
  'lord-voldemort': [
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: [
        first.voldemortHarryStone,
        links.voldemortPettigrew,
        second.voldemortRiddle,
        first.voldemortQuirrell,
        second.voldemortSlytherin,
      ],
    },
  ],
  'percy-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      value: [
        links.percyPenelopeBadge,
        links.percyFredPyramid,
        second.percyMolly,
        second.percyArthur,
        first.percyRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 44,
      value: [
        links.percyPenelopeBadge,
        links.percyHarryGuard,
        links.percyFredPyramid,
        second.percyMolly,
        first.percyRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [
        links.percyPenelopeBet,
        links.percyHarryGuard,
        links.percyFredPyramid,
        second.percyMolly,
        first.percyRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      value: [
        links.percyPenelopeBet,
        links.percyScabbers,
        links.percyHarryGuard,
        links.percyFredPyramid,
        second.percyMolly,
      ],
    },
  ],
  'fred-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 45,
      film: 3,
      value: [
        first.fredGeorge,
        links.fredHarryMap,
        first.fredRon,
        second.fredMolly,
        second.fredArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        first.fredGeorge,
        links.fredHarryMap,
        links.fredPercyPyramid,
        links.fredFlint,
        first.fredRon,
      ],
    },
  ],
  'george-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 45,
      film: 3,
      value: [
        first.georgeFred,
        links.georgeHarryMap,
        first.georgeRon,
        second.georgeMolly,
        second.georgeArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        first.georgeFred,
        links.georgeHarryMap,
        links.georgePercyPyramid,
        links.georgeBole,
        first.georgeRon,
      ],
    },
  ],
  'vernon-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 37,
      film: 3,
      value: [
        links.vernonHarryForm,
        links.vernonMarge,
        first.vernonPetunia,
        first.vernonDudley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.vernonHarryForm,
        links.vernonSirius,
        links.vernonMarge,
        first.vernonPetunia,
        first.vernonDudley,
      ],
    },
  ],
  'petunia-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 37,
      film: 3,
      value: [
        first.petuniaVernon,
        first.petuniaDudley,
        first.petuniaHarryKnew,
        links.petuniaMarge,
      ],
    },
  ],
  'dudley-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 37,
      film: 3,
      value: [
        first.dudleyPetunia,
        first.dudleyVernon,
        first.dudleyHarry,
        links.dudleyMarge,
      ],
    },
  ],
  'crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [
        first.crabbeDraco,
        first.crabbeGoyle,
        links.crabbeHarryDementor,
        second.crabbeRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      film: 3,
      value: [
        first.crabbeDraco,
        first.crabbeGoyle,
        links.crabbeHarryCloak,
        second.crabbeRon,
      ],
    },
  ],
  'goyle': [
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [first.goyleDraco, first.goyleCrabbe, links.goyleHarryDementor],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [first.goyleDraco, first.goyleCrabbe, links.goyleHarryCloak],
    },
  ],
  'filch': [
    {
      ...NOT_SHOWN,
      chapter: 43,
      film: 3,
      value: [
        links.filchSirius,
        links.filchDumbledore,
        second.filchNorrisPetrified,
        second.filchHarryBlame,
        first.filchSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 45,
      value: [
        links.filchSirius,
        links.filchFred,
        second.filchNorrisPetrified,
        second.filchHarryBlame,
        first.filchPeeves,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        links.filchFatLady,
        links.filchSirius,
        links.filchFred,
        second.filchNorrisPetrified,
        first.filchPeeves,
      ],
    },
  ],
  'peeves': [
    {
      ...NOT_SHOWN,
      chapter: 42,
      value: [
        first.peevesFilch,
        links.peevesLupin,
        second.peevesHarryAttack,
        second.peevesMyrtle,
        first.peevesNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 43,
      value: [
        first.peevesFilch,
        links.peevesLupin,
        links.peevesFatLady,
        second.peevesHarryAttack,
        second.peevesMyrtle,
      ],
    },
  ],
  'flitwick': [
    {
      ...NOT_SHOWN,
      chapter: 56,
      value: [
        links.flitwickSirius,
        first.flitwickHermione,
        first.flitwickRon,
        first.flitwickHarry,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
